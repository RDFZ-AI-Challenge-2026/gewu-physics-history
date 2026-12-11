/* 格物 GeWu · AI 引导模块（走后端）
 * 原则：AI 只管"你怎么想"，不管"数字对不对"，更不管"当年发生了什么"。
 *
 * 与旧版的区别：浏览器不再保存接口地址和 Key。这里只把「时代 + 用户原话」
 * 发给部署者的 /api/chat，角色提示词在服务端，学生看不到也改不了。
 * 后端没起来时，退回离线追问——这一层必须保留，断网也要能走完关。
 */
(function (global) {
  'use strict';

  // 记下本脚本的地址，用来推算站点基址（/gewu-physics-history/ 之类）
  var SELF_SRC = document.currentScript && document.currentScript.src;

  function apiBase() {
    var cfg = global.__GEWU_CONFIG__;
    if (cfg && cfg.apiBase) return String(cfg.apiBase).replace(/\/+$/, '');
    try {
      var m = SELF_SRC && SELF_SRC.match(/^(.*?)\/legacy\/shared\/ai\.js/);
      if (m) return m[1] + '/api';
    } catch (e) { /* 忽略 */ }
    return '/api';
  }

  var AI = {
    /* 返回 Promise<{ text, offline, err }> */
    ask: function (opts) {
      var self = this;
      var era = opts.era || 'm1';
      var userText = opts.text || '';
      var extra = opts.context || '';
      var fb = opts.fallback || '';

      var req;
      try {
        req = fetch(apiBase() + '/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ era: era, text: userText, context: extra }),
        });
      } catch (e) {
        /* fetch 不可用或参数错误时，不能抛给调用方——否则页面会卡在"思考中" */
        return Promise.resolve({ text: fb || this.offline(era, userText), offline: true, err: '浏览器不支持 fetch' });
      }

      return req.then(function (r) {
        if (r.status === 503) throw new Error('模型未接入');
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      }).then(function (j) {
        var t = j && j.text;
        if (!t) throw new Error('返回为空');
        return { text: String(t).trim(), offline: false, err: '' };
      }).catch(function (e) {
        var msg = String(e && e.message || e);
        if (/Failed to fetch|NetworkError|Load failed/i.test(msg)) msg = '后台未接入或网络不通';
        return { text: fb || self.offline(era, userText), offline: true, err: msg };
      });
    },

    /* 离线兜底：不装作是 AI，只做一次克制的追问 */
    offline: function (era, userText) {
      var t = String(userText || '').replace(/\s+/g, '');
      var long = t.length > 6;
      var quote = t.length > 14 ? t.slice(0, 14) + '……' : t;
      var node = long ? '这句话' : '这个词';
      var pool = [
        '你说「' + quote + '」。那么，有没有一种情况会让它不成立？',
        '「' + quote + '」——这个说法能解释所有现象吗？还是只解释了眼前这一个？',
        '你用了' + node + '「' + quote + '」。如果换一个人来看同一件事，他会同意吗？',
        '先别急着下结论。你说的这件事，怎么才能让别人也看到？',
      ];
      var i = Math.abs(hash(quote)) % pool.length;
      return pool[i];
    },
  };

  function hash(s) {
    var h = 0;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return h;
  }

  global.GW = global.GW || {};
  global.GW.AI = AI;
})(window);
