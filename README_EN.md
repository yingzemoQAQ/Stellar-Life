# STELLAR LIFE

[中文](README.md) · [4K showcase](https://github.com/yingzemoQAQ/Stellar-Life/releases) · [Project test report](docs/TEST_REPORT.md)

![Black hole and accretion disk](screenshots/c4_bh.png)

Explore how initial mass shapes the life of a star. Follow a collapsing cloud, inspect the stellar surface, and compare evolutionary tracks on a Hertzsprung–Russell diagram.

## Try it

Download and extract the repository. Open `index.html` in a WebGL2 browser. The compiled application is included. The interface is in Chinese.

Choose 20 solar masses and drag the timeline to the supernova stage. Press **B** to compare tracks, **Space** to pause or resume, and **F** to hide the interface. Drag to orbit and scroll to zoom.

The educational model approximates isolated stars of 0.1–100 solar masses at solar metallicity. Time and apparent radii are compressed. See the [model notes](docs/SCIENCE.md) for assumptions.

## Development

With Node.js 18 or later, run `npm ci`, then `npm run build` and `npm start`. Run `npm test` for the model checks.

Application by MiniMax M4. The two-minute film was captured from the application and edited by Codex. See [music credits](MUSIC_CREDITS.txt) and [third-party licenses](licenses/).
