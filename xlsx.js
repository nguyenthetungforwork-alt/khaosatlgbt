/* Tạo tệp Excel (.xlsx) ngay trên trình duyệt, không cần thư viện ngoài (CSP chỉ cho chạy mã của trang).
   makeXlsx([{name, head, rows, widths}], {color}) trả về Blob. Ô nhận chuỗi, số, Date, mảng, hoặc {pct: 0..1}.
   Chuỗi luôn được ghi là chữ (inlineStr) nên Excel không bao giờ chạy nó như công thức. */
(function () {
  const enc = new TextEncoder();
  const CRC = new Uint32Array(256);
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; CRC[n] = c >>> 0; }
  const crc32 = b => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };

  // ZIP không nén (đủ dùng cho vài nghìn phiếu)
  function zip(files) {
    const parts = [], dir = []; let off = 0, dirLen = 0;
    const now = new Date();
    const time = now.getHours() << 11 | now.getMinutes() << 5 | now.getSeconds() >> 1;
    const date = (now.getFullYear() - 1980) << 9 | (now.getMonth() + 1) << 5 | now.getDate();
    for (const f of files) {
      const name = enc.encode(f.name), data = enc.encode(f.xml), crc = crc32(data);
      const common = v => { v.setUint16(0, 20, true); v.setUint16(2, 0x0800, true); v.setUint16(4, 0, true); v.setUint16(6, time, true); v.setUint16(8, date, true); v.setUint32(10, crc, true); v.setUint32(14, data.length, true); v.setUint32(18, data.length, true); v.setUint16(22, name.length, true); };
      const lh = new Uint8Array(30), lv = new DataView(lh.buffer);
      lv.setUint32(0, 0x04034b50, true); common(new DataView(lh.buffer, 4));
      const ch = new Uint8Array(46), cv = new DataView(ch.buffer);
      cv.setUint32(0, 0x02014b50, true); cv.setUint16(4, 20, true); common(new DataView(ch.buffer, 6)); cv.setUint32(42, off, true);
      parts.push(lh, name, data); dir.push(ch, name);
      off += 30 + name.length + data.length; dirLen += 46 + name.length;
    }
    const end = new Uint8Array(22), ev = new DataView(end.buffer);
    ev.setUint32(0, 0x06054b50, true); ev.setUint16(8, files.length, true); ev.setUint16(10, files.length, true); ev.setUint32(12, dirLen, true); ev.setUint32(16, off, true);
    return new Blob([...parts, ...dir, end], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }

  const x = s => String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const col = n => { let s = ''; for (n++; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + (n - 1) % 26) + s; return s; };
  const S = { head: 1, text: 2, date: 3, pct: 4, num: 5 };

  function cellXml(v, ref, style) {
    if (Array.isArray(v)) v = v.join('; ');
    if (v == null || v === '') return '';
    if (v instanceof Date) {
      if (isNaN(v)) return '';
      return `<c r="${ref}" s="${S.date}"><v>${(v.getTime() - v.getTimezoneOffset() * 6e4) / 864e5 + 25569}</v></c>`;
    }
    if (typeof v === 'object' && 'pct' in v) return `<c r="${ref}" s="${S.pct}"><v>${v.pct}</v></c>`;
    if (typeof v === 'number' && isFinite(v)) return `<c r="${ref}" s="${S.num}"><v>${v}</v></c>`;
    return `<c r="${ref}" s="${style || S.text}" t="inlineStr"><is><t xml:space="preserve">${x(String(v).slice(0, 32767))}</t></is></c>`;
  }

  function sheetXml(s) {
    const n = s.head.length, last = col(n - 1) + (s.rows.length + 1);
    const cols = s.head.map((h, i) => `<col min="${i + 1}" max="${i + 1}" width="${(s.widths && s.widths[i]) || Math.max(s.rows.some(r => r[i] instanceof Date) ? 18 : 12, Math.min(34, String(h).length * 0.6 + 6))}" customWidth="1"/>`).join('');
    const row = (r, i, st) => `<row r="${i}">${r.map((v, c) => cellXml(v, col(c) + i, st)).join('')}</row>`;
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><dimension ref="A1:${last}"/><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${cols}</cols><sheetData>${row(s.head, 1, S.head)}${s.rows.map((r, i) => row(r, i + 2)).join('')}</sheetData><autoFilter ref="A1:${last}"/></worksheet>`;
  }

  window.makeXlsx = function (sheets, opt) {
    const color = 'FF' + ((opt && opt.color) || '444444'), H = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
    const ns = 'http://schemas.openxmlformats.org/', rel = ns + 'officeDocument/2006/relationships';
    const xf = (num, font, fill, align) => `<xf numFmtId="${num}" fontId="${font}" fillId="${fill}" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="top"${align}/></xf>`;
    return zip([
      { name: '[Content_Types].xml', xml: `${H}<Types xmlns="${ns}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((s, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>` },
      { name: '_rels/.rels', xml: `${H}<Relationships xmlns="${ns}package/2006/relationships"><Relationship Id="rId1" Type="${rel}/officeDocument" Target="xl/workbook.xml"/></Relationships>` },
      { name: 'xl/workbook.xml', xml: `${H}<workbook xmlns="${ns}spreadsheetml/2006/main" xmlns:r="${rel}"><sheets>${sheets.map((s, i) => `<sheet name="${x(s.name)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets><definedNames>${sheets.map((s, i) => `<definedName name="_xlnm._FilterDatabase" localSheetId="${i}" hidden="1">'${x(s.name)}'!$A$1:$${col(s.head.length - 1)}$${s.rows.length + 1}</definedName>`).join('')}</definedNames></workbook>` },
      { name: 'xl/_rels/workbook.xml.rels', xml: `${H}<Relationships xmlns="${ns}package/2006/relationships">${sheets.map((s, i) => `<Relationship Id="rId${i + 1}" Type="${rel}/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('')}<Relationship Id="rId${sheets.length + 1}" Type="${rel}/styles" Target="styles.xml"/></Relationships>` },
      { name: 'xl/styles.xml', xml: `${H}<styleSheet xmlns="${ns}spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="164" formatCode="dd/mm/yyyy\\ hh:mm"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="${color}"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="6">${xf(0, 0, 0, '')}${xf(0, 1, 2, ' wrapText="1"')}${xf(0, 0, 0, ' wrapText="1"')}${xf(164, 0, 0, ' horizontal="left"')}${xf(9, 0, 0, '')}${xf(0, 0, 0, '')}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>` },
      ...sheets.map((s, i) => ({ name: `xl/worksheets/sheet${i + 1}.xml`, xml: sheetXml(s) })),
    ]);
  };
})();
