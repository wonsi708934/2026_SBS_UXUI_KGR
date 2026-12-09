const fs=require('fs');const root='3기획안/2디자인 분석/2027트렌드조사_팀원/인쇄디자인_이미지';const b=fs.readFileSync(root+'/원문/pdf.pdf');const s=b.toString('latin1');let n=0;
for(const m of s.matchAll(/<<(?:[^>]|>(?!>))*\/Subtype\s*\/Image(?:[^>]|>(?!>))*>>\s*stream\r?\n/g)){
const dict=m[0];if(!/DCTDecode/.test(dict))continue;const begin=m.index+m[0].length;const end=s.indexOf('endstream',begin);let bytes=b.subarray(begin,end);while(bytes.length&&[10,13].includes(bytes[bytes.length-1]))bytes=bytes.subarray(0,-1);fs.writeFileSync(root+'/pdf-image-'+String(++n).padStart(2,'0')+'.jpg',bytes);
}
console.log('PDF JPEGs',n);
