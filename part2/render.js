/* render.js — turns window.SLIDES into <section class="slide …">.
   Reads slides-data.js. Outputs into <deck-stage id="deck">.
   ========================================================================= */
(function(){
  const e = (tag, cls, html) => {
    const x = document.createElement(tag);
    if (cls) x.className = cls;
    if (html != null) x.innerHTML = html;
    return x;
  };
  const esc = (s) => String(s == null ? '' : s);

  // ---- Common chrome ----
  function chrome(s, total){
    const parts = [];
    parts.push(`<div class="brand-dot"><span class="brand-dot__glyph"></span><span class="brand-dot__label">NIKOKOBO</span></div>`);
    parts.push(`<div class="slide-meta"><span>${esc(s.label||'')}</span><span class="sep">·</span><span>${esc(s.no||'')} / ${total}</span></div>`);
    parts.push(`<div class="footer-rule"></div>`);
    parts.push(`<div class="footer-label">${esc(s.kicker||s.label||'')}</div>`);
    parts.push(`<div class="brand-mark-br"><img src="assets/nikokobo-wordmark-dark-cropped.png" alt=""></div>`);
    if (s.ghost) parts.push(`<div class="ghost-numeral">${esc(s.ghost)}</div>`);
    return parts.join('');
  }

  // ---- Templates ----
  const T = {};

  T.cover = (s) => `
    <div class="stack">
      <div class="kicker">${esc(s.kicker||'')}</div>
      <div class="hero">${esc(s.hero||'')}</div>
      ${s.subhero ? `<div class="subhero">${s.subhero}</div>` : ''}
      ${s.lead ? `<div class="lead">${s.lead}</div>` : ''}
    </div>
    ${s.author ? `<div class="author">${esc(s.author)}</div>` : ''}
  `;

  T.section = (s) => `
    <div class="stack">
      <div class="chapter-line">
        <div class="kicker">${esc(s.kicker||'')}</div>
        <div class="underline"></div>
      </div>
      <div class="heading">${esc(s.heading||'')}</div>
      ${s.lead ? `<div class="lead">${s.lead}</div>` : ''}
    </div>
  `;

  T.closing = (s) => `
    <div class="top-meta"><div class="label">${esc(s.kicker||'')}</div></div>
    <div class="hero">${esc(s.hero||'')}</div>
    <div class="sub">${esc(s.sub||'')}</div>
    <div class="signature"><span class="dash"></span>${esc(s.signature||'')}</div>
    <div class="wm-closing"></div>
  `;

  T.compare = (s) => {
    const col = (mode, label, title, items) => {
      const li = (items||[]).map(it => `<li>${esc(it)}</li>`).join('');
      return `<div class="col col--${mode||'mute'}">
        <div class="col-label">${esc(label||'')}</div>
        ${title?`<div class="col-title">${esc(title)}</div>`:''}
        <ul class="col-list">${li}</ul>
      </div>`;
    };
    return `
      <div class="stack">
        <div class="kicker kicker--${s.accent||'accent'}">${esc(s.kicker||'')}</div>
        <div class="heading">${esc(s.heading||'')}</div>
        <div class="cols">
          ${col(s.leftMode, s.leftTitle||'', '', s.leftItems)}
          ${col(s.rightMode, s.rightTitle||'', '', s.rightItems)}
        </div>
        ${s.foot?`<div class="footer-note">${esc(s.foot)}</div>`:''}
      </div>
    `;
  };

  T.checklist = (s) => `
    <div class="stack">
      <div class="kicker kicker--${s.accent||'positive'}">${esc(s.kicker||'')}</div>
      <div class="heading">${esc(s.heading||'')}</div>
      <ul class="checks">${(s.items||[]).map(i=>`<li>${esc(i)}</li>`).join('')}</ul>
      ${s.foot?`<div class="footer-note">${esc(s.foot)}</div>`:''}
    </div>
  `;

  T.list = (s) => {
    const tag = s.listType === 'ul' ? 'ul' : 'ol';
    const li = (s.items||[]).map(i=>`<li>${esc(i)}</li>`).join('');
    return `
      <div class="stack">
        <div class="kicker kicker--${s.accent||'accent'}">${esc(s.kicker||'')}</div>
        <div class="heading">${esc(s.heading||'')}</div>
        <${tag} class="bullets">${li}</${tag}>
        ${s.summary?`<div class="list-summary">${esc(s.summary)}</div>`:''}
      </div>
    `;
  };

  T.callout = (s) => `
    <div class="stack">
      <div class="kicker kicker--${s.accent||'accent'}">${esc(s.kicker||'')}</div>
      <div class="heading">${esc(s.heading||'')}</div>
      <div class="callout callout--${s.calloutType||'positive'}">
        <div class="lead">${esc(s.body||'')}</div>
      </div>
    </div>
  `;

  T.steps = (s) => {
    const items = (s.steps||[]).map((st,i)=>`
      <div class="step">
        <div class="step-num">${String(i+1).padStart(2,'0')}</div>
        <div class="step-body">${esc(st)}</div>
      </div>
    `).join('');
    return `
      <div class="stack">
        <div class="kicker kicker--${s.accent||'accent'}">${esc(s.kicker||'')}</div>
        <div class="heading">${esc(s.heading||'')}</div>
        <div class="steps-list">${items}</div>
        ${s.foot?`<div class="footer-note">${esc(s.foot)}</div>`:''}
      </div>
    `;
  };

  T.quote = (s) => `
    <div class="stack">
      <div class="kicker kicker--${s.accent||'accent'}">${esc(s.kicker||'')}</div>
      <div class="quote-mark">"</div>
      <div class="quote-text">${esc(s.quote||'')}</div>
      ${s.attr?`<div class="attribution">${esc(s.attr)}</div>`:''}
    </div>
  `;

  T.table = (s) => {
    const ths = (s.headers||[]).map(h=>`<th>${esc(h)}</th>`).join('');
    const trs = (s.rows||[]).map(row=>{
      const tds = row.map(c=>{
        if (c && typeof c === 'object') return `<td class="${esc(c.cls||'')}">${esc(c.text||'')}</td>`;
        return `<td>${esc(c)}</td>`;
      }).join('');
      return `<tr>${tds}</tr>`;
    }).join('');
    return `
      <div class="stack">
        <div class="kicker kicker--${s.accent||'accent'}">${esc(s.kicker||'')}</div>
        <div class="heading">${esc(s.heading||'')}</div>
        <table class="brand-table">
          <thead><tr>${ths}</tr></thead>
          <tbody>${trs}</tbody>
        </table>
        ${s.foot?`<div class="footer-note">${esc(s.foot)}</div>`:''}
      </div>
    `;
  };

  T.chat = (s) => {
    const rows = (s.bubbles||[]).map(b=>{
      const dir = b.dir==='out' ? 'out' : 'in';
      const cls = dir==='out' ? 'chat-bubble chat-bubble--accent' : 'chat-bubble';
      return `<div class="chat-row chat-row--${dir}"><div class="${cls}">${esc(b.text||'')}</div></div>`;
    }).join('');
    return `
      <div class="stack">
        <div class="kicker kicker--${s.accent||'accent'}">${esc(s.kicker||'')}</div>
        <div class="heading">${esc(s.heading||'')}</div>
        <div class="chat-thread">${rows}</div>
        ${s.foot?`<div class="footer-note">${esc(s.foot)}</div>`:''}
      </div>
    `;
  };

  T.agenda = (s) => {
    const cards = (s.cards||[]).map(c=>`
      <div class="card">
        <div class="num">${esc(c.num||'')}</div>
        <div class="ttl">${esc(c.ttl||'')}</div>
        <div class="desc">${esc(c.desc||'')}</div>
      </div>
    `).join('');
    return `
      <div class="stack">
        <div class="kicker kicker--${s.accent||'accent'}">${esc(s.kicker||'')}</div>
        <div class="heading">${esc(s.heading||'')}</div>
        ${s.lead?`<div class="lead">${esc(s.lead)}</div>`:''}
        <div class="cards">${cards}</div>
      </div>
    `;
  };

  // ---- VS Code mockup ----
  function vscodeBody(s){
    const view = s.vscodeView || 'welcome';
    const hl = s.highlight || '';

    const activity = `
      <div class="vscode-activity">
        <div class="ico">📄</div>
        <div class="ico">🔍</div>
        <div class="ico">⎇</div>
        <div class="ico">▶</div>
        <div class="ico ${hl==='extension'?'highlight':''}">▦</div>
        ${view==='with-claude' ? `<div class="ico ${(hl==='spark-all'||hl==='spark-activity')?'highlight':''}" style="color:var(--accent)">✱</div>` : ''}
      </div>
    `;

    const titlebar = `
      <div class="vscode-titlebar">
        <div class="dots"><div class="dot dot--r"></div><div class="dot dot--y"></div><div class="dot dot--g"></div></div>
        <div class="ttl">Visual Studio Code</div>
      </div>
    `;

    const tabs = `
      <div class="vscode-tabs">
        <div class="tab active">Welcome</div>
      </div>
    `;

    let sidebar = '';
    if (view === 'install') {
      sidebar = `
        <div class="vscode-sidebar">
          <div class="sb-head">EXTENSIONS</div>
          <div class="sb-row" style="padding:8px 16px; color:#969696; font-size:12px;">claude code</div>
          <div class="sb-row" style="padding-left:16px; color:#fff;">✱ Claude Code</div>
          <div class="sb-row" style="padding-left:32px; color:#969696; font-size:11px;">Anthropic · Install</div>
        </div>`;
    } else if (s.sidebarState === 'dummy20') {
      const files = ['議事録_2024_05_15.md','契約書_案件A_v2.pdf','請求書_5月分.pdf','写真_001.jpg','写真_002.jpg','memo.txt','見積書_NEW.pdf','プレゼン資料.pptx','スクショ_001.png','レシート_0512.jpg','旅行_予定表.xlsx','TODO.md','日記_0510.txt','報告書.docx','分析_2024Q1.xlsx','名刺_スキャン.jpg','recipe.md','設計書_v3.pdf','ベンチマーク.csv','README.txt'];
      sidebar = `<div class="vscode-sidebar">
        <div class="sb-head">EXPLORER</div>
        <div class="sb-row folder open">整理テスト</div>
        ${files.map(f=>`<div class="sb-row">${f}</div>`).join('')}
      </div>`;
    } else if (s.sidebarState === 'organized') {
      sidebar = `<div class="vscode-sidebar">
        <div class="sb-head">EXPLORER</div>
        <div class="sb-row folder open">整理テスト</div>
        <div class="sb-row folder">📁 ドキュメント/</div>
        <div class="sb-row folder">📁 画像/</div>
        <div class="sb-row folder">📁 PDF/</div>
        <div class="sb-row folder">📁 表計算/</div>
        <div class="sb-row folder">📁 その他/</div>
      </div>`;
    } else {
      sidebar = `<div class="vscode-sidebar">
        <div class="sb-head">EXPLORER</div>
        <div class="sb-row folder">フォルダーを開く</div>
      </div>`;
    }

    let editor = '';
    if (view === 'install') {
      editor = `<div class="vscode-editor">
        <div class="welcome-title">Claude Code</div>
        <div class="welcome-sub">Anthropic · v1.0.x · Agentic coding tool</div>
        <div class="welcome-section">DETAILS</div>
        <div class="welcome-link">Use Claude inside VS Code</div>
        <div class="welcome-link">Sign in with Anthropic account</div>
        <div style="margin-top:24px; display:inline-block; background:#0e639c; color:#fff; padding:8px 20px; border-radius:4px; font-size:13px;">Install</div>
      </div>`;
    } else {
      editor = `<div class="vscode-editor">
        <div class="welcome-title">Welcome</div>
        <div class="welcome-sub">Editing evolved</div>
        <div class="welcome-section">START</div>
        <div class="welcome-link">New File...</div>
        <div class="welcome-link">Open File...</div>
        <div class="welcome-link">Open Folder...</div>
        <div class="welcome-section">RECENT</div>
        <div class="welcome-link">No recent folders</div>
      </div>`;
    }

    let claude = '';
    if (view === 'with-claude') {
      let inner = '';
      if (s.claudeState === 'permission-ls') {
        inner = `
          <div class="msg-user">ダウンロードフォルダの「memo.pdf」を読んで、要点を3つ教えて</div>
          <div class="msg-ai">了解しました。まずフォルダの中身を確認します。</div>
          <div class="perm-box">
            <div class="perm-title">⚠ Bash command permission</div>
            <div>Claude Code wants to run:</div>
            <code class="perm-cmd">ls ~/Downloads</code>
            <div class="perm-btns">
              <div class="btn btn--yes">Yes</div>
              <div class="btn">Yes, don't ask again</div>
              <div class="btn">No</div>
            </div>
          </div>`;
      } else if (s.claudeState === 'permission-py') {
        inner = `
          <div class="msg-user">「整理テスト」の中に、ダミーで20個ファイル作って</div>
          <div class="msg-ai">了解。Python で20個のダミーファイルを生成します。</div>
          <div class="perm-box">
            <div class="perm-title">⚠ Bash command permission</div>
            <div>Run Python script to create 20 files:</div>
            <code class="perm-cmd">python3 create_dummy.py</code>
            <div class="perm-btns">
              <div class="btn btn--yes">Yes</div>
              <div class="btn">Yes, don't ask again</div>
              <div class="btn">No</div>
            </div>
          </div>`;
      } else {
        inner = `
          <div class="msg-ai">こんにちは。私は Claude です。何をお手伝いしましょうか？</div>`;
      }
      claude = `<div class="vscode-claude">
        <div class="claude-head">
          <div class="claude-spark">✱</div>
          <div class="claude-title">Claude Code</div>
        </div>
        <div class="claude-msgs">${inner}</div>
        <div class="claude-input">Ask Claude anything…</div>
      </div>`;
    } else {
      // Empty fourth column
      claude = `<div class="vscode-claude" style="display:none"></div>`;
    }

    const status = `<div class="vscode-status">
      <span>main</span>
      <span>0 errors</span>
      <span style="margin-left:auto" class="spark">✱ Claude Code</span>
    </div>`;

    let rings = '';
    if (hl === 'spark-all' || hl === 'spark-activity') {
      rings += `<div class="ring ring--act"></div>`;
    }

    // Adjust grid if no claude column
    const noClaude = (view !== 'with-claude');
    const winStyle = noClaude
      ? 'grid-template-columns: 56px 240px 1fr;'
      : '';
    const claudeRender = noClaude ? '' : claude;
    const editorSpan = noClaude ? 'style="grid-column:3"' : '';

    return `
      <div class="stack-text">
        <div class="kicker kicker--${s.accent||'accent'}">${esc(s.kicker||'')}</div>
        <div class="heading">${esc(s.heading||'')}</div>
      </div>
      <div class="vscode-window" style="${winStyle}">
        ${titlebar}
        ${activity}
        ${tabs}
        ${sidebar}
        <div class="vscode-editor" ${editorSpan} style="grid-row:3; ${noClaude?'grid-column:3':''}">
          ${editor.replace(/^<div class="vscode-editor">|<\/div>$/g,'')}
        </div>
        ${claudeRender}
        ${status}
        ${rings}
      </div>
      ${s.foot?`<div class="footer-note">${esc(s.foot)}</div>`:''}
    `;
  }
  T.vscode = vscodeBody;

  // ---- Build deck ----
  function build(){
    const stage = document.getElementById('deck');
    if (!stage || !window.SLIDES) return;
    const total = window.SLIDES.length;
    const frag = document.createDocumentFragment();
    window.SLIDES.forEach((s,i)=>{
      const sec = document.createElement('section');
      sec.className = `slide slide--${s.tpl}`;
      sec.dataset.accent = s.accent || 'accent';
      sec.dataset.screenLabel = `${String(i+1).padStart(2,'0')} ${s.label||s.tpl}`;
      const fn = T[s.tpl];
      const body = fn ? fn(s) : `<div class="stack"><div class="heading">[${s.tpl}] not implemented</div></div>`;
      sec.innerHTML = chrome(s, total) + body;
      frag.appendChild(sec);
    });
    stage.appendChild(frag);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();
