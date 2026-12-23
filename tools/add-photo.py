#!/usr/bin/env python3
"""Prepare a photo for the blog: turn it upright, shrink it, and remove hidden data (GPS location, phone details).

Usage: python3 tools/add-photo.py <photo> <name>      ->  assets/img/blog/<name>.jpg
Needs Pillow (pip install pillow); iPhone .heic files also need pillow-heif.
"""
import pathlib
import re
import sys

from PIL import Image, ImageOps

if len(sys.argv) != 3 or not re.fullmatch(r"[a-z0-9-]+", sys.argv[2]):
    sys.exit(__doc__)
try:
    from pillow_heif import register_heif_opener
    register_heif_opener()
except ImportError:
    pass

out = pathlib.Path(__file__).resolve().parent.parent / "assets/img/blog" / (sys.argv[2] + ".jpg")
if out.exists():
    sys.exit(f"{out} already exists; choose another name")

photo = ImageOps.exif_transpose(Image.open(sys.argv[1])).convert("RGB")
photo.thumbnail((1600, 1600))
clean = Image.new("RGB", photo.size)   # fresh image: no metadata carried over
clean.paste(photo)
out.parent.mkdir(parents=True, exist_ok=True)
clean.save(out, quality=82, optimize=True, progressive=True)
print(f"{out}  {clean.width}x{clean.height}  {out.stat().st_size // 1024} KB")
