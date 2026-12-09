const fs=require('fs');const s=fs.readFileSync(''+__dirname+'/../app.js','utf8');
const a=s.indexOf('const PROVINCES'), b=s.indexOf('Q.forEach((q,i)=>q.n=i+1);');
const Q=new Function(s.slice(a,b)+';return Q;')();
const S={};for(const q of Q){const x={t:q.t,s:q.s};if(q.o)x.o=q.o;if(q.d)x.d=q.d.when;if(q.note)x.note=1;if(q.show)x.cond=1;S[q.k]=x;}
fs.writeFileSync(''+__dirname+'/../api/_schema.js','// Tự sinh từ danh sách câu hỏi trong app.js (node tools/gen-schema.js). Dùng để máy chủ chỉ nhận đáp án hợp lệ.\nmodule.exports = '+JSON.stringify(S,null,1)+';\n');
console.log(Object.keys(S).length, Object.entries(S).filter(([,v])=>v.cond).map(([k])=>k));
