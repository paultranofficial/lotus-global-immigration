/* Nút Zalo nổi. Không có JavaScript thì nút vẫn là link mở Zalo bình thường. */
(function () {
  var fab = document.getElementById('zalo-fab'), box = document.getElementById('zalo-box');
  if (!fab || !box) return;
  var go = document.getElementById('zalo-go'), greet = document.getElementById('zalo-greet').textContent;
  function toggle(on) {
    box.hidden = !on;
    fab.setAttribute('aria-expanded', String(on));
    (on ? go : fab).focus();
  }
  function copy() {
    // Chép ngay trong lúc bấm: trang chuyển sang Zalo thì trình duyệt không cho chép nữa
    var t = document.createElement('textarea');
    t.value = greet; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;top:0;opacity:0';
    document.body.appendChild(t); t.select(); t.setSelectionRange(0, greet.length);
    try { document.execCommand('copy'); } catch (e) { /* khách vẫn chép tay được */ }
    t.remove();
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(greet).catch(function () {});
  }
  fab.setAttribute('role', 'button');
  fab.addEventListener('click', function (e) { e.preventDefault(); toggle(box.hidden); });
  fab.addEventListener('keydown', function (e) { if (e.key === ' ') { e.preventDefault(); toggle(box.hidden); } });
  box.querySelector('.zalo-close').addEventListener('click', function () { toggle(false); });
  go.addEventListener('click', copy);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) toggle(false); });
})();
