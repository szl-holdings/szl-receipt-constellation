# szl-receipt-constellation (GitHub backing repo: WIRED)

Operational GitHub-side source mirror of the Hugging Face Space [SZLHOLDINGS/szl-receipt-constellation](https://huggingface.co/spaces/SZLHOLDINGS/szl-receipt-constellation), wired by the estate wiring lap on 2026-12-08. This repo carries the Space frontend, backend and Dockerfile so the app builds and runs from GitHub, aligned with the live Space.

## Run it

- ```bash
docker build -t szl-receipt-constellation . && docker run -p 7860:7860 szl-receipt-constellation
```
- Live instance: https://huggingface.co/spaces/SZLHOLDINGS/szl-receipt-constellation

## Alignment facts

- Text files mirrored from the Space tree: 14
- Skipped (binary or >256KB): Dockerfile, default.conf. Binaries remain on the Space; nothing was fabricated to fill them.
- Alignment receipt: SZLHOLDINGS/wave-logs mesh/2026-12-08/ouroboros/github-wiring-lap/

## Original backing README (verbatim, preserved)

> # szl-receipt-constellation
> Backing repo for HF Space SZLHOLDINGS/szl-receipt-constellation (szl-holdings estate alignment, LAP133 fire)

## Space card (from the Space README)

---
title: SZL Receipt Constellation (3D)
emoji: 🌌
colorFrom: indigo
colorTo: purple
sdk: docker
app_port: 7860
app_file: index.html
pinned: false
license: apache-2.0
short_description: 3D receipt-chain graph in WebGL, all nodes MEASURED
tags:
  - szl
  - receipts
  - threejs
  - webgl
  - 3d
---

<!-- SZL-ESTATE-CARD:v2:START -->
<p align="center"><a href="https://a-11-oy.com/"><img src="https://huggingface.co/spaces/SZLHOLDINGS/README/resolve/main/assets/estate-banner-v2.svg" alt="SZL Holdings — governed, receipted, verifiable" width="100%"></a></p>

**Control before action. Evidence after.**

[Product](https://a-11-oy.com) · [Proof](https://a11oy.net) · [GitHub](https://github.com/szl-holdings) · [HF org](https://huggingface.co/SZLHOLDINGS)
<!-- SZL-ESTATE-CARD:v2:END -->

# SZL Receipt Constellation — the estate's receipt chain in 3D
<!-- HOLO3D:v1 -->
## SZL Holo-Stats 3D

![SZL Holo-Stats 3D](assets/holo_stats_3d.svg)

*Live hub metrics, isometric holo render, geometrically non-overlapping, 2026-11-26T23:35Z. Receipts: SZLHOLDINGS/wave-logs mesh/2026-11-26/ouroboros/holo3d-cards/*

<p align="center"><img src="https://huggingface.co/spaces/SZLHOLDINGS/szl-receipt-constellation/resolve/main/holo/banner.svg" alt="SZL Holo Banner"></p>


WebGL (three.js) explorer over the estate receipt mesh: nodes are MEASURED
receipts (publish receipts, reports, laps, datasets) with their real SHAs and
stamps; edges are ledger relations (validates / produced / supersedes /
re-measured / published-to). Drag rotates, scroll zooms, click opens the raw
node JSON.

**Source of truth:** [SZLHOLDINGS/wave-logs](https://huggingface.co/datasets/SZLHOLDINGS/wave-logs)
mesh/2026-11-26/ouroboros/card-graph-v3/ + the ouroboros program-state ledger.

- Static SDK: no build step, no server, first paint is the card itself.
- No-JS fallback: receipts remain listed in this README order; nothing hidden.
- Honesty gates verbatim: every node MEASURED, no modeled metrics.


## Governance provenance

Governed asset of the SZLHOLDINGS estate (szl governance program, measured-truth doctrine); provenance receipts are published under github.com/szl-holdings governance repositories.
