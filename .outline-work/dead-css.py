import re,json
from pathlib import Path
from html.parser import HTMLParser
exec(Path('.outline-work/cascade.py').read_text().split('p.write_text(')[0])
class Node:
 def __init__(self,tag,attrs,parent):
  self.tag=tag;self.attrs=dict(attrs);self.classes=set(self.attrs.get('class','').split());self.parent=parent;self.children=[]
  if parent:parent.children.append(self)
class Tree(HTMLParser):
 def __init__(self,html):
  super().__init__();self.nodes=[];self.root=Node('html',[],None);self.current=Node('body',[],self.root);self.nodes=[self.root,self.current];self.feed(html)
 def handle_starttag(self,tag,attrs):
  n=Node(tag,attrs,self.current);self.nodes.append(n)
  if tag not in ['br','hr','input','img','meta','link']:self.current=n
 def handle_endtag(self,tag):
  n=self.current
  while n and n.tag!=tag:n=n.parent
  if n and n.parent:self.current=n.parent
nodes=[]
for p in Path('.outline-work').glob('capture-*.json'):
 for h in set(json.loads(p.read_text())):nodes.extend(Tree(h).nodes)
classes=set().union(*(n.classes for n in nodes))
source=''.join(p.read_text() for p in Path('game/src').glob('*.js'))
dynamic=r':(?:hover|active|focus-visible|focus-within|has)\b|\.(?:is-selected|selected|chosen|ready|playable|unplayable|targetable|resonant|spent|warded|hurt|lit|preview|on|charged|refill|low-health|lethal-board|hero-target|replace|new-card|locked|no-plays|expanded|intent-lethal|illegal-toast|visible|lantern-dim)\b'
def parts(sel):
 sel=re.sub(r'\s*([>+~])\s*',r' \1 ',sel)
 return sel.split()
def simple(n,t):
 if ':root' in t:
  if n.tag!='html':return False
  t=t.replace(':root','')
 for notclass in re.findall(r':not\(\.([\w-]+)\)',t):
  if notclass in n.classes:return False
 t=re.sub(r':not\([^)]*\)','',t)
 for kind,expr in re.findall(r':(nth-child|nth-of-type)\(([^)]*)\)',t):
  if not n.parent:return False
  siblings=[x for x in n.parent.children if kind=='nth-child' or x.tag==n.tag];idx=siblings.index(n)+1
  if expr.isdigit() and idx!=int(expr):return False
  if expr.startswith('n+') and idx<int(expr[2:]):return False
 if ':first-child' in t and (not n.parent or n.parent.children[0]!=n):return False
 t=re.sub(r':(?:nth-child|nth-of-type)\([^)]*\)|:first-child','',t)
 if ':' in t or '[' in t:raise ValueError(t)
 for c in re.findall(r'\.([\w-]+)',t):
  if c not in n.classes:return False
 for i in re.findall(r'#([\w-]+)',t):
  if n.attrs.get('id')!=i:return False
 tag=re.match(r'^[\w-]+',t)
 return not tag or tag[0].lower()==n.tag
def match(n,ps):
 if not simple(n,ps[-1]):return False
 if len(ps)==1:return True
 if ps[-2]=='>':return bool(n.parent and match(n.parent,ps[:-2]))
 if ps[-2] in ['+','~']:
  if not n.parent:return False
  sib=n.parent.children[:n.parent.children.index(n)]
  return any(match(x,ps[:-2]) for x in (sib[-1:] if ps[-2]=='+' else sib))
 a=n.parent
 while a:
  if match(a,ps[:-1]):return True
  a=a.parent
 return False
def specificity(sel):
 return (len(re.findall(r'#[\w-]+',sel)),len(re.findall(r'\.[\w-]+|:(?!before\b|after\b|not\b)[\w-]+|\[',sel)),len(re.findall(r'(?:^|[ >+~])([a-z][\w-]*)',sel))+len(re.findall(r':(?:before|after)\b',sel)))
rules=parse(Path('game/style.css').read_text());decls=[];winners={};protected=set();records=[];selector_nodes={}
for order,(h,b) in enumerate(rules):
 if h.startswith('@'):records.append((h,b,None));continue
 ds=[d.strip() for d in b.split(';') if ':' in d];ids=list(range(len(decls),len(decls)+len(ds)));decls.extend(ds);records.append((h,b,ids))
 for sel in h.split(','):
  original_selector=sel;pseudo='before' if ':before' in sel else 'after' if ':after' in sel else '';sel=re.sub(r':(?:before|after)\b','',sel)
  cs=re.findall(r'\.([\w-]+)',sel)
  if re.search(dynamic,sel) or any(c not in classes and c in source for c in cs):protected.update(ids);continue
  ps=parts(sel);spec=specificity(sel)
  candidates=nodes
  lastclasses=re.findall(r'\.([\w-]+)',re.sub(r':not\([^)]*\)','',ps[-1]))
  if lastclasses:candidates=[n for n in nodes if all(c in n.classes for c in lastclasses)]
  try:matches=[n for n in candidates if match(n,ps)]
  except ValueError:protected.update(ids);continue
  selector_nodes[original_selector]=frozenset((id(n),pseudo) for n in matches)
  for node in matches:
   for idx in ids:
    prop,val=decls[idx].split(':',1);important='!important' in val;rank=(important,spec,order,idx)
    for leaf in sh.get(prop,[prop]):
     key=(id(node),pseudo,leaf)
     if key not in winners or rank>winners[key][0]:winners[key]=(rank,idx)
live=protected|{v[1] for v in winners.values()};out=[];removed=[]
for h,b,ids in records:
 if ids is None:out.append(h+'{'+b+'}');continue
 kept=[decls[i] for i in ids if i in live]
 gone=[decls[i] for i in ids if i not in live]
 if gone:removed.append(h+'{'+(';'.join(gone))+'}')
 if kept:out.append(h+'{'+(';'.join(kept))+'}')
Path('.outline-work/style.candidate.css').write_text('\n'.join(out)+'\n');Path('.outline-work/dead-report.css').write_text('\n'.join(removed))
print('Candidate',len(Path('game/style.css').read_bytes()),'->',Path('.outline-work/style.candidate.css').stat().st_size,'removed',len(decls)-len(live),'declarations')
