/* ================= 工具函数 ================= */
const $ = s => document.querySelector(s);
const catOf = k => CATS.find(c => c.key === k) || CATS[0];
const caseOf = id => CASES.find(c => c.id === id);
const fieldOf = id => FIELDS.find(f => f.id === id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function caseCard(c){
  const cat = catOf(c.cat), st = STATUS[c.status];
  return `<a class="card" href="#/case/${c.id}">
    <div class="thumb t-${c.cat}">
      <span class="cm">${cat.en} · ${c.no}</span>
      <span class="idx">${c.no.split('-')[1]}</span>
    </div>
    <div class="body">
      <h3>${esc(c.title)}</h3>
      <p class="desc">${esc(c.tagline)}</p>
      <div class="stack">${c.stack.map(s=>`<i>${esc(s)}</i>`).join('')}</div>
      <div class="foot"><span class="st ${st.cls}">${st.t}</span><span class="arw">→</span></div>
    </div>
  </a>`;
}

function secHead(kicker, title, moreHref, moreText){
  return `<div class="sec-head"><div><span class="kicker">${kicker}</span><h2>${title}</h2></div>
    ${moreHref ? `<a class="more" href="${moreHref}">${moreText} →</a>` : ''}</div>`;
}

/* ================= 视图 ================= */
function viewHome(){
  const axis1 = CASES.length, axis2 = FIELDS.length;
  return `<div class="view">
    <section class="wrap hero">
      <div>
        <span class="kicker">Personal Blog / Software Templates &amp; Field Work</span>
        <h1>把做过的<em>软件</em><br>摊开给人看</h1>
        <p class="sub">一半是能复用的软件模板，一半是车间、水电站、山路和养殖场里跑过的项目。</p>
        <div class="btns">
          <a class="btn solid" href="#/templates">浏览模板</a>
          <a class="btn" href="#/field">现场记录</a>
        </div>
      </div>
      <div>
        <div class="stats">
          <div class="stat"><span>模板分类</span><b>04</b></div>
          <div class="stat"><span>案例</span><b>${String(axis1).padStart(2,'0')}</b></div>
          <div class="stat"><span>现场项目</span><b>${String(axis2).padStart(2,'0')}</b></div>
          <div class="stat"><span>在建</span><b>01</b></div>
        </div>
        <p class="hero-quote">写在前面：模板部分先是结构骨架，指标与截图逐步换成真实数据；现场部分未核实的细节会明确标「待补」，不凑数。</p>
      </div>
    </section>

    <section class="wrap sec">
      ${secHead('01 / 两条主线', '模板与现场', null, '')}
      <div class="axis" style="margin-top:26px">
        <a class="axis-card" href="#/templates">
          <span class="no">A — SOFTWARE TEMPLATES</span>
          <h3>软件模板</h3>
          <p>游戏、企业系统、小程序、商城四类，每个都写清难点、模块拆分和可复用的部分。</p>
          <span class="go">04 分类 · ${axis1} 个案例 →</span>
          <span class="bg">A</span>
        </a>
        <a class="axis-card" href="#/field">
          <span class="no">B — FIELD WORK</span>
          <h3>现场记录</h3>
          <p>焊台产线、竹子运输、水电站、农业养殖：问题怎么来的，最后落成了什么。</p>
          <span class="go">${axis2} 个项目 →</span>
          <span class="bg">B</span>
        </a>
      </div>
    </section>

    <section class="wrap sec">
      ${secHead('02 / 分类', '软件模板 · 四类', '#/templates', '全部案例')}
      <div class="cats">
        ${CATS.map(c=>{
          const list = CASES.filter(x=>x.cat===c.key);
          return `<a class="cat-item" href="#/templates/${c.key}" style="--cc:${c.color}">
            <div class="cn"><u></u>${c.name}</div>
            <div class="cc-1">${String(list.length).padStart(2,'0')} CASES</div>
            <div class="samples">${list.map(x=>esc(x.title.split(' · ')[0])).join('<br>')}</div>
          </a>`;
        }).join('')}
      </div>
    </section>

    <section class="wrap sec">
      ${secHead('03 / 现场 → 模板', '现场问题长出来的软件', '#/field', '看现场')}
      <p class="lede">这四类模板不是凭空设计的，几乎每一个都能在下面这些现场找到源头。</p>
      <div class="map">
        <div class="map-row head"><span>现场</span><span>转化</span><span>落成的模板</span></div>
        ${MAPPING.map(m=>`<div class="map-row">
          <span class="src">${m.src}</span>
          <span class="mid">→ ${m.note} →</span>
          <span class="dst">${m.dst.map(id=>{
            const c = id ? caseOf(id) : null;
            return c ? `<a href="#/case/${c.id}">${esc(c.title.split(' · ')[0])}</a>` : '待定';
          }).join(' · ')}</span>
        </div>`).join('')}
      </div>
    </section>

    <section class="wrap sec">
      ${secHead('04 / 节选', '最近在做的', '#/field', '全部现场')}
      <div class="grid">
        <a class="card" href="#/field/f-soldering">
          <div class="thumb t-field"><span class="cm">FIELD · F-01</span><span class="idx">01</span></div>
          <div class="body">
            <h3>焊台工业流程</h3>
            <p class="desc">恒温 380℃、500℃ 上限保护、校准与测试台——先让「怎么算合格」有标准，再谈量产。</p>
            <div class="stack"><i>T12/203/205</i><i>状态机</i><i>测试台</i></div>
            <div class="foot"><span class="st wip">进行中</span><span class="arw">→</span></div>
          </div>
        </a>
        ${caseCard(caseOf('g-canvas-runner'))}
        ${caseCard(caseOf('e-inspection'))}
      </div>
    </section>
  </div>`;
}

let LIST_STATE = {cat:'all', q:''};

function viewTemplates(cat){
  if(cat) LIST_STATE.cat = cat;
  const list = CASES.filter(c=>{
    const okCat = LIST_STATE.cat === 'all' || c.cat === LIST_STATE.cat;
    const q = LIST_STATE.q.trim().toLowerCase();
    const okQ = !q || (c.title + c.tagline + c.stack.join('')).toLowerCase().includes(q);
    return okCat && okQ;
  });
  const chips = [{key:'all', name:'全部'}, ...CATS.map(c=>({key:c.key, name:c.name}))];
  return `<div class="view">
    <section class="wrap detail">
      <div class="crumb"><a href="#/">首页</a><span>/</span><span>软件模板</span></div>
      <div class="d-head">
        <div>
          <h1>软件模板</h1>
          <p class="tagline">四类可复用的软件底座。每个案例都写清：为什么做、难在哪、拆成哪些模块、最后留下什么。</p>
          <div class="chipbar">
            ${CATS.map(c=>`<span class="badge" style="color:${c.color};border-color:${c.color}55">${c.name} ${String(CASES.filter(x=>x.cat===c.key).length).padStart(2,'0')}</span>`).join('')}
          </div>
        </div>
        <div class="meta" style="border-color:var(--ink)">
          <div><dt>CASE</dt><dd>${String(CASES.length).padStart(2,'0')}</dd></div>
          <div><dt>STATUS</dt><dd>结构骨架 · 逐步填真实数据</dd></div>
          <div><dt>STACK</dt><dd>Canvas / Vue / 小程序 / 后端</dd></div>
        </div>
      </div>
      <div class="tools">
        <div class="chips">
          ${chips.map(c=>`<button class="chip ${LIST_STATE.cat===c.key?'on':''}" data-cat="${c.key}">${c.name}</button>`).join('')}
        </div>
        <label class="search">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
          <input id="q" type="search" placeholder="搜标题 / 技术栈" value="${esc(LIST_STATE.q)}">
        </label>
      </div>
      ${list.length ? `<div class="grid">${list.map(caseCard).join('')}</div>` : `<div class="empty">没有匹配的案例，换个关键词试试。</div>`}
    </section>
  </div>`;
}

function viewCase(id){
  const c = caseOf(id);
  if(!c) return view404();
  const cat = catOf(c.cat), st = STATUS[c.status];
  const idx = CASES.indexOf(c);
  const prev = CASES[(idx - 1 + CASES.length) % CASES.length];
  const next = CASES[(idx + 1) % CASES.length];
  return `<div class="view">
    <section class="wrap detail">
      <div class="crumb"><a href="#/">首页</a><span>/</span><a href="#/templates">软件模板</a><span>/</span><a href="#/templates/${c.cat}">${cat.name}</a><span>/</span><span>${c.no}</span></div>
      <div class="d-head">
        <div>
          <span class="kicker">${cat.en} · ${c.no}</span>
          <h1 style="margin-top:10px">${esc(c.title)}</h1>
          <p class="tagline">${esc(c.tagline)}</p>
          <div class="chipbar">
            <span class="badge ${st.cls}">${st.t}</span>
            ${c.stack.map(s=>`<span class="badge" style="color:var(--muted);border-color:var(--line)">${esc(s)}</span>`).join('')}
          </div>
        </div>
        <div class="meta" style="border-color:${cat.color}">
          <div><dt>分类</dt><dd>${cat.name}</dd></div>
          <div><dt>技术栈</dt><dd>${c.stack.join(' / ')}</dd></div>
          <div><dt>年份</dt><dd>${c.year}</dd></div>
          <div><dt>状态</dt><dd>${st.t}</dd></div>
          <div><dt>仓库</dt><dd>待建</dd></div>
        </div>
      </div>
      <div class="d-body">
        <div class="block"><h3>背景</h3><div class="txt"><p>${esc(c.background)}</p></div></div>
        <div class="block"><h3>难点</h3><div class="txt"><p>${esc(c.problem)}</p></div></div>
        <div class="block"><h3>做法</h3><div class="txt"><p>${esc(c.approach)}</p></div></div>
        <div class="block"><h3>模块拆分</h3><div class="mods">
          ${c.modules.map((m,i)=>`<div class="mod"><i>${String(i+1).padStart(2,'0')}</i><div><b>${esc(m.n)}</b><span>${esc(m.d)}</span></div></div>`).join('')}
        </div></div>
        <div class="block"><h3>结果</h3><div class="txt"><p>${esc(c.result)}</p></div></div>
        <div class="block"><h3>可复用</h3><div class="txt"><p>${esc(c.reusable)}</p></div></div>
      </div>
      <div class="todo-box"><b>TO BE FILLED</b>这里目前是结构骨架。上线前把「结果」里的指标换成实测数据，补一张界面截图和一个仓库链接；字段清单在仓库 README 的「案例模板」一节。</div>
      <div class="pager">
        <a href="#/case/${prev.id}">← 上一个<span>${esc(prev.title)}</span></a>
        <a class="nxt" href="#/case/${next.id}">下一个 →<span>${esc(next.title)}</span></a>
      </div>
    </section>
  </div>`;
}

function viewField(){
  return `<div class="view">
    <section class="wrap detail">
      <div class="crumb"><a href="#/">首页</a><span>/</span><span>现场记录</span></div>
      <div class="d-head">
        <div>
          <h1>现场记录</h1>
          <p class="tagline">车间、山林、水电站、养殖场——记录问题是怎么出现的，最后落成了什么。没核实的地方直接标「待补」。</p>
          <div class="chipbar">
            <span class="badge" style="color:var(--muted);border-color:var(--line)">焊台 · 工业</span>
            <span class="badge" style="color:var(--muted);border-color:var(--line)">运输 · 林业</span>
            <span class="badge" style="color:var(--muted);border-color:var(--line)">水电 · 运维</span>
            <span class="badge" style="color:var(--muted);border-color:var(--line)">农业 · 养殖</span>
          </div>
        </div>
        <div class="meta" style="border-color:var(--ink)">
          <div><dt>项目</dt><dd>${String(FIELDS.length).padStart(2,'0')}</dd></div>
          <div><dt>在建</dt><dd>焊台工业流程</dd></div>
          <div><dt>待补</dt><dd>3 个项目细节</dd></div>
        </div>
      </div>
      <div class="field-list" style="margin-top:14px">
        ${FIELDS.map(f=>`<a href="#/field/${f.id}"><div class="frow">
          <span class="fi">${f.no}</span>
          <div>
            <h3>${esc(f.title)}</h3>
            <p class="fdesc">${esc(f.sub)}</p>
            <div class="fsub">${f.tags.slice(0,4).map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>
          </div>
          <div class="fmeta"><b>角色</b>${esc(f.role)}</div>
          <div class="fmeta"><b>状态</b>${f.statusText}<br><b style="margin-top:6px">周期</b>${esc(f.period)}</div>
        </div></a>`).join('')}
      </div>
    </section>
  </div>`;
}

function viewFieldDetail(id){
  const f = fieldOf(id);
  if(!f) return view404();
  const idx = FIELDS.indexOf(f);
  const prev = FIELDS[(idx-1+FIELDS.length)%FIELDS.length];
  const next = FIELDS[(idx+1)%FIELDS.length];
  return `<div class="view">
    <section class="wrap detail">
      <div class="crumb"><a href="#/">首页</a><span>/</span><a href="#/field">现场记录</a><span>/</span><span>${f.no}</span></div>
      <div class="d-head">
        <div>
          <span class="kicker">FIELD · ${f.no}</span>
          <h1 style="margin-top:10px">${esc(f.title)}</h1>
          <p class="tagline">${esc(f.sub)}</p>
          <div class="chipbar">
            <span class="badge ${f.status==='live'?'live':'wip'}">${f.statusText}</span>
            ${f.tags.map(t=>`<span class="badge" style="color:var(--muted);border-color:var(--line)">${esc(t)}</span>`).join('')}
          </div>
        </div>
        <div class="meta" style="border-color:var(--ink)">
          <div><dt>我的角色</dt><dd>${esc(f.role)}</dd></div>
          <div><dt>周期</dt><dd>${esc(f.period)}</dd></div>
          <div><dt>状态</dt><dd>${f.statusText}</dd></div>
          <div><dt>沉淀</dt><dd>${f.links.length} 个模板</dd></div>
        </div>
      </div>
      <div class="d-body">
        <div class="block"><h3>现场</h3><div class="txt"><p>${esc(f.scene)}</p></div></div>
        <div class="block"><h3>我的角色</h3><div class="txt"><p>${esc(f.roleDetail)}</p></div></div>
        ${f.subs ? `<div class="block"><h3>三条线</h3><div class="mods">
          ${f.subs.map((s,i)=>`<div class="mod"><i>${String(i+1).padStart(2,'0')}</i><div><b>${esc(s.t)}</b><span>${esc(s.d)}</span></div></div>`).join('')}
        </div></div>` : ''}
        <div class="block"><h3>问题</h3><div class="txt"><p>${f.problems.map(p=>esc(p)).join('</p><p>')}</p></div></div>
        <div class="block"><h3>做法</h3><div class="txt"><p>${f.approach.map(p=>esc(p)).join('</p><p>')}</p></div></div>
        <div class="block"><h3>结果</h3><div class="txt"><p>${esc(f.result)}</p></div></div>
        <div class="block"><h3>沉淀成什么</h3><div class="txt"><p>${esc(f.reusable)}</p>
          <div style="margin-top:12px">${f.links.map(id=>{const c=caseOf(id);return c?`<a class="tag" href="#/case/${c.id}" style="border-style:solid;color:var(--accent);border-color:rgba(163,56,42,.4)">${esc(c.title.split(' · ')[0])} →</a>`:'';}).join('')}</div>
        </div></div>
      </div>
      ${f.todo && f.todo.length ? `<div class="todo-box"><b>待补清单</b>${f.todo.map(t=>esc(t)).join('　·　')}</div>` : ''}
      <div class="pager">
        <a href="#/field/${prev.id}">← 上一个<span>${esc(prev.title)}</span></a>
        <a class="nxt" href="#/field/${next.id}">下一个 →<span>${esc(next.title)}</span></a>
      </div>
    </section>
  </div>`;
}

function viewAbout(){
  return `<div class="view">
    <section class="wrap detail">
      <div class="crumb"><a href="#/">首页</a><span>/</span><span>关于</span></div>
      <div class="d-head">
        <div>
          <h1>关于这个站</h1>
          <p class="tagline">一个软件与硬件之间来回跑的人，把能复用的东西整理成模板，把跑过的现场如实记下来。</p>
        </div>
        <div class="meta" style="border-color:var(--ink)">
          <div><dt>作者</dt><dd>wufeidegithub</dd></div>
          <div><dt>位置</dt><dd>深圳</dd></div>
          <div><dt>站点</dt><dd>静态站 · GitHub Pages</dd></div>
          <div><dt>版本</dt><dd>v0.1 骨架</dd></div>
        </div>
      </div>
      <div class="about-grid">
        <div>
          <div class="about-block">
            <h3>我是谁</h3>
            <p>软件工程本科出身，做过开发专员，现在在做嵌入式与运动控制方向的技术活：焊台固件、设备测试台、工业采集，外加一堆来自现场的零散需求。写这个站不是为了作品集好看，是为了让自己别再重复造同一个轮子。</p>
          </div>
          <div class="about-block">
            <h3>这个站怎么组织</h3>
            <p>两条主线：<a href="#/templates" style="border-bottom:1px solid var(--line)">软件模板</a>是被验证过、能直接复用的底座；<a href="#/field" style="border-bottom:1px solid var(--line)">现场记录</a>是这些模板的来源。每个案例都按同一套结构写：背景 → 难点 → 做法 → 模块拆分 → 结果 → 可复用。</p>
          </div>
          <div class="about-block">
            <h3>内容规矩</h3>
            <p>一，不编数据：指标没实测就写「待补」，不填好看的数字。二，写清取舍：为什么不用某个方案，比用了什么更重要。三，案例可拆：每个案例都要能回答「换一个行业还能不能用」。</p>
          </div>
          <div class="about-block">
            <h3>技术栈</h3>
            <div class="stacklist">
              <span>C / STM32</span><span>嵌入式固件</span><span>Python</span><span>Vue 3</span><span>Spring Boot</span><span>微信小程序</span><span>Canvas / WebGL</span><span>MQTT / 时序库</span><span>GitHub Pages</span>
            </div>
          </div>
        </div>
        <div>
          <div class="about-block">
            <h3>站点结构</h3>
            <div class="tree">sample-room/
├── index.html      页面骨架
├── assets/
│   ├── site.css    样式
│   ├── data.js     内容（只改这个）
│   └── app.js      路由与渲染
└── README.md

路由（hash）
#/                 首页
#/templates        模板总览
#/templates/:cat   分类（game/ent/mp/mall）
#/case/:id         案例详情
#/field            现场列表
#/field/:id        现场详情
#/about            关于</div>
          </div>
          <div class="about-block">
            <h3>怎么更新</h3>
            <p>改 <code style="font-family:var(--mono);font-size:12px;background:#fff;border:1px solid var(--line);padding:1px 4px">CASES</code> / <code style="font-family:var(--mono);font-size:12px;background:#fff;border:1px solid var(--line);padding:1px 4px">FIELDS</code> 两个数组就行，新增案例复制一段结构改字段。推到 GitHub 后 Pages 会自动重新出站。</p>
          </div>
          <div class="about-block">
            <h3>联系</h3>
            <p><a href="https://github.com/wufeidegithub" target="_blank" rel="noopener" style="border-bottom:1px solid var(--line)">github.com/wufeidegithub ↗</a><br>有想一起做的项目，直接开 Issue。</p>
          </div>
        </div>
      </div>
    </section>
  </div>`;
}

function view404(){
  return `<div class="view"><section class="wrap detail">
    <div class="crumb"><a href="#/">首页</a><span>/</span><span>404</span></div>
    <h1 style="font-size:clamp(40px,8vw,80px);margin-top:30px">走错了</h1>
    <p class="lede">这个地址没有内容。<a href="#/" style="border-bottom:1px solid var(--ink)">回首页</a>，或者直接看<a href="#/templates" style="border-bottom:1px solid var(--ink)">模板</a>。</p>
  </section></div>`;
}

/* ================= 路由 ================= */
function render(){
  const h = location.hash.replace(/^#/, '') || '/';
  const seg = h.split('/').filter(Boolean);
  let html = '', navKey = 'home', title = '样板间 · 软件模板与工业现场';

  if(seg.length === 0) html = viewHome();
  else if(seg[0] === 'templates'){ html = viewTemplates(seg[1] || null); navKey = 'templates'; title = '软件模板 · 样板间'; }
  else if(seg[0] === 'case'){ const c = caseOf(seg[1]); html = viewCase(seg[1]); navKey = 'templates'; if(c) title = c.title + ' · 样板间'; }
  else if(seg[0] === 'field'){ const f = seg[1] ? fieldOf(seg[1]) : null; html = seg[1] ? viewFieldDetail(seg[1]) : viewField(); navKey = 'field'; if(f) title = f.title + ' · 现场记录'; else title = '现场记录 · 样板间'; }
  else if(seg[0] === 'about'){ html = viewAbout(); navKey = 'about'; title = '关于 · 样板间'; }
  else html = view404();

  document.title = title;
  $('#app').innerHTML = html;
  document.querySelectorAll('.nav a').forEach(a=>a.classList.toggle('on', a.dataset.nav === navKey));
  window.scrollTo({top:0, behavior:'instant'});

  // 列表页交互
  const q = $('#q');
  if(q){
    q.addEventListener('input', e=>{
      LIST_STATE.q = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const nq = $('#q');
      if(nq){ nq.focus(); nq.setSelectionRange(pos, pos); }
    });
    document.querySelectorAll('[data-cat]').forEach(b=>{
      b.addEventListener('click', ()=>{ LIST_STATE.cat = b.dataset.cat; render(); });
    });
  }
}

window.addEventListener('hashchange', render);
render();
