const fs=require('fs'); const root='3기획안/2디자인 분석/2027트렌드조사_팀원/인쇄디자인_이미지';const a=JSON.parse(fs.readFileSync(root+'/manifest.json'));
const excluded=new Set([55,62,64,65,69,70,71,72,73,74,75,76,77,80,81,83,84,85,86,88,89,90,95,105,106,107,109,110,112,113,114,117,118,119,168,175,176]);
function size(b){if(b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WEBP'){
const type=b.toString('ascii',12,16);if(type==='VP8X')return [b.readUIntLE(24,3)+1,b.readUIntLE(27,3)+1];
if(type==='VP8 ')return [b.readUInt16LE(26)&16383,b.readUInt16LE(28)&16383];
if(type==='VP8L'){const v=b.readUInt32LE(21);return [(v&16383)+1,((v>>>14)&16383)+1];}}
return null;}
const dims=JSON.parse(fs.readFileSync(root+'/dimensions.json','utf8').replace(/^\uFEFF/,''));
for(const item of a){item.selected=!excluded.has(item.id);item.reason=item.selected?'인쇄물·인쇄 제작 과정':'웹 화면·일반 인물/공간 사진·서체 단독·직물/가죽 제품';const d=dims.find(x=>x.id===item.id);const b=fs.readFileSync(root+'/'+item.filename);const sz=d?[d.width,d.height]:size(b);if(!sz)throw new Error('No dimensions '+item.filename);item.width=sz[0];item.height=sz[1];item.bytes=b.length;item.contentType=b.toString('ascii',8,12)==='WEBP'?'image/webp':b[0]===137?'image/png':'image/jpeg';}
fs.writeFileSync(root+'/manifest.json',JSON.stringify(a,null,2));fs.writeFileSync('.print-selected.json',JSON.stringify(a.filter(x=>x.selected),null,2));console.log('Selected',a.filter(x=>x.selected).length,'of',a.length);console.log('Max bytes',Math.max(...a.map(x=>x.bytes)));
