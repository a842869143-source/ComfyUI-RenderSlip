"""Build the runtime-only GitHub release and verify its exact layout."""
from hashlib import sha256
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo
import json
import re

root = Path(__file__).resolve().parents[1]
version = json.loads((root / "package.json").read_text("utf-8"))["version"]
manifest = (root / "pyproject.toml").read_text("utf-8")
bundle = (root / "web/renderslip.js").read_text("utf-8")
if f'version = "{version}"' not in manifest or f"v{version} | MIT" not in bundle:
    raise ValueError("Version mismatch. Rebuild before packaging.")
if not re.fullmatch(r"[0-9]+\.[0-9]+\.[0-9]+", version):
    raise ValueError("Expected a stable version")

name = "ComfyUI-RenderSlip"
out = root / "release"
out.mkdir(exist_ok=True)
target = out / (name + ".zip")
sources = {
    "LICENSE": "LICENSE",
    "NOTICE": "NOTICE",
    "README.md": "docs/quickstart.md",
    "__init__.py": "__init__.py",
    "pyproject.toml": "pyproject.toml",
    "web/renderslip.js": "web/renderslip.js",
}
entries = {name + "/" + dest: (root / source).read_bytes() for dest, source in sources.items()}
with ZipFile(target, "w") as archive:
    for filename, data in sorted(entries.items()):
        info = ZipInfo(filename, (2026, 1, 1, 0, 0, 0))
        info.create_system = 3
        info.external_attr = 0o100644 << 16
        archive.writestr(info, data, compress_type=ZIP_DEFLATED, compresslevel=9)
with ZipFile(target) as check:
    if check.testzip() or sorted(check.namelist()) != sorted(entries):
        raise ValueError("Unexpected ZIP contents")
    for filename, data in entries.items():
        if check.read(filename) != data:
            raise ValueError("Archive differs from the source")
digest = sha256(target.read_bytes()).hexdigest()
(out / "SHA256SUMS.txt").write_bytes(f"{digest}  {target.name}\n".encode("ascii"))
print(f"{name} v{version}   {target.stat().st_size:,} bytes   {digest}")
