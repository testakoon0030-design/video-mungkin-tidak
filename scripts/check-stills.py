#!/usr/bin/env python3
"""Fail when a rendered still is blank (for example a transparent WebGL canvas).

Usage: python scripts/check-stills.py out/stills
"""
from pathlib import Path
import sys

from PIL import Image, ImageStat


def main() -> None:
    folder = Path(sys.argv[1] if len(sys.argv) > 1 else "out/stills")
    files = sorted(folder.glob("*.jpg")) + sorted(folder.glob("*.jpeg"))
    if not files:
        raise SystemExit(f"No JPEG stills found in {folder}")

    bad: list[str] = []
    for path in files:
        with Image.open(path) as image:
            image = image.convert("RGB")
            stddev = max(ImageStat.Stat(image).stddev)
            colors = image.getcolors(maxcolors=1_000_000)
            color_count = len(colors) if colors is not None else 1_000_000
        print(
            f"{path.name}: {image.width}x{image.height}, "
            f"stddev={stddev:.2f}, colors={color_count}"
        )
        if stddev < 1.0 or color_count < 10:
            bad.append(path.name)

    if bad:
        raise SystemExit("Blank/empty stills: " + ", ".join(bad))


if __name__ == "__main__":
    main()
