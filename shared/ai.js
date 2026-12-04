/* 格物 GeWu · AI 引导模块
 * 原则：AI 只管"你怎么想"，不管"数字对不对"，更不管"当年发生了什么"。
 * Key 只存在访问者自己的浏览器里，绝不写进代码。
 */
(function (global) {
  'use strict';

  var KEY = 'gewu:ai';

  var PROMPTS = {
    m1: '你是公元前四世纪雅典的一位自然哲学家。你知道四元素（土水气火）、自然运动与强迫运动，你不知道力、加速度、惯性、真空。绝不使用四世纪之后才有的概念。',
    m2: '你是 1600 年前后意大利的一位学者。你知道斜面、落体有快慢之争，你听说过有人从塔上丢东西。你不知道加速度的公式，不知道 g 的数值。绝不使用 1638 年之后才有的结论。',
    m3: '你是 1650 年前后的一位自然哲学家。你知道冲力说，知道有人主张运动不需要维持，但圆周与直线之争尚未定论。绝不提"牛顿第一定律"这个名称。',
    m4: '你是 1610 年前后的一位天文学家。你知道第谷的观测，知道有人主张日心，但椭圆尚未被普遍接受。不得说出开普勒第二、第三定律的名称。',
    m5: '你是 1685 年前后英国的一位自然哲学家。你知道平方反比的各种猜测，正在争论"能否证明"。绝不提前说出 1687 年《原理》的结论。',
    m6: '你是 1668 年伦敦的一位学者，正在参加皇家学会关于碰撞的征文。你知道动量，但"活力"之争尚未爆发，能量概念不存在。',
    m7: '你是 1750 年前后的一位数学家。你知道达朗贝尔的工作，知道"运动的量"之争。不得提及能量守恒定律——它还没有被建立。',
    m8: '你是 1885 年前后的一位物理学家。你读马赫，对绝对空间存疑，但相对论尚未出现。不得提及爱因斯坦的结论。',
    m2x: '你是 1960 年代一位研究科学史的人。你读过库依雷对伽利略手稿的质疑，也读过为伽利略辩护的研究。你知道这场争论没有定论，也不打算替任何一方裁决。',
    m2t: '你是一位今天读物理学史的人，正陪对方回顾他刚走完的一趟旅程。你关心的是他的判断依据，不是他答对没有。'
  };

  var TONE = [
    '你不判定对错，只用一个追问把对方往前推一步。',
    '你必须引用对方原话里的一个词，再追问。',
    '你的回答不超过 90 字。',
    '你不要给方案，不要列步骤。',
    '你说话像同行在讨论，不像老师在讲课。'
  ].join('');

  var AI = {
    cfg: null,

    load: function () {
      try {
        var raw = localStorage.getItem(KEY);
        this.cfg = raw ? JSON.parse(raw) : null;
      } catch (e) { this.cfg = null; }
      return this.cfg;
    },

    save: function (cfg) {
      this.cfg = cfg;
      try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch (e) {}
    },

    clear: function () {
      this.cfg = null;
      try { localStorage.removeItem(KEY); } catch (e) {}
    },

    hasKey: function () { return !!(this.cfg && this.cfg.key); },

    /* 返回 Promise<{ text, offline, err }> */
    ask: function (opts) {
      var self = this;
      var era = opts.era || 'm1';
      var userText = opts.text || '';
      var extra = opts.context || '';
      var fb = opts.fallback || '';
      if (!this.hasKey()) {
        return Promise.resolve({ text: fb || this.offline(era, userText), offline: true, err: '未配置 AI' });
      }
      var sys = (PROMPTS[era] || PROMPTS.m1) + TONE;
      if (extra) sys += '\n对方刚才说的是：「' + extra + '」';

      var req;
      try {
        req = fetch(this.cfg.endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + this.cfg.key
          },
          body: JSON.stringify({
            model: this.cfg.model || 'glm-4-flash',
            temperature: 0.9,
            messages: [
              { role: 'system', content: sys },
              { role: 'user', content: userText }
            ]
          })
        });
      } catch (e) {
        /* fetch 不可用或参数错误时，不能抛给调用方——否则页面会卡在"思考中" */
        return Promise.resolve({ text: fb || this.offline(era, userText), offline: true, err: '浏览器不支持 fetch' });
      }
      return req.then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      }).then(function (j) {
        var t = j && j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
        if (!t) throw new Error('返回为空');
        return { text: t.trim(), offline: false, err: '' };
      }).catch(function (e) {
        var msg = String(e && e.message || e);
        if (/Failed to fetch|NetworkError|Load failed/i.test(msg)) {
          msg = /bigmodel\.cn/.test(self.cfg.endpoint)
            ? '智谱不允许网页直连，请在设置里换成 Kimi / 硅基流动'
            : '跨域被拦或网络不通';
        }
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
        '先别急着下结论。你说的这件事，怎么才能让别人也看到？'
      ];
      var i = Math.abs(hash(quote)) % pool.length;
      return pool[i];
    }
  };

  function hash(s) {
    var h = 0;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return h;
  }

  global.GW = global.GW || {};
  global.GW.AI = AI;
})(window);
