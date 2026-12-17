"""Create a clean, reproducible HTML5 ZIP for browser playtesting."""
from pathlib import Path
import zipfile, sys
root=Path(__file__).resolve().parents[1]
target=Path(sys.argv[1]).expanduser().resolve()
target.parent.mkdir(parents=True,exist_ok=True)
entry=['index.html','privacy.html','app.js','art.js','catalog.js','life.js','story.js','town.js','adulthood.js','observatory.js','sound.js','style.css','observatory.css','walks.css','walks.js','companions.js']
assets=sorted(p for p in (root/'assets').glob('*') if p.is_file() and p.name not in {'heroine-detail.webp','heroine-wardrobe.webp'})
with zipfile.ZipFile(target,'w',compression=zipfile.ZIP_DEFLATED) as z:
 for p in [root/n for n in entry]+assets:
  a=zipfile.ZipInfo(p.relative_to(root).as_posix(),(2026,12,17,0,0,0))
  a.compress_type=zipfile.ZIP_DEFLATED
  z.writestr(a,p.read_bytes())
with zipfile.ZipFile(target) as z: assert z.testzip() is None and 'index.html' in z.namelist()
print(target,target.stat().st_size)
