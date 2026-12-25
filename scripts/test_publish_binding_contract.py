"""Publish-binding contract tests for the constellation Space.

Pure stdlib, network-free, no HF calls: proves the nginx binding routes,
the Dockerfile COPY set, the never-committed binding file, and the
caller workflow inputs stay exactly as the central publisher requires.
"""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[1]

_CONF = (ROOT / "default.conf").read_text(encoding="utf-8")
_DOCKERFILE = (ROOT / "Dockerfile").read_text(encoding="utf-8")
_WORKFLOW = (ROOT / ".github" / "workflows" / "publish-hf-space.yml").read_text(encoding="utf-8")


def test_source_revision_route_is_raw_text_and_fail_closed():
    block = re.search(r"location = /api/source-revision \{[^}]*\}", _CONF)
    assert block, "missing /api/source-revision route"
    assert "default_type text/plain" in block.group(0)
    assert "try_files /.szl-source-revision =503" in block.group(0)


def test_build_info_route_returns_503_until_real_producer_exists():
    block = re.search(r"location = /api/build-info \{[^}]*\}", _CONF)
    assert block, "missing /api/build-info route"
    assert "return 503" in block.group(0)
    assert "try_files" not in block.group(0), "placeholder must not be served as identity"


def test_placeholder_payload_is_committed_but_not_copied():
    assert (ROOT / "szl-build-info.json").is_file(), "producer target placeholder must stay committed"
    payload = (ROOT / "szl-build-info.json").read_text(encoding="utf-8")
    assert '"status": "UNAVAILABLE"' in payload, "placeholder must be honest"
    assert ".szl-source-revision" in _DOCKERFILE, "generated binding file must be COPY-covered"
    assert "szl-build-info.json" not in _DOCKERFILE, "placeholder must not be served"


def test_binding_file_is_never_committed():
    assert not (ROOT / ".szl-source-revision").exists(), "publisher rejects an existing target"
    tracked = (ROOT / ".git" / "index").read_bytes() if (ROOT / ".git" / "index").is_file() else b""
    assert b".szl-source-revision" not in tracked


def test_dockerfile_mirrors_live_space_shape():
    assert _DOCKERFILE.startswith("FROM nginx:alpine")
    assert "EXPOSE 7860" in _DOCKERFILE
    assert 'CMD ["nginx", "-g", "daemon off;"]' in _DOCKERFILE
    assert "index.html" in _DOCKERFILE and "app.js" in _DOCKERFILE


def test_caller_workflow_binding_and_guards():
    uses = re.search(r"^\s*uses: (\S+)$", _WORKFLOW, re.MULTILINE)
    assert uses, "publisher uses declaration required"
    assert uses.group(1).startswith(
        "szl-holdings/.github/.github/workflows/reusable-hf-deploy-constellation.yml@"
    ), "constellation must invoke its dedicated publisher, not A11oy's"
    assert re.fullmatch(
        r"szl-holdings/.github/.github/workflows/reusable-hf-deploy-constellation.yml@[0-9a-f]{40}",
        uses.group(1),
    ), "publisher must be pinned to one exact full commit SHA"
    assert "hf-repo: SZLHOLDINGS/szl-receipt-constellation" in _WORKFLOW
    assert "require-default-branch-tip: true" in _WORKFLOW
    assert "runtime-identity: false" in _WORKFLOW
    assert "source-revision-file: .szl-source-revision" in _WORKFLOW
    smoke = re.search(r"smoke-paths: '(\[[^\]]*\])'", _WORKFLOW)
    assert smoke, "smoke paths required"
    assert "/api/build-info" not in smoke.group(1), "503 route must not be a smoke path"
    for p in ('"/"', '"/healthz"', '"/api/source-revision"'):
        assert p in smoke.group(1)
