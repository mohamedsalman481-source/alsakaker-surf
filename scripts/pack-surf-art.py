#!/usr/bin/env python3
"""Crop/scale/pack existing transparent ImageGen sources; never paint or recolor.

Usage: python scripts/pack-surf-art.py --sources sources.json
The JSON maps hero-layla, hero-layali, props and hero-styles to PNG paths.
Finished atlases are already bundled; this script is optional reproduction tooling.
"""
from PIL import Image
from pathlib import Path
import argparse,json
parser=argparse.ArgumentParser();parser.add_argument('--sources',required=True);args=parser.parse_args()
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'assets';OUT.mkdir(parents=True,exist_ok=True)
sources=json.loads(Path(args.sources).read_text())
layouts={'hero-layla':(3,2,512),'hero-layali':(3,2,512),'props':(4,2,256),'hero-styles':(2,2,512)}
manifest={}
for name,(cols,rows,cell) in layouts.items():
 im=Image.open(sources[name]).convert('RGBA');W,H=im.size
 pieces=[im.crop((round(c*W/cols),round(r*H/rows),round((c+1)*W/cols),round((r+1)*H/rows))) for r in range(rows) for c in range(cols)]
 boxes=[p.getchannel('A').point(lambda a:255 if a>70 else 0).getbbox() for p in pieces]
 if any(b is None for b in boxes):raise ValueError(name+' empty frame')
 hero=name.startswith('hero')
 scale=min((cell-32)/max(b[2]-b[0] for b in boxes),(cell-32)/max(b[3]-b[1] for b in boxes)) if hero else None
 out=Image.new('RGBA',(cols*cell,rows*cell));frames=[]
 for i,(p,b) in enumerate(zip(pieces,boxes)):
  cut=p.crop(b);sc=scale if scale else min((cell-28)/cut.width,(cell-28)/cut.height)
  cut=cut.resize((round(cut.width*sc),round(cut.height*sc)),Image.Resampling.LANCZOS)
  dx=round(cell/2+(b[0]-p.width/2)*sc) if hero else (cell-cut.width)//2
  anchor=490 if hero else cell-14;dy=anchor-cut.height
  dx=max(8,min(cell-8-cut.width,dx));dy=max(8,min(cell-8-cut.height,dy))
  out.alpha_composite(cut,((i%cols)*cell+dx,(i//cols)*cell+dy))
  frames.append({'x':i%cols*cell,'y':i//cols*cell,'w':cell,'h':cell,'anchorX':cell/2,'anchorY':anchor})
 target=OUT/(name+'.webp');temp=OUT/(name+'.webp.next');out.save(temp,format='WEBP',quality=91,method=6,alpha_quality=100);temp.replace(target)
 manifest[name]={'src':'assets/'+name+'.webp','cols':cols,'rows':rows,'cellWidth':cell,'cellHeight':cell,'frames':frames}
meta=OUT/'surf-art.json';temp=meta.with_suffix('.json.next');temp.write_text(json.dumps(manifest,separators=(',',':')));temp.replace(meta)
