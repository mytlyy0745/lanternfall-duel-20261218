// Shared SVG leaves; null attributes stay absent so SVG inheritance is preserved.
function shape(tag,names,values){
 return '<'+tag+names.flatMap((name,i)=>values[i]==null?[]:[' '+name+'="'+values[i]+'"']).join('')+'/>';
}
export const path=(...v)=>shape('path',['d','fill','stroke','stroke-width','opacity'],v);
export const paths=rows=>rows.map(v=>path(...v)).join('');
export const circle=(...v)=>shape('circle',['cx','cy','r','fill','opacity'],v);
export const ellipse=(...v)=>shape('ellipse',['cx','cy','rx','ry','fill','opacity'],v);
export const rect=(...v)=>shape('rect',['x','y','width','height','fill','rx','opacity'],v);
export const stop=(...v)=>shape('stop',['stop-color','offset','stop-opacity'],v);
export function linear(id,stops,x2=null,y2=null,x1=null,y1=null){
 return shape('linearGradient',['id','x2','y2','x1','y1'],[id,x2,y2,x1,y1]).slice(0,-2)+'>'+stops.map(v=>stop(...v)).join('')+'</linearGradient>';
}
export function radial(id,stops){
 return '<radialGradient id="'+id+'">'+stops.map(v=>stop(...v)).join('')+'</radialGradient>';
}
// Artwork rows: tag | geometry fields | fill | stroke | width | opacity.
// Circle/ellipse/rect fields follow their SVG attribute order above; @ names
// use the scene's instance-scoped gradient palette. Empty fields stay absent.
export function draw(paint,source){
 const attributes={path:['d','fill','stroke','stroke-width','opacity','transform','fill-opacity','stroke-opacity','fill-rule','stroke-linecap','stroke-linejoin'],circle:['cx','cy','r','fill','stroke','stroke-width','opacity','transform','fill-opacity','stroke-opacity'],ellipse:['cx','cy','rx','ry','fill','stroke','stroke-width','opacity','transform','fill-opacity','stroke-opacity'],rect:['x','y','width','height','fill','rx','stroke','stroke-width','opacity','transform','fill-opacity','stroke-opacity']};
 return source.trim().split('\n').map(row=>{
  const columns=row.trim().split('|'),tag=columns[0][0]==='M'?'path':columns.shift(),fields=columns;
  return shape(tag,attributes[tag],fields.map(v=>v===''?null:v[0]==='@'?paint(v.slice(1)):v));
 }).join('');
}
// Gradient rows: kind | palette name | x2 | y2 | color,offset,opacity;... | x1 | y1.
export function gradients(id,source){
 return source.trim().split('\n').map(row=>{
  const [kind,name,x2,y2,colors,x1,y1]=row.trim().split('|');
  const stops=colors.split(';').map(s=>s.split(',').map(v=>v===''?null:v));
  return kind==='radial'?radial(id+'-'+name,stops):linear(id+'-'+name,stops,x2||null,y2||null,x1||null,y1||null);
 }).join('');
}
