// SZL Receipt Constellation - data composed 2026-11-26 from MEASURED sources only:
// SZLHOLDINGS/wave-logs mesh receipts + program-state.md ledger laps. No fabricated shas, stamps, or relations. Phase-3 refresh: MCP-UNLOCK, GH RED SWEEP, OWNER READ-BACK, FRONTIER R16, R16 HARVEST-1.
window.RECEIPT_DATA = {
  "stamp": "2026-11-26 (phase 3)",
  "source": "SZLHOLDINGS/wave-logs (mesh) + ouroboros program-state ledger",
  "nodes": [
    {
      "id": "wavelogs",
      "kind": "dataset",
      "label": "wave-logs",
      "note": "SZLHOLDINGS/wave-logs dataset — estate receipt mesh"
    },
    {
      "id": "frontier54",
      "kind": "dataset",
      "label": "frontier-54-runs",
      "note": "SZLHOLDINGS/frontier-54-runs dataset — receipts-chain source of truth"
    },
    {
      "id": "p_graphv3",
      "kind": "publish",
      "sha": "b8758f247e075b3e70aea5609d0eac20f1865e2f",
      "when": "2026-11-26T02:41:26Z",
      "label": "publish_receipt (card-graph-v3+W64)",
      "note": "wave-logs: mesh/2026-11-26/ouroboros/card-graph-v3/publish_receipt.json — published LAST"
    },
    {
      "id": "a_summary",
      "kind": "artifact",
      "sha": "956c81c5d972",
      "label": "summary.json",
      "note": "card-graph-v3 lap summary: 39 public repos rendered, F1-F4 fixed, W64 21+15"
    },
    {
      "id": "a_render",
      "kind": "artifact",
      "sha": "bb15a5bc5411",
      "label": "render_report.json",
      "note": "39 repos, per-asset commit shas (org-leaderboard/org-context/mesh-receipts)"
    },
    {
      "id": "a_w64p1",
      "kind": "artifact",
      "sha": "16bc4c1234da",
      "label": "w64_pass1_report.json",
      "note": "21 base_model adds VERIFIED"
    },
    {
      "id": "a_w64p2",
      "kind": "artifact",
      "sha": "9f0a58952fea",
      "label": "w64_pass2_report.json",
      "note": "15 pipeline_tag adds VERIFIED, 42 skip-tagged, 13 honest skips"
    },
    {
      "id": "a_fixlog",
      "kind": "artifact",
      "sha": "9e35e95378fc",
      "label": "fix_patch_log.txt",
      "note": "PATCHED_AND_COMPILES — dynamic spacing + overflow guard in restyle_mesh_svg"
    },
    {
      "id": "a_census",
      "kind": "artifact",
      "sha": "c557fed893cf",
      "label": "census_receipt.json",
      "note": "MEASURED census: 57 models / 176 datasets / 79 spaces"
    },
    {
      "id": "lap_graphv3",
      "kind": "lap",
      "label": "CARD-GRAPH-V3",
      "when": "2026-11-26",
      "note": "owner directive: graph overlap fixed (692/698→616/625), dark glass, stale 413→57, per-repo hues"
    },
    {
      "id": "lap_w64",
      "kind": "lap",
      "label": "W64 residuals",
      "when": "2026-11-26",
      "note": "armed YAML push spec — closed this lap via pass1+pass2"
    },
    {
      "id": "lap_w66",
      "kind": "lap",
      "label": "W66 rail census",
      "when": "2026-11-26",
      "note": "re-measured card truth during rail wedge; sibling tagging stalled since 01:29Z disclosed"
    },
    {
      "id": "lap_w65",
      "kind": "lap",
      "label": "W65 rail recheck",
      "when": "2026-11-26",
      "note": "rail wedge 60+ min; estate converged; sibling wave closing residuals live"
    },
    {
      "id": "lap_w45ag",
      "kind": "lap",
      "label": "W45AG weaver adoption",
      "when": "2026-11-25/26",
      "note": "receipts 2/2 on wave-logs mesh/2026-11-25/ouroboros/w45ag-weaver-adoption/"
    },
    {
      "id": "lap_w45af",
      "kind": "lap",
      "label": "W45AF deletion forensics",
      "when": "2026-11-26",
      "note": "models 57 / datasets 176 never deleted; bring-back: 2 adapters only"
    },
    {
      "id": "lap_dtx9",
      "kind": "lap",
      "label": "DTX9 KHIPU-R4",
      "when": "2026-11-26",
      "note": "salad-best-khipu-r4 root-caused: PEFT_ADAPTER pin; SUPERSEDE_NOT_RETRAIN_PARKED"
    },
    {
      "id": "lap_w28t9",
      "kind": "lap",
      "label": "W28T9 card wave (sibling)",
      "when": "2026-11-26T00:45Z",
      "note": "sibling lane refreshed cards; tagged -r1 family YAML between my passes — idempotency held"
    },
    {
      "id": "rc_w45af_f",
      "kind": "artifact",
      "sha": "1b7da500 (oid)",
      "label": "deletion_forensics.json",
      "note": "wave-logs: mesh/2026-11-25/ouroboros/w45af-model-deletion-forensics/ — 4219 bytes"
    },
    {
      "id": "rc_w45af_p",
      "kind": "publish",
      "sha": "a9c9fbca (oid)",
      "label": "w45af publish_receipt.json",
      "note": "published LAST per doctrine"
    },
    {
      "id": "rc_w45ag_m",
      "kind": "artifact",
      "sha": "8dc25d19 (sha256 pfx)",
      "label": "w45ag manifest 5772B",
      "note": "device-rebuilt byte-identical, fail-closed assert, scan-clean"
    },
    {
      "id": "space_rc",
      "kind": "space",
      "sha": "f3d760db9f",
      "label": "szl-receipts-chain (deployed rev)",
      "note": "2D chain explorer, live on cpu-basic; sources frontier-54-runs"
    },
    {
      "id": "space_3d",
      "kind": "space",
      "sha": "1dacca23 (head)",
      "label": "szl-receipt-constellation (3D, docker)",
      "note": "THIS SPACE. Built this session, converted static->docker after estate subdomain root-cause; LIVE HTTP 200 LEN 1105 at szlholdings-szl-receipt-constellation.hf.space"
    },
    {
      "id": "p_3d",
      "kind": "publish",
      "sha": "5bf13ba8",
      "when": "2026-11-26T02:46Z",
      "label": "publish_receipt (3D space)",
      "note": "wave-logs receipt-constellation-3d publish receipt LAST"
    },
    {
      "id": "rc_addendum",
      "kind": "publish",
      "sha": "45f50384",
      "label": "verification_addendum.json",
      "note": "subdomain cross-check OLD 200 vs NEW 404 same vantage; RUNNING + resolve 200; honest provisioning-lag verdict, later superseded by root-cause"
    },
    {
      "id": "lic_census",
      "kind": "artifact",
      "sha": "a019b8a9",
      "label": "license_census.json",
      "note": "176 datasets measured: 144 apache-2.0, 19 concrete MIT/CC, 5 documented other, 8 bare owner-intent (fail-closed, zero invented); publish 5abac952"
    },
    {
      "id": "rc_subfix",
      "kind": "publish",
      "sha": "1b2042e1",
      "label": "subdomain_fix_and_estate_census.json",
      "note": "static->docker fix MEASURED 200; estate census 14/14 statics 404 vs 51/51 dockers 200; CMD exec-form bug caught from run logs"
    },
    {
      "id": "rc_bulk",
      "kind": "publish",
      "sha": "f2b58dec",
      "label": "13_space_bulk_liveness_receipt.json",
      "note": "13/13 converted spaces MEASURED 200 LIVE with distinct content lengths"
    },
    {
      "id": "rc_fleet",
      "kind": "publish",
      "sha": "6a6869c9",
      "label": "71_model_census_receipt.json",
      "note": "auth sweep 71 models: 70 apache + 1 deliberate other, 0 unlicensed; anonymous cardData vantage artifact disclosed"
    },
    {
      "id": "lap_liccensus",
      "kind": "lap",
      "label": "DATASET-LICENSE-CENSUS",
      "when": "2026-11-26T02:5-03:0Z",
      "note": "standing 32 unresolved closed by measurement; zero license mutations; 8 bare owner-gated"
    },
    {
      "id": "lap_subfix",
      "kind": "lap",
      "label": "SUBDOMAIN ROOT-CAUSE + FIX",
      "when": "2026-11-26T03:1-03:3Z",
      "note": "probes: restart refused, re-commit stayed 404, paths 404, authed 404; conversion proven; CMD quote bug caught and fixed"
    },
    {
      "id": "lap_bulkcv",
      "kind": "lap",
      "label": "ESTATE BULK CONVERSION 13",
      "when": "2026-11-26T03:4-03:5Z",
      "note": "owner green-light; 13/13 live measured; estate dead-static 14 -> 0"
    },
    {
      "id": "lap_fleet",
      "kind": "lap",
      "label": "FLEET CENSUS 71",
      "when": "2026-11-26T03:5-04:1Z",
      "note": "audit-only; fleet license green; szl-kernels measured non-transformer, tag not invented"
    },
    {
      "id": "rc_mcpgreen",
      "kind": "publish",
      "sha": "c3ca4a01",
      "label": "mcp-unlock receipt",
      "note": "wave-logs mesh/2026-11-26/ouroboros/mcp-unlock/ - public vantage green: /healthz chain_verified, /pubkey PEM, /server-card 9114B; device-local 4001 + VM dark = owner transport"
    },
    {
      "id": "rc_sweep",
      "kind": "publish",
      "sha": "a3ac187a",
      "label": "deadman_adjudication_receipt.json",
      "note": "GH red sweep: pentagi build green (sibling gating fix); dead-man adjudicated to HF credential plane; 80/80 estate Spaces RUNNING"
    },
    {
      "id": "rc_readback",
      "kind": "publish",
      "sha": "4df7b8e",
      "label": "owner-readback receipt",
      "note": "MCP public vantage green persists; 7/7 SLO surfaces HTTP 200; one-fabric 12 failures root-caused to sibling churn + HF live-API count drift, not seat-executable"
    },
    {
      "id": "rc_r16",
      "kind": "publish",
      "sha": "8987de38",
      "label": "frontier-r16 receipt",
      "note": "100-model YAML audit: 42 untagged all lack config.json, 0 tags fail-closed; r16 real-data LoRA runner fired on w33i 24/24 roster, runner sha accce680e2e27c91ce2b287359153a27165f0dc452b9bdd344347942abebe6bf"
    },
    {
      "id": "rc_h1",
      "kind": "publish",
      "sha": "c3353fd5",
      "label": "r16-harvest1 receipt",
      "note": "KHIPU-R2 first harvest: real-data loss 14.08 to 6.08 (min 6.05), wall 250.6s, adapter 134.7MB on volume"
    },
    {
      "id": "lap_mcpgreen",
      "kind": "lap",
      "label": "MCP-UNLOCK",
      "when": "2026-11-26",
      "note": "outside-lane revival: cloudflared relaunched, 4/4 connectors Registered quic; root cause SSH health deadline; Massed rig VM 64.247.196.131 dark - owner power/restore carries 4001 transport"
    },
    {
      "id": "lap_sweep",
      "kind": "lap",
      "label": "GH RED SWEEP + DEAD-MAN ADJUDICATION",
      "when": "2026-11-26T05:2-05:4Z",
      "note": "both fresh reds fail-closed root-caused to OWNER credential planes: PyPI publish creds (2FA/API key) + HF_ORG_TOKEN-class; estate runtime adjudicated HEALTHY 80/80 RUNNING"
    },
    {
      "id": "lap_readback",
      "kind": "lap",
      "label": "OWNER READ-BACK",
      "when": "2026-11-26",
      "note": "7/7 SLO surfaces 200; counsel SEV1 recovered; one-fabric alignment failure disclosed with sibling re-pin expected; measured, not hand-waved"
    },
    {
      "id": "lap_r16",
      "kind": "lap",
      "label": "FRONTIER R16",
      "when": "2026-11-26T05:4-06:1Z",
      "note": "owner push-the-frontier tap: YAML truth 0 invented tags; r16 LoRA fleet (torch 2.15.0+cu132 env reinstall verified) fired 24/24 real-data on khipu-scholars-sft-v2 (byte-exact public MIT 254 rows); in-flight 8/24 done 0 fail at 06:13Z"
    },
    {
      "id": "lap_h1",
      "kind": "lap",
      "label": "R16 HARVEST-1",
      "when": "2026-11-26T06:Z",
      "note": "first r16 harvest: KHIPU-R2 real-data 14.08 to 6.08; receipt livestream model_receipt.json on volume"
    }
  ],
  "edges": [
    {
      "from": "p_graphv3",
      "to": "a_summary",
      "kind": "validates"
    },
    {
      "from": "p_graphv3",
      "to": "a_render",
      "kind": "validates"
    },
    {
      "from": "p_graphv3",
      "to": "a_w64p1",
      "kind": "validates"
    },
    {
      "from": "p_graphv3",
      "to": "a_w64p2",
      "kind": "validates"
    },
    {
      "from": "p_graphv3",
      "to": "a_fixlog",
      "kind": "validates"
    },
    {
      "from": "p_graphv3",
      "to": "a_census",
      "kind": "validates"
    },
    {
      "from": "a_summary",
      "to": "lap_graphv3",
      "kind": "summarizes"
    },
    {
      "from": "lap_graphv3",
      "to": "p_graphv3",
      "kind": "produced"
    },
    {
      "from": "lap_graphv3",
      "to": "wavelogs",
      "kind": "published-to"
    },
    {
      "from": "lap_w64",
      "to": "a_w64p1",
      "kind": "spec-for"
    },
    {
      "from": "a_w64p2",
      "to": "a_w64p1",
      "kind": "supersedes"
    },
    {
      "from": "lap_w66",
      "to": "lap_w64",
      "kind": "re-measured"
    },
    {
      "from": "lap_w65",
      "to": "lap_w64",
      "kind": "re-measured"
    },
    {
      "from": "lap_graphv3",
      "to": "lap_w64",
      "kind": "closed-residuals-of"
    },
    {
      "from": "lap_w45af",
      "to": "rc_w45af_f",
      "kind": "produced"
    },
    {
      "from": "rc_w45af_p",
      "to": "rc_w45af_f",
      "kind": "validates"
    },
    {
      "from": "lap_w45af",
      "to": "wavelogs",
      "kind": "published-to"
    },
    {
      "from": "lap_w45ag",
      "to": "rc_w45ag_m",
      "kind": "produced"
    },
    {
      "from": "lap_w45ag",
      "to": "wavelogs",
      "kind": "published-to"
    },
    {
      "from": "frontier54",
      "to": "space_rc",
      "kind": "sources"
    },
    {
      "from": "lap_dtx9",
      "to": "lap_w45af",
      "kind": "doctrine-shared (salad-bench-triage)"
    },
    {
      "from": "lap_w28t9",
      "to": "lap_graphv3",
      "kind": "concurrent (assets preserved, no stomps)"
    },
    {
      "from": "p_3d",
      "to": "space_3d",
      "kind": "deployed"
    },
    {
      "from": "lap_liccensus",
      "to": "lic_census",
      "kind": "produced"
    },
    {
      "from": "lap_subfix",
      "to": "rc_addendum",
      "kind": "measured-first"
    },
    {
      "from": "rc_subfix",
      "to": "rc_addendum",
      "kind": "supersedes"
    },
    {
      "from": "lap_subfix",
      "to": "rc_subfix",
      "kind": "produced"
    },
    {
      "from": "lap_subfix",
      "to": "space_3d",
      "kind": "fixed-subdomain-of"
    },
    {
      "from": "lap_bulkcv",
      "to": "lap_subfix",
      "kind": "scales-recipe"
    },
    {
      "from": "lap_bulkcv",
      "to": "rc_bulk",
      "kind": "produced"
    },
    {
      "from": "rc_bulk",
      "to": "lap_bulkcv",
      "kind": "validates"
    },
    {
      "from": "lap_fleet",
      "to": "rc_fleet",
      "kind": "produced"
    },
    {
      "from": "space_3d",
      "to": "wavelogs",
      "kind": "cites-receipts-of"
    },
    {
      "from": "lap_fleet",
      "to": "space_3d",
      "kind": "refreshed-data (this commit)"
    },
    {
      "from": "lap_bulkcv",
      "to": "wavelogs",
      "kind": "published-to"
    },
    {
      "from": "lap_mcpgreen",
      "to": "rc_mcpgreen",
      "kind": "produced"
    },
    {
      "from": "rc_mcpgreen",
      "to": "wavelogs",
      "kind": "published-to"
    },
    {
      "from": "lap_sweep",
      "to": "rc_sweep",
      "kind": "produced"
    },
    {
      "from": "rc_sweep",
      "to": "wavelogs",
      "kind": "published-to"
    },
    {
      "from": "lap_sweep",
      "to": "lap_mcpgreen",
      "kind": "re-measured (public vantage persists)"
    },
    {
      "from": "lap_sweep",
      "to": "space_3d",
      "kind": "adjudicated-spaces-healthy (80/80 RUNNING)"
    },
    {
      "from": "lap_readback",
      "to": "rc_readback",
      "kind": "produced"
    },
    {
      "from": "rc_readback",
      "to": "wavelogs",
      "kind": "published-to"
    },
    {
      "from": "lap_readback",
      "to": "lap_sweep",
      "kind": "re-measured"
    },
    {
      "from": "lap_r16",
      "to": "rc_r16",
      "kind": "produced"
    },
    {
      "from": "rc_r16",
      "to": "wavelogs",
      "kind": "published-to"
    },
    {
      "from": "lap_r16",
      "to": "lap_readback",
      "kind": "follows"
    },
    {
      "from": "lap_h1",
      "to": "rc_h1",
      "kind": "produced"
    },
    {
      "from": "rc_h1",
      "to": "wavelogs",
      "kind": "published-to"
    },
    {
      "from": "lap_h1",
      "to": "lap_r16",
      "kind": "harvests"
    }
  ]
};
