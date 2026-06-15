document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.mobile-menu-toggle');
  var navShell = document.querySelector('.nav-shell');
  var navMenu = document.querySelector('.nav-menu');
  var header = document.getElementById('site-header');

  function setMenuOpen(isOpen) {
    if (navShell) {
      navShell.classList.toggle('nav-open', isOpen);
    }
    if (navMenu) {
      navMenu.classList.toggle('is-open', isOpen);
    }
    if (toggle) {
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      toggle.setAttribute('aria-label', isOpen ? '关闭导航' : '打开导航');
      toggle.textContent = isOpen ? '关闭' : '菜单';
    }
  }

  if (toggle && navShell) {
    toggle.addEventListener('click', function () {
      setMenuOpen(!navShell.classList.contains('nav-open'));
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      setMenuOpen(false);
    }
  });

  document.addEventListener('click', function (event) {
    if (!navShell || !navShell.classList.contains('nav-open')) {
      return;
    }
    if (navShell.contains(event.target)) {
      return;
    }
    setMenuOpen(false);
  });

  document.querySelectorAll('.official-qr-image').forEach(function (img) {
    var placeholder = img.parentElement
      ? img.parentElement.querySelector('.official-qr-placeholder')
      : null;
    var tester = new Image();
    tester.onload = function () {
      img.hidden = false;
      if (placeholder) {
        placeholder.hidden = true;
      }
    };
    tester.onerror = function () {
      img.hidden = true;
      if (placeholder) {
        placeholder.hidden = false;
      }
    };
    tester.src = img.getAttribute('src');
  });

  document.querySelectorAll('.site-nav a').forEach(function (link) {
    link.addEventListener('click', function () {
      setMenuOpen(false);
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      var targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') {
        return;
      }

      var target = document.querySelector(targetId);
      if (!target) {
        return;
      }

      event.preventDefault();
      setMenuOpen(false);

      var headerHeight = header ? header.offsetHeight : 0;
      var top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 8;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });
});
