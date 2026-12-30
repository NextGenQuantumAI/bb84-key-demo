import { simulateBB84 } from './bb84.js';

const el = {
  lenSelect: document.getElementById('len-select'),
  eveToggle: document.getElementById('eve-toggle'),
  btnRun: document.getElementById('btn-run'),
  statLen: document.getElementById('stat-len'),
  statErrors: document.getElementById('stat-errors'),
  statQber: document.getElementById('stat-qber'),
  statQberCard: document.getElementById('stat-qber-card'),
  statKeys: document.getElementById('stat-keys'),
  ledgerBody: document.getElementById('ledger-body'),
};

function run() {
  const length = Number(el.lenSelect.value);
  const eveActive = el.eveToggle.checked;
  const sim = simulateBB84({ length, eveActive, eveRate: 1.0 });

  el.statLen.textContent = `${sim.siftedLength} bits`;
  el.statErrors.textContent = String(sim.errors);
  el.statQber.textContent = `${(sim.qber * 100).toFixed(1)}%`;

  el.statQberCard.classList.remove('ok', 'warn');
  el.statQberCard.classList.add(sim.errors > 0 ? 'warn' : 'ok');

  el.statKeys.textContent = `A: ${sim.siftedAlice || '-'} | B: ${sim.siftedBob || '-'}`;

  el.ledgerBody.innerHTML = '';
  for (const r of sim.rows) {
    const tr = document.createElement('tr');
    if (r.basesMatch && !r.bitMatches) tr.className = 'error-row';
    else if (r.basesMatch) tr.className = 'kept';

    let siftHtml = '<span class="badge-drop">Discard</span>';
    if (r.basesMatch) {
      siftHtml = r.bitMatches
        ? '<span class="badge-keep">Keep</span>'
        : '<span class="badge-err">Mismatch</span>';
    }

    const eveText = r.eveIntercepted ? `${r.eveBasis} → ${r.eveBit}` : '—';

    tr.innerHTML = `
      <td>${r.index}</td>
      <td>${r.aliceBit}</td>
      <td>${r.aliceBasis}</td>
      <td>${r.photon}</td>
      <td>${eveText}</td>
      <td>${r.bobBasis}</td>
      <td>${r.bobBit}</td>
      <td>${siftHtml}</td>
    `;
    el.ledgerBody.appendChild(tr);
  }
}

el.btnRun.addEventListener('click', run);
el.eveToggle.addEventListener('change', run);
el.lenSelect.addEventListener('change', run);

run();
