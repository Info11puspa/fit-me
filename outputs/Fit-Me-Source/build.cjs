const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const assert=require('node:assert/strict');
const root=__dirname;
const read=file=>fs.readFileSync(path.join(root,file),'utf8').replace(/^\uFEFF/,'');
const manifest=JSON.parse(read('exercises.json'));
assert.equal(new Set(manifest.map(e=>e.id)).size,manifest.length,'Exercise IDs must be unique');
assert.equal(new Set(manifest.map(e=>e.number)).size,manifest.length,'Exercise folder numbers must be unique');
const catalog=[];
const renderers=[];
for(const {folder,viewBox,sha256,...entry} of manifest){
  const file=path.resolve(root,folder,'approved.html');
  assert(file.startsWith(root+path.sep),'Exercise source must be in the source tree');
  const bytes=fs.readFileSync(file);
  assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),sha256,
    'Approved animation changed for '+entry.name);
  const sample=bytes.toString('utf8');
  const start=sample.indexOf('const radians=');
  const end=sample.indexOf('const smooth=',start);
  assert(start>=0 && end>start,'Missing animation source for '+entry.name);
  const figure=sample.slice(start,end).replace(/function athleteFrame\((\w+)\)\{\s*const female=figureChoice.value==='female';/,'function athleteFrame($1,female){');
  assert(!figure.includes('figureChoice'),'Figure selector still bound to standalone page');
  const match=sample.match(/<svg id="stage"[\s\S]*?<\/svg>/);
  assert(match,'Missing SVG stage for '+entry.name);
  const timing=sample.match(/const duration=(\d+);/);
  const phases=sample.match(/function draw\(ms\)\{\s*([\s\S]*?)\s*athlete\.innerHTML=athleteFrame\(amount\);/);
  assert(timing && phases,'Missing approved timing for '+entry.name);
  const markup=match[0].replace('id="stage" ','class="jackknife-svg" ')
    .replace(/viewBox="[^"]+"/,'viewBox="'+viewBox+'"').replace('id="athlete"','data-athlete');
  renderers.push(entry.id+':{motion:(function(){\n'+figure+
    '\nreturn athleteFrame;\n})(),phase:function(ms){const smooth=x=>x*x*x*(x*(x*6-15)+10);\n'+phases[1]+
    '\nreturn [amount,phase];},markup:'+JSON.stringify(markup)+'}');
  catalog.push({...entry,repMs:Number(timing[1])});
}
let html=read('app-template.html').replace('/*APPROVED_CATALOG*/[]',()=>JSON.stringify(catalog))
  .replace('/*APPROVED_ART*/{}',()=>'{\n'+renderers.join(',\n')+'\n}');
assert(!/base64,|correctedClips|physicalDatabase|gymGif/.test(html),'Legacy asset in final release');
new Function(html.match(/<script>([\s\S]*?)<\/script>/)[1]);
fs.writeFileSync(path.join(root,'..','Fit-Me-Final.html'),html);
console.log('Built Fit-Me-Final.html with '+catalog.length+' approved exercises');
