(() => {
  'use strict';

  const lessons = window.SCRATCH_LESSONS || [];
  const main = document.getElementById('main');
  const sidebar = document.getElementById('sidebar-list');
  const filters = [
    ['all', '全部实验'], ['math', '数学与算法'], ['physics', '物理与工程'],
    ['environment', '生命与环境'], ['economics', '经济与决策']
  ];
  const phases = [['observe', '观察效果'], ['build', '动手搭建'], ['verify', '运行检验'], ['extend', '提高挑战']];
  const state = { filter: 'all', search: '', lesson: null, phase: 0, media: 'art' };
  const escape = (value) => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const cover = lesson => `assets/${lesson.slug}/cover.png`;
  const lessonLink = lesson => `#lesson=${lesson.slug}`;

  function renderSidebar() {
    sidebar.innerHTML = lessons.map(lesson => `<a class="side-link" href="${lessonLink(lesson)}" ${state.lesson?.slug === lesson.slug ? 'aria-current="page"' : ''}>
      <span class="mono">${lesson.number}</span><span><strong>${escape(lesson.shortTitle)}</strong><small>${escape(lesson.subject)}</small></span>
    </a>`).join('');
  }

  function renderCatalog() {
    state.lesson = null;
    document.title = 'Scratch 跨学科实验室 · 10 个动手编程项目';
    main.innerHTML = `<section class="intro" aria-labelledby="page-title">
      <div class="intro-copy"><p class="eyebrow">从一个问题，开始一次实验</p>
        <h1 id="page-title"><span>把学科问题，</span><span>搭成能运行的实验。</span></h1>
        <p class="lead">为什么 π 接近 3.14？有利润为什么会缺钱？<br>用 Scratch 写程序，让数据回答你的问题。</p>
        <div class="intro-meta"><span><b class="mono">10</b> 个原创实验</span><span><b class="mono">.sb3</b> 动手编程</span><span>跨学科 · 提高性</span></div>
      </div>
      <div class="intro-visual"><img src="assets/hero.png" alt="由圆盘、太阳能板、商店、流域模型、发射器和示波器组成的立体微缩实验台" fetchpriority="high"><span class="visual-tag mono">IDEAS BECOME EXPERIMENTS</span></div>
    </section>
    <section class="workflow-strip" aria-label="学习方式">
      <div class="workflow-item"><span class="mono">01</span><span><strong>观察一个现象</strong><small>录屏里找问题</small></span></div>
      <div class="workflow-item"><span class="mono">02</span><span><strong>亲手搭建程序</strong><small>从学生起始项目开始</small></span></div>
      <div class="workflow-item"><span class="mono">03</span><span><strong>让数据作证</strong><small>改变条件，记录结果</small></span></div>
      <div class="workflow-item"><span class="mono">04</span><span><strong>再向前一步</strong><small>改进模型，解释局限</small></span></div>
    </section>
    <section class="catalog" aria-labelledby="catalog-title">
      <div class="catalog-heading"><h2 id="catalog-title">选择你的实验 <span class="mono">01—10</span></h2>
        <label class="search-field"><span class="sr-only">搜索实验名称、学科或概念</span><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="m13 13 4 4"/></svg><input id="course-search" type="search" value="${escape(state.search)}" placeholder="搜索问题、学科、概念" autocomplete="off"></label>
      </div>
      <div class="filter-row" role="group" aria-label="按主题筛选">${filters.map(([id, label]) => `<button class="filter-button" type="button" data-filter="${id}" aria-pressed="${state.filter === id}">${label}</button>`).join('')}</div>
      <p id="result-note" class="result-note" aria-live="polite" aria-atomic="true" hidden></p>
      <div id="course-grid" class="course-grid"></div>
      <div id="empty-state" class="empty-state" hidden><h3>换个关键词，继续找问题。</h3><p>没有符合当前条件的实验，可以搜索“概率”“现金”或“波形”。</p><button type="button" data-action="reset-filter">查看全部实验</button></div>
    </section>
    <div class="catalog-note"><span class="mono">A NOTE ON MODELS</span><p>这些实验用简化模型帮助理解学科问题。每个实验都附有假设与适用范围；比较结果时，也要说清模型没有考虑什么。学生起始项目提供造型与提示，核心算法由你完成。</p></div>`;
    renderCards();
    renderSidebar();
  }

  function renderCards() {
    const query = state.search.trim().toLocaleLowerCase();
    const visible = lessons.filter(lesson => (state.filter === 'all' || lesson.groups.includes(state.filter)) && (!query || `${lesson.title} ${lesson.subject} ${lesson.question} ${lesson.concepts} ${lesson.objective}`.toLocaleLowerCase().includes(query)));
    document.getElementById('course-grid').innerHTML = visible.map(lesson => `<article class="course-card">
      <a class="card-link" href="${lessonLink(lesson)}" aria-label="打开实验 ${lesson.number}：${escape(lesson.title)}">
        <div class="card-art"><img src="${cover(lesson)}" alt="${escape(lesson.title)}的立体微缩实验器材" loading="lazy" width="1000" height="750"><span class="experiment-number">EXPERIMENT ${lesson.number}</span><span class="card-arrow" aria-hidden="true">↗</span></div>
        <div class="card-copy"><p class="card-subject">${escape(lesson.subject)}</p><h3>${escape(lesson.shortTitle)}</h3><p class="card-question">${escape(lesson.question)}</p>
        <div class="card-footer"><span>${escape(lesson.concepts)}</span><span class="mono">.SB3 ↗</span></div></div>
      </a></article>`).join('');
    const filtered = state.filter !== 'all' || query;
    const note = document.getElementById('result-note');
    note.hidden = !filtered;
    note.textContent = `找到 ${visible.length} 个实验，共 ${lessons.length} 个`;
    document.getElementById('empty-state').hidden = visible.length > 0;
    document.querySelectorAll('[data-filter]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === state.filter)));
  }

  function renderLesson(lesson) {
    state.lesson = lesson;
    state.phase = 0;
    state.media = 'art';
    document.title = `${lesson.title} · Scratch 跨学科实验室`;
    const index = lessons.indexOf(lesson);
    const previous = lessons[index - 1];
    const next = lessons[index + 1];
    main.innerHTML = `<nav class="breadcrumbs" aria-label="当前位置"><a href="#catalog">← 全部实验</a><span aria-hidden="true">/</span><span class="mono">EXPERIMENT ${lesson.number}</span></nav>
      <header class="lesson-heading"><div><p class="eyebrow">${escape(lesson.subject)}</p><h1 id="page-title">${escape(lesson.title)}</h1><p class="lesson-subtitle">${escape(lesson.question)}</p>
        <div class="lesson-meta"><span>建议 ${escape(lesson.duration)}</span><span>${escape(lesson.prerequisite)}</span><span>提高性项目</span></div>
      </div><span class="lesson-number mono" aria-hidden="true">${lesson.number}</span></header>
      <section class="experiment-layout" aria-label="实验预览与学习文件">
        <div class="experiment-viewer"><div class="viewer-toolbar"><div class="viewer-modes" role="group" aria-label="切换预览内容"><button type="button" class="viewer-mode" data-media="art" aria-pressed="true">器材预览</button><button type="button" class="viewer-mode" data-media="video" aria-pressed="false">▷ 运行录屏</button></div><span class="micro-label">SCRATCH EXPERIMENT</span></div>
          <div id="viewer-stage" class="viewer-stage"><img src="${cover(lesson)}" width="1000" height="750" alt="${escape(lesson.title)}的四件微缩实验器材"></div>
          <p id="viewer-caption" class="viewer-caption">先认识实验器材，再切换「运行录屏」观察教师参考程序的效果。</p>
        </div>
        <aside class="download-panel" aria-label="开始动手编程"><p class="micro-label">YOUR NEXT STEP</p><h2>把实验接到你手里。</h2><p>${escape(lesson.objective)}</p>
          <a class="button" href="${lesson.student}" download><span>下载学生起始项目</span><span class="mono">.sb3 ↓</span></a>
          <a class="worksheet-link" href="${lesson.worksheet}" target="_blank" rel="noopener"><span>打开任务单</span><span aria-hidden="true">↗</span></a>
          <p class="download-hint">在 Scratch 中选择「文件 → 从电脑中上传」，打开下载的 .sb3，然后编写自己的程序。</p>
          <ul class="ready-list"><li>已备好造型、变量与列表</li><li>包含定位与点击提示</li><li>核心算法由你动手完成</li></ul>
        </aside>
      </section>
      <section class="equipment" aria-labelledby="equipment-title"><div class="section-line"><h2 id="equipment-title">这次会用到的器材</h2><div class="equipment-downloads"><a href="assets/${lesson.slug}/materials.zip" download>下载素材包 ↓</a><a class="micro-label" href="assets/${lesson.slug}/object-motion.gif" download>GIF ↓</a></div></div>
        <div class="equipment-grid">${lesson.equipment.map((name, i) => `<div class="equipment-item"><img src="assets/${lesson.slug}/object-${i}.png" alt="${escape(name)}造型" loading="lazy"><span><span class="mono">0${i + 1}</span>${escape(name)}</span></div>`).join('')}</div>
      </section>
      <section class="learning-section" aria-label="四阶段学习任务"><div class="learning-tabs" role="tablist" aria-label="选择学习阶段">${phases.map(([id, label], i) => `<button type="button" class="learning-tab" id="phase-${id}" role="tab" data-phase="${i}" aria-controls="phase-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? '0' : '-1'}"><span class="mono">0${i + 1}</span>${label}</button>`).join('')}</div><div id="phase-panel" class="learning-panel" role="tabpanel" aria-labelledby="phase-observe" tabindex="0"></div></section>
      <section class="lesson-details" aria-label="模型说明与教师资料">
        <details class="disclosure"><summary><span>模型说明与初始参数<small>读懂结果，也要读懂假设</small></span></summary><div class="disclosure-content"><p>${escape(lesson.assumptions)}</p>${lesson.slug === 'flood-risk-map' ? '<p><strong>单位说明：</strong>起始变量“预警水位”在程序中表示预警蓄水量，单位为 m³；不是高度单位的水位。</p>' : ''}
          <table class="parameter-table"><caption class="sr-only">${escape(lesson.title)}的默认输入参数</caption><thead><tr><th scope="col">输入参数</th><th scope="col">初始值</th></tr></thead><tbody>${Object.entries(lesson.input).map(([key, value]) => `<tr><th scope="row">${escape(key)}</th><td>${escape(value)}</td></tr>`).join('')}</tbody></table><p>主要输出：${lesson.outputs.map(escape).join('、')}。列表：${escape(lesson.list)}。</p></div></details>
        <details class="disclosure"><summary><span>教师参考项目<small>含完整程序 · 建议独立尝试后查看</small></span></summary><div class="disclosure-content"><p>参考项目提供可运行的完整模型与关键模块注释，可用于备课、演示和完成后的对照讨论。</p><p class="teacher-note">先保存自己的版本，再打开参考项目。对照思路和验证方法，保留你自己的设计。</p><a class="download-reference" href="${lesson.teacher}" download><span>下载教师参考 .sb3</span><span aria-hidden="true">↓</span></a><a class="worksheet-link" href="${lesson.recording}" download><span>下载本课运行录屏</span><span class="mono">MP4 ↓</span></a></div></details>
      </section>
      <nav class="lesson-pagination" aria-label="浏览相邻实验">${previous ? `<a class="pagination-link" href="${lessonLink(previous)}"><small>← 上一个实验 / ${previous.number}</small>${escape(previous.shortTitle)}</a>` : '<a class="pagination-link" href="#catalog"><small>← 返回</small>查看全部实验</a>'}${next ? `<a class="pagination-link pagination-next" href="${lessonLink(next)}"><small>下一个实验 / ${next.number} →</small>${escape(next.shortTitle)}</a>` : '<a class="pagination-link pagination-next" href="#catalog"><small>回到目录 →</small>开始另一次探索</a>'}</nav>`;
    renderPhase();
    renderSidebar();
  }

  function renderPhase() {
    const phase = state.lesson.phases[state.phase];
    const panel = document.getElementById('phase-panel');
    panel.setAttribute('aria-labelledby', `phase-${phases[state.phase][0]}`);
    panel.innerHTML = `<div><h2>${escape(phase.title)}</h2><p class="phase-lead">${escape(phase.lead)}</p></div><ol class="task-steps">${phase.steps.map(step => `<li>${escape(step)}</li>`).join('')}</ol><div class="thinking-prompt"><strong>留一个问题给你</strong><p>${escape(phase.question)}</p></div>`;
    document.querySelectorAll('[data-phase]').forEach(button => {
      const selected = Number(button.dataset.phase) === state.phase;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
  }

  function renderMedia(mode) {
    if (!state.lesson || state.media === mode) return;
    state.media = mode;
    const lesson = state.lesson;
    const viewer = document.getElementById('viewer-stage');
    const caption = document.getElementById('viewer-caption');
    document.querySelectorAll('[data-media]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.media === mode)));
    const oldStatus = document.querySelector('.media-status');
    if (oldStatus) oldStatus.remove();
    if (mode === 'art') {
      viewer.innerHTML = `<img src="${cover(lesson)}" width="1000" height="750" alt="${escape(lesson.title)}的四件微缩实验器材">`;
      caption.textContent = '先认识实验器材，再切换「运行录屏」观察教师参考程序的效果。';
      return;
    }
    viewer.innerHTML = `<video controls playsinline preload="metadata" poster="${cover(lesson)}" src="${lesson.recording}" aria-label="${escape(lesson.title)}的教师参考程序运行录屏，无配音">你的浏览器暂不支持此视频，请下载 MP4 后观看。</video>`;
    caption.textContent = lesson.slug === 'sound-synth' ? '真实 Scratch 程序运行录屏，无配音。本实验显示波形数据，不含可变频音频合成。' : '真实 Scratch 教师参考程序运行录屏，无配音。先观察结果，再用起始项目搭建自己的版本。';
    viewer.querySelector('video').addEventListener('error', () => {
      if (state.media !== 'video' || document.querySelector('.media-status')) return;
      const status = document.createElement('p');
      status.className = 'media-status';
      status.setAttribute('role', 'status');
      status.innerHTML = `视频未能加载。请确认录屏文件与页面一并保存，或<a href="${lesson.recording}" download>下载 MP4 后打开</a>。`;
      viewer.parentElement.append(status);
    });
  }

  function route(moveFocus = false) {
    const hash = location.hash.slice(1);
    const params = new URLSearchParams(hash);
    const slug = params.get('lesson');
    if (slug) {
      const lesson = lessons.find(item => item.slug === slug);
      if (lesson) renderLesson(lesson);
      else {
        state.lesson = null;
        document.title = '未找到实验 · Scratch 跨学科实验室';
        main.innerHTML = '<section class="not-found"><p class="micro-label">EXPERIMENT NOT FOUND</p><h1 id="page-title">这个实验地址没有对应课程。</h1><p>回到目录，从 10 个实验中重新选择。</p><a href="#catalog" class="button">返回实验目录 ↗</a></section>';
        renderSidebar();
      }
    } else renderCatalog();
    sidebar.classList.remove('is-open');
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    sidebarToggle.setAttribute('aria-expanded', 'false');
    sidebarToggle.innerHTML = '展开目录 <span aria-hidden="true">＋</span>';
    if (moveFocus) {
      main.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.filter) {
      state.filter = button.dataset.filter;
      renderCards();
    } else if (button.dataset.action === 'reset-filter') {
      state.filter = 'all'; state.search = '';
      document.getElementById('course-search').value = '';
      renderCards();
      document.getElementById('course-search').focus();
    } else if (button.dataset.phase !== undefined) {
      state.phase = Number(button.dataset.phase);
      renderPhase();
    } else if (button.dataset.media) renderMedia(button.dataset.media);
    else if (button.classList.contains('guide-toggle')) {
      const expanded = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(expanded));
      document.getElementById('quick-guide').hidden = !expanded;
    } else if (button.classList.contains('sidebar-toggle')) {
      const expanded = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(expanded));
      button.innerHTML = `${expanded ? '收起' : '展开'}目录 <span aria-hidden="true">＋</span>`;
      sidebar.classList.toggle('is-open', expanded);
    }
  });

  document.addEventListener('input', event => {
    if (event.target.id !== 'course-search') return;
    state.search = event.target.value;
    renderCards();
  });

  document.addEventListener('keydown', event => {
    const tab = event.target.closest('[role="tab"]');
    if (!tab || !['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'Home') state.phase = 0;
    else if (event.key === 'End') state.phase = phases.length - 1;
    else state.phase = (state.phase + (event.key === 'ArrowRight' ? 1 : -1) + phases.length) % phases.length;
    renderPhase();
    document.querySelector(`[data-phase="${state.phase}"]`).focus();
  });

  document.addEventListener('error', event => {
    if (!(event.target instanceof HTMLImageElement)) return;
    const image = event.target;
    if (image.parentElement.classList.contains('intro-visual') && !image.dataset.fallback) {
      image.dataset.fallback = 'true';
      image.src = 'assets/pi-double-evidence/cover.png';
      image.alt = 'π 双证据实验室的微缩实验器材';
      return;
    }
    image.hidden = true;
    image.parentElement.classList.add('art-fallback');
  }, true);

  window.addEventListener('hashchange', () => route(true));
  route();
})();
