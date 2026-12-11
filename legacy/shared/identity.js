const source = new URL(import.meta.url);
const marker = source.pathname.includes('/legacy/shared/') ? '/legacy/shared/' : '/assets/';
const at = source.pathname.lastIndexOf(marker);
export const siteBase = at >= 0 ? source.pathname.slice(0, at + 1) : '/';
export const apiBase = siteBase + 'api';
let generation = 0;
let controller = new AbortController();
let pending = null;
let snapshotKey;
let loginOpen = false;

export function requestLogin() {
  if (loginOpen) return;
  const frame = window.frameElement;
  if (!frame) return;
  loginOpen = true;
  frame.dispatchEvent(new CustomEvent('rdfz:lesson-identity'));
  // 取消选择不一定产生消息；允许下一次明确操作再次打开。
  setTimeout(() => { loginOpen = false; }, 1000);
}

export function confirmIdentity() {
  if (pending) return pending;
  const epoch = generation;
  const signal = controller.signal;
  const task = fetch(apiBase + '/session', { credentials: 'same-origin', cache: 'no-store', signal })
    .then(response => {
      if (!response.ok) throw new Error('无法确认学生身份');
      return response.json();
    })
    .then(data => {
      if (epoch !== generation) throw new Error('身份已变化，请重新操作');
      return { student: data.student || null, generation: epoch, signal };
    })
    .finally(() => { if (pending === task) pending = null; });
  pending = task;
  return task;
}

export function isCurrent(epoch) { return generation === epoch; }

function stable(value) {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map(key => [key, stable(value[key])]));
  }
  return value;
}

// 监听先于异步会话读取；快照只触发重新确认，不触发登录。
window.addEventListener('message', event => {
  if (event.source !== window.parent || event.origin !== location.origin) return;
  if (!event.data || event.data.type !== 'rdfz:lesson-identity-changed') return;
  const key = JSON.stringify(stable(event.data.student || null));
  if (key === snapshotKey) return;
  snapshotKey = key;
  loginOpen = false;
  generation++;
  controller.abort();
  controller = new AbortController();
  pending = null;
  void confirmIdentity().catch(() => {});
});
void confirmIdentity().catch(() => {});

function addLogin() {
  if (document.getElementById('gewu-platform-login')) return;
  const area = document.querySelector('textarea');
  if (!area || !area.parentElement) return;
  const box = document.createElement('div');
  box.id = 'gewu-platform-login';
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = '学生登录';
  button.addEventListener('click', requestLogin);
  const note = document.createElement('p');
  note.textContent = '模型追问需要学生登录。草稿、进度和下载报告仅保存在本机，不会自动认领或同步为服务端记录；登录后请重新发起追问。';
  box.append(button, note);
  area.parentElement.insertBefore(box, area);
}
new MutationObserver(addLogin).observe(document.documentElement, { childList: true, subtree: true });
addLogin();

function repairLinks() {
  if (!location.pathname.includes('/legacy/')) return;
  document.querySelectorAll('a[href="index.html"]').forEach(link => {
    link.setAttribute('href', siteBase + 'index.html');
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', repairLinks);
else repairLinks();
