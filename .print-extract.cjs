const fs=require('fs'),path=require('path');
const root='3기획안/2디자인 분석/2027트렌드조사_팀원/인쇄디자인_이미지';
const decode=s=>s.replace(/&amp;/g,'&').replace(/&#(?:0?39|x27);/g,"'").replace(/&quot;/g,'"');
const results=[];
for(const f of fs.readdirSync(root+'/원문')){
 const html=fs.readFileSync(root+'/원문/'+f,'utf8'); const name=f.replace('.html',''); const imgs=[];
 for(const m of html.matchAll(/<img\b[^>]*>/gi)){
  const attrs={}; for(const a of m[0].matchAll(/([\w:-]+)\s*=\s*["']([^"']*)["']/g))attrs[a[1]]=decode(a[2]);
  let src=attrs['data-src']||attrs.src||''; if(src.startsWith('//'))src='https:'+src;
  if(!src||src.startsWith('data:'))continue;
  imgs.push({url:src,alt:attrs.alt||'',class:attrs.class||'',srcset:attrs['data-srcset']||attrs.srcset||''});
 }
 results.push({name,title:(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)||[])[1],size:html.length,imgs});
}
fs.writeFileSync(root+'/candidates.json',JSON.stringify(results,null,2));
for(const r of results) console.log(JSON.stringify({name:r.name,title:r.title,size:r.size,count:r.imgs.length,imgs:r.imgs.slice(0,30).map(x=>({url:x.url.slice(0,200),alt:x.alt,class:x.class}))}));
