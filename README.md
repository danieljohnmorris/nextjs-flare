# Next.js Flare

A rim-lit N glyph with volumetric scattering: a 48-step ray walk jittered by blue noise over a separable Gaussian blur chain, breathing autonomously until the pointer takes over. WebGPU with [vgpu](https://vgpu.sh/).

Source: adapted from the official `nextjs-flare` example (revision `8ca322aa`) in [vercel-labs/vgpu](https://github.com/vercel-labs/vgpu), MIT licensed. The React example wrapper was replaced with a vanilla entry point and an esbuild bundle.

Live: https://nextjs-flare.danieljohnmorris.com

## Build

```bash
npm install
npm run build   # bundles src/ into dist/ (index.js + index.html)
```

## Deploy

Multi-stage Dockerfile: node builds with esbuild, nginx serves `dist/`. Deployed on Dokploy as `nextjs-flare.danieljohnmorris.com`.
