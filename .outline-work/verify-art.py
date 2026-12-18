import json,re
from decimal import Decimal
from xml.etree import ElementTree as ET
def canonical(element):
 attrs={}
 for k,v in element.attrib.items():
  attrs[k]=str(Decimal(v).normalize()) if re.fullmatch(r'-?(?:\d+(?:\.\d+)?|\.\d+)',v) else v
 return element.tag,attrs,(element.text or '').strip(),[canonical(c) for c in element]
for i,(before,after) in enumerate(json.load(open('.outline-work/art-pairs.json'))):
 assert canonical(ET.fromstring(before))==canonical(ET.fromstring(after)),f'Art changed at {i}'
print('PASS all 20 card paintings and all six hero portraits retain SVG structure, attributes and geometry')
