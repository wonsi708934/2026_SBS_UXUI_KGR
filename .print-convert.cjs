const fs=require('fs');const {createCanvas,loadImage}=require('C:/Users/user/AppData/Local/Temp/print-image-tools/node_modules/@napi-rs/canvas');
const root='3기획안/2디자인 분석/2027트렌드조사_팀원/인쇄디자인_이미지';
(async()=>{
const manifest=JSON.parse(fs.readFileSync(root+'/manifest.json'));const ids=[158,159,160,161,162,163,190];
for(const id of ids){const a=manifest.find(x=>x.id===id);const img=await loadImage(root+'/'+a.filename);const scale=Math.min(1,2000/Math.max(img.width,img.height));const c=createCanvas(Math.round(img.width*scale),Math.round(img.height*scale));const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);const filename=a.filename.replace(/\.webp$/,'.jpg');fs.writeFileSync(root+'/'+filename,c.toBuffer('image/jpeg',90));a.convertedFilename=filename;console.log(filename,c.width,c.height);}
const crops=[{name:'pdf-p3-print-blendz-cup',file:'pdf-p3-3.png',rect:[1029/1836,279/2376,312/1836,300/2376]},{name:'pdf-p3-print-blendz-wrap',file:'pdf-p3-3.png',rect:[1029/1836,600/2376,312/1836,194/2376]},{name:'pdf-p7-print-luxury',file:'pdf-p7-7.png',rect:[997/1836,279/2376,623/1836,620/2376]}];
for(const a of crops){const im=await loadImage(root+'/'+a.file);const [x,y,w,h]=a.rect.map((n,i)=>n*(i%2?im.height:im.width));const c=createCanvas(Math.round(w),Math.round(h));c.getContext('2d').drawImage(im,x,y,w,h,0,0,c.width,c.height);a.filename=a.name+'.jpg';a.width=c.width;a.height=c.height;fs.writeFileSync(root+'/'+a.filename,c.toBuffer('image/jpeg',95));}
fs.writeFileSync(root+'/manifest.json',JSON.stringify(manifest,null,2));fs.writeFileSync(root+'/pdf-print-crops.json',JSON.stringify(crops,null,2));
})();
