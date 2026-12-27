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
short_description: Explore a dated snapshot of 42 receipt graph nodes
tags:
  - szl
  - receipts
---

<!-- SZL-ESTATE-CARD:v2:START -->
<p align="center"><a href="https://a-11-oy.com/"><img src="https://huggingface.co/spaces/SZLHOLDINGS/README/resolve/main/assets/estate-banner-v2.svg" alt="SZL Holdings — governed, receipted, verifiable" width="100%"></a></p>

**Control before action. Evidence after.**

[Product](https://a-11-oy.com) · [Proof](https://a11oy.net) · [GitHub](https://github.com/szl-holdings) · [HF org](https://huggingface.co/SZLHOLDINGS)
<!-- SZL-ESTATE-CARD:v2:END -->

# Receipt Constellation

[Open the 3D graph](https://huggingface.co/spaces/SZLHOLDINGS/szl-receipt-constellation) · [View the source](https://github.com/szl-holdings/szl-receipt-constellation)

Explore 42 nodes in the **November 26, 2026 snapshot**. Each node represents a published artifact, dataset, Space, report or recorded step. Edges show how those records relate. Drag to rotate, scroll to zoom and select a node to read its snapshot note.

The layout is embedded in [data.js](https://github.com/szl-holdings/szl-receipt-constellation/blob/main/data.js). The source report cites [SZLHOLDINGS/wave-logs](https://huggingface.co/datasets/SZLHOLDINGS/wave-logs) at `mesh/2026-11-26/ouroboros/card-graph-v3/` and the Ouroboros program ledger. Public access to that dataset may be restricted. The viewer does not independently verify the report's claims.

## Scope and data boundary

This non-clinical viewer is not for clinical use. It displays the bundled graph and public status files. It accepts no private uploads, credentials or patient records. The 3D library loads from the public unpkg CDN. When that dependency is unavailable, JavaScript renders the bundled list.

## Limitations

- **Graph counts** describe the embedded snapshot. They cannot establish the size of the current estate.
- **Receipt feed** shows `UNKNOWN` because this Space has no mapping to a current receipt count. A feed failure leaves the graph available.
- **Hub listings** are reported inventory. A listing alone cannot establish execution, measurement or verification.

The scrollable list preserves access to the node labels. The interactive 3D layout requires WebGL.

![Historical receipt graph artwork from November 26, 2026](https://huggingface.co/spaces/SZLHOLDINGS/szl-receipt-constellation/resolve/main/holo/banner.svg)

## Check the release

The Docker Space serves static files through nginx. The [source revision](https://szlholdings-szl-receipt-constellation.hf.space/api/source-revision) identifies the published GitHub commit. The [health endpoint](https://szlholdings-szl-receipt-constellation.hf.space/healthz) checks the server. Neither endpoint verifies model output, receipt signatures or the age of the graph.

From the source checkout, run the offline fallback checks with Node.js.

```sh
node --test tests/receipt-fallback.test.cjs
```

The exact-source publisher generates `.szl-source-revision` for the image. Keep that file out of source control.

## Governance provenance

The [source history](https://github.com/szl-holdings/szl-receipt-constellation/commits/main/) preserves the original mirror notes and subsequent changes. The December 8, 2026 wiring record cites `SZLHOLDINGS/wave-logs` at `mesh/2026-12-08/ouroboros/github-wiring-lap/`. It describes that import only.
