#!/usr/bin/env python3
"""Build a source download and a ZIP with the cPanel seismoradio/ layout."""
from argparse import ArgumentParser
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

ROOT=Path(__file__).resolve().parents[1]
parser=ArgumentParser(description=__doc__)
parser.add_argument("out",type=Path)
parser.add_argument("--baseline",type=Path,help="Previous cPanel ZIP for a changed-files-only upgrade")
args=parser.parse_args()
OUT=args.out.resolve()
OUT.mkdir(parents=True,exist_ok=True)
SOURCE=ROOT/"docs/SEISMORADIO-source.zip"
SKIP={"__pycache__","node_modules",".git"}
paths=sorted(path for path in ROOT.rglob("*") if path.is_file()
             and not SKIP.intersection(path.relative_to(ROOT).parts)
             and path not in (SOURCE, ROOT/"tests/mobile-preview.html", ROOT/"api/latest.json")
             and path.name not in {".env", ".netrc"} and not path.name.startswith(".env.")
             and path.suffix not in (".pyc",".tmp",".pem",".key") and path.name!=".collector.lock")
with ZipFile(SOURCE,"w",compression=ZIP_DEFLATED,compresslevel=7) as bundle:
    for source in paths:
        relative=source.relative_to(ROOT)
        generated=(relative.parts[:2]==("assets","bank") and relative.suffix==".mp3") or (
            relative.parent==Path("assets") and relative.suffix in {".webp",".png",".ico"})
        if not generated:
            bundle.write(source,relative)
target=OUT/"SEISMORADIO-v1.0.0-cPanel.zip"
with ZipFile(target,"w",compression=ZIP_DEFLATED,compresslevel=7) as bundle:
    for source in [*paths,SOURCE]:
        bundle.write(source,Path("seismoradio")/source.relative_to(ROOT))
    bundle.writestr("seismoradio/api/latest.json",'{"records":[],"connected":{},"collected":0}\n')
with ZipFile(target) as bundle:
    assert not bundle.testzip()
    assert {"seismoradio/index.html","seismoradio/en/index.html","seismoradio/.htaccess","seismoradio/docs/SEISMORADIO-source.zip"}.issubset(bundle.namelist())
    print(target,target.stat().st_size,len(bundle.namelist()))


if args.baseline:
    upgrade=OUT/"SEISMORADIO-v1.0.0-cPanel-upgrade.zip"
    with ZipFile(args.baseline) as baseline, ZipFile(target) as current:
        old=set(baseline.namelist())
        assert "seismoradio/index.html" in old
        with ZipFile(upgrade,"w",compression=ZIP_DEFLATED,compresslevel=7) as bundle:
            for name in current.namelist():
                if name=="seismoradio/api/latest.json":
                    continue
                data=current.read(name)
                if name not in old or data!=baseline.read(name):
                    bundle.writestr(name,data)
    with ZipFile(upgrade) as bundle:
        assert not bundle.testzip()
        print(upgrade,upgrade.stat().st_size,len(bundle.namelist()))
