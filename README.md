# STELLAR LIFE · 恒星的一生

[English](README_EN.md) · [4K 演示视频与下载](https://github.com/yingzemoQAQ/Stellar-Life/releases) · [科学模型](docs/SCIENCE.md) · [项目自测](docs/TEST_REPORT.md)

![黑洞与吸积盘](screenshots/c4_bh.png)

从星际分子云到白矮星、中子星或黑洞，亲手改变恒星的初始质量，看看它的一生会如何变化。

**第一次体验**　下载并解压仓库，打开 `index.html`。选择 20 倍太阳质量，拖动时间轴到超新星阶段，再按 B 与太阳的演化轨迹比较。

| 原恒星 | 中子星 |
| --- | --- |
| ![原恒星](screenshots/a3_protostar.png) | ![中子星](screenshots/b8_ns.png) |

原应用由 MiniMax M4 开发。Codex 使用真实应用画面制作了 120 秒演示视频。[音乐来源与署名](MUSIC_CREDITS.txt) · [第三方许可](licenses/)


一个实时运行的恒星生命周期模拟系统：选择初始质量，观看恒星从分子云坍缩到最终残骸的完整演化，
同时实时显示年龄、质量、半径、表面温度、光度、当前阶段、剩余演化时间，以及它在赫罗图上的位置。

- 物理模型：科普级解析近似（太阳金属丰度、孤立恒星、0.1–100 M☉），详见 [docs/SCIENCE.md](docs/SCIENCE.md)
- 渲染：Three.js + WebGL2 + 自写着色器（HDR、体积渲染、Bloom、AgX 色调映射），详见 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- 测试结果与已知不足：见 [docs/TEST_REPORT.md](docs/TEST_REPORT.md)

## 启动

**方式一（推荐）**

- Windows：双击 `start.bat`
- macOS / Linux：`./start.sh`

脚本会自动定位 Node.js（PATH、常见安装目录、用户目录下的便携版），启动本地服务器
（http://127.0.0.1:5173/），并在端口就绪后打开浏览器。`dist/` 已经构建好，不需要先安装依赖。
找不到 Node.js 时脚本会直接打开 `index.html`（见方式二）。脚本输出使用英文，以避免在中文
Windows 命令行（GBK 代码页）下出现乱码或解析错误。

**方式二**：直接用浏览器打开 `index.html`（`file://` 也能运行，脚本与字体都已打包）。

**方式三**：`npm start`（等价于 `node tools/serve.mjs`，加 `--open` 可在服务就绪后自动打开浏览器）。

运行只需要支持 WebGL2 的现代浏览器（Chrome、Edge、Firefox、Safari）。重新构建或运行测试需要 Node.js 18 或更高版本。

## 操作

| 操作 | 作用 |
| --- | --- |
| 拖拽画面 | 环绕视角 |
| 滚轮 / 双指捏合 | 缩放 |
| 双击画面 | 复位视角 |
| 拖动时间轴 / 点击阶段名 | 跳到任意演化时刻 / 阶段开头 |
| 点击赫罗图上的轨迹 | 跳到轨迹对应时刻 |
| 空格 | 播放 / 暂停 |
| ← → | 上一 / 下一阶段 |
| R | 重新开始 |
| 1 – 5 | 演化速度 0.25× – 4× |
| C | 自动运镜开 / 关 |
| B | 演化路径对比 |
| F | 沉浸模式（隐藏界面） |
| H | 操作与快捷键帮助 |
| Esc | 关闭弹层 / 退出沉浸模式 |

## 界面

- **启动页**：选择一颗预设恒星（0.3 / 1 / 20 / 60 M☉）或直接开始。
- **左侧**：当前阶段、子阶段、阶段说明、本阶段进度。
- **右侧**：实时物理参数（年龄、质量、半径、表面温度、光度、当前阶段、剩余演化时间、阶段附加量）与赫罗图。
- **底部控制坞**：时间轴、播放控制、速度、初始质量（对数滑块 + 数字框 + 预设 + 结局条）、工具按钮。
- **工具**：自动运镜、路径对比（2–4 颗恒星同图对比，可点击表格行切换）、画质（低 / 中 / 高 / 极致 + 自动适配）、沉浸模式、帮助。
- 演化到终点时，底部出现结束卡：最终结局、残骸参数与重新开始 / 更换质量的入口。

## 初始质量与演化结局

| 初始质量 | 演化路径 | 结局 |
| --- | --- | --- |
| < 0.5 M☉ | 分子云 → 原恒星 → 主序星 → 白矮星 | 氦白矮星 |
| 0.5 – 8 M☉ | 分子云 → 原恒星 → 主序星 → 红巨星 → 行星状星云 → 白矮星 | 碳氧白矮星 |
| 8 – 25 M☉ | 分子云 → 原恒星 → 主序星 → 红超巨星 → 超新星 → 中子星 | 中子星 |
| ≥ 25 M☉ | … → 红超巨星 / 沃尔夫–拉叶星 → 超新星 → 黑洞 | 黑洞 |

## 开发

```bash
npm install           # 安装依赖
npm run build         # 构建 dist/stellar.js 与 dist/stellar.css
npm run watch         # 监听源码并重建
npm test              # 模型自检（不需要浏览器）
npm run test:browser  # 浏览器端测试（需要本机 Edge / Chrome；可用 EDGE 环境变量指定路径）
```

其他工具：

```bash
node tools/shot.mjs artifacts/shots '<JSON 镜头列表>' --size 1440x810 --gpu   # 按状态截图
node tools/bench.mjs '[{"name":"主序星","state":{"M":1,"s":0.3}}]' --gpu       # 无刷新率上限的单帧耗时基准
```

调试接口：`window.__STELLAR__.getState()` / `setState({ M, s, speed, playing, quality, auto, immersive })`。

## 目录

```
index.html            入口页面
start.bat / start.sh  一键启动
dist/                 构建产物（可直接运行）
src/                  源码（science / render / ui / styles / utils）
tools/                构建、静态服务器、截图与性能基准工具
tests/                模型自检与浏览器端测试
docs/                 科学模型、技术架构、测试报告
artifacts/            测试与截图产物
```

