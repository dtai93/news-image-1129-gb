from pathlib import Path

from PIL import Image

BUILD = Path(__file__).resolve().parent
ROOT = BUILD.parent
raw = BUILD / "raw.png"
image = Image.open(raw).convert("RGB")
assert image.size == (1024, 1024), f"unexpected render size: {image.size}"

packed = image.quantize(colors=256, method=2, dither=Image.Dither.NONE)
output = ROOT / "entry.png"
packed.save(output, format="PNG", optimize=True)
assert output.stat().st_size < 1_000_000, f"PNG too large: {output.stat().st_size}"
with Image.open(output) as check:
    assert check.size == (1024, 1024)
    assert check.format == "PNG"

preview = image.resize((300, 300), Image.Resampling.LANCZOS)
preview.save(BUILD / "at300.png", format="PNG", optimize=True)
print(f"Wrote {output} ({output.stat().st_size} bytes)")
