"""Package tracked files or reproduce a release from its included checksum list."""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess
import zipfile

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("output", type=Path)
parser.add_argument("--files", type=Path, help="reviewed list of repository paths, one per line")
args = parser.parse_args()
manifest = root / "SHA256SUMS"
if args.files:
    names = args.files.read_text().splitlines()
elif manifest.is_file():
    names = [row.split("  ", 1)[1] for row in manifest.read_text().splitlines()]
else:
    names = subprocess.check_output(["git", "ls-files", "-z"], cwd=root).decode().split("\0")[:-1]

def write(archive, name, contents):
    info = zipfile.ZipInfo(name, (1980, 1, 1, 0, 0, 0))
    info.create_system = 3
    info.external_attr = 0o100644 << 16
    archive.writestr(info, contents, compress_type=zipfile.ZIP_DEFLATED, compresslevel=9)

if not {"package.json", "game/study/index.html", "game/worker.js"}.issubset(names):
    raise ValueError("Incomplete file list. Review untracked release files first.")
if len(names) != len(set(names)):
    raise ValueError("Duplicate paths")
hashes = []
with zipfile.ZipFile(args.output, "x") as archive:
    for name in sorted(names):
        path = root / name
        if (not path.is_file() or path.is_symlink() or not path.resolve().is_relative_to(root)
                or Path(name).is_absolute() or ".." in Path(name).parts
                or set(Path(name).parts) & {".git", "node_modules", ".env"} or name == "SHA256SUMS"):
            raise ValueError(name)
        contents = path.read_bytes()
        hashes.append(hashlib.sha256(contents).hexdigest() + "  " + name + "\n")
        write(archive, name, contents)
    write(archive, "SHA256SUMS", "".join(hashes).encode())
print(json.loads((root / "package.json").read_text())["version"], len(names), "source files")
print(hashlib.sha256(args.output.read_bytes()).hexdigest(), args.output)
