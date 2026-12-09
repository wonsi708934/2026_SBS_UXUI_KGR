import fs from 'node:fs';import zlib from 'node:zlib';
globalThis.DOMMatrix=class{constructor(){this.a=this.d=1;this.b=this.c=this.e=this.f=0;}};
const pdfjs=await import('file:///C:/Users/user/AppData/Local/Temp/print-pdfjs/package/legacy/build/pdf.mjs');
const root='3기획안/2디자인 분석/2027트렌드조사_팀원/인쇄디자인_이미지';
const doc=await pdfjs.getDocument({data:new Uint8Array(fs.readFileSync(root+'/원문/pdf.pdf')),isOffscreenCanvasSupported:false,isImageDecoderSupported:false,useSystemFonts:true,disableFontFace:true}).promise;
console.log('Pages',doc.numPages);
let n=0;const assets=[];
function crc32(b){let c=0xffffffff;for(const x of b){c^=x;for(let k=0;k<8;k++)c=(c>>>1)^((c&1)?0xedb88320:0);}return (c^0xffffffff)>>>0;}
function chunk(type,data){const t=Buffer.from(type),b=Buffer.alloc(data.length+12);b.writeUInt32BE(data.length);t.copy(b,4);data.copy(b,8);b.writeUInt32BE(crc32(Buffer.concat([t,data])),data.length+8);return b;}
function png(im){const channels=im.kind===3?4:im.kind===2?3:1;const rows=[];for(let y=0;y<im.height;y++)rows.push(Buffer.from([0]),Buffer.from(im.data.subarray(y*im.width*channels,(y+1)*im.width*channels)));const ih=Buffer.alloc(13);ih.writeUInt32BE(im.width);ih.writeUInt32BE(im.height,4);ih[8]=8;ih[9]=channels===4?6:channels===3?2:0;return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('IDAT',zlib.deflateSync(Buffer.concat(rows))),chunk('IEND',Buffer.alloc(0))]);}
for(let i=1;i<=doc.numPages;i++){
 const page=await doc.getPage(i);const ops=await page.getOperatorList();
 for(let j=0;j<ops.fnArray.length;j++){if(ops.fnArray[j]!==pdfjs.OPS.paintImageXObject)continue;const id=ops.argsArray[j][0];let im;try{im=await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('timeout')),1000);page.objs.get(id,v=>{clearTimeout(timer);resolve(v);});});}catch{continue;}if(!im?.data||im.width<100||im.height<100)continue;
 const filename=`pdf-p${i}-${++n}.png`;fs.writeFileSync(root+'/'+filename,png(im));assets.push({page:i,filename,width:im.width,height:im.height,kind:im.kind});
 }
}
fs.writeFileSync(root+'/pdf-images.json',JSON.stringify(assets,null,2));console.log('PDF image count',assets.length);
