const fs=require('fs'); const root='3기획안/2디자인 분석/2027트렌드조사_팀원/인쇄디자인_이미지';const a=require('./'+root+'/candidates.json');
for(const name of ['exat','envato']){let r=a.find(r=>r.name===name); console.log(name);console.log([...new Map(r.imgs.map((i,n)=>[i.url,{n,url:i.url,alt:i.alt}])).values()].filter(i=>name==='exat'||/wp-image/.test(r.imgs[i.n].class)));}
for(const name of ['fedrigoni','canva']){const s=fs.readFileSync(root+'/원문/'+name+'.html','utf8');console.log(name,[...new Set(s.match(/https[^\s"'<>]+\.(?:jpg|jpeg|png|webp)/gi))].slice(0,40));}
