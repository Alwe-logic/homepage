// 左側の開閉。選んだ状態は、このブラウザーに覚えておく
(() => {
  const root = document.documentElement;
  const button = document.querySelector('.aside-toggle');
  const read = () => { try { return localStorage.getItem('aside') === 'closed'; } catch { return false; } };
  const set = (closed) => {
    root.classList.toggle('aside-closed', closed);
    button.setAttribute('aria-expanded', String(!closed));
    button.title = closed ? button.dataset.open : button.dataset.close;
    button.setAttribute('aria-label', button.title);
  };
  set(read());
  button.addEventListener('click', () => {
    const closed = !root.classList.contains('aside-closed');
    set(closed);
    try { localStorage.setItem('aside', closed ? 'closed' : 'open'); } catch {}
  });
})();
