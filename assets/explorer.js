(function () {
  'use strict';

  var WINDOWS = {
    h1_2027: { label: 'H1 2027', from: '3–9 months', left: [3, 6], note: 'Enterprise revenue is tight because of controls and procurement, not the SOC 2 audit.' },
    h2_2027: { label: 'H2 2027', from: '9–15 months', left: [7, 12], note: 'Plausible hybrid window: Trust foundation + Enterprise controls + SOC 2 progress.' },
    h1_2028: { label: 'H1 2028', from: '15–21 months', left: [13, 18], note: 'Closest to the ~1.9-year median: full SOC 2 Type II and referenceable contracts.' },
    h2_2028: { label: 'H2 2028', from: '21–27 months', left: [19, 24], note: 'Post-median option: repeatable enterprise motion, renewals and NRR.' }
  };

  var STAGES = {
    today: 'Today',
    foundation: 'Trust foundation',
    controls: 'Enterprise controls',
    audited: 'Audited — SOC 2 Type II (Type I optional interim)'
  };

  var PRIORITIES = {
    speed: { label: 'Speed', path: 'Path B — Team + API', mix: [25, 45, 30, 0] },
    arr: { label: 'ARR', path: 'Path D — Hybrid (bridge)', mix: [35, 25, 15, 25] },
    enterprise: { label: 'Enterprise proof', path: 'Path C — Enterprise partners', mix: [20, 20, 10, 50] }
  };

  var PRO_PRICE = 20 * 12;
  var MAX_PRICE = 100 * 12;
  var TEAM_PRICE = 30 * 12;
  var ENTERPRISE_ACV = 50000;

  var $ = function (id) { return document.getElementById(id); };
  var el = {
    output: $('explorer-output'),
    arr: $('arr-target'),
    arrOut: $('arr-output'),
    window: $('target-window'),
    readiness: $('readiness'),
    current: $('current-arr'),
    mix: {
      consumer: $('mix-consumer'),
      team: $('mix-team'),
      api: $('mix-api'),
      enterprise: $('mix-enterprise')
    },
    mixTotal: $('mix-total'),
    priorities: Array.prototype.slice.call(document.querySelectorAll('.priority-card'))
  };
  if (!el.output || !el.arr) return;

  var activePriority = '';

  function money(n) {
    if (!isFinite(n)) return '—';
    if (n >= 1000000) return '$' + (n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 1) + 'M';
    if (n >= 1000) return '$' + Math.round(n / 1000) + 'k';
    return '$' + Math.round(n);
  }

  function ceilCount(n) { return Math.max(0, Math.ceil(n)); }

  function displayCount(n) { return n === 0 ? '0' : '≈' + n.toLocaleString('en-US'); }

  function readMix() {
    var raw = [Number(el.mix.consumer.value) || 0, Number(el.mix.team.value) || 0, Number(el.mix.api.value) || 0, Number(el.mix.enterprise.value) || 0];
    var total = raw.reduce(function (a, b) { return a + b; }, 0);
    if (!isFinite(total) || total <= 0) {
      raw = [35, 25, 15, 25];
      total = 100;
    }
    return { raw: raw, total: total, shares: raw.map(function (x) { return x / total; }) };
  }

  function calculate() {
    var targetArr = (Number(el.arr.value) || 2.5) * 1000000;
    var mix = readMix();
    var bucket = mix.shares.map(function (s) { return targetArr * s; });
    var consumerArr = bucket[0], teamArr = bucket[1], apiArr = bucket[2], entArr = bucket[3];
    var target = WINDOWS[el.window.value] || WINDOWS.h2_2027;
    var stage = el.readiness.value;
    var current = Number(el.current.value);

    return {
      targetArr: targetArr,
      mix: mix,
      bucket: bucket,
      consumerPro: ceilCount(consumerArr / PRO_PRICE),
      consumerMax: ceilCount(consumerArr / MAX_PRICE),
      teamSeats: ceilCount(teamArr / TEAM_PRICE),
      teamTeams25: ceilCount(teamArr / TEAM_PRICE / 25),
      apiAccounts1k: ceilCount(apiArr / 12000),
      apiAccounts5k: ceilCount(apiArr / 60000),
      enterpriseContracts: ceilCount(entArr / ENTERPRISE_ACV),
      entShare: mix.shares[3],
      target: target,
      stage: stage,
      current: isFinite(current) ? current : null,
      paceLow: targetArr / target.left[1],
      paceHigh: targetArr / target.left[0]
    };
  }

  function render() {
    var d = calculate();
    el.arrOut.textContent = '$' + (Number(el.arr.value) || 2.5).toFixed(1).replace(/\.0$/, '') + 'M';
    el.mixTotal.textContent = 'Mix total: ' + d.mix.total + '% (normalized to 100%)' + (d.mix.total <= 0 ? ' — using 35/25/15/25 baseline' : '');
    el.mixTotal.style.color = d.mix.total === 100 ? '' : '#9a5a28';

    var p = activePriority ? PRIORITIES[activePriority] : null;
    var html = '';
    html += '<h4>Scenario output</h4>';
    html += '<p class="muted">' + (p ? 'Priority lens: ' + p.label + ' — suggests ' + p.path + '. ' : 'No priority lens selected yet; choose Speed, ARR or Enterprise proof above. ') +
      'Target: ' + d.target.label + ' (' + d.target.from + ' from first sale; ' + d.target.left[0] + '–' + d.target.left[1] + ' months left from 29 Dec 2026).</p>';

    html += '<ul>';
    html += '<li><strong>Consumer:</strong> ' + money(d.bucket[0]) + ' ARR — ' + displayCount(d.consumerPro) + ' Pro-equivalent users (≈' + displayCount(d.consumerMax).replace('≈','') + ' Max).</li>';
    html += '<li><strong>Team:</strong> ' + money(d.bucket[1]) + ' ARR — ' + displayCount(d.teamSeats) + ' seats (≈' + displayCount(d.teamTeams25).replace('≈','') + ' teams of 25; 100-seat/$36k cap per org).</li>';
    html += '<li><strong>API:</strong> ' + money(d.bucket[2]) + ' ARR — ≈' + d.apiAccounts1k.toLocaleString('en-US') + ' accounts at $1k/mo or ≈' + d.apiAccounts5k.toLocaleString('en-US') + ' at $5k/mo (illustrative).</li>';
    html += '<li><strong>Enterprise:</strong> ' + money(d.bucket[3]) + ' ARR — ' + displayCount(d.enterpriseContracts) + ' contracts at $50k ACV (illustrative; $50k is a departmental/initial-land default, not a Maple quote).</li>';
    html += '</ul>';

    html += '<p class="muted">Scenario ARR pace from $0 over remaining months: ≈' + money(d.paceHigh).replace('$','$') + '/mo to ≈' + money(d.paceLow) + '/mo, arithmetic only.</p>';
    html += '<p class="muted">Gross-ARR arithmetic only; this does not rank channels or establish fundability. No default valuation/ARR multiple is shown.</p>';

    var warnings = [];
    if (d.entShare > 0 && d.stage !== 'audited') {
      warnings.push('Enterprise share is above 0% at stage "' + STAGES[d.stage] + '". Specific buyers may require Trust foundation, Enterprise controls and/or SOC 2 Type II. Design partners can start earlier without client data; production obligations are deal- and sector-specific.');
    }
    if (d.mix.shares[0] >= 0.5) {
      warnings.push('Consumer share is ' + Math.round(d.mix.shares[0] * 100) + '% of the scenario. At $1M ARR that is about ' + Math.ceil(1000000 / PRO_PRICE).toLocaleString('en-US') + ' Pro-equivalent users; consumer volume is the hurdle.');
    }
    if (d.entShare > 0) {
      warnings.push('PRC-origin model policy, admin model allowlist and paid design-partner proof are key enterprise gates; attestation willingness-to-pay is unproven.');
    }
    if (warnings.length) {
      html += '<div class="warning"><strong>What to watch</strong><ul>' + warnings.map(function (w) { return '<li>' + w + '</li>'; }).join('') + '</ul></div>';
    }

    if (d.current !== null && d.current > 0) {
      var yoy = ((d.targetArr - d.current) / d.current) * 100;
      html += '<p><strong>Implied YoY growth:</strong> ' + (yoy >= 0 ? '+' : '') + yoy.toFixed(1) + '%. Context cohorts differ: SVB Series A fundraising cohort 77% median / 254% top quartile; ChartMogul operating SaaS 13% / 43%; High Alpha AI-era self-report 185% / 245%.</p>';
    } else {
      html += '<p class="muted">Enter current ARR above to calculate implied YoY growth.</p>';
    }

    html += '<div class="summary-box"><strong>Bottom summary:</strong> ' + (p ? 'Priority: ' + p.label + '. ' : 'Priority: not selected. ') +
      'Target: ' + d.target.label + '; ARR: ' + money(d.targetArr) + '; readiness: ' + STAGES[d.stage] + '. ' +
      'Treat this as scenario arithmetic only, not a forecast or market multiple.</div>';

    el.output.innerHTML = html;
  }

  el.priorities.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activePriority = btn.getAttribute('data-priority') || '';
      var p = PRIORITIES[activePriority];
      if (p) {
        el.mix.consumer.value = p.mix[0];
        el.mix.team.value = p.mix[1];
        el.mix.api.value = p.mix[2];
        el.mix.enterprise.value = p.mix[3];
      }
      el.priorities.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      render();
    });
  });

  ['arr', 'window', 'readiness', 'current'].forEach(function (k) {
    if (el[k]) el[k].addEventListener('input', render);
  });
  Object.keys(el.mix).forEach(function (k) { el.mix[k].addEventListener('input', render); });

  render();
})();
