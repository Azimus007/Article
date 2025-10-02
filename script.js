// menu toggle + active link + demo form handling
document.addEventListener('DOMContentLoaded', function () {
  const menuBtn = document.getElementById('menuBtn');
  const navList = document.getElementById('navList');

  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      navList.classList.toggle('show');
    });
  }

  // Close mobile menu on link click
  document.querySelectorAll('.nav-list a').forEach(a => {
    a.addEventListener('click', () => {
      navList.classList.remove('show');
    });
  });

  // Mark active link (compatible with GitHub Pages paths)
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-list a').forEach(a => {
    const href = a.getAttribute('href');
    if (!href) return;
    // ignore anchor-only links
    if (href.startsWith('#')) return;
    // if the file names match (index.html special case)
    if (href === current || (href === 'index.html' && (current === '' || current === 'index.html'))) {
      a.classList.add('active');
    }
  });

  // Demo publish form (prevent real submit)
  const publishForm = document.getElementById('publishForm');
  if (publishForm) {
    publishForm.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('Спасибо! В демо-версии это сообщение подтверждает приём формы. Для реальной отправки нужен сервер.');
      publishForm.reset();
    });
  }
});
