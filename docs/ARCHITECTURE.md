# STELLAR 技术架构

## 1. 技术选型

| 层 | 选择 | 理由 |
| --- | --- | --- |
| 渲染 | Three.js 0.180 + WebGL2 + 自写 GLSL ES 3.00（`RawShaderMaterial`） | 需要 HDR 渲染目标、3D 噪声纹理、多通道后处理与大量自定义着色器，直接用 WebGL2 最直接；Three.js 负责矩阵、渲染目标与状态管理 |
| 界面 | 原生 DOM + CSS（无框架）+ Canvas 2D 赫罗图 | 界面规模不大，框架只会增加体积与一层间接；赫罗图用 2D 画布即可 |
| 打包 | esbuild → 单个 IIFE `dist/stellar.js` + `dist/stellar.css`（字体内联为 data URL） | 产物零运行时依赖，可以直接双击 `index.html`（`file://`）运行，也可以起本地服务器 |
| 工具 | Node 脚本：构建、零依赖静态服务器、截图（puppeteer-core + 本机 Edge）、测试 | 不引入额外服务 |

## 2. 目录结构

```
index.html              入口页面：画布、界面骨架、启动页、错误兜底
start.bat / start.sh    一键启动（必要时自动安装依赖并构建）
src/
  main.js               启动、错误兜底、调试接口 window.__STELLAR__
  app.js                应用核心：状态、演化推进、视觉参数平滑、渲染调度、自适应画质
  core/math.js          数学工具
  science/
    constants.js        物理常数与太阳系行星轨道
    stellarModel.js     恒星演化模型（见 docs/SCIENCE.md）
  render/
    pipeline.js         渲染管线与画质档位
    glsl.js             共享 GLSL 片段（噪声、Worley、黑体色、视线、星空）
    noise3d.js          可平铺 3D 噪声纹理（64³，RGBA8）
    blackbody.js        黑体色表（普朗克谱 × CIE 1931）
    sky.js              程序化深空背景
    star.js             恒星本体：光球、日冕、日珥、恒星风、喷流
    volume.js           体积渲染：分子云 / 吸积盘 / 尘埃壳 / 行星状星云 / 超新星遗迹
    supernova.js        超新星：激波壳层、抛射物粒子、闪光
    compact.js          中子星（热斑、辐射束、磁力线）与黑洞（光线弯曲 + 吸积盘）
    rings.js            行星轨道参考环与标签锚点
    camera.js           相机：自由环绕 + 自动运镜
    visual.js           物理状态 → 视觉参数映射
  ui/
    ui.js               界面：阶段信息、参数面板、时间轴、控制坞、对比、画质、沉浸、启动页、结束卡
    hr.js               赫罗图
  styles/main.css       样式
  utils/format.js       数值与时间格式化
tools/
  build.mjs             构建（--dev 不压缩，--watch 监听）
  serve.mjs             零依赖静态服务器（--open 在端口就绪后打开浏览器）
  shot.mjs              无头浏览器截图 / 冒烟工具
  bench.mjs             无刷新率上限的单帧耗时基准
  shots_all.json        24 个阶段的截图清单
  montage.py            拼接缩略图
tests/
  science.test.mjs      模型自检（Node，无浏览器）
  browser.test.mjs      浏览器端功能 / 路径 / 科学 / 极端输入 / 渲染 / 性能测试
docs/                   SCIENCE.md、ARCHITECTURE.md、TEST_REPORT.md
```

## 3. 数据流

```
初始质量 M0 ──buildTrack()──► track（阶段 + 节点 + 插值器）
                                  │
                         track.sample(s) ──► st：年龄、质量、半径、表面温度、光度、阶段、子阶段、剩余时间
                                  │
                 computeVisual(st, ctx) ──► v：恒星 / 体积 / 超新星 / 致密天体 / 轨道环 / 相机取景
                                  │
                         applyExposure(v)：把"屏幕亮度"换算成场景辐亮度
                                  │
                 smoothInto(v, dt)：逐帧指数平滑（跳转时 snap）
                                  │
        star / volume / supernova / compact / rings / rig.update()
                                  │
                          pipeline.render()
```

关键点：

- `track.sample(s)` 是纯函数，物理状态只取决于 `(M0, s)`，因此时间轴拖动、阶段跳转、赫罗图点击跳转都只是改 `s`。
- 视觉参数先算"目标值"再做指数平滑（半径、闪光、曝光有单独的速率），所以阶段切换是连续的过渡而不是硬切。
- 曝光归一化作用在目标值上（`applyExposure` 在 `smoothInto` 之前），否则曝光 < 1 时数值会指数发散。

## 4. 渲染管线（`render/pipeline.js`）

1. **场景**：HDR 半浮点渲染目标 + MSAA。绘制星空、轨道环、恒星、超新星、中子星 / 黑洞。
2. **体积**：半分辨率（`volScale`）光线步进，输出"预乘发光 + 透射率"；用 3×3 帐篷滤波上采样后与场景合成。
3. **Bloom**：13-tap 降采样金字塔（首级用 Karis 加权抑制闪烁，并在首级拦截 NaN / Inf），再逐级 9-tap 升采样混合。
4. **最终合成**：曝光 → 轻微色差 → 暗角 → AgX 色调映射（Rec.2020 工作空间，含对比度 / 饱和度 look）→ sRGB → 胶片颗粒 + 抖动。

画质档位（`QUALITY_PRESETS`）：

| 档位 | 分辨率缩放 | MSAA | 体积分辨率 | 体积步数 | Bloom 级数 | 粒子 | 恒星细节 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 低 | 0.6 | 0 | 0.4 | 28 | 5 | 40% | 0 |
| 中 | 0.8 | 2 | 0.5 | 40 | 6 | 70% | 1 |
| 高 | 1.0 | 4 | 0.5 | 56 | 6 | 100% | 1 |
| 极致 | 1.0（最高 2× DPR） | 4 | 0.75 | 80 | 7 | 100% | 2 |

## 5. 各渲染模块

- **星空**（`sky.js`）：多层程序化恒星（黑体色）＋ 银河尘埃带，同一套 GLSL 函数也被黑洞透镜通道复用，所以黑洞背后的星空与背景一致。
- **恒星**（`star.js`）：
  - 光球：较差自转 + 域扭曲；大尺度斑块 / 米粒 / 细米粒三层 Worley 对流组织（按像素足迹淡出细节，避免闪烁）；黑子（本影 / 半影）、谱斑、临边光斑、耀斑；重力昏暗；临边昏暗（T⁴ 律，临边同时变暗变红）；色球网络与边缘辉光。
  - 日冕、日珥、恒星风粒子、双极喷流。
- **体积**（`volume.js`）：
  - 分子云：噪声等值面的纤维结构、较差自转、坍缩螺旋臂、双极空腔、吸积盘；外部主光与内部光源的自遮挡 + 前向散射。
  - 星云：薄壳（外缘锐利、内缘平缓 → 临边增亮成环）、电离分层（视线正对处看到内层高电离发射，临边处看到外层低电离发射）、纤维与团块、空腔填充。
- **超新星**（`supernova.js`）：激波壳层、抛射物粒子、闪光辉光。
- **致密天体**（`compact.js`）：
  - 中子星：磁极热斑、随自转扫过的辐射束、偶极磁力线、脉冲星风星云辉光。
  - 黑洞：全屏透镜通道，对光子路径做数值积分（加速度 −1.5 h² x / r⁵），穿过盘面的光线被采样成吸积盘（Novikov–Thorne 温度分布 + 开普勒多普勒因子 + 较差自转条纹），未被捕获的光线落到背景星空。
- **轨道环**（`rings.js`）：与恒星使用同一压缩尺度 `rVis()`，并输出标签锚点。

## 6. 物理 → 视觉映射（`render/visual.js`）

- 尺度压缩 `rVis(R) = √(R^0.8 + 0.0225)`。
- 亮度约定：盘面、冕、风、壳层都以"屏幕亮度"给定，再由 `applyExposure()` 除以曝光换算成场景辐亮度；曝光按"让恒星盘面落在目标屏幕亮度上"计算。
- 每个阶段给出相机取景 `frame = { radius, fill, el, azRate }`：取景半径、主体占画面比例、俯仰角、自动环绕角速度。

## 7. 相机（`render/camera.js`）

- 自由环绕：拖拽旋转、滚轮缩放、双指捏合、双击复位。
- 自动运镜：用户静默 3.5–6.5 秒后逐渐接管，按阶段取景缓慢环绕；用户一操作立即让出。
- 距离在对数空间阻尼，跳转时用 `kick()` 加快推拉；画面整体上移以避开底部控制坞（`shiftTarget`）。

## 8. 界面（`ui/`）

- 纯 DOM + CSS 变量；阶段色、强调色随恒星温度变化。
- 赫罗图用 Canvas 2D：零龄主序、当前轨迹（按阶段着色）、实时位置标记；对比模式下叠加多条轨迹，可点击轨迹跳转。
- 响应式断点：≤1180px 收窄侧栏，≤980px 侧栏收起为「参数」按钮，≤760px 进一步压缩控制坞；另有高度断点与 `prefers-reduced-motion`。
- 键盘：空格 播放/暂停、← → 上一/下一阶段、R 重新开始、C 自动运镜、B 对比、F 沉浸、H 帮助、1–5 速度、Esc 关闭/退出。

## 9. 性能与自适应

- 自动适配（默认开启）：FPS < 40 连续 2 秒降一档；FPS > 57 连续 6 秒升一档（上限「高」，升档后 20–45 秒内不再升档）。
- 手动选档会关闭自动适配。
- 体积渲染是主要开销，其次是恒星表面着色器；两者都按画质档位缩放。
- 界面上的 FPS 读数来自 `requestAnimationFrame`，受显示器刷新率限制；真实单帧成本用 `node tools/bench.mjs` 测量
  （暂停 rAF 循环，同步连续渲染并用 1×1 `readPixels` 强制等待 GPU 完成）。

## 10. 构建与运行

```bash
npm install          # 安装依赖（仅重新构建 / 测试时需要）
npm run build        # 生成 dist/stellar.js 与 dist/stellar.css
npm start            # 启动本地服务器 http://127.0.0.1:5173/
npm test             # 模型自检
npm run test:browser # 浏览器端测试（需要本机 Edge / Chrome，可用 EDGE 环境变量指定路径）
node tools/bench.mjs '[{"name":"黑洞","state":{"M":60,"s":0.82}}]' --gpu   # 单帧耗时基准
```

调试接口：`window.__STELLAR__ = { app, ready, dismissIntro(start), getState(), setState({ M, s, speed, playing, quality, auto, az, el, zoom, immersive }) }`。
