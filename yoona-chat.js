/* Khung chat Yoona (trợ lý tự động), chạy từ CRM: crm.onestep.vn/embed/chat.js.
   Vẽ trong Shadow DOM nên không đụng giao diện trang. Tải sau khi trang đã xong;
   CRM không trả lời thì trang vẫn chạy bình thường, chỉ không hiện nút.
   Tên, lời chào và hotline của Lotus nằm ở src/brand.js (webchat) trong repo onestep-ai-crm.
   Trang quản trị /admin/ xem trước trong khung (iframe) nên không tải chat ở đó. */
(function () {
  if (window.self !== window.top) return;
  function load() {
    var s = document.createElement('script');
    s.src = 'https://crm.onestep.vn/embed/chat.js';
    s.async = true;
    s.setAttribute('data-brand', 'lotus');
    s.setAttribute('data-theme', 'lotus');
    s.setAttribute('data-lang', document.documentElement.lang === 'en' ? 'en' : 'vi');
    document.body.appendChild(s);
  }
  if (document.readyState === 'complete') load();
  else window.addEventListener('load', load, { once: true });
})();
