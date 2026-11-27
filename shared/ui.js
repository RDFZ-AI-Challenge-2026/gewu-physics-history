/* 格物 GeWu · 公共交互模块
 * 九关共用：分页、提示、实验报告、进度存档。
 * 用法见文件末尾的注释示例。
 */
(function (global) {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ── 存档 ─────────────────────────── */
  var Store = {
    key: function (k) { return 'gewu:' + k; },
    get: function (k, d) {
      try {
        var v = localStorage.getItem(this.key(k));
        return v === null ? d : JSON.parse(v);
      } catch (e) { return d; }
    },
    set: function (k, v) {
      try { localStorage.setItem(this.key(k), JSON.stringify(v)); } catch (e) {}
    }
  };

  /* ── 实验报告 ─────────────────────── */
  var Report = {
    order: [],
    data: {},
    set: function (label, value) {
      if (!(label in this.data)) this.order.push(label);
      this.data[label] = value;
    },
    toText: function (title) {
      var self = this;
      var lines = [];
      lines.push('格物 GeWu · 实验报告');
      lines.push('关卡：' + (title || document.title));
      lines.push('日期：' + new Date().toLocaleString('zh-CN'));
      lines.push('');
      lines.push('────────────────────────');
      this.order.forEach(function (label) {
        var v = self.data[label];
        if (v === undefined || v === null || v === '') return;
        lines.push('');
        lines.push('【' + label + '】');
        lines.push(typeof v === 'string' ? v : JSON.stringify(v, null, 2));
      });
      lines.push('');
      lines.push('────────────────────────');
      lines.push('本报告由「格物 · 重走物理学史」生成。');
      return lines.join('\n');
    },
    download: function (name, title) {
      var txt = this.toText(title);
      var blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = (name || '实验报告') + '.txt';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    },
    copy: function (title) {
      var txt = this.toText(title);
      if (navigator.clipboard) {
        return navigator.clipboard.writeText(txt);
      }
      var ta = document.createElement('textarea');
      ta.value = txt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      return Promise.resolve();
    },
    reset: function () { this.order = []; this.data = {}; }
  };

  /* ── 分页 ─────────────────────────── */
  function Deck(opts) {
    opts = opts || {};
    this.root = $(opts.root || '.deck');
    this.pages = this.root ? $$('.page', this.root) : [];
    this.total = opts.total || this.pages.length;
    this.cur = 1;
    this.onEnter = opts.onEnter || function () {};
    this.onLeave = opts.onLeave || function () {};
    this.prevBtn = $(opts.prev || '#prev');
    this.nextBtn = $(opts.next || '#next');
    this.numEl = $(opts.num || '#pnum');
    this.slug = (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '');
    this.bind();
    var saved = this.readHash() || Store.get('progress:' + this.slug, 1);
    this.go(saved, true);
  }

  Deck.prototype.readHash = function () {
    var m = location.hash.match(/p(\d+)/);
    return m ? parseInt(m[1], 10) : 0;
  };

  Deck.prototype.go = function (n, silent) {
    n = Math.max(1, Math.min(this.total, n));
    if (n === this.cur && !silent && this.pages[n - 1] && this.pages[n - 1].classList.contains('on')) return;
    var old = this.pages[this.cur - 1];
    if (old) old.classList.remove('on');
    this.onLeave(this.cur);
    this.cur = n;
    var now = this.pages[n - 1];
    if (now) now.classList.add('on');
    if (this.numEl) this.numEl.textContent = n + ' / ' + this.total;
    if (this.prevBtn) this.prevBtn.disabled = (n === 1);
    if (this.nextBtn) this.nextBtn.disabled = (n === this.total);
    if (history.replaceState) history.replaceState(null, '', '#p' + n);
    window.scrollTo({ top: 0, behavior: silent ? 'auto' : 'smooth' });
    Store.set('progress:' + this.slug, n);
    this.onEnter(n, now);
  };

  Deck.prototype.next = function () { this.go(this.cur + 1); };
  Deck.prototype.prev = function () { this.go(this.cur - 1); };

  Deck.prototype.bind = function () {
    var self = this;
    if (this.prevBtn) this.prevBtn.addEventListener('click', function () { self.prev(); });
    if (this.nextBtn) this.nextBtn.addEventListener('click', function () { self.next(); });
    document.addEventListener('keydown', function (e) {
      var t = e.target;
      if (t && (t.tagName === 'TEXTAREA' || t.tagName === 'INPUT' || t.isContentEditable)) return;
      if (e.key === 'ArrowRight') self.next();
      if (e.key === 'ArrowLeft') self.prev();
    });
    window.addEventListener('hashchange', function () {
      var n = self.readHash();
      if (n) self.go(n);
    });
  };

  /* ── 提示（默认 0 条，按需索取）──────── */
  function Hint(opts) {
    opts = opts || {};
    this.items = opts.items || [];
    this.used = 0;
    this.key = opts.key || 'hint';
    this.box = $(opts.box || '#hintBox');
    this.btn = $(opts.btn || '#hintBtn');
    this.onUse = opts.onUse || function () {};
    var self = this;
    if (this.btn) this.btn.addEventListener('click', function () { self.request(); });
  }

  Hint.prototype.request = function () {
    if (this.used >= this.items.length) {
      this.render('提示已用完。把你已经看到的写下来就行——不完整也没关系。', true);
      if (this.btn) { this.btn.disabled = true; this.btn.textContent = '提示已用完'; }
      return;
    }
    this.used += 1;
    this.render(this.items[this.used - 1], false);
    Report.set('提示使用', '共 ' + this.used + ' 条');
    Store.set('hint:' + this.key, this.used);
    this.onUse(this.used);
    if (this.used >= this.items.length && this.btn) this.btn.textContent = '提示已用完';
  };

  Hint.prototype.render = function (text, done) {
    if (!this.box) return;
    this.box.innerHTML = done
      ? text
      : '<span class="cnt">提示 ' + this.used + ' / ' + this.items.length + '</span><br>' + text;
    this.box.classList.add('on');
  };

  global.GW = { $: $, $$: $$, Store: Store, Report: Report, Deck: Deck, Hint: Hint };
})(window);

/* 用法：
 *
 * <div class="deck">
 *   <section class="page"><h2>第一页</h2></section>
 *   <section class="page"><h2>第二页</h2></section>
 * </div>
 *
 * <div class="pager"><button id="prev" class="btn ghost sm">上一步</button>
 *   <span class="mid" id="pnum"></span>
 *   <button id="next" class="btn sm">下一步</button></div>
 *
 * <div class="hint-box" id="hintBox"></div>
 * <button class="btn ghost sm" id="hintBtn">给我一条提示</button>
 *
 * 先引 shared/ui.js，再写自己的脚本：
 *   var deck = new GW.Deck({ total: 7, onEnter: function (n) { console.log(n); } });
 *   var hint = new GW.Hint({
 *     items: ['先想想有没有办法让球慢下来。', '斜面上的加速度比自由落体小。'],
 *     key: 'm2'
 *   });
 *   GW.Report.set('我的预测', '大球先落地');
 *   GW.Report.download('实验报告-落体之争');
 */
