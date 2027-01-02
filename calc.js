'use strict';

const L = (() => {
  const ok = n => typeof n === 'number' && !Number.isNaN(n) && Number.isFinite(n);
  const round = (v, d = 1) => {
    if (!ok(v)) return null;
    const p = Math.pow(10, d);
    return Math.round((v + Number.EPSILON) * p) / p;
  };
  const up1 = v => Math.ceil((v - 1e-9) * 10) / 10;
  const up2 = v => Math.ceil((v - 1e-9) * 100) / 100;
  const norm = s => String(s || '').trim().toLowerCase().replace(/\s+/g, ' ');

  function parse(raw) {
    if (raw === null || raw === undefined) return null;
    const s = String(raw).trim().replace(',', '.');
    if (!s) return null;
    if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(s)) return NaN;
    const n = Number(s);
    return Number.isFinite(n) ? n : NaN;
  }

  function score(raw) {
    const n = parse(raw);
    if (n === null || Number.isNaN(n)) return n;
    return (n >= 0 && n <= 10) ? n : NaN;
  }

  function num(raw, def = 0) {
    const n = parse(raw);
    return (n === null || Number.isNaN(n) || n < 0) ? def : n;
  }

  function classify(val, bands) {
    if (!ok(val) || !Array.isArray(bands) || !bands.length) return null;
    const desc = bands.slice().sort((a, b) => b.min - a.min);
    for (const b of desc) {
      if (val + 1e-9 >= b.min) return b;
    }
    return desc[desc.length - 1];
  }

  /* ================= Xếp hạng phần trăm (1% - 100%) ================= */
  function pctRank(val, max = 10) {
    if (!ok(val) || !(max > 0)) return null;
    const ratio = Math.max(0, Math.min(1, val / max));
    const pct = Math.max(1, Math.min(100, Math.round(ratio * 100)));
    let rank = 'Cần cố gắng', tone = 'bad';
    if (pct >= 90) { rank = 'Top 10% · Xuất sắc'; tone = 'top'; }
    else if (pct >= 80) { rank = 'Top 20% · Giỏi'; tone = 'great'; }
    else if (pct >= 65) { rank = 'Top 35% · Khá'; tone = 'good'; }
    else if (pct >= 50) { rank = 'Top 50% · Trung bình'; tone = 'mid'; }
    else if (pct >= 35) { rank = 'Dưới trung bình'; tone = 'weak'; }
    return { pct, rank, tone };
  }

  function uniPctRank(gpa, max = 4) {
    return pctRank(gpa, max);
  }

  /* ================= Tính điểm Học sinh ================= */
  function hsCfg(raw) {
    const c = raw || {};
    const cuts = Array.isArray(c.cuts) ? c.cuts.map((x, i) => num(x, [8, 6.5, 5, 3.5][i] || 0)) : [8, 6.5, 5, 3.5];
    return {
      wTx: num(c.wTx, 1),
      wGk: num(c.wGk, 2),
      wCk: num(c.wCk, 3),
      wY1: num(c.wY1, 1),
      wY2: num(c.wY2, 2),
      dec: String(c.dec) === '2' ? 2 : 1,
      style: c.style === 'tt22' ? 'tt22' : 'old',
      cuts
    };
  }

  function hsBands(cfg) {
    const c = cfg.cuts;
    if (cfg.style === 'tt22') {
      return [
        { label: 'Tốt', min: c[0] ?? 8, tone: 'top' },
        { label: 'Khá', min: c[1] ?? 6.5, tone: 'great' },
        { label: 'Đạt', min: c[2] ?? 5, tone: 'good' },
        { label: 'Chưa đạt', min: 0, tone: 'bad' }
      ];
    }
    return [
      { label: 'Giỏi', min: c[0] ?? 8, tone: 'top' },
      { label: 'Khá', min: c[1] ?? 6.5, tone: 'great' },
      { label: 'Trung bình', min: c[2] ?? 5, tone: 'good' },
      { label: 'Yếu', min: c[3] ?? 3.5, tone: 'weak' },
      { label: 'Kém', min: 0, tone: 'bad' }
    ];
  }

  function hsTerm(sub, term, cfg) {
    const d = (sub && sub.t && sub.t[term]) || { tx: [], gk: '', ck: '' };
    const txs = (Array.isArray(d.tx) ? d.tx : []).map(score).filter(ok);
    const gk = score(d.gk);
    const ck = score(d.ck);
    const hasGk = ok(gk);
    const hasCk = ok(ck);

    let sum = 0, wSum = 0;
    txs.forEach(v => { sum += v * cfg.wTx; wSum += cfg.wTx; });
    if (hasGk) { sum += gk * cfg.wGk; wSum += cfg.wGk; }
    if (hasCk) { sum += ck * cfg.wCk; wSum += cfg.wCk; }

    const complete = txs.length > 0 && hasGk && hasCk;
    const avg = wSum > 0 ? round(sum / wSum, cfg.dec) : null;
    return { avg, rawAvg: wSum > 0 ? sum / wSum : null, sum, wSum, txs, hasGk, hasCk, complete };
  }

  function hsYear(sub, cfg) {
    const t1 = hsTerm(sub, 1, cfg);
    const t2 = hsTerm(sub, 2, cfg);
    if (t1.avg === null || t2.avg === null) {
      return { t1, t2, avg: null, complete: false };
    }
    const wSum = cfg.wY1 + cfg.wY2;
    const avg = wSum > 0 ? round((t1.avg * cfg.wY1 + t2.avg * cfg.wY2) / wSum, cfg.dec) : null;
    return { t1, t2, avg, complete: t1.complete && t2.complete };
  }

  function hsOverall(items, dec = 1) {
    let sum = 0, wSum = 0, prov = false;
    items.forEach(it => {
      if (it.v !== null && it.w > 0) {
        sum += it.v * it.w;
        wSum += it.w;
        if (!it.complete) prov = true;
      }
    });
    return { avg: wSum > 0 ? round(sum / wSum, dec) : null, prov };
  }

  function hsNeed(r, cfg, tgt) {
    const miss = [];
    let missW = 0;
    if (!r.hasGk && cfg.wGk > 0) { miss.push('gk'); missW += cfg.wGk; }
    if (!r.hasCk && cfg.wCk > 0) { miss.push('ck'); missW += cfg.wCk; }
    if (!miss.length || missW <= 0) return null;
    const totW = r.wSum + missW;
    const x = (tgt * totW - r.sum) / missW;
    const max = round((r.sum + 10 * missW) / totW, cfg.dec);
    return { miss, x, max };
  }

  function hsPlanAll(rows, cfg, tgt) {
    if (!ok(tgt)) return null;
    let curSum = 0, curW = 0, remW = 0, active = 0;
    rows.forEach(({ r, w }) => {
      if (!(w > 0)) return;
      active++;
      let missW = 0;
      if (!r.txs.length && cfg.wTx > 0) missW += cfg.wTx;
      if (!r.hasGk && cfg.wGk > 0) missW += cfg.wGk;
      if (!r.hasCk && cfg.wCk > 0) missW += cfg.wCk;
      const totW = r.wSum + missW;
      if (totW <= 0) return;
      curSum += (r.sum / totW) * w;
      curW += w;
      remW += (missW / totW) * w;
    });
    if (!active || curW <= 0) return null;
    if (remW <= 1e-9) {
      const avg = curSum / curW;
      return { kind: 'final', avg, ok: round(avg, cfg.dec) + 1e-9 >= tgt };
    }
    const x = (tgt * curW - curSum) / remW;
    const max = (curSum + 10 * remW) / curW;
    return { kind: 'open', x, max };
  }

  /* ================= Tính điểm Sinh viên (GPA) ================= */
  function cleanScale(raw, fallback) {
    const list = (Array.isArray(raw) ? raw : fallback || [])
      .map(r => ({
        l: String(r.l || '').trim().toUpperCase(),
        min: parse(r.min),
        gp: parse(r.gp)
      }))
      .filter(r => r.l && ok(r.min) && ok(r.gp));
    if (!list.length && fallback) return cleanScale(fallback, null);
    return list.sort((a, b) => b.min - a.min);
  }

  function uniBands(cfg) {
    const c = Array.isArray(cfg && cfg.cuts) ? cfg.cuts.map((x, i) => num(x, [3.6, 3.2, 2.5, 2, 1][i] || 0)) : [3.6, 3.2, 2.5, 2, 1];
    return [
      { label: 'Xuất sắc', min: c[0] ?? 3.6, tone: 'top' },
      { label: 'Giỏi', min: c[1] ?? 3.2, tone: 'great' },
      { label: 'Khá', min: c[2] ?? 2.5, tone: 'good' },
      { label: 'Trung bình', min: c[3] ?? 2.0, tone: 'mid' },
      { label: 'Yếu', min: c[4] ?? 1.0, tone: 'weak' },
      { label: 'Kém', min: 0, tone: 'bad' }
    ];
  }

  function gradeOf(rawSc, scale) {
    const s = String(rawSc == null ? '' : rawSc).trim();
    if (!s) return null;
    const n = parse(s);
    if (n !== null && !Number.isNaN(n)) {
      if (n < 0 || n > 10) return { bad: true };
      const r10 = round(n, 1);
      for (const row of scale) {
        if (r10 + 1e-9 >= row.min) {
          return { bad: false, s10: r10, letter: row.l, gp: row.gp };
        }
      }
      const last = scale[scale.length - 1];
      return { bad: false, s10: r10, letter: last ? last.l : 'F', gp: last ? last.gp : 0 };
    }
    const up = s.toUpperCase();
    const hit = scale.find(r => r.l === up);
    if (hit) return { bad: false, s10: null, letter: hit.l, gp: hit.gp };
    return { bad: true };
  }

  function course(co, scale) {
    const rawCr = String(co.cr == null ? '' : co.cr).trim();
    const pCr = parse(rawCr);
    const crBad = rawCr !== '' && (Number.isNaN(pCr) || pCr <= 0);
    const cr = (!crBad && ok(pCr) && pCr > 0) ? pCr : null;
    const g = gradeOf(co.sc, scale);
    return { id: co.id, name: co.name, cr, crBad, g, on: co.on !== false, rt: !!co.rt };
  }

  function termList(term, scale) {
    return (term && Array.isArray(term.courses) ? term.courses : []).map(c => course(c, scale));
  }

  function cumList(terms, scale, policy = 'best') {
    const all = [];
    terms.forEach((t, ti) => {
      termList(t, scale).forEach((item, ci) => {
        all.push(Object.assign({}, item, { ord: ti * 1000 + ci }));
      });
    });

    const groups = new Map();
    const standalone = [];
    all.forEach(item => {
      const key = norm(item.name);
      if (!key || !item.g || item.g.bad || item.cr === null) {
        standalone.push(item);
        return;
      }
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    });

    const kept = standalone.slice();
    const dropped = [];
    groups.forEach(arr => {
      if (arr.length === 1) {
        kept.push(arr[0]);
        return;
      }
      let winner = arr[0];
      for (let i = 1; i < arr.length; i++) {
        const cur = arr[i];
        if (policy === 'last') {
          if (cur.ord > winner.ord) winner = cur;
        } else {
          if (cur.g.gp > winner.g.gp + 1e-9 || (Math.abs(cur.g.gp - winner.g.gp) <= 1e-9 && cur.ord > winner.ord)) {
            winner = cur;
          }
        }
      }
      kept.push(winner);
      arr.forEach(x => { if (x.id !== winner.id) dropped.push(x); });
    });

    return { kept, dropped };
  }

  function agg(items) {
    let credits = 0, earned = 0, gpSum = 0;
    let s10Sum = 0, s10Cr = 0, miss10 = false;

    items.forEach(it => {
      if (!it.on || it.cr === null || !it.g || it.g.bad) return;
      credits += it.cr;
      gpSum += it.g.gp * it.cr;
      if (it.g.gp > 0) earned += it.cr;
      if (it.g.s10 !== null) {
        s10Sum += it.g.s10 * it.cr;
        s10Cr += it.cr;
      } else {
        miss10 = true;
      }
    });

    return {
      credits,
      earned,
      gpSum,
      gpa: credits > 0 ? round(gpSum / credits, 2) : null,
      rawGpa: credits > 0 ? gpSum / credits : null,
      avg10: s10Cr > 0 ? round(s10Sum / s10Cr, 2) : null,
      miss10
    };
  }

  function uniNeed(cum, tgt, remain, scale) {
    if (!ok(tgt) || !ok(remain) || remain <= 0 || !scale.length) return null;
    const maxGp = Math.max(...scale.map(r => r.gp));
    const minGp = Math.min(...scale.map(r => r.gp));
    const totCr = cum.credits + remain;
    const need = (tgt * totCr - cum.gpSum) / remain;
    const best = (cum.gpSum + maxGp * remain) / totCr;
    const worst = (cum.gpSum + minGp * remain) / totCr;
    const asc = scale.slice().sort((a, b) => a.gp - b.gp);
    const letterRow = asc.find(r => r.gp + 1e-9 >= need) || null;
    return { need, best, worst, maxGp, letterRow };
  }

  /* ================= Nhập / Xuất dữ liệu ================= */
  function splitRows(txt) {
    return String(txt || '').split(/\r?\n/).map(line => line.trim()).filter(Boolean).map(line => {
      const sep = line.includes('\t') ? '\t' : line.includes(';') ? ';' : ',';
      return line.split(sep).map(c => c.trim());
    });
  }

  function parseHS(txt) {
    const out = [];
    splitRows(txt).forEach(cols => {
      if (cols.length < 2) return;
      const name = cols[0];
      if (!name || /^(môn|tên môn)$/i.test(name)) return;
      const vals = cols.slice(1);
      let tx = [], gk = '', ck = '';
      if (vals.length === 1) { ck = vals[0]; }
      else if (vals.length === 2) { gk = vals[0]; ck = vals[1]; }
      else {
        ck = vals[vals.length - 1];
        gk = vals[vals.length - 2];
        tx = vals.slice(0, -2);
      }
      out.push({ name, tx, gk, ck });
    });
    return out;
  }

  function parseUni(txt) {
    const out = [];
    splitRows(txt).forEach(cols => {
      if (cols.length < 3) return;
      const name = cols[0];
      if (!name || /^(môn|tên môn|môn học)$/i.test(name)) return;
      out.push({ name, cr: cols[1], sc: cols[2] });
    });
    return out;
  }

  function xlsx(rows, sheetName = 'BangDiem', opts = {}) {
    const enc = new TextEncoder();
    const xmlEsc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));
    const colName = idx => {
      let s = '', n = idx + 1;
      while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); }
      return s;
    };

    const title = opts.title || 'SUNEDU – BẢNG ĐIỂM HỌC TẬP';
    const subtitle = opts.subtitle || `Ngày xuất: ${new Date().toLocaleDateString('vi-VN')}`;
    const dec = opts.dec === 2 ? 2 : 1; // style 5: 0.0, style 6: 0.00
    const colCount = Math.max(1, ...rows.map(r => r.length));

    // Tính độ rộng cột tự động theo độ dài ký tự lớn nhất
    const widths = Array(colCount).fill(10);
    rows.forEach(r => {
      r.forEach((v, ci) => {
        if (v === null || v === undefined || v === '') return;
        const len = String(v).length;
        if (len + 4 > widths[ci]) widths[ci] = Math.min(44, len + 4);
      });
    });
    if (widths[0] < 15) widths[0] = 15;
    if (widths[1] && widths[1] < 26) widths[1] = 26;

    const colsXml = '<cols>' + widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('') + '</cols>';

    // Xác định vùng dữ liệu chính & vùng tổng kết cuối bảng
    let blankIdx = rows.findIndex((r, idx) => idx > 0 && r.every(c => c === '' || c === null || c === undefined));
    const hasSummaryBlock = blankIdx > 0;

    let sheetRows = '';
    // Dòng 1: Tiêu đề chính
    sheetRows += `<row r="1" ht="28" customHeight="1"><c r="A1" s="1" t="inlineStr"><is><t>${xmlEsc(title)}</t></is></c></row>`;
    // Dòng 2: Phụ đề
    sheetRows += `<row r="2" ht="20" customHeight="1"><c r="A2" s="2" t="inlineStr"><is><t>${xmlEsc(subtitle)}</t></is></c></row>`;
    // Dòng 3: Khoảng trống

    rows.forEach((r, ri) => {
      const excelRow = ri + 4;
      const isEmptyRow = r.every(c => c === '' || c === null || c === undefined);
      if (isEmptyRow) {
        sheetRows += `<row r="${excelRow}" ht="10" customHeight="1"/>`;
        return;
      }
      const isHeader = ri === 0;
      const isSingleSummaryRow = !hasSummaryBlock && ri === rows.length - 1 && ri > 1;
      const isSummaryBlockRow = hasSummaryBlock && ri > blankIdx;
      const isSummary = isSingleSummaryRow || isSummaryBlockRow;
      const ht = isHeader ? 26 : isSummary ? 22 : 20;

      sheetRows += `<row r="${excelRow}" ht="${ht}" customHeight="1">`;
      for (let ci = 0; ci < colCount; ci++) {
        const v = r[ci];
        const ref = colName(ci) + excelRow;
        const isTextLeft = ci === 0 || (ci === 1 && colCount >= 5);
        const isNum = typeof v === 'number' && Number.isFinite(v);

        let styleId = 4; // mặc định text căn giữa
        if (isHeader) styleId = 3;
        else if (isSummary) {
          const isLastSummary = ri === rows.length - 1;
          const isFirstSummary = !hasSummaryBlock || ri === blankIdx + 1;
          const isIntSummary = isNum && Number.isInteger(v) && (String(r[0] || '').toLowerCase().includes('tín chỉ'));
          if (isNum) styleId = isIntSummary ? 15 : (dec === 2 ? 9 : 8);
          else styleId = 7;
          if (isFirstSummary && !isLastSummary) styleId = isNum ? (isIntSummary ? 15 : (dec === 2 ? 16 : 17)) : 18;
        }
        else if (isNum) {
          const isCreditCol = (colCount === 8 && ci === 2);
          styleId = isCreditCol ? 4 : (dec === 2 ? 6 : 5);
        }
        else styleId = isTextLeft ? 10 : 4;

        // Zebra striping cho các dòng dữ liệu chẵn
        const isAlt = !isHeader && !isSummary && (ri % 2 === 0);
        if (isAlt) {
          if (styleId === 10) styleId = 11;
          else if (styleId === 4) styleId = 12;
          else if (styleId === 5) styleId = 13;
          else if (styleId === 6) styleId = 14;
        }

        if (v === '' || v === null || v === undefined) {
          sheetRows += `<c r="${ref}" s="${styleId}"/>`;
        } else if (isNum) {
          sheetRows += `<c r="${ref}" s="${styleId}"><v>${v}</v></c>`;
        } else {
          sheetRows += `<c r="${ref}" s="${styleId}" t="inlineStr"><is><t>${xmlEsc(v)}</t></is></c>`;
        }
      }
      sheetRows += '</row>';
    });

    const mergeEnd = colName(colCount - 1);
    const sheetXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
      + '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
      + colsXml
      + '<sheetData>' + sheetRows + '</sheetData>'
      + `<mergeCells count="2"><mergeCell ref="A1:${mergeEnd}1"/><mergeCell ref="A2:${mergeEnd}2"/></mergeCells>`
      + '</worksheet>';

    const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <numFmts count="2">
    <numFmt numFmtId="164" formatCode="0.0"/>
    <numFmt numFmtId="165" formatCode="0.00"/>
  </numFmts>
  <fonts count="5">
    <font><sz val="11"/><color rgb="FF0F172A"/><name val="Calibri"/></font>
    <font><b/><sz val="15"/><color rgb="FF1E3A8A"/><name val="Calibri"/></font>
    <font><i/><sz val="10"/><color rgb="FF64748B"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FF0F172A"/><name val="Calibri"/></font>
  </fonts>
  <fills count="5">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF1E40AF"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFF8FAFC"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFDBEAFE"/></patternFill></fill>
  </fills>
  <borders count="4">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FFCBD5E1"/></left>
      <right style="thin"><color rgb="FFCBD5E1"/></right>
      <top style="thin"><color rgb="FFCBD5E1"/></top>
      <bottom style="thin"><color rgb="FFCBD5E1"/></bottom>
    </border>
    <border>
      <left style="thin"><color rgb="FF93C5FD"/></left>
      <right style="thin"><color rgb="FF93C5FD"/></right>
      <top style="thin"><color rgb="FF93C5FD"/></top>
      <bottom style="double"><color rgb="FF2563EB"/></bottom>
    </border>
    <border>
      <left style="thin"><color rgb="FF93C5FD"/></left>
      <right style="thin"><color rgb="FF93C5FD"/></right>
      <top style="medium"><color rgb="FF2563EB"/></top>
      <bottom style="thin"><color rgb="FF93C5FD"/></bottom>
    </border>
  </borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="19">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="3" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="165" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="4" fillId="4" borderId="2" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="164" fontId="4" fillId="4" borderId="2" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="165" fontId="4" fillId="4" borderId="2" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="0" fillId="3" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="0" fillId="3" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="164" fontId="0" fillId="3" borderId="1" xfId="0" applyNumberFormat="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="165" fontId="0" fillId="3" borderId="1" xfId="0" applyNumberFormat="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="4" fillId="4" borderId="2" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="165" fontId="4" fillId="4" borderId="3" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="164" fontId="4" fillId="4" borderId="3" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="4" fillId="4" borderId="3" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
  </cellXfs>
</styleSheet>`;

    const files = [
      { name: '[Content_Types].xml', data: enc.encode('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>') },
      { name: '_rels/.rels', data: enc.encode('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>') },
      { name: 'xl/workbook.xml', data: enc.encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${xmlEsc(sheetName.slice(0, 31) || 'Sheet1')}" sheetId="1" r:id="rId1"/></sheets></workbook>`) },
      { name: 'xl/_rels/workbook.xml.rels', data: enc.encode('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>') },
      { name: 'xl/styles.xml', data: enc.encode(stylesXml) },
      { name: 'xl/worksheets/sheet1.xml', data: enc.encode(sheetXml) }
    ];

    const crcTable = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      crcTable[i] = c;
    }
    const crc32 = buf => {
      let c = 0xffffffff;
      for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
      return (c ^ 0xffffffff) >>> 0;
    };

    const parts = [], centrals = [];
    let offset = 0;
    files.forEach(f => {
      const nb = enc.encode(f.name), crc = crc32(f.data), sz = f.data.length;
      const lh = new Uint8Array(30 + nb.length), lv = new DataView(lh.buffer);
      lv.setUint32(0, 0x04034b50, true); lv.setUint16(4, 20, true);
      lv.setUint32(14, crc, true); lv.setUint32(18, sz, true); lv.setUint32(22, sz, true);
      lv.setUint16(26, nb.length, true); lh.set(nb, 30);

      const ch = new Uint8Array(46 + nb.length), cv = new DataView(ch.buffer);
      cv.setUint32(0, 0x02014b50, true); cv.setUint16(4, 20, true); cv.setUint16(6, 20, true);
      cv.setUint32(16, crc, true); cv.setUint32(20, sz, true); cv.setUint32(24, sz, true);
      cv.setUint16(28, nb.length, true); cv.setUint32(42, offset, true); ch.set(nb, 46);

      parts.push(lh, f.data);
      centrals.push(ch);
      offset += lh.length + sz;
    });

    const cdSize = centrals.reduce((a, b) => a + b.length, 0);
    const eocd = new Uint8Array(22), ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, files.length, true); ev.setUint16(10, files.length, true);
    ev.setUint32(12, cdSize, true); ev.setUint32(16, offset, true);

    const out = new Uint8Array(offset + cdSize + 22);
    let pos = 0;
    [...parts, ...centrals, eocd].forEach(arr => { out.set(arr, pos); pos += arr.length; });
    return out;
  }

  return {
    ok, round, up1, up2, norm, parse, score, num, classify,
    pctRank, uniPctRank,
    hsCfg, hsBands, hsTerm, hsYear, hsOverall, hsNeed, hsPlanAll,
    cleanScale, uniBands, gradeOf, course, termList, cumList, agg, uniNeed,
    parseHS, parseUni, xlsx
  };
})();
