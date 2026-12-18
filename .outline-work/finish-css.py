from pathlib import Path
import re
exec(Path('.outline-work/cascade.py').read_text().split('p.write_text(')[0])
p=Path('game/style.css');rules=parse(p.read_text());out=[]
for h,b in rules:
 if h.startswith('@'):out.append((h,b));continue
 # Keep functional feature selectors; discard class names no code emits.
 source=''.join(p.read_text() for p in Path('game/src').glob('*.js'))
 stale={'distant-lantern','resonance-track','resonance-heading','resonance-suit','deck-icon','session-tally','complete','draw-flight'}
 sels=[sel for sel in h.split(',') if not set(re.findall(r'\.([\w-]+)',sel))&stale]
 if not sels:continue
 out.append((','.join(sels),b))
# Identical adjacent bodies share one selector list, preserving cascade position.
merged=[]
for h,b in out:
 if merged and not h.startswith('@') and not merged[-1][0].startswith('@') and b==merged[-1][1]:merged[-1]=(merged[-1][0]+','+h,b)
 else:merged.append((h,b))
p.write_text('/* Final festival presentation. One rule per line; scene overrides follow base styles. */\n'+'\n'.join(h+'{'+b+'}' for h,b in merged)+'\n')
print('CSS final',p.stat().st_size)
