# sosu-preview

On-demand osu! beatmap preview module for [sosu!](https://github.com/Adivise/sosu), based on [FukutoTojido/beatmap-viewer-web](https://github.com/FukutoTojido/beatmap-viewer-web).

## Features

- PixiJS v8 WebGL/WebGPU beatmap renderer (osu!standard & osu!mania)
- Built-in **YUGEN** (default), **Argon**, and **Default** skins + `.osk` drag-and-drop
- Full beatmap hitsounds, storyboard, and background video support
- Automatic local beatmap loading via `sosu!` local preview server (`/api/beatmap`, `/beatmap/*`)

## Build

```bash
npm install
npm run build
```

## Release

Push a version tag (e.g. `v1.0.0`) to trigger `.github/workflows/release.yml`, which builds `dist/` and publishes `sosu-preview.zip` + `manifest.json` to GitHub Releases.

