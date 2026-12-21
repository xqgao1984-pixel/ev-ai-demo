/* 智审中台 · 工程履约视觉风控系统 — 全交互控制脚本 */
(function () {
  const DATA = window.AUDIT_DATA;

  const state = {
    view: 'dashboard',
    filter: 'all',
    search: '',
    currentOrderId: DATA.orders[0].id,
    currentSlot: DATA.orders[0].defaultSlot,
    showBbox: true,
    loupeOn: false,
    compareOn: false,
    fraudIdx: 0,
    bridgeMode: 'shadow', // shadow | coop
    threshold: 4.0,
    orders: JSON.parse(JSON.stringify(DATA.orders)),
    rules: JSON.parse(JSON.stringify(DATA.rulesConfig))
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => [...document.querySelectorAll(sel)];

  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function gradeMeta(grade) {
    if (grade === 'red') return { label: '红灯拦截', cls: 'pill-red' };
    if (grade === 'amber') return { label: '黄灯复核', cls: 'pill-amber' };
    return { label: '绿灯通过', cls: 'pill-green' };
  }

  function statusMeta(st) {
    if (st === 'approved') return { label: '已人工放行', cls: 'pill-green' };
    if (st === 'rejected') return { label: '已附证驳回', cls: 'pill-red' };
    if (st === 'escalated') return { label: '已转主管核', cls: 'pill-amber' };
    return { label: '待人工处置', cls: 'pill-neutral' };
  }

  /* ==================== 视图切换 ==================== */
  function switchView(viewName) {
    state.view = viewName;
    $$('.nav-tab').forEach(btn => btn.classList.toggle('active', btn.dataset.view === viewName));
    $$('.view-panel').forEach(panel => panel.classList.toggle('active', panel.id === 'view-' + viewName));
    if (viewName === 'workbench') renderWorkbench();
    if (viewName === 'radar') renderRadar();
    if (viewName === 'rules') renderRulesView();
    if (viewName === 'dashboard') renderDashboard();
  }

  $$('.nav-tab').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  /* ==================== 顶部行业规则包与旁路模式 ==================== */
  $('#industry-select').addEventListener('change', (e) => {
    const ind = DATA.industries.find(x => x.id === e.target.value);
    if (!ind) return;
    $('#banner-ind-tag').textContent = '当前场景 · ' + ind.name;
    if (ind.id !== 'ev_charger') {
      openIndustryModal(ind);
    } else {
      showToast('已切换回「新能源充电桩」13 槽位实战队列');
    }
  });

  function openIndustryModal(ind) {
    $('#mi-title').textContent = `跨行业规则包预览 · ${ind.name}`;
    $('#mi-badges').innerHTML = `
      <span class="pill pill-dark">${ind.status}</span>
      <span class="pill pill-neutral num">${ind.slotsCount} 类验收槽位</span>
      <span class="pill pill-neutral num">${ind.rulesCount} 条专项规则</span>
      <span class="pill pill-neutral">${ind.brandPack}</span>
    `;
    $('#mi-summary').textContent = ind.summary;
    $('#mi-slots').innerHTML = ind.sampleSlots.map(s => `<span class="pill pill-neutral">${s}</span>`).join('');
    $('#mi-rules').innerHTML = ind.ruleHighlights.map(r => `<li>${r}</li>`).join('');
    $('#modal-industry').classList.add('open');
  }

  $('#mi-back-ev').addEventListener('click', () => {
    $('#industry-select').value = 'ev_charger';
    $('#banner-ind-tag').textContent = '当前场景 · 新能源充电桩';
    $('#modal-industry').classList.remove('open');
    showToast('已返回「新能源充电桩」实景演示队列');
  });

  $('#btn-bridge-info').addEventListener('click', () => {
    $('#modal-bridge').classList.add('open');
  });

  $('#mode-shadow-btn').addEventListener('click', () => {
    state.bridgeMode = 'shadow';
    $('#mode-shadow-btn').classList.add('active');
    $('#mode-coop-btn').classList.remove('active');
    $('#bridge-mode-text').textContent = '桩来了 · 只读影子旁路';
    showToast('已锁定「只读影子模式」，拦截一切后台写操作');
  });

  $('#mode-coop-btn').addEventListener('click', () => {
    state.bridgeMode = 'coop';
    $('#mode-coop-btn').classList.add('active');
    $('#mode-shadow-btn').classList.remove('active');
    $('#bridge-mode-text').textContent = '桩来了 · 人机协同模式';
    showToast('已切换为「人机协同模式」，支持审核员一键回填退回草稿');
  });

  $$('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      $('#' + btn.dataset.closeModal).classList.remove('open');
    });
  });

  $$('.modal-backdrop').forEach(bd => {
    bd.addEventListener('click', (e) => {
      if (e.target === bd) bd.classList.remove('open');
    });
  });

  /* ==================== 页面一：智驾分流台 ==================== */
  function renderDashboard() {
    const pendingAll = state.orders.filter(o => o.status === 'pending');
    const pendingGreen = state.orders.filter(o => o.grade === 'green' && o.status === 'pending');
    const doneCnt = state.orders.length - pendingAll.length;
    const redCnt = state.orders.filter(o => o.grade === 'red').length;
    const amberCnt = state.orders.filter(o => o.grade === 'amber').length;
    const greenCnt = state.orders.filter(o => o.grade === 'green').length;
    const fraudCnt = state.orders.filter(o => o.fraudFlag).length;

    $('#nav-pending-count').textContent = pendingAll.length;
    $('#green-batch-cnt').textContent = pendingGreen.length;
    $('#btn-batch-pass-green').disabled = pendingGreen.length === 0;
    $('#kpi-total-demo').textContent = state.orders.length;
    $('#kpi-green-demo').textContent = greenCnt;
    $('#kpi-amber-demo').textContent = amberCnt;
    $('#kpi-red-demo').textContent = redCnt;
    $('#f-cnt-all').textContent = state.orders.length;
    $('#f-cnt-red').textContent = redCnt;
    $('#f-cnt-amber').textContent = amberCnt;
    $('#f-cnt-green').textContent = greenCnt;
    $('#f-cnt-fraud').textContent = fraudCnt;
    $('#kpi-done-text').textContent = `已人工处置 ${doneCnt} 笔`;

    const q = state.search.trim().toLowerCase();
    const list = state.orders.filter(o => {
      if (state.filter === 'red' && o.grade !== 'red') return false;
      if (state.filter === 'amber' && o.grade !== 'amber') return false;
      if (state.filter === 'green' && o.grade !== 'green') return false;
      if (state.filter === 'fraud' && !o.fraudFlag) return false;
      if (q) {
        const hay = `${o.id} ${o.vinMasked} ${o.deviceCode} ${o.team} ${o.region} ${o.tags.map(t => t.text).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const tbody = $('#order-tbody');
    if (!list.length) {
      tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;padding:34px;color:var(--ink-3);">当前筛选条件下暂无工单</td></tr>`;
      return;
    }

    tbody.innerHTML = list.map(o => {
      const gm = gradeMeta(o.grade);
      const sm = statusMeta(o.status);
      const tagsHtml = o.tags.map(t => `<span class="pill pill-${t.level}">${t.code} · ${t.text}</span>`).join('');
      return `
        <tr data-order-id="${o.id}">
          <td class="nowrap"><span class="pill ${gm.cls}">${gm.label}</span></td>
          <td class="order-id-cell nowrap">
            <strong class="mono">${o.id}</strong>
            <span class="mono">${o.vinMasked}</span>
          </td>
          <td class="order-id-cell nowrap">
            <strong class="mono">${o.deviceCode}</strong>
            <span>${o.brand}</span>
          </td>
          <td><div class="rule-tags">${tagsHtml}</div></td>
          <td class="nowrap"><span class="score-chip num">${o.score.toFixed(1)}</span> <span style="font-size:11.5px;color:var(--ink-3);">/ 5.0</span></td>
          <td class="order-id-cell nowrap">
            <strong style="font-weight:500;">${o.team}</strong>
            <span>${o.region} · ${o.submittedAt.slice(5)}</span>
          </td>
          <td class="num nowrap" style="color:var(--ink-2);">${o.elapsedSec}</td>
          <td class="nowrap"><span class="pill ${sm.cls}">${sm.label}</span></td>
          <td style="text-align:right;" class="nowrap">
            <button class="btn btn-secondary" style="height:30px;padding:0 11px;font-size:12px;" data-open-order="${o.id}">进入精审</button>
          </td>
        </tr>
      `;
    }).join('');

    tbody.querySelectorAll('tr[data-order-id]').forEach(tr => {
      tr.addEventListener('click', () => {
        openOrderInWorkbench(tr.dataset.orderId);
      });
    });
  }

  function openOrderInWorkbench(orderId, targetSlot) {
    const order = state.orders.find(o => o.id === orderId);
    if (!order) return;
    state.currentOrderId = order.id;
    state.currentSlot = targetSlot || order.defaultSlot;
    state.compareOn = Boolean(order.compare && state.currentSlot === order.compare.slot);
    switchView('workbench');
  }

  $$('#dash-filters .filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      state.filter = btn.dataset.filter;
      $$('#dash-filters .filter-pill').forEach(b => b.classList.toggle('active', b === btn));
      renderDashboard();
    });
  });

  $('#dash-search').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderDashboard();
  });

  $('#btn-batch-pass-green').addEventListener('click', () => {
    let cnt = 0;
    state.orders.forEach(o => {
      if (o.grade === 'green' && o.status === 'pending') {
        o.status = 'approved';
        cnt += 1;
      }
    });
    if (cnt > 0) {
      renderDashboard();
      showToast(`已一键批量放行 ${cnt} 笔高置信绿灯工单，并写入数字摘要回执`);
    }
  });

  $('#btn-reset-demo').addEventListener('click', () => {
    state.orders = JSON.parse(JSON.stringify(DATA.orders));
    state.filter = 'all';
    state.search = '';
    $('#dash-search').value = '';
    $$('#dash-filters .filter-pill').forEach(b => b.classList.toggle('active', b.dataset.filter === 'all'));
    renderDashboard();
    showToast(`已重置全部 ${state.orders.length} 笔实景演示工单状态`);
  });

  $('#btn-open-report-shortcut').addEventListener('click', () => {
    switchView('rules');
    setRulesSubView('report');
  });

  /* ==================== 页面二：副驾精审画布 ==================== */
  function getCurrentOrder() {
    return state.orders.find(o => o.id === state.currentOrderId) || state.orders[0];
  }

  function renderWorkbench() {
    const order = getCurrentOrder();

    // 1. 下拉工单切换器
    const sel = $('#wb-case-select');
    sel.innerHTML = state.orders.map(o => {
      const tag = o.grade === 'red' ? '[红]' : o.grade === 'amber' ? '[黄]' : '[绿]';
      const st = o.status === 'pending' ? '' : ` · ${statusMeta(o.status).label}`;
      return `<option value="${o.id}" ${o.id === order.id ? 'selected' : ''}>${tag} ${o.id}${st}</option>`;
    }).join('');

    $('#wb-case-meta').innerHTML = `
      <div><b>施工团队</b>${order.team}</div>
      <div><b>安装区域</b>${order.region}</div>
      <div><b>脱敏车架号</b><span class="mono" style="font-size:10.5px;">${order.vinMasked}</span></div>
      <div><b>处置状态</b>${statusMeta(order.status).label}</div>
    `;

    // 2. 11 类施工槽位列表
    const slotListEl = $('#wb-slot-list');
    slotListEl.innerHTML = DATA.slotMeta.map(sm => {
      const st = order.slotStatus[sm.key] || { grade: 'green', note: '核验通过' };
      const imgPath = `assets/${order.assetDir}/${sm.file}`;
      const activeCls = sm.key === state.currentSlot ? 'active' : '';
      return `
        <button class="slot-item ${activeCls}" data-slot="${sm.key}">
          <img class="slot-thumb" src="${imgPath}" alt="${sm.key}" loading="lazy" />
          <div class="slot-info">
            <strong>${sm.key}</strong>
            <span>${st.note}</span>
          </div>
          <i class="status-dot ${st.grade}" title="${gradeMeta(st.grade).label}"></i>
        </button>
      `;
    }).join('');

    slotListEl.querySelectorAll('.slot-item').forEach(btn => {
      btn.addEventListener('click', () => {
        state.currentSlot = btn.dataset.slot;
        state.compareOn = Boolean(order.compare && state.currentSlot === order.compare.slot);
        renderWorkbench();
      });
    });

    // 3. 中栏主图与工具条
    const curSlotMeta = DATA.slotMeta.find(s => s.key === state.currentSlot) || DATA.slotMeta[0];
    const curSlotSt = order.slotStatus[state.currentSlot] || { grade: 'green', note: '通过' };
    $('#wb-canvas-title').textContent = `${state.currentSlot}`;
    const cb = $('#wb-canvas-badge');
    cb.className = `pill ${gradeMeta(curSlotSt.grade).cls}`;
    cb.textContent = `${curSlotMeta.cat} · ${curSlotSt.note}`;

    const hasCompare = Boolean(order.compare && state.currentSlot === order.compare.slot);
    const cmpBtn = $('#toggle-compare');
    cmpBtn.style.display = hasCompare ? 'inline-flex' : 'none';
    cmpBtn.classList.toggle('on', hasCompare && state.compareOn);

    $('#toggle-bbox').classList.toggle('on', state.showBbox);
    $('#toggle-loupe').classList.toggle('on', state.loupeOn);

    const imgPath = `assets/${order.assetDir}/${curSlotMeta.file}`;
    const singleStage = $('#stage-single');
    const compareStage = $('#stage-compare');
    const mainImg = $('#wb-main-img');

    if (hasCompare && state.compareOn) {
      singleStage.style.display = 'none';
      compareStage.style.display = 'grid';
      $('#wb-loupe').style.display = 'none';
      compareStage.innerHTML = `
        <div class="compare-pane hit">
          <div class="compare-pane-head">
            <span class="pill pill-red">${order.compare.currentTitle}</span>
            <span class="mono" style="color:var(--red-ink);font-weight:700;">视觉同源 ${order.compare.similarity}</span>
          </div>
          <div class="compare-img-wrap"><img src="${imgPath}" alt="当前待审图" /></div>
          <div style="font-size:11.5px;color:var(--ink-2);">${order.compare.currentMeta}</div>
        </div>
        <div class="compare-pane">
          <div class="compare-pane-head">
            <span class="pill pill-dark">${order.compare.histTitle}</span>
            <span class="mono" style="color:var(--ink-3);white-space:nowrap;">均值差 ${order.compare.mad}</span>
          </div>
          <div class="compare-img-wrap"><img src="${order.compare.histImg}" alt="历史原单图" /></div>
          <div style="font-size:11.5px;color:var(--ink-2);">${order.compare.histMeta}</div>
        </div>
      `;
    } else {
      singleStage.style.display = 'inline-flex';
      compareStage.style.display = 'none';
      mainImg.src = imgPath;
      renderBboxes(order, state.currentSlot);
    }

    // 4. 三方设备编号逐位比对
    renderTripleVerify(order);

    // 5. 右栏独立裁判证据链
    $('#wb-rule-ver').textContent = `规则 v2.4.1 · ${order.elapsedSec}`;
    const vb = $('#wb-verdict-box');
    vb.className = `verdict-box ${order.grade}`;
    $('#wb-verdict-title').textContent = gradeMeta(order.grade).label;
    $('#wb-score-pill').textContent = `${order.score.toFixed(1)} / 5.0`;
    $('#wb-verdict-desc').textContent = order.summary;

    $('#wb-dim-grid').innerHTML = order.dims.map(d => `
      <div class="dim-item">
        <div class="dim-item-top"><span>${d.name}</span><b class="num">${d.score.toFixed(1)}</b></div>
        <div class="dim-bar"><i style="width:${(d.score / 5) * 100}%"></i></div>
      </div>
    `).join('');

    $('#wb-evidence-list').innerHTML = order.evidences.map(ev => `
      <div class="ev-card ${ev.level}">
        <div class="ev-head">
          <span class="ev-code">${ev.code}</span>
          <span class="ev-slot">${ev.slot}</span>
          <span class="pill ${gradeMeta(ev.level).cls}" style="font-size:11px;padding:1px 7px;">${ev.level === 'red' ? '拦截' : ev.level === 'amber' ? '复核' : '通过'}</span>
        </div>
        <div class="ev-body"><strong style="color:var(--ink-1);">${ev.title}</strong><br/>${ev.detail}</div>
        <div class="ev-dual">
          <span>${ev.ocr}</span>
          <span>${ev.vlm}</span>
        </div>
      </div>
    `).join('');

    $('#wb-reject-text').value = order.rejectDraft;
  }

  function renderBboxes(order, slot) {
    const layer = $('#wb-bbox-layer');
    const boxes = (order.bboxes && order.bboxes[slot]) || [];
    if (!state.showBbox || !boxes.length) {
      layer.innerHTML = '';
      return;
    }
    layer.innerHTML = boxes.map(b => {
      const posCls = b.pos === 'bottom' ? 'bottom' : '';
      return `
        <div class="ai-box ${b.level}" style="left:${b.x}%;top:${b.y}%;width:${b.w}%;height:${b.h}%;">
          <span class="ai-box-tag ${posCls}">${b.label}</span>
        </div>
      `;
    }).join('');
  }

  function renderTripleVerify(order) {
    const base = order.deviceCode;
    const rows = [
      { label: '工单系统登记', val: order.deviceCode },
      { label: '铭牌视觉识别', val: order.ocrCode },
      { label: '安装报告手写', val: order.reportCode }
    ];
    let hasMismatch = false;
    const html = rows.map(r => {
      const chars = [...r.val].map((ch, idx) => {
        const diff = ch !== base[idx];
        if (diff) hasMismatch = true;
        return `<span class="ch ${diff ? 'mismatch' : ''}">${ch}</span>`;
      }).join('');
      const rowOk = r.val === base;
      return `
        <div class="tv-row">
          <span class="tv-label">${r.label}</span>
          <div class="char-strip">${chars}</div>
          <span style="text-align:right;font-size:11.5px;font-weight:600;color:${rowOk ? 'var(--green-ink)' : 'var(--red-ink)'};">${rowOk ? '逐位匹配' : '末位异常'}</span>
        </div>
      `;
    }).join('');
    $('#tv-rows').innerHTML = html;
    const pill = $('#tv-status-pill');
    if (hasMismatch) {
      pill.className = 'pill pill-red';
      pill.textContent = '发现字符位冲突（已标红）';
    } else {
      pill.className = 'pill pill-green';
      pill.textContent = '15 位三方完全一致';
    }
  }

  /* 2.2x 真实局部放大镜 */
  const mainImgEl = $('#wb-main-img');
  const loupeEl = $('#wb-loupe');
  const vpEl = $('#canvas-viewport');

  mainImgEl.addEventListener('mousemove', (e) => {
    if (!state.loupeOn || state.compareOn) {
      loupeEl.style.display = 'none';
      return;
    }
    const imgRect = mainImgEl.getBoundingClientRect();
    const vpRect = vpEl.getBoundingClientRect();
    const x = e.clientX - imgRect.left;
    const y = e.clientY - imgRect.top;
    if (x < 0 || y < 0 || x > imgRect.width || y > imgRect.height) {
      loupeEl.style.display = 'none';
      return;
    }
    const zoom = 2.2;
    const lw = 176;
    const lh = 176;
    loupeEl.style.display = 'block';
    loupeEl.style.backgroundImage = `url('${mainImgEl.src}')`;
    loupeEl.style.backgroundSize = `${imgRect.width * zoom}px ${imgRect.height * zoom}px`;
    loupeEl.style.backgroundPosition = `${-(x * zoom - lw / 2)}px ${-(y * zoom - lh / 2)}px`;
    loupeEl.style.left = `${e.clientX - vpRect.left - lw / 2}px`;
    loupeEl.style.top = `${e.clientY - vpRect.top - lh / 2}px`;
  });

  mainImgEl.addEventListener('mouseleave', () => {
    loupeEl.style.display = 'none';
  });

  $('#toggle-bbox').addEventListener('click', () => {
    state.showBbox = !state.showBbox;
    renderWorkbench();
  });

  $('#toggle-loupe').addEventListener('click', () => {
    state.loupeOn = !state.loupeOn;
    if (state.loupeOn && state.compareOn) {
      state.compareOn = false;
    }
    renderWorkbench();
    if (state.loupeOn) showToast('已开启 2.2× 放大镜，将鼠标移至照片上方即可局部精查');
  });

  $('#toggle-compare').addEventListener('click', () => {
    state.compareOn = !state.compareOn;
    if (state.compareOn) state.loupeOn = false;
    renderWorkbench();
  });

  $('#wb-case-select').addEventListener('change', (e) => {
    openOrderInWorkbench(e.target.value);
  });

  $('#btn-prev-case').addEventListener('click', () => {
    const idx = state.orders.findIndex(o => o.id === state.currentOrderId);
    const prev = state.orders[(idx - 1 + state.orders.length) % state.orders.length];
    openOrderInWorkbench(prev.id);
  });

  $('#btn-next-case').addEventListener('click', () => {
    const idx = state.orders.findIndex(o => o.id === state.currentOrderId);
    const next = state.orders[(idx + 1) % state.orders.length];
    openOrderInWorkbench(next.id);
  });

  $('#btn-copy-reason').addEventListener('click', () => {
    const txt = $('#wb-reject-text').value;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).catch(() => {});
    }
    showToast('已复制规范退回意见，可直接粘贴至原业务系统退回框');
  });

  function decideOrder(newStatus, msg) {
    const order = getCurrentOrder();
    order.status = newStatus;
    renderDashboard();
    renderWorkbench();
    showToast(`${order.id} ${msg}（已生成审计摘要回执）`);
  }

  $('#btn-act-approve').addEventListener('click', () => decideOrder('approved', '已人工确认放行'));
  $('#btn-act-reject').addEventListener('click', () => decideOrder('rejected', '已附证驳回并归档证据'));
  $('#btn-act-escalate').addEventListener('click', () => decideOrder('escalated', '已转交审核主管复核'));

  /* ==================== 页面三：全库反作弊雷达 ==================== */
  function renderRadar() {
    const fc = DATA.fraudCases[state.fraudIdx] || DATA.fraudCases[0];
    $('#radar-case-title').textContent = `${fc.type} · 视觉溯源对照`;
    $('#radar-case-sub').textContent = `涉及槽位：${fc.slot} ｜ 关联施工队：${fc.team}`;
    $('#radar-left-id').textContent = fc.orderId;
    $('#radar-right-id').textContent = fc.histOrderId;
    $('#radar-left-img').src = fc.leftImg;
    $('#radar-right-img').src = fc.rightImg;
    $('#radar-left-cap').textContent = fc.leftCaption;
    $('#radar-right-cap').textContent = fc.rightCaption;
    $('#radar-sim-val').textContent = fc.similarity;
    $('#radar-gap-val').textContent = fc.daysGap.includes('天') ? `间隔 ${fc.daysGap}` : fc.daysGap;
    $('#radar-mad-val').textContent = fc.mad.startsWith('0.') ? `特征均值差 ${fc.mad}` : fc.mad;
    $('#radar-finding').innerHTML = `<strong>风控核验结论：</strong>${fc.finding}`;

    const listEl = $('#fraud-case-list');
    listEl.innerHTML = DATA.fraudCases.map((item, idx) => `
      <div class="fraud-alert-item ${idx === state.fraudIdx ? 'active' : ''}" data-fc-idx="${idx}">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
          <span class="pill pill-red">${item.type}</span>
          <span class="mono" style="font-size:11.5px;color:var(--ink-3);">${item.orderId}</span>
        </div>
        <strong>${item.slot} · 相似度/置信度 ${item.similarity}</strong>
        <p>${item.team} · ${item.daysGap}</p>
      </div>
    `).join('');

    listEl.querySelectorAll('.fraud-alert-item').forEach(el => {
      el.addEventListener('click', () => {
        state.fraudIdx = Number(el.dataset.fcIdx);
        renderRadar();
      });
    });

    $('#team-risk-tbody').innerHTML = DATA.teamRiskRank.map(t => `
      <tr>
        <td><strong>${t.team}</strong></td>
        <td>${t.region}</td>
        <td class="num">${t.total} 笔</td>
        <td class="num" style="font-weight:600;">${t.rejectRate}</td>
        <td class="num">${t.dupCount > 0 ? `<span class="pill pill-red">${t.dupCount} 次命中</span>` : '<span style="color:var(--ink-3);">0 次</span>'}</td>
        <td style="color:var(--ink-2);">${t.topIssue}</td>
        <td><span class="pill pill-${t.level}">${t.level === 'red' ? '高危重点核查' : t.level === 'amber' ? '持续关注' : '示范免抽检'}</span></td>
      </tr>
    `).join('');
  }

  $('#btn-radar-jump').addEventListener('click', () => {
    const fc = DATA.fraudCases[state.fraudIdx] || DATA.fraudCases[0];
    openOrderInWorkbench(fc.orderId, fc.slot);
  });

  /* ==================== 页面四：规则中心与影子报告 ==================== */
  function setRulesSubView(sub) {
    $$('.sub-switch .sub-btn').forEach(b => b.classList.toggle('active', b.dataset.sub === sub));
    $('#sub-view-report').style.display = sub === 'report' ? 'block' : 'none';
    $('#sub-view-config').style.display = sub === 'config' ? 'block' : 'none';
    $('#btn-print-report').style.display = sub === 'report' ? 'inline-flex' : 'none';
  }

  $$('.sub-switch .sub-btn').forEach(btn => {
    btn.addEventListener('click', () => setRulesSubView(btn.dataset.sub));
  });

  $('#btn-print-report').addEventListener('click', () => {
    window.print();
  });

  function renderRulesView() {
    const listEl = $('#rules-list');
    listEl.innerHTML = state.rules.map((r, idx) => `
      <div class="rule-row">
        <div>
          <span class="ev-code">${r.code}</span>
          <div style="font-size:11px;color:var(--ink-3);margin-top:3px;">${r.group}</div>
        </div>
        <div>
          <strong style="font-size:13px;color:var(--ink-1);display:block;">${r.name}</strong>
          <span style="font-size:12px;color:var(--ink-2);">${r.desc}</span>
        </div>
        <div class="rule-mode-seg" data-rule-idx="${idx}">
          <button data-mode="red" class="${r.mode === 'red' ? 'sel-red' : ''}">红灯否决</button>
          <button data-mode="amber" class="${r.mode === 'amber' ? 'sel-amber' : ''}">黄灯复核</button>
          <button data-mode="off" class="${r.mode === 'off' ? 'sel-off' : ''}">关闭</button>
        </div>
      </div>
    `).join('');

    listEl.querySelectorAll('.rule-mode-seg button').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.parentElement.dataset.ruleIdx);
        state.rules[idx].mode = btn.dataset.mode;
        renderRulesView();
        showToast(`已热更新规则 ${state.rules[idx].code}，无需重启或改代码`);
      });
    });

    $('#industry-matrix').innerHTML = DATA.industries.map(ind => `
      <div style="padding:10px 12px;border-radius:10px;border:1px solid var(--border-light);background:var(--bg-soft);display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <div>
          <strong style="font-size:13px;color:var(--ink-1);">${ind.name}</strong>
          <div style="font-size:11.5px;color:var(--ink-3);margin-top:2px;">${ind.slotsCount} 槽位 · ${ind.rulesCount} 规则 · ${ind.brandPack}</div>
        </div>
        <span class="pill ${ind.id === 'ev_charger' ? 'pill-dark' : 'pill-neutral'}">${ind.status}</span>
      </div>
    `).join('');

    updateThresholdSim(state.threshold);
  }

  function updateThresholdSim(val) {
    state.threshold = Number(val);
    $('#threshold-val').textContent = state.threshold.toFixed(1);
    const delta = (state.threshold - 4.0) * 18;
    const green = Math.max(46, Math.min(82, 70.3 - delta));
    const amber = Math.max(8, Math.min(39, 15.4 + delta));
    const save = Math.max(54, Math.min(86, 78.6 - delta * 0.72));
    $('#sim-green-pct').textContent = green.toFixed(1) + '%';
    $('#sim-amber-pct').textContent = amber.toFixed(1) + '%';
    $('#sim-save-pct').textContent = save.toFixed(1) + '%';
  }

  $('#threshold-slider').addEventListener('input', (e) => {
    updateThresholdSim(e.target.value);
  });

  /* ==================== 键盘快捷键（现场投屏超顺手） ==================== */
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;
    if (e.key === '1') switchView('dashboard');
    if (e.key === '2') switchView('workbench');
    if (e.key === '3') switchView('radar');
    if (e.key === '4') switchView('rules');
    if (e.key === 'Escape') {
      $$('.modal-backdrop.open').forEach(m => m.classList.remove('open'));
    }
  });

  /* 初始渲染 */
  renderDashboard();
  renderRadar();
  renderRulesView();
})();
