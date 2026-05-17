/* ============================================
   Windows 7 Desktop Interaction Script
   ============================================ */

// ===== 国际化（i18n）翻译映射表 =====
// 语言检测：优先使用 localStorage 中保存的手动设置，否则根据浏览器语言自动识别
var LANG = localStorage.getItem('gaoice_lang') || ((navigator.language || '').startsWith('zh') ? 'zh' : 'en');

const i18nMap = {
  // --- 天气小部件 ---
  'weather.title':        { zh: '天气', en: 'Weather' },
  'weather.loading':      { zh: '正在获取天气...', en: 'Fetching weather...' },
  'weather.error':        { zh: '获取天气失败', en: 'Failed to load weather' },
  'weather.feels':        { zh: '体感', en: 'Feels' },
  'weather.humidity':     { zh: '湿度', en: 'Humidity' },
  'weather.wind':         { zh: '风', en: 'Wind' },
  'weather.aqi':          { zh: '空气质量', en: 'Air Quality' },
  'weather.minutely':     { zh: '分钟降水', en: 'Minute Precip.' },
  'weather.forecast':     { zh: '天气预报', en: 'Forecast' },
  'weather.astronomy':    { zh: '天文', en: 'Astronomy' },
  'weather.indices':      { zh: '生活指数', en: 'Life Indices' },
  'weather.warning':      { zh: '预警', en: 'Warning' },

  // --- 关于我 ---
  'about.title':          { zh: '关于我 - About', en: 'About Me' },
  'about.meta':           { zh: '网络与新媒体专业 · 蒟蒻开发者', en: 'Network & New Media · Rookie Developer' },
  'about.quote':          { zh: '"我知我新，未知的世界多么惊艳"', en: '"I know I am new, but the unknown world is so amazing"' },
  'about.status':         { zh: '就绪', en: 'Ready' },
  'about.bio.title':      { zh: '个人简介', en: 'About' },
  'about.bio.p1':         { zh: '一个大二学生，网络与新媒体专业在读，是一个爱好音乐游戏的个人开发者。', en: 'A sophomore majoring in Network and New Media, an indie developer who loves rhythm games.' },
  'about.bio.p2':         { zh: '对美术设计，程序设计，数字媒体相关内容都很感兴趣，梦想是能做出能感动人心的游戏。', en: 'Interested in art design, programming, and digital media. My dream is to create games that move people.' },
  'about.bio.p3':         { zh: '目前为 Phigros 工作，为 Phigros:Glaciaxion World 同人游戏制作官方网站、游戏程序本体、用户界面和视频相关工作。', en: 'Currently working on Phigros, building the official website, game program, UI, and video content for Phigros:Glaciaxion World fan game.' },
  'about.play.title':     { zh: '玩什么？', en: 'What I Play' },
  'about.play.p1':        { zh: '音游类就是Phigros，现在主要在打OSU!Mania（4K）', en: 'Rhythm games: Phigros, mainly OSU!Mania (4K) now' },
  'about.play.p2':        { zh: '之前玩过光遇，LOL，BA，现在日常玩玩明日方舟和终末地、GTA，有时候玩下鸣潮', en: 'Previously Sky, LOL, BA. Now daily Arknights & Endfield、GTA, sometimes Wuthering Waves' },
  'about.study.title':    { zh: '学什么？', en: 'What I Study' },
  'about.study.p1':       { zh: '正如你所见，我在大学里的专业是网络与新媒体，属于文科类下的新闻学。（但不代表我文学素养好）', en: 'As you can see, my major is Network and New Media, under Journalism in liberal arts. (But that doesn\'t mean I\'m good at literature.)' },
  'about.study.p2':       { zh: '虽然对前端很感兴趣，但是自从用上了Vibe Code工具后很少自己动脑写代码了。', en: 'Although I\'m very interested in frontend, since using Vibe Code tools, I rarely write code by myself anymore.' },
  'about.study.p3':       { zh: '但是仍然保持学习中！正在学习Javascript和Dart，PHP。', en: 'But still learning! Currently studying JavaScript, Dart, and PHP.' },
  'about.eat.title':      { zh: '吃什么？', en: 'What I Eat' },
  'about.eat.p1':         { zh: '喜欢吃火锅（潮汕火锅），烧烤（锦州烧烤）', en: 'Hot pot (Teochew), BBQ (Jinzhou style)' },
  'about.eat.p2':         { zh: '不喜欢吃辣（但偶尔会吃一点点）', en: 'Don\'t like spicy food (but occasionally a little bit)' },
  'about.eat.p3':         { zh: '喜欢吃面条，尤其是牛杂或者羊杂面', en: 'Love noodles, especially beef offal or lamb offal noodles' },
  'about.eat.p4':         { zh: '屏幕前的你，要好好吃饭！', en: 'You reading this, remember to eat well!' },
  'about.tag1':           { zh: '音游爱好者', en: 'Rhythm Gamer' },
  'about.tag2':           { zh: '个人开发者', en: 'Indie Developer' },
  'about.tag3':           { zh: '设计爱好者', en: 'Design Enthusiast' },
  'about.tooltip1':       { zh: '但是RKS只有13', en: 'But RKS is only 13' },
  'about.tooltip2':       { zh: '写的屎山', en: 'Spaghetti coder' },
  'about.tooltip3':       { zh: '丑的一批，不如不做设计', en: 'Ugly af, better not design' },

  // --- 项目 ---
  'projects.title':       { zh: '我的项目 - Projects', en: 'Projects' },
  'projects.phigros.p1':  { zh: '负责测试，PMT大师赛等部分工作。', en: 'Responsible for testing and PMT championship.' },
  'projects.phigros.p2':  { zh: '《Phigros》是由 Pigeon Games（鸽游）开发的节奏类游戏。Pigeon Games 是由初创通过 bilibili 视频网站发起的、由众多节奏类游戏爱好者组成的完全用爱发电的项目组。我们希望 Phigros 新颖的游戏模式和精心制作的插画与关卡可以让你感受到节奏类游戏的魅力。', en: 'Phigros is a rhythm game developed by Pigeon Games, a fan group started on Bilibili by rhythm game enthusiasts. We hope the innovative gameplay and meticulously crafted illustrations and levels will let you feel the charm of rhythm games.' },
  'projects.phigros.try': { zh: '来试试玩玩？', en: 'Give it a try?' },
  'projects.pgw.p1':      { zh: '负责制作官方网站，游戏程序本体，用户界面和视频相关工作。', en: 'Responsible for the official website, game program, UI, and video production.' },
  'projects.pgw.tagline': { zh: '"少年与少女的旅程，将以全新的姿态再次启航——"', en: '"The journey of a boy and a girl sets sail again in a brand new form ——"' },
  'projects.pgw.p2':      { zh: '以"为 Phigros 剧情读者们提供更加生动有趣的剧情"为目的，由 Phigros Chapter1 收藏品与官方小说《Phigros-冰封世界》为原案改编的视觉小说。', en: 'A visual novel adapted from Phigros Chapter1 collectibles and the official novel "Phigros: Frozen World", aiming to provide a more vivid story experience for Phigros lore readers.' },
  'projects.pgw.p3':      { zh: '《Phigros:Glaciaxion World》将由 phigrOS 剧情研究站下属工作室 Starlight Studio 主持制作。', en: 'Phigros:Glaciaxion World is produced by Starlight Studio, under phigrOS Story Research Station.' },
  'projects.pgw.site':    { zh: '官方网站', en: 'Official Site' },

  // --- 联系我 ---
  'contact.title':        { zh: '联系我 - Contact', en: 'Contact' },
  'contact.info':         { zh: '联系方式', en: 'Contact Info' },
  'contact.email':        { zh: '邮件', en: 'Email' },
  'contact.social':       { zh: '社交链接', en: 'Social Links' },

  // --- 博客 ---
  'blog.title':           { zh: '博客 - Blog', en: 'Blog' },
  'blog.visit':           { zh: '访问我的博客以获取更多内容：', en: 'Visit my blog for more content:' },
  'blog.go':              { zh: '前往博客', en: 'Go to Blog' },
  'blog.musing':          { zh: '碎碎念罢了！', en: 'Just random musings!' },

  // --- 音乐 ---
  'music.title':          { zh: '热爱的音乐 - Music', en: 'Music' },

  // --- 待办清单 ---
  'todo.title':           { zh: '待安装的Skill - Todo', en: 'Todo' },
  'todo.skills':          { zh: 'Skills', en: 'Skills' },
  'todo.item1':           { zh: '软考-网络中级工程师', en: 'NCRE - Network Engineer Mid-Level' },
  'todo.item2':           { zh: '业余无线电执照和能力操作A证', en: 'Amateur Radio License Class A' },
  'todo.item3':           { zh: '还有什么东西，想到再说吧', en: 'Something else, TBD' },
  'todo.incomplete':      { zh: '未完成', en: 'Incomplete' },
  'todo.status':          { zh: '4 项待办，0 项已完成', en: '4 pending, 0 completed' },


  // --- 任务栏 ---
  'taskbar.about':        { zh: '关于我', en: 'About' },
  'taskbar.projects':     { zh: '我的项目', en: 'Projects' },
  'taskbar.contact':      { zh: '联系我', en: 'Contact' },
  'taskbar.blog':         { zh: '博客', en: 'Blog' },
  'taskbar.music':        { zh: '音乐', en: 'Music' },
  'taskbar.todo':         { zh: '待办清单', en: 'Todo' },
  'taskbar.loading':      { zh: '加载中...', en: 'Loading...' },
  'taskbar.auto':         { zh: '自动', en: 'Auto' },
  'taskbar.manual':       { zh: '手动', en: 'Manual' },
  'taskbar.old':          { zh: '旧版入口', en: 'Old Site' },
  'taskbar.langSwitch':   { zh: '中/EN', en: 'EN/中' },

  // --- 登录界面 ---
  'login.login':          { zh: '登录', en: 'Sign In' },


  // --- JS 动态文本 ---
  'aqi.excellent':        { zh: '优', en: 'Excellent' },
  'aqi.good':             { zh: '良', en: 'Good' },
  'aqi.light':            { zh: '轻度污染', en: 'Light Pollution' },
  'aqi.moderate':         { zh: '中度污染', en: 'Moderate Pollution' },
  'aqi.heavy':            { zh: '重度污染', en: 'Heavy Pollution' },
  'weather.unknown':      { zh: '未知', en: 'Unknown' },
  'weather.sunrise':      { zh: '日出', en: 'Sunrise' },
  'weather.sunset':       { zh: '日落', en: 'Sunset' },
  'picker.title':         { zh: '选择背景', en: 'Select Background' },
  'picker.close':         { zh: '关闭', en: 'Close' },
};

// 直接翻译函数
function t(key) {
  var entry = i18nMap[key];
  if (!entry) return key;
  return entry[LANG] || entry['zh'] || key;
}

// 应用所有 data-i18n 属性
function applyI18n() {
  document.querySelectorAll('[data-i18n]').forEach(function(el) {
    var key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  // 更新 title 属性
  var bgBtn = document.getElementById('bgSwitchBtn');
  if (bgBtn) bgBtn.title = t('taskbar.auto') + ' / ' + t('taskbar.manual');
  // 更新 HTML lang（保留完整 locale，如 zh-CN、en-US）
  document.documentElement.lang = navigator.language || (LANG === 'zh' ? 'zh-CN' : 'en');
}

// 手动切换语言（任务栏按钮）
window.toggleLang = function() {
  // 切换语言
  LANG = (LANG === 'zh') ? 'en' : 'zh';
  // 保存到 localStorage
  localStorage.setItem('gaoice_lang', LANG);
  // 重新应用所有翻译
  applyI18n();
  // 更新 bgSwitchBtn 的显示文本
  var bgBtn = document.getElementById('bgSwitchBtn');
  if (bgBtn) {
    var modeKey = bgMode === 'auto' ? 'taskbar.auto' : 'taskbar.manual';
    bgBtn.innerHTML = '<span data-i18n="' + modeKey + '">' + t(modeKey) + '</span>';
  }
  // 重新获取天气数据（使用新语言）
  var content = document.getElementById('weatherContent');
  var loading = document.getElementById('weatherLoading');
  if (content && loading) {
    content.style.display = 'none';
    loading.style.display = 'block';
  }
  fetchQWeather();
};

// 语言相关的 AQI 级别文本
function getAqiLevel(aqi) {
  if (aqi <= 50) return t('aqi.excellent');
  else if (aqi <= 100) return t('aqi.good');
  else if (aqi <= 150) return t('aqi.light');
  else if (aqi <= 200) return t('aqi.moderate');
  else return t('aqi.heavy');
}

// 语言相关的天数名称
function getDayNames() {
  if (LANG === 'zh') {
    return ['今天', '明天', '后天'];
  }
  return ['Today', 'Tomorrow', 'Day After'];
}

// ===== 窗口管理 =====
document.addEventListener('DOMContentLoaded', function() {

  // 先应用翻译
  applyI18n();

  // 检查 head 中 skip-login meta 标签，为 1 则直接跳过登录界面
  var skipMeta = document.querySelector('meta[name="skip-login"]');
  if (skipMeta && skipMeta.getAttribute('content') === '1') {
    document.getElementById('desktop').style.display = '';
    document.getElementById('taskbar').style.display = '';
    var loginEl = document.getElementById('loginScreen');
    if (loginEl) loginEl.style.display = 'none';
    // 延迟执行窗口布局，等待 DOM 渲染完成
    setTimeout(arrangeWindows, 100);
  }

  const windows = document.querySelectorAll('.window');
  let activeWindow = null;
  let zIndexCounter = 10;

  function activateWindow(win) {
    if (!win) return;
    windows.forEach(w => w.classList.remove('active'));
    win.classList.add('active');
    win.style.zIndex = ++zIndexCounter;
    activeWindow = win;
    updateTaskbarButtons();
  }

  window.toggleWindow = function(id) {
    const win = document.getElementById(id);
    if (!win) return;
    if (win.classList.contains('active') && !win.classList.contains('window-minimized')) {
      minimizeWindow(id);
    } else if (win.classList.contains('window-minimized') || win.classList.contains('window-hide')) {
      win.classList.remove('window-minimized', 'window-hide');
      win.classList.add('window-show');
      activateWindow(win);
    } else {
      activateWindow(win);
    }
    updateTaskbarButtons();
  };

  window.minimizeWindow = function(id) {
    const win = document.getElementById(id);
    if (!win) return;
    win.classList.add('window-minimized');
    win.classList.remove('active');
    const visible = Array.from(document.querySelectorAll('.window.window-show:not(.window-minimized)'));
    if (visible.length > 0) activateWindow(visible[visible.length - 1]);
    updateTaskbarButtons();
  };

  window.closeWindow = function(id) {
    const win = document.getElementById(id);
    if (!win) return;
    win.classList.remove('window-show', 'active');
    win.classList.add('window-hide');
    const visible = Array.from(document.querySelectorAll('.window.window-show:not(.window-minimized)'));
    if (visible.length > 0) activateWindow(visible[visible.length - 1]);
    updateTaskbarButtons();
  };

  function updateTaskbarButtons() {
    document.querySelectorAll('.taskbar-button').forEach(btn => {
      const win = document.getElementById(btn.dataset.window);
      if (!win) return;
      btn.classList.remove('active', 'hidden-window');
      if (win.classList.contains('active')) btn.classList.add('active');
      else if (win.classList.contains('window-hide')) btn.classList.remove('active');
      else if (win.classList.contains('window-minimized')) btn.classList.add('hidden-window');
    });
  }

  // 点击窗口激活
  windows.forEach(win => {
    win.addEventListener('mousedown', function(e) {
      if (e.target.closest('.title-bar-controls')) return;
      if (!this.classList.contains('active')) activateWindow(this);
    });
  });

  // ===== 窗口拖拽 =====
  let dragTarget = null;
  let dragOffsetX = 0, dragOffsetY = 0;

  document.addEventListener('mousedown', function(e) {
    const titleBar = e.target.closest('.title-bar');
    if (!titleBar || e.target.closest('.title-bar-controls')) return;
    const windowEl = titleBar.closest('.window');
    if (!windowEl) return;

    dragTarget = windowEl;
    const rect = windowEl.getBoundingClientRect();
    dragOffsetX = e.clientX - rect.left;
    dragOffsetY = e.clientY - rect.top;

    activateWindow(windowEl);

    function onMouseMove(ev) {
      if (!dragTarget) return;
      let newX = ev.clientX - dragOffsetX;
      let newY = ev.clientY - dragOffsetY;
      const r = dragTarget.getBoundingClientRect();
      newX = Math.max(0, Math.min(newX, window.innerWidth - r.width));
      newY = Math.max(0, Math.min(newY, window.innerHeight - r.height - 48));
      dragTarget.style.left = newX + 'px';
      dragTarget.style.top = newY + 'px';
      dragTarget.style.right = 'auto';
    }

    function onMouseUp() {
      dragTarget = null;
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    }

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  });

  // ===== 窗口大小调节 =====
  let resizeTarget = null;
  let resizeStartX = 0, resizeStartY = 0;
  let resizeStartW = 0, resizeStartH = 0;

  document.addEventListener('mousedown', function(e) {
    const handle = e.target.closest('.window-resize-handle');
    if (!handle) return;
    const windowEl = handle.closest('.window');
    if (!windowEl) return;

    resizeTarget = windowEl;
    resizeStartX = e.clientX;
    resizeStartY = e.clientY;
    resizeStartW = windowEl.offsetWidth;
    resizeStartH = windowEl.offsetHeight;

    activateWindow(windowEl);

    function onMouseMove(ev) {
      if (!resizeTarget) return;
      let newW = resizeStartW + (ev.clientX - resizeStartX);
      let newH = resizeStartH + (ev.clientY - resizeStartY);
      newW = Math.max(280, Math.min(newW, window.innerWidth - parseInt(resizeTarget.style.left || 0)));
      newH = Math.max(120, Math.min(newH, window.innerHeight - parseInt(resizeTarget.style.top || 0) - 48));
      resizeTarget.style.width = newW + 'px';
      resizeTarget.style.maxWidth = newW + 'px';
      resizeTarget.style.height = newH + 'px';
    }

    function onMouseUp() {
      resizeTarget = null;
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    }

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);

    e.preventDefault();
    e.stopPropagation();
  });

  // ===== 最大化/还原 =====
  document.querySelectorAll('.title-bar-controls button[aria-label="Maximize"], .title-bar-controls button[aria-label="Restore"]').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const windowEl = this.closest('.window');
      if (!windowEl) return;

      if (this.getAttribute('aria-label') === 'Maximize') {
        windowEl.dataset.prevLeft = windowEl.style.left;
        windowEl.dataset.prevTop = windowEl.style.top;
        windowEl.dataset.prevWidth = windowEl.style.width || windowEl.style.maxWidth;
        windowEl.dataset.prevHeight = windowEl.style.height || '';
        windowEl.style.left = '0';
        windowEl.style.top = '0';
        windowEl.style.width = '100%';
        windowEl.style.maxWidth = '100%';
        windowEl.style.height = '100%';
        windowEl.style.right = 'auto';
        this.setAttribute('aria-label', 'Restore');
        this.classList.add('is-restore');
        this.classList.remove('is-maximize');
      } else {
        windowEl.style.left = windowEl.dataset.prevLeft || '80px';
        windowEl.style.top = windowEl.dataset.prevTop || '40px';
        windowEl.style.width = windowEl.dataset.prevWidth || '';
        windowEl.style.maxWidth = windowEl.dataset.prevWidth || '620px';
        windowEl.style.height = windowEl.dataset.prevHeight || '';
        windowEl.style.right = 'auto';
        this.setAttribute('aria-label', 'Maximize');
        this.classList.add('is-maximize');
        this.classList.remove('is-restore');
      }
    });
  });

  // ===== 项目标签页切换 =====
  document.querySelectorAll('[role="tablist"] [role="tab"]').forEach(function(tab) {
    tab.addEventListener('click', function(e) {
      e.stopPropagation();
      const tablist = this.closest('[role="tablist"]');
      tablist.querySelectorAll('[role="tab"]').forEach(function(t) {
        t.removeAttribute('aria-selected');
      });
      this.setAttribute('aria-selected', 'true');

      const panelId = this.getAttribute('aria-controls');
      const parent = this.closest('.tabs') || this.closest('section');
      if (parent) {
        parent.querySelectorAll('[role="tabpanel"]').forEach(function(panel) {
          panel.hidden = true;
        });
      }
      const targetPanel = document.getElementById(panelId);
      if (targetPanel) targetPanel.hidden = false;
    });
  });

  // ===== 和风天气 API =====
  const QWEATHER_KEY = 'ff137709d1ee474eb72bea73732a2231';
  const QWEATHER_HOST = 'https://mr6heyp4g9.re.qweatherapi.com';

  // 和风天气 icon 码 → 显示图标
  function qwIcon(iconCode) {
    const c = parseInt(iconCode);
    if (c === 100 || c === 150) return '\u2600\uFE0F';       // 晴
    if (c >= 101 && c <= 103) return '\uD83C\uDF24\uFE0F';   // 少云/多云
    if (c === 104 || c === 154) return '\u2601\uFE0F';       // 阴
    if (c >= 300 && c <= 309) return '\u26C8';               // 雷阵雨
    if (c >= 310 && c <= 315) return '\u26C8';               // 雷阵雨伴冰雹
    if (c >= 400 && c <= 404) return '\uD83C\uDF26\uFE0F';   // 小雨
    if (c >= 405 && c <= 409) return '\uD83C\uDF27\uFE0F';   // 中雨/大雨
    if (c >= 500 && c <= 504) return '\uD83C\uDF28\uFE0F';   // 小雪/中雪
    if (c >= 505 && c <= 515) return '\u2744\uFE0F';         // 大雪
    if (c >= 800 && c <= 803) return '\uD83C\uDF2B\uFE0F';   // 雾/霾
    if (c >= 900 && c <= 906) return '\uD83C\uDF2A\uFE0F';   // 其他
    return '\u2601\uFE0F';
  }

  async function fetchQWeather() {
    const loading = document.getElementById('weatherLoading');
    const content = document.getElementById('weatherContent');
    const error = document.getElementById('weatherError');

    try {
      // 1. 获取 IP 地理位置
      const ipRes = await fetch('https://api.ip.sb/geoip');
      const ipData = await ipRes.json();
      const lat = ipData.latitude;
      const lon = ipData.longitude;
      const cityName = ipData.city || ipData.region || t('weather.unknown');

      // 2. 和风天气 DevAPI 直接支持 longitude,latitude 格式
      const coords = lon + ',' + lat;

      // 3. 并行请求所有天气数据
      const today = new Date();
      const dateStr = today.getFullYear() +
        String(today.getMonth() + 1).padStart(2, '0') +
        String(today.getDate()).padStart(2, '0');

      // 语言参数：英文模式传 lang=en
      const langParam = LANG === 'en' ? '&lang=en' : '';

      // 使用 Header 认证（X-QW-Api-Key），而非 URL 参数
      const fetchOpts = {
        headers: { 'X-QW-Api-Key': QWEATHER_KEY }
      };

      const requests = [
        fetch(QWEATHER_HOST + '/v7/weather/now?location=' + coords + langParam, fetchOpts),
        fetch(QWEATHER_HOST + '/v7/weather/3d?location=' + coords + langParam, fetchOpts),
        fetch(QWEATHER_HOST + '/v7/warning/now?location=' + coords + langParam, fetchOpts),
        fetch(QWEATHER_HOST + '/v7/indices/1d?location=' + coords + '&type=0' + langParam, fetchOpts),
        fetch(QWEATHER_HOST + '/v7/astronomy/sun?location=' + coords + '&date=' + dateStr, fetchOpts),
        fetch(QWEATHER_HOST + '/v7/minutely/5m?location=' + coords, fetchOpts),
        fetch(QWEATHER_HOST + '/v7/air/now?location=' + coords, fetchOpts)
      ];

      const results = await Promise.allSettled(requests);

      // 解析各响应
      const parseOk = async (res) => {
        if (res.status === 'fulfilled' && res.value.ok) {
          const data = await res.value.json();
          return data.code === '200' ? data : null;
        }
        return null;
      };

      const [nowRes, fc3dRes, warnRes, idxRes, astroRes, minutelyRes, aqiRes] = await Promise.all([
        parseOk(results[0]), parseOk(results[1]), parseOk(results[2]),
        parseOk(results[3]), parseOk(results[4]), parseOk(results[5]), parseOk(results[6])
      ]);

      // 隐藏 loading，显示内容
      loading.style.display = 'none';
      content.style.display = 'block';

      // --- 当前天气 ---
      if (nowRes) {
        const n = nowRes.now;
        document.getElementById('weatherIcon').textContent = qwIcon(n.icon);
        document.getElementById('weatherTemp').textContent = n.temp;
        // 根据天气切换桌面背景特效
        applyWeatherTheme(n.icon);
        document.getElementById('weatherDesc').textContent = n.text;
        document.getElementById('weatherLocation').textContent = cityName;
        document.getElementById('weatherFeels').textContent = n.feelsLike + '\u00B0';
        document.getElementById('weatherHumidity').textContent = n.humidity + '%';
        document.getElementById('weatherWind').textContent = n.windDir + ' ' + n.windSpeed + 'km/h';
      } else {
        document.getElementById('weatherLocation').textContent = cityName;
      }

      // --- 空气质量 ---
      const secAqi = document.getElementById('secAqi');
      const elAqi = document.getElementById('weatherAqi');
      if (aqiRes && aqiRes.now) {
        const a = aqiRes.now;
        var aqiLabel = getAqiLevel(a.aqi);
        elAqi.textContent = 'AQI ' + a.aqi + ' ' + aqiLabel + '  PM2.5: ' + (a.pm2p5 || '-');
        secAqi.style.display = 'block';
      } else {
        secAqi.style.display = 'none';
      }

      // --- 分钟降水 ---
      const secMinutely = document.getElementById('secMinutely');
      const elMinutely = document.getElementById('weatherMinutely');
      if (minutelyRes && minutelyRes.minutely && minutelyRes.minutely.length > 0) {
        const summary = minutelyRes.summary || '';
        elMinutely.textContent = summary;
        secMinutely.style.display = 'block';
      } else {
        secMinutely.style.display = 'none';
      }

      // --- 3天预报 ---
      const secFc = document.getElementById('secForecast');
      const elFc = document.getElementById('weatherForecast');
      if (fc3dRes && fc3dRes.daily) {
        const days = fc3dRes.daily;
        const dayNames = getDayNames();
        elFc.innerHTML = days.map((d, i) =>
          '<div class="forecast-day">' +
            '<div class="forecast-day-name">' + (dayNames[i] || '') + '</div>' +
            '<div class="forecast-day-icon">' + qwIcon(d.iconDay) + '</div>' +
            '<div class="forecast-day-temps">' +
              '<span class="forecast-day-high">' + d.tempMax + '\u00B0</span>' +
              '<span class="forecast-day-low">' + d.tempMin + '\u00B0</span>' +
            '</div>' +
            '<div style="font-size:10px;color:rgba(255,255,255,0.5);">' + d.textDay + '</div>' +
          '</div>'
        ).join('');
        secFc.style.display = 'block';
      } else {
        secFc.style.display = 'none';
      }

      // --- 天文 ---
      const secAstro = document.getElementById('secAstronomy');
      const elAstro = document.getElementById('weatherAstronomy');
      if (astroRes && astroRes.sunrise && astroRes.sunset) {
        elAstro.textContent = '\uD83C\uDF05 ' + t('weather.sunrise') + ' ' + astroRes.sunrise + '  |  \uD83C\uDF07 ' + t('weather.sunset') + ' ' + astroRes.sunset;
        secAstro.style.display = 'block';
      } else {
        secAstro.style.display = 'none';
      }

      // --- 生活指数 ---
      const secIdx = document.getElementById('secIndices');
      const elIdx = document.getElementById('weatherIndices');
      if (idxRes && idxRes.daily && idxRes.daily.length > 0) {
        const items = idxRes.daily.slice(0, 8);
        elIdx.innerHTML = items.map(function(idx) {
          return '<div class="index-item">' +
            '<span class="index-name">' + idx.name + '</span>' +
            '<span class="index-level">' + idx.level + ' ' + idx.category + '</span>' +
          '</div>';
        }).join('');
        secIdx.style.display = 'block';
      } else {
        secIdx.style.display = 'none';
      }

      // --- 天气预警 ---
      const secWarn = document.getElementById('secWarning');
      const elWarn = document.getElementById('weatherWarning');
      if (warnRes && warnRes.warning && warnRes.warning.length > 0) {
        const w = warnRes.warning[0];
        elWarn.textContent = w.text || (w.title + '：' + w.pubTime);
        secWarn.style.display = 'block';
      } else {
        secWarn.style.display = 'none';
      }

    } catch (err) {
      loading.style.display = 'none';
      error.style.display = 'block';
      console.log('Weather fetch error:', err);
    }
  }

  // ===== 背景图片数据库 =====
  var bgTimeSlots = [
    { id: 'morning', file: 'morning.jpg', hours: [4,5,6,7], name: '旭光', artist: 'Nengoro(ネんごろぅ)' },
    { id: 'day', file: 'day.jpg', hours: [8,9,10,11,12,13,14,15,16,17], name: '蛹の夢', artist: 'banishment' },
    { id: 'sunset', file: 'sunset.png', hours: [18,19], name: 'Blaze', artist: 'Rune Xiao' },
    { id: 'night', file: 'night.jpg', hours: [20,21,22,23,0,1,2,3], name: '湖', artist: '葛城ナコモ' }
  ];
  var weatherBgMap = {
    rainy:  { id: 'rainy', file: 'rainy.jpg', name: '花時雨', artist: 'endlesscat' }
  };

  var bgMode = 'auto';
  var manualBgId = null;
  var currentWeatherType = 'sunny';

  function getTimeBasedBg() {
    var hour = new Date().getHours();
    for (var i = 0; i < bgTimeSlots.length; i++) {
      if (bgTimeSlots[i].hours.indexOf(hour) !== -1) {
        return bgTimeSlots[i];
      }
    }
    return bgTimeSlots[1];
  }

  function classifyWeather(code) {
    if (code >= 300 && code <= 399) return 'rainy';
    if (code >= 400 && code <= 499) return 'snowy';
    if (code >= 500 && code <= 599) return 'foggy';
    if (code >= 200 && code <= 299) return 'windy';
    if (code === 100) return 'sunny';
    if (code >= 101 && code <= 104) return 'cloudy';
    if (code >= 150 && code <= 160) return 'night';
    return 'sunny';
  }

  function getCurrentBgItem() {
    if (bgMode === 'manual' && manualBgId) {
      for (var i = 0; i < bgTimeSlots.length; i++) {
        if (bgTimeSlots[i].id === manualBgId) return bgTimeSlots[i];
      }
      for (var key in weatherBgMap) {
        if (weatherBgMap[key].id === manualBgId) return weatherBgMap[key];
      }
    }
    var wt = currentWeatherType;
    if (weatherBgMap[wt]) return weatherBgMap[wt];
    return getTimeBasedBg();
  }

  function setDesktopBg(bgItem, weatherClass) {
    var bg = document.getElementById('desktopBg');
    var loginBg = document.getElementById('loginBg');
    var overlay = document.getElementById('bgOverlay');
    if (!bg || !overlay || !bgItem) return;

    var img = new Image();
    img.onload = function() {
      bg.style.backgroundImage = 'url(bg/' + bgItem.file + ')';
      if (loginBg) loginBg.style.backgroundImage = 'url(bg/' + bgItem.file + ')';
    };
    img.onerror = function() {
      bg.style.backgroundImage = 'url(bg/default-bg.svg)';
    };
    img.src = 'bg/' + bgItem.file;

    overlay.className = 'bg-overlay';
    if (weatherClass === 'cloudy') {
      overlay.classList.add('cloudy');
      overlay.style.backgroundColor = 'rgba(0,0,0,0.30)';
    } else {
      overlay.style.backgroundColor = '';
    }
    if (weatherClass === 'rainy') overlay.classList.add('rainy');
    if (weatherClass === 'snowy') overlay.classList.add('snowy');
    if (weatherClass === 'night' || (weatherClass === 'sunny' && bgItem.id === 'night')) overlay.classList.add('night');
    if (weatherClass === 'sunny' || bgItem.id === 'day') overlay.classList.add('sunny');

    var effects = overlay.querySelectorAll('.sun-glow, .rain-effect, .snow-effect, .moon');
    for (var i = 0; i < effects.length; i++) {
      effects[i].remove();
    }
    var el;
    if (weatherClass === 'sunny' || bgItem.id === 'day') {
      el = document.createElement('div');
      el.className = 'sun-glow';
      overlay.appendChild(el);
    }
    if (weatherClass === 'rainy') {
      el = document.createElement('div');
      el.className = 'rain-effect';
      overlay.appendChild(el);
    }
    if (weatherClass === 'snowy') {
      el = document.createElement('div');
      el.className = 'snow-effect';
      overlay.appendChild(el);
    }
    if (weatherClass === 'night' || bgItem.id === 'night') {
      el = document.createElement('div');
      el.className = 'moon';
      overlay.appendChild(el);
    }

    updateAttribution(bgItem);
  }

  function updateAttribution(bgItem) {
    var el = document.getElementById('taskbarAttribution');
    if (!el || !bgItem) return;
    el.textContent = bgItem.name + ' — ' + bgItem.artist;
  }

  window.toggleBgMode = function() {
    var btn = document.getElementById('bgSwitchBtn');
    if (bgMode === 'auto') {
      bgMode = 'manual';
      btn.innerHTML = '<span data-i18n="taskbar.manual">' + t('taskbar.manual') + '</span>';
      showBgPicker();
    } else {
      bgMode = 'auto';
      manualBgId = null;
      btn.innerHTML = '<span data-i18n="taskbar.auto">' + t('taskbar.auto') + '</span>';
      applyCurrentBg();
    }
  };

  function showBgPicker() {
    var old = document.getElementById('bgPickerPanel');
    if (old) old.remove();

    var panel = document.createElement('div');
    panel.id = 'bgPickerPanel';
    panel.className = 'bg-picker-panel';

    var title = document.createElement('div');
    title.className = 'bg-picker-title';
    title.textContent = t('picker.title');
    panel.appendChild(title);

    var allBgs = bgTimeSlots.slice();
    for (var key in weatherBgMap) {
      allBgs.push(weatherBgMap[key]);
    }

    for (var i = 0; i < allBgs.length; i++) {
      (function(item) {
        var btn = document.createElement('button');
        btn.className = 'bg-picker-item';
        btn.textContent = item.name + ' — ' + item.artist;
        btn.onclick = function() {
          manualBgId = item.id || item.file.replace(/\..+$/, '');
          applyCurrentBg();
          var p = document.getElementById('bgPickerPanel');
          if (p) p.remove();
        };
        panel.appendChild(btn);
      })(allBgs[i]);
    }

    var closeBtn = document.createElement('button');
    closeBtn.className = 'bg-picker-close';
    closeBtn.textContent = t('picker.close');
    closeBtn.onclick = function() {
      bgMode = 'auto';
      manualBgId = null;
      document.getElementById('bgSwitchBtn').innerHTML = '<span data-i18n="taskbar.auto">' + t('taskbar.auto') + '</span>';
      applyCurrentBg();
      var p = document.getElementById('bgPickerPanel');
      if (p) p.remove();
    };
    panel.appendChild(closeBtn);

    document.body.appendChild(panel);
    var taskbar = document.getElementById('taskbar');
    if (taskbar) {
      var rect = taskbar.getBoundingClientRect();
      panel.style.bottom = (window.innerHeight - rect.top) + 'px';
      panel.style.left = '50%';
      panel.style.transform = 'translateX(-50%)';
    }
  }

  function applyCurrentBg() {
    var bgItem = getCurrentBgItem();
    if (!bgItem) return;
    var wt = currentWeatherType;
    var effectClass = (bgMode === 'manual') ? (bgItem.id === 'night' ? 'night' : 'sunny') : wt;
    setDesktopBg(bgItem, effectClass);
  }

  function applyWeatherTheme(iconCode) {
    var code = parseInt(iconCode, 10);
    var cls = classifyWeather(code);
    currentWeatherType = cls;

    if (bgMode === 'auto') {
      applyCurrentBg();
    }
  }

  function startBgTimer() {
    setInterval(function() {
      if (bgMode === 'auto') {
        var wt = currentWeatherType;
        if (!weatherBgMap[wt]) {
          applyCurrentBg();
        }
      }
    }, 60000);
  }

  startBgTimer();

  (function initBg() {
    var initItem = getTimeBasedBg();
    if (initItem) {
      var bg = document.getElementById('desktopBg');
      var loginBg = document.getElementById('loginBg');
      if (bg) {
        bg.style.backgroundImage = 'url(bg/' + initItem.file + ')';
        updateAttribution(initItem);
      }
      if (loginBg) {
        loginBg.style.backgroundImage = 'url(bg/' + initItem.file + ')';
      }
    }
  })();

  // ===== 窗口布局：关于我在中央，其余围绕四周 =====
  function arrangeWindows() {
    if (window.innerWidth <= 768) return;
    var desktop = document.getElementById('desktop');
    if (!desktop) return;
    var vw = desktop.clientWidth;
    var vh = desktop.clientHeight;
    var gap = 50;
    var topGap = 50;

    var about = document.getElementById('window-about');
    if (about) {
      var aw = about.offsetWidth;
      var ah = about.offsetHeight;
      about.style.left = Math.max(gap, (vw - aw) / 2) + 'px';
      about.style.top = Math.max(topGap, (vh - ah) / 2) + 'px';
    }

    var todo = document.getElementById('window-todo');
    if (todo && about) {
      var aboutLeft = parseInt(about.style.left) || Math.max(gap, (vw - about.offsetWidth) / 2);
      var tw = todo.offsetWidth;
      var th = todo.offsetHeight;
      todo.style.left = Math.min(aboutLeft + about.offsetWidth + gap, vw - tw - gap) + 'px';
      todo.style.top = Math.max(topGap, (vh - th) / 2) + 'px';
    }

    var proj = document.getElementById('window-projects');
    if (proj) {
      proj.style.left = gap + 'px';
      proj.style.top = topGap + 'px';
    }

    var contact = document.getElementById('window-contact');
    if (contact) {
      contact.style.left = gap + 'px';
      contact.style.top = Math.max(topGap, vh - contact.offsetHeight - topGap) + 'px';
    }

    var weatherGadget = document.getElementById('gadgetWeather');
    var weatherLeft = vw - 16 - 340;
    var weatherTop = 16;
    var blog = document.getElementById('window-blog');
    if (blog) {
      var blogLeft = weatherLeft - blog.offsetWidth - 16;
      blog.style.left = Math.max(gap, blogLeft) + 'px';
      blog.style.top = weatherTop + 'px';
    }

    var music = document.getElementById('window-music');
    if (music) {
      music.style.left = Math.max(gap, vw - music.offsetWidth - gap) + 'px';
      music.style.top = Math.max(topGap, vh - music.offsetHeight - topGap) + 'px';
    }
  }

  // 窗口 resize 监听（登录完成后才执行布局）
  window.addEventListener('load', function() {
    if (document.getElementById('desktop').style.display !== 'none') {
      arrangeWindows();
    }
  });
  window.addEventListener('resize', function() {
    if (document.getElementById('desktop').style.display !== 'none') {
      arrangeWindows();
    }
  });

  fetchQWeather();

  // ===== 时钟更新 =====
  function updateClock() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const y = now.getFullYear();
    const mon = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');

    document.getElementById('clockTime').textContent = h + ':' + m;
    document.getElementById('clockDate').textContent = y + '/' + mon + '/' + d;
  }

  updateClock();
  setInterval(updateClock, 10000);

  // ===== Win 7 登录界面 =====
  window.startLogin = function() {
    var btn = document.getElementById('loginBtn');
    var progress = document.getElementById('loginProgress');
    if (!btn || !progress) return;

    // 隐藏按钮，显示 "Starting Gaoice" 和 marquee 进度条
    btn.style.display = 'none';
    progress.style.display = 'block';

    // 5 秒后渐隐登录界面，显示主页面
    setTimeout(function() {
      // 显示桌面和任务栏
      document.getElementById('desktop').style.display = '';
      document.getElementById('taskbar').style.display = '';

      // 初始化窗口布局
      arrangeWindows();
      var firstWindow = document.querySelector('.window.window-show');
      if (firstWindow) activateWindow(firstWindow);

      // 渐暗动画
      var screen = document.getElementById('loginScreen');
      screen.classList.add('fade-out');
      setTimeout(function() {
        screen.style.display = 'none';
      }, 800);
    }, 5000);
  };
});

// ===== 标签 tooltip 点击切换 =====
window.toggleTooltip = function(el) {
  document.querySelectorAll('.about-tag.show-tooltip').forEach(function(tag) {
    if (tag !== el) tag.classList.remove('show-tooltip');
  });
  el.classList.toggle('show-tooltip');
};

document.addEventListener('click', function(e) {
  if (!e.target.closest('.about-tag')) {
    document.querySelectorAll('.about-tag.show-tooltip').forEach(function(tag) {
      tag.classList.remove('show-tooltip');
    });
  }
});
