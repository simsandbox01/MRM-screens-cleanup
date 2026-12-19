// MRM UI refresh — demo behaviour for the static screens.
// Each block only runs when its elements are on the current page.
// Sample data is hard-coded here; in the real app it comes from the server.
(function () {
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // OPD Visits — visit purpose toggles
  const pp = $('[data-pp]');
  if (pp) {
    const all = ['TCO', 'USG', 'CT', 'XR', 'LAB', 'CC', 'RC', 'DBC'];
    const selected = ['TCO', 'USG', 'LAB'];
    pp.innerHTML = all.map((p) => `<button type="button" aria-pressed="${selected.includes(p)}">${p}</button>`).join('');
    pp.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
    });
  }

  // OPD Visits — recent entries table
  const recent = $('#recent');
  if (recent) {
    const rows = [
      ['NB129', 'MED-11-Medicine', '30 Nov 2026 15:49', 'Neeraj Bharti', 'Male', 50, 'Dera Baba Jaimal Singh, Baba Bakala Tehsil', 'Dera Residents'],
      ['SA302', 'MED-11-Medicine', '30 Nov 2026 15:43', 'Sarika Arora', 'Female', 50, 'Beas, Baba Bakala Tehsil', 'Beas Hospital Staff & Residents'],
      ['SA302', 'SUR-27-Surgical', '30 Nov 2026 15:43', 'Sarika Arora', 'Female', 50, 'Beas, Baba Bakala Tehsil', 'Beas Hospital Staff & Residents'],
      ['AP183', 'ORTHO-19-Orthopaedic', '30 Nov 2026 15:20', 'Anamika Puri', 'Female', 52, 'Dera Baba Jaimal Singh, Baba Bakala Tehsil', 'Dera Residents'],
    ];
    const tag = (c) => `<span class="tag ${c.startsWith('Dera') ? 'dera' : 'staff'}">${esc(c)}</span>`;
    recent.innerHTML = rows.map((r, i) =>
      `<tr><td class="num">${i + 1}</td><td><span class="cr">${esc(r[0])}</span></td><td>${esc(r[1])}</td><td class="nowrap">${esc(r[2])}</td>` +
      `<td style="font-weight:600">${esc(r[3])}</td><td>${esc(r[4])}</td><td>${esc(r[5])}</td><td>${esc(r[6])}</td><td>${tag(r[7])}</td></tr>`
    ).join('');
  }

  // Doctor Desk — vitals tiles
  const vt = $('#vt');
  if (vt) {
    const vitals = [['SBP', 100, 'mmHg'], ['DBP', 80, 'mmHg'], ['Pulse', 75, 'bpm'], ['Ht.', 156, 'cm'], ['Wt.', 48, 'kg'], ['Temp.', 98.6, '°F'], ['SpO2', 95, '%']];
    vt.innerHTML = vitals.map((v) => `<div class="vi"><div class="k">${v[0]}</div><div class="v">${v[1]}</div><div class="u">${v[2]}</div></div>`).join('');
  }

  // Doctor Desk — symptom picker: ticking a symptom adds it to Today's Symptoms
  const sl = $('#slist'), td = $('#today'), sf = $('#sf');
  if (sl && td && sf) {
    const symptoms = [['Abdominal Pain', 'AP'], ['Anxiety Disorders', 'AXD'], ['Bipolar Disorder', 'BD'], ['Cough', 'COUG'], ['Depression', 'DEP'],
      ['Disrupted Sleep', 'DS'], ['Fever', 'FEVER'], ['Loss Of Taste', 'LOT'], ['Low Self Worth', 'LSW'], ['Nausea', 'NAUS']];
    const on = new Set(['Cough', 'Fever']);
    const draw = () => {
      const q = sf.value.toLowerCase();
      sl.innerHTML = symptoms.filter((s) => s[0].toLowerCase().includes(q)).map((s) =>
        `<label class="${on.has(s[0]) ? 'on' : ''}"><input type="checkbox" value="${esc(s[0])}" ${on.has(s[0]) ? 'checked' : ''}><span>${esc(s[0])}</span><code>${esc(s[1])}</code></label>`
      ).join('') || '<div class="nothing">No match</div>';
      td.innerHTML = [...on].map((s, i) =>
        `<tr><td class="num">${i + 1}</td><td style="font-weight:600">${esc(s)}</td><td><input class="rm" aria-label="Remarks for ${esc(s)}" placeholder="Add remark"></td>` +
        `<td><button type="button" class="del" data-s="${esc(s)}" aria-label="Remove ${esc(s)}"><svg class="i"><use href="#trash"/></svg></button></td></tr>`
      ).join('') || '<tr><td colspan="4" class="nothing">Tick a symptom on the left to add it.</td></tr>';
    };
    sl.addEventListener('change', (e) => { const v = e.target.value; e.target.checked ? on.add(v) : on.delete(v); draw(); });
    td.addEventListener('click', (e) => { const b = e.target.closest('.del'); if (b) { on.delete(b.dataset.s); draw(); } });
    sf.addEventListener('input', draw);
    draw();
  }

  // Any tab strip — switch the selected tab. Section tabs (data-sec) also recolour their card.
  document.querySelectorAll('[role=tablist]').forEach((tl) => tl.addEventListener('click', (e) => {
    const b = e.target.closest('[role=tab]');
    if (!b) return;
    tl.querySelectorAll('[role=tab]').forEach((x) => x.setAttribute('aria-selected', x === b));
    if (b.dataset.sec) tl.closest('.card').dataset.sec = b.dataset.sec;
  }));
})();
