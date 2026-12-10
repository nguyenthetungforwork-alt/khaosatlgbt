const fs=require('fs');const s=fs.readFileSync(__dirname+'/../src/app.js','utf8');
const a=s.indexOf('const PROVINCES'), b=s.indexOf('Q.forEach((q,i)=>q.n=i+1);');
const Q=new Function(s.slice(a,b)+';return Q;')();
const S={};for(const q of Q){const x={t:q.t,s:q.s};if(q.o)x.o=q.o;if(q.d)x.d=q.d.when;if(q.note)x.note=1;if(q.note&&q.note.opt)x.noteOpt=1;if(q.opt)x.opt=1;if(q.when)x.when=q.when;S[q.k]=x;}
fs.writeFileSync(''+__dirname+'/../api/_schema.js','// Tự sinh từ danh sách câu hỏi trong src/app.js (node tools/gen-schema.js). Máy chủ dùng để chỉ nhận đáp án hợp lệ.\nmodule.exports = '+JSON.stringify(S,null,1)+';\n');
console.log(Object.keys(S).length, Object.entries(S).filter(([,v])=>v.when).map(([k])=>k));
