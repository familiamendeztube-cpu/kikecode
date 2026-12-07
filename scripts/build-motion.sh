#!/bin/sh
set -eu
npm install --prefix tmp/ksbuild --no-audit --no-fund --ignore-scripts --legacy-peer-deps esbuild@0.25.12 sucrase@3.35.0 fflate@0.8.2 react@19.3.0 react-dom@19.3.0 three@0.186.0 gsap@3.15.0 lenis@1.3.26 matter-js@0.20.0
cp scripts/motion-viewer.js tmp/ksbuild/viewer.js
node tmp/ksbuild/node_modules/esbuild/bin/esbuild tmp/ksbuild/viewer.js --bundle --minify --platform=browser --target=es2022 --outfile=public/motion-player-v3.js
