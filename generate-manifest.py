#!/usr/bin/env python3
"""Scan public/assets/models (and optional D:/legends za assests/models) and emit public/models/manifest.json."""
import json
from pathlib import Path

MODELS_DIR = Path("public/assets/models")
ZA_MODELS_DIR = Path(r"D:\legends za assests\models")
OUT_FILE = Path("public/models/manifest.json")

manifest = {}

# Index full Legends Z-A library first (served lazily via /za-models/ in dev)
if ZA_MODELS_DIR.exists():
    for p in sorted(ZA_MODELS_DIR.glob("*.glb")):
        key = p.stem.lower().replace(" ", "_")
        manifest[key] = f"./za-models/{p.name}"

# Local project overrides in public/assets/models take precedence
if MODELS_DIR.exists():
    for p in sorted(MODELS_DIR.rglob("*")):
        if p.suffix.lower() in (".glb", ".gltf"):
            key = p.stem.lower().replace(" ", "_")
            rel_url = "./" + p.relative_to("public").as_posix()
            manifest[key] = rel_url

OUT_FILE.parent.mkdir(parents=True, exist_ok=True)
OUT_FILE.write_text(json.dumps(manifest, indent=2), encoding="utf-8")
print(f"Indexed {len(manifest)} models -> {OUT_FILE}")
