"""Build the code face and the missing signs that the one Flisk stylesheet carries (docs/adr/0003).

  uv run --with fonttools==4.60.1 --with brotli==1.1.0 fonts/flisk-sans/build_code.py <folder with the sources below>

The sources are not stored here. Get each from its address; a file with another checksum is refused.
"""
import hashlib
import pathlib
import re
import sys

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

from build import RANGES

GOOGLE = "https://raw.githubusercontent.com/google/fonts/7aced4cfd9e9f5741d1fd6f497e8273fa5ea2321/ofl/"
SOURCES = {
    # fonts/variable/JetBrainsMono[wght].ttf inside the zip
    "JetBrainsMono.ttf": ("662a196d58f1183bf2d77428b6d5283fe3f45161ab021bea4036bc98e5cac016", "https://github.com/JetBrains/JetBrainsMono/releases/download/v2.304/JetBrainsMono-2.304.zip"),
    "NotoSansMono.ttf": ("2cb2adb378a8f574213e23df697050b83c54c27df465a2015552740b2769a081", GOOGLE + "notosansmono/NotoSansMono%5Bwdth,wght%5D.ttf"),
    "NotoSansSymbols.ttf": ("f7e7e04b4a24b6c78893d50cbfd2b2f6cae49617ab047bfef668d252adb128f7", GOOGLE + "notosanssymbols/NotoSansSymbols%5Bwght%5D.ttf"),
    "NotoSansSymbols2.ttf": ("7d5fb73b7ca67a6798101741f5d280a3d016a56a197afcd4199dbb57b4b82a21", GOOGLE + "notosanssymbols2/NotoSansSymbols2-Regular.ttf"),
    "NotoSansMath.ttf": ("3f495fe933c06786e4d5f6d86b8ee70b6753a68ee3b9d87528726de0f6e2c47d", GOOGLE + "notosansmath/NotoSansMath-Regular.ttf"),
}
# The signs no other source here has, and where each comes from.
EXTRA = {"info": ("NotoSansMono.ttf", "U+2139"), "search": ("NotoSansSymbols.ttf", "U+2315"), "reload": ("NotoSansMath.ttf", "U+21BA"), "check": ("NotoSansSymbols2.ttf", "U+2714")}
# Arrows, maths, technical signs, box lines, shapes and dingbats: everything JetBrains Mono has there.
FILL = "U+2190-21FF,U+2200-22FF,U+2300-23FF,U+2500-25FF,U+2600-27BF"
FEATURES = ["calt", "ccmp", "frac", "locl"]


def cut(font, ranges, path, features=FEATURES):
    options = subset.Options(layout_features=features, name_IDs=["*"], notdef_outline=True, flavor="woff2", recalc_timestamp=False)
    cutter = subset.Subsetter(options)
    cutter.populate(unicodes=subset.parse_unicodes(ranges.replace("U+", "")))
    cutter.subset(font)
    font.flavor = "woff2"
    font.save(path)
    print(path.name, path.stat().st_size)


def face(family, weight, file, ranges):
    return f"@font-face {{\n  font-family: '{family}';\n  font-style: normal;\n  font-weight: {weight};\n  font-display: swap;\n  src: url({file}) format('woff2');\n  unicode-range: {ranges.replace(',', ', ')};\n}}"


def main(folder):
    folder = pathlib.Path(folder)
    out = pathlib.Path(__file__).parent
    for name, (digest, url) in SOURCES.items():
        actual = hashlib.sha256((folder / name).read_bytes()).hexdigest()
        if actual != digest:
            sys.exit(f"{name} is not the reviewed file: {actual}. Get it from {url}")
    mono = folder / "JetBrainsMono.ttf"

    for script, ranges in RANGES.items():
        cut(TTFont(mono, recalcTimestamp=False), ranges, out / f"flisk-code-{script}.woff2")
    cut(TTFont(mono, recalcTimestamp=False), FILL, out / "flisk-fill.woff2")

    for sign, (name, code) in EXTRA.items():
        font = TTFont(folder / name, recalcTimestamp=False)
        if "fvar" in font:
            font = instantiateVariableFont(font, {axis.axisTag: axis.defaultValue for axis in font["fvar"].axes})
        cut(font, code, out / f"flisk-extra-{sign}.woff2", features=[])

    # Order matters: where ranges overlap, the face declared later wins, so the fill comes before the face it fills.
    text = (out / "flisk-sans.css").read_text()
    head, faces = text.split("\n", 1)
    faces = "\n".join(re.findall(r"@font-face \{[^}]*flisk-sans-[^}]*\}", faces))
    css = [head]
    css += [face("Flisk Sans", "100 900", "flisk-fill.woff2", FILL), faces]
    css += [face("Flisk Sans", "100 900", f"flisk-extra-{sign}.woff2", code) for sign, (_, code) in EXTRA.items()]
    css += [face("JetBrains Mono", "100 800", "flisk-fill.woff2", FILL)]
    css += [face("JetBrains Mono", "100 800", f"flisk-code-{script}.woff2", ranges) for script, ranges in RANGES.items()]
    css += [face("JetBrains Mono", "100 800", f"flisk-extra-{sign}.woff2", code) for sign, (_, code) in EXTRA.items()]
    (out / "flisk-sans.css").write_text("\n".join(css) + "\n")


if __name__ == "__main__":
    main(sys.argv[1])
