// Sinh danh sách quốc gia/vùng lãnh thổ (ISO 3166-1) bằng tiếng Việt, Anh, Trung từ ICU của Node.
// Chạy: node tools/gen-countries.js  → ghi src/countries.json
const fs=require('fs'), path=require('path');
const D=l=>new Intl.DisplayNames([l],{type:'region',fallback:'none'}), vi=D('vi'), en=D('en'), zh=D('zh-Hans');
const skip=new Set(['AC','CP','CQ','DG','EA','EU','EZ','IC','QO','TA','UN','XA','XB','ZZ','AN','BU','CS','DD','FX','NT','SU','TP','YD','YU','ZR','QU','UK']);
const fix={HK:['Hồng Kông (Trung Quốc)','Hong Kong','中国香港'],MO:['Ma Cao (Trung Quốc)','Macao','中国澳门'],PS:['Palestine','Palestine','巴勒斯坦']};
const out=[];
for(let a=65;a<91;a++) for(let b=65;b<91;b++){ const c=String.fromCharCode(a,b); if(skip.has(c)) continue; const n=vi.of(c); if(!n||n===c) continue; out.push(fix[c]||[n,en.of(c),zh.of(c)]); }
const seen=new Set(); const uniq=out.filter(x=>!seen.has(x[0])&&seen.add(x[0])); out.length=0; out.push(...uniq); // bỏ mã cũ trùng tên (VD, DY, HV, NH, RH)
const coll=new Intl.Collator('vi');
const vn=out.find(x=>x[0]==='Việt Nam'), rest=out.filter(x=>x!==vn).sort((x,y)=>coll.compare(x[0],y[0]));
const list=[vn,...rest,['Khác','Other','其他']];
fs.writeFileSync(path.join(__dirname,'..','src','countries.json'),JSON.stringify(list));
console.log(list.length,'mục');
