"""Build Flisk Sans from Akt (SIL Open Font License 1.1).

  uv run --with fonttools==4.60.1 --with brotli==1.1.0 fonts/flisk-sans/build.py Akt.ttf

Then run build_code.py, which adds the code face and the missing signs to flisk-sans.css.

Flisk Sans keeps every Akt outline. Two things change: the name, and which
drawing answers to which weight. WEIGHTS maps a CSS font-weight to the Akt
weight that is drawn, so `font-weight: 400` shows Akt's light 300.
"""
import hashlib
import pathlib
import sys

from fontTools import subset
from fontTools.otlLib.builder import buildStatTable
from fontTools.ttLib import TTFont

SOURCE_SHA256 = "3da5013ec56bf5a83cccd1d5601b89fa58a6cda5b3fd0e5f8d18ee3690272c05"
SOURCE_URL = "https://raw.githubusercontent.com/google/fonts/7aced4cfd9e9f5741d1fd6f497e8273fa5ea2321/ofl/akt/Akt%5Bwght%5D.ttf"
NAME = "Flisk Sans"
VERSION = "1.001"
WEIGHTS = {100: 100, 200: 160, 300: 220, 400: 300, 500: 400, 600: 500, 700: 620, 800: 750, 900: 900}
NAMES = {100: "Thin", 200: "ExtraLight", 300: "Light", 400: "Regular", 500: "Medium", 600: "SemiBold", 700: "Bold", 800: "ExtraBold", 900: "Black"}
# The same ranges Google Fonts uses, so a page downloads only the scripts it shows.
RANGES = {
    "latin": "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2199,U+2212,U+2215,U+2713,U+2717,U+FEFF,U+FFFD",
    "latin-ext": "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF",
    "cyrillic": "U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116",
    "cyrillic-ext": "U+0460-052F,U+1C80-1C8A,U+20B4,U+2DE0-2DFF,U+A640-A69F,U+FE2E-FE2F",
    "greek": "U+0370-0377,U+037A-037F,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03FF",
    "vietnamese": "U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB",
}


def normalize(value, low, default, high):
    if value < default:
        return (value - default) / (default - low)
    return (value - default) / (high - default) if value > default else 0.0


def interpolate(points, x):
    keys = sorted(points)
    for a, b in zip(keys, keys[1:]):
        if a <= x <= b:
            return points[a] + (points[b] - points[a]) * (x - a) / (b - a)
    raise ValueError(x)


def remap_weights(font):
    axis = next(a for a in font["fvar"].axes if a.axisTag == "wght")
    low, default, high = axis.minValue, axis.defaultValue, axis.maxValue
    old = {-1.0: -1.0, 0.0: 0.0, 1.0: 1.0}
    if "avar" in font:
        old = dict(font["avar"].segments["wght"]) or old
    else:
        from fontTools.ttLib import newTable
        font["avar"] = newTable("avar")
        font["avar"].segments = {a.axisTag: {-1.0: -1.0, 0.0: 0.0, 1.0: 1.0} for a in font["fvar"].axes}
    to_css = {akt: css for css, akt in WEIGHTS.items()}
    new_default = interpolate(to_css, default)
    # Every bend of the old map and of WEIGHTS becomes a point of the new map.
    akt = set(WEIGHTS.values()) | {default}
    for n in old:
        akt.add(default + n * ((default - low) if n < 0 else (high - default)))
    axis.minValue, axis.defaultValue, axis.maxValue = min(WEIGHTS), new_default, max(WEIGHTS)
    segments = {}
    for value in akt:
        css = interpolate(to_css, value)
        segments[round(normalize(css, axis.minValue, new_default, axis.maxValue), 6)] = round(interpolate(old, normalize(value, low, default, high)), 6)
    segments.update({-1.0: -1.0, 0.0: 0.0, 1.0: 1.0})
    font["avar"].segments["wght"] = dict(sorted(segments.items()))
    font["OS/2"].usWeightClass = round(new_default)
    # Akt's STAT names the old scale, so it is written again. It must be there: WebKit takes a variable font without STAT for Apple's old
    # format, where a weight is about 1.0 and not 400, and draws every weight as the thinnest one (docs/adr/0006).
    buildStatTable(font, [{"tag": "wght", "name": "Weight", "ordering": 0, "values": [
        {"value": css, "name": name, "flags": 2 if css == 400 else 0} for css, name in NAMES.items()]}], elidedFallbackName="Regular")


def rename(font):
    ps = NAME.replace(" ", "")
    table = font["name"]
    for record in list(table.names):
        text = record.toUnicode()
        if record.nameID in (0, 13, 14):  # copyright and licence stay as they are
            continue
        if record.nameID in (7, 8, 9, 11, 12):  # trademark, maker, designer and their sites
            table.removeNames(nameID=record.nameID)
        elif record.nameID == 5:
            record.string = f"Version {VERSION}; based on Akt"
        elif record.nameID == 3:
            record.string = f"{VERSION};{ps}"
        elif "Akt" in text:
            record.string = text.replace("Akt", ps if record.nameID in (6, 25) else NAME)
    table.setName("Based on Akt by the Akt Project Authors, https://github.com/dimgrenev/akt. Renamed, with the weight scale moved. Not made or endorsed by them.", 10, 3, 1, 0x409)


def main(source):
    data = pathlib.Path(source).read_bytes()
    digest = hashlib.sha256(data).hexdigest()
    if digest != SOURCE_SHA256:
        sys.exit(f"Akt.ttf is not the reviewed file: {digest}. Get it from {SOURCE_URL}")
    out = pathlib.Path(__file__).parent
    css = ["/* GENERATED by build.py. Flisk Sans, based on Akt. SIL Open Font License 1.1, see OFL.txt. */"]
    for script, ranges in RANGES.items():
        font = TTFont(source, recalcTimestamp=False)
        remap_weights(font)
        rename(font)
        options = subset.Options(layout_features=["*"], name_IDs=["*"], name_languages=["*"], notdef_outline=True, flavor="woff2")
        cutter = subset.Subsetter(options)
        cutter.populate(unicodes=subset.parse_unicodes(ranges.replace("U+", "")))
        cutter.subset(font)
        font.flavor = "woff2"
        file = f"flisk-sans-{script}.woff2"
        font.save(out / file)
        css.append(f"@font-face {{\n  font-family: '{NAME}';\n  font-style: normal;\n  font-weight: {min(WEIGHTS)} {max(WEIGHTS)};\n  font-display: swap;\n  src: url({file}) format('woff2');\n  unicode-range: {ranges.replace(',', ', ')};\n}}")
        print(file, (out / file).stat().st_size)
    (out / "flisk-sans.css").write_text("\n".join(css) + "\n")


if __name__ == "__main__":
    main(sys.argv[1])
