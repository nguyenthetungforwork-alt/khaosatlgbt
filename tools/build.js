// Dịch src/app.js sang JavaScript ES2017 để chạy được trên trình duyệt đời cũ (Zalo, Facebook, iPhone cũ).
// Cần Node.js và gói typescript (npm i -g typescript). Chạy: node tools/build.js
const fs = require('fs'), path = require('path');
let ts;
try { ts = require('typescript'); } catch (e) { ts = require(require('child_process').execSync('npm root -g').toString().trim() + '/typescript'); }
const root = path.join(__dirname, '..');
require('./gen-schema.js');
const src = fs.readFileSync(path.join(root, 'src/app.js'), 'utf8');
const out = ts.transpileModule(src, { compilerOptions: { target: ts.ScriptTarget.ES2017, module: ts.ModuleKind.None, removeComments: false, allowJs: true } });
fs.writeFileSync(path.join(root, 'app.js'), '/* Tệp sinh tự động từ src/app.js bằng tools/build.js. Sửa src/app.js rồi chạy lại lệnh build. */\n' + out.outputText);
console.log('built app.js', out.outputText.length);
