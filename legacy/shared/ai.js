/* 格物 GeWu：平台模型追问与本机离线引导。 */
(function (global) {
  'use strict';
  var identity = import('./identity.js');
  var AI = {
    ask: function (opts) {
      var era = opts.era || 'm1';
      var text = opts.text || '';
      var fallback = opts.fallback || this.offline(era, text);
      return identity.then(async function (host) {
        var current = await host.confirmIdentity();
        if (!current.student) {
          host.requestLogin();
          return { text: fallback, offline: true, err: '请先登录，再重新发起模型追问' };
        }
        var response = await fetch(host.apiBase + '/chat', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ era: era, text: text, context: opts.context || '', mode: opts.mode || '' }),
          signal: current.signal,
        });
        if (!host.isCurrent(current.generation)) throw new Error('身份已变化，请重新操作');
        if (response.status === 401) {
          host.requestLogin();
          throw new Error('请确认学生身份后重试');
        }
        if (!response.ok) throw new Error('HTTP ' + response.status);
        var result = await response.json();
        if (!host.isCurrent(current.generation)) throw new Error('身份已变化，请重新操作');
        if (!result.text) throw new Error('返回为空');
        return { text: String(result.text).trim(), offline: false, err: '' };
      }).catch(function (error) {
        return { text: fallback, offline: true, err: String(error && error.message || error) };
      });
    },
    offline: function (era, userText) {
      var t = String(userText || '').replace(/\s+/g, '');
      var quote = t.length > 14 ? t.slice(0, 14) + '……' : t;
      var node = t.length > 6 ? '这句话' : '这个词';
      var pool = [
        '你说「' + quote + '」。那么，有没有一种情况会让它不成立？',
        '「' + quote + '」——这个说法能解释所有现象吗？还是只解释了眼前这一个？',
        '你用了' + node + '「' + quote + '」。如果换一个人来看同一件事，他会同意吗？',
        '先别急着下结论。你说的这件事，怎么才能让别人也看到？',
      ];
      var h = 0;
      for (var i = 0; i < quote.length; i++) h = (h * 31 + quote.charCodeAt(i)) | 0;
      return pool[Math.abs(h) % pool.length];
    },
  };
  global.GW = global.GW || {};
  global.GW.AI = AI;
})(window);
