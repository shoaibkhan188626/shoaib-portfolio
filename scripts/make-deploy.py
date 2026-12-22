#!/usr/bin/env python3
"""Build deploy/ + portfolio-deploy.zip from out/ and the source tree.

The bundle is the full GitHub Pages repo root: exported site at the root
(index.html, _next/, photography/, .nojekyll) plus source (app/, public/,
package files, README). Duplicate photo originals are stored once: the
exported root photography/ folder is kept, public/photography/ contributes
only its README. Unused portrait duplicates (png/jpg; the site uses the
WebP) are excluded.
"""
import hashlib
import shutil
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "out"
DEPLOY = ROOT / "deploy"
ZIP = ROOT / "portfolio-deploy.zip"

EXCLUDE_EXPORT = {"shoaib-portrait.png", "shoaib.jpg"}  # unused; WebP is used


def copy_tree(src: Path, dst: Path, skip=None):
    for path in sorted(src.rglob("*")):
        rel = path.relative_to(src)
        if skip and skip(rel):
            continue
        target = dst / rel
        if path.is_dir():
            target.mkdir(parents=True, exist_ok=True)
        else:
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(path, target)


def main():
    if not (OUT / "index.html").exists():
        raise SystemExit("out/index.html missing — run `npm run build` first")
    if DEPLOY.exists():
        shutil.rmtree(DEPLOY)
    DEPLOY.mkdir()

    # Exported site at repo root (minus unused portrait duplicates).
    copy_tree(OUT, DEPLOY, skip=lambda rel: rel.name in EXCLUDE_EXPORT and len(rel.parts) == 1)

    # Source tree.
    copy_tree(ROOT / "app", DEPLOY / "app")
    copy_tree(ROOT / "scripts", DEPLOY / "scripts")
    if (ROOT / ".github").exists():
        copy_tree(ROOT / ".github", DEPLOY / ".github")
    for name in ["jsconfig.json", "next.config.mjs", "package.json",
                 "package-lock.json", "README.md"]:
        shutil.copy2(ROOT / name, DEPLOY / name)

    # public/: small assets only — photo originals already at root photography/.
    (DEPLOY / "public" / "photography").mkdir(parents=True)
    for name in ["Shoaib-Ullah-Khan-Resume.pdf", "shoaib-portrait.webp",
                 "og-image.png"]:
        shutil.copy2(ROOT / "public" / name, DEPLOY / "public" / name)
    shutil.copy2(ROOT / "public" / "photography" / "README.md",
                 DEPLOY / "public" / "photography" / "README.md")

    (DEPLOY / ".nojekyll").touch()
    (DEPLOY / ".gitignore").write_text("node_modules/\n.next/\nout/\n")

    files = sorted(p for p in DEPLOY.rglob("*") if p.is_file())
    with zipfile.ZipFile(ZIP, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for path in files:
            z.write(path, path.relative_to(DEPLOY))

    total = sum(p.stat().st_size for p in files)
    digest = hashlib.sha256(ZIP.read_bytes()).hexdigest()
    print(f"deploy/: {len(files)} files, {total / 1e6:.1f} MB uncompressed")
    print(f"portfolio-deploy.zip: {ZIP.stat().st_size / 1e6:.1f} MB "
          f"({ZIP.stat().st_size} bytes) sha256 {digest}")


if __name__ == "__main__":
    main()
