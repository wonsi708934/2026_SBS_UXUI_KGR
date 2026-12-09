const fs=require('fs'),path=require('path'); const root='3기획안/2디자인 분석/2027트렌드조사_팀원/인쇄디자인_이미지'; const candidates=JSON.parse(fs.readFileSync(root+'/candidates.json'));
const names={western:'Western Skies',graphcore:'Graphcore — The Companio',overlooked:'Pentagram Papers 45 — Overlooked',liberty:'Liberty',martens:'Karel Martens × Pentagram × Liberty',cocoa:'Know Cocoa',gala:'Storefront Gala 2026',hudson:'Pentagram Papers 52 — The Hudson Transparencies',fedrigoni:'Vlassak Verhulst Portfolio Book',opera:'Opernhaus Zürich Spielplan 2026',loco:'LÔCÔ Art Market',natoora:'Natoora',kinfolk:'Kinfolk',blaze:'Blaze Type — Type Trends 2027',envato:'Envato — 인쇄 사례'};
const pages={western:'https://www.pentagram.com/work/western-skies',graphcore:'https://www.pentagram.com/work/graphcore-the-companio',overlooked:'https://www.pentagram.com/work/pentagram-papers-45-overlooked',liberty:'https://www.pentagram.com/work/liberty',martens:'https://www.pentagram.com/work/karel-martens-x-pentagram-x-liberty/story',cocoa:'https://www.pentagram.com/work/know-cocoa/story',gala:'https://www.pentagram.com/work/storefront-gala-2026',hudson:'https://www.pentagram.com/work/pentagram-papers-52-the-hudson-transparencies',fedrigoni:'https://fedrigonitopaward.com/project/buroform-vlassak-verhulst-portfolio-book/?context=shortlist',opera:'https://fontsinuse.com/uses/79886/opernhaus-zuerich-spielplan-2026',loco:'https://m-n.associates/work/loco/',natoora:'https://www.justified.studio/work/natoora',kinfolk:'https://www.kinfolk.com/',blaze:'https://blazetype.eu/blog/type-trends-2027/',envato:'https://elements.envato.com/learn/graphic-design-trends'};
const assets=[];for(const [name,title] of Object.entries(names)){
 const r=candidates.find(x=>x.name===name);let imgs=r.imgs;
 const html=fs.readFileSync(root+'/원문/'+name+'.html','utf8');
 if(['western','graphcore','overlooked','liberty','martens','cocoa','gala','hudson'].includes(name))imgs=imgs.filter(x=>x.class==='workMedia__img').slice(0,-1);
 if(name==='western')imgs=imgs.filter(x=>!/(performing|look over past)/i.test(x.alt));
 if(name==='opera')imgs=imgs.filter(x=>x.class.includes('fiu-useMediaItem__image'));
 if(name==='fedrigoni')imgs=[...new Set(html.match(/https[^\s"'<>]+\/2024\/10\/[^\s"'<>]+\.(?:jpg|png)/g))].map(url=>({url,alt:'Vlassak Verhulst Portfolio Book'}));
 if(name==='loco')imgs=imgs.filter((x,i)=>[1,2,3,4,6,7,8,9,12,18,19].includes(i));
 if(name==='natoora')imgs=imgs.filter((x,i)=>[4,9,15].includes(i));
 if(name==='kinfolk')imgs=imgs.filter(x=>/Booktrade|Cover_crop/.test(x.url));
 if(name==='blaze')imgs=imgs.filter(x=>/\/img\/blog\//.test(x.url));
 if(name==='envato')imgs=imgs.filter(x=>/\/(blendz[12]|affo-3|mate-2|Mate-1|olvr-1)\.jpg/.test(x.url));
 const hi=new Map();for(const m of html.matchAll(/data-media-url="([^"]+)"/g)){const u=m[1].replace(/&amp;/g,'&').split(',')[0];hi.set(u.split('?')[0],u);}
 const seen=new Set();let i=0;
 for(const img of imgs){let url=img.url;if(url.startsWith('/'))url=new URL(url,pages[name]).href;if(hi.has(url.split('?')[0]))url=hi.get(url.split('?')[0]); const key=url.split('?')[0];if(seen.has(key))continue;seen.add(key);
  const ext=/fm=jpg/.test(url)?'.jpg':path.extname(new URL(url).pathname)||'.jpg'; const filename=name+'-'+String(++i).padStart(2,'0')+ext;assets.push({id:assets.length+1,group:name,title,source:pages[name],url,alt:img.alt||'',filename,selected:true});
 }
}
fs.writeFileSync(root+'/manifest.json',JSON.stringify(assets,null,2));
fs.writeFileSync('.print-download.cfg',assets.map(a=>'url = '+JSON.stringify(a.url)+'\noutput = '+JSON.stringify(root+'/'+a.filename)+'\n').join('\n'));
console.log(JSON.stringify(Object.fromEntries(Object.keys(names).map(k=>[k,assets.filter(a=>a.group===k).length]))));console.log('Total',assets.length);
