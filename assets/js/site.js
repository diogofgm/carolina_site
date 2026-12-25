(function () {
  // Menu (telemóvel)
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.getElementById('menu');
  toggle.addEventListener('click', function () {
    var open = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open);
  });

  // Sliders
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-slider]').forEach(function (slider) {
    var slides = slider.querySelectorAll('.slide');
    var dots = [];
    var current = 0;
    var timer;

    function show(n) {
      current = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle('is-active', i === current); });
      dots.forEach(function (d, i) { d.setAttribute('aria-current', i === current); });
    }
    function stop() { clearInterval(timer); }
    function start() {
      stop();
      if (slider.hasAttribute('data-autoplay') && !still) {
        timer = setInterval(function () { show(current + 1); }, 6000);
      }
    }
    function button(cls, label, target) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = cls;
      b.setAttribute('aria-label', label);
      b.addEventListener('click', function () { show(target()); start(); });
      return b;
    }

    if (!slider.hasAttribute('data-plain')) {
      slider.appendChild(button('arrow arrow-prev', 'Anterior', function () { return current - 1; }));
      slider.appendChild(button('arrow arrow-next', 'Seguinte', function () { return current + 1; }));
    }
    var nav = document.createElement('div');
    nav.className = 'dots';
    slides.forEach(function (_, i) {
      var d = button('dot-button', 'Imagem ' + (i + 1), function () { return i; });
      dots.push(d);
      nav.appendChild(d);
    });
    slider.appendChild(nav);
    slider.addEventListener('mouseenter', stop);
    slider.addEventListener('mouseleave', start);
    slider.addEventListener('focusin', stop);
    slider.addEventListener('focusout', start);
    show(0);
    start();
  });

  // Galeria: abre a fotografia em grande
  var gallery = document.querySelector('[data-gallery]');
  if (gallery && window.HTMLDialogElement) {
    var dialog = document.createElement('dialog');
    dialog.className = 'lightbox';
    dialog.innerHTML = '<button type="button" aria-label="Fechar">×</button><img alt="">';
    document.body.appendChild(dialog);
    dialog.addEventListener('click', function () { dialog.close(); });
    gallery.addEventListener('click', function (e) {
      var link = e.target.closest('a');
      if (!link) return;
      e.preventDefault();
      var big = dialog.querySelector('img');
      big.src = link.href;
      big.alt = link.querySelector('img').alt;
      dialog.showModal();
    });
  }

  // Formulário sem serviço configurado: abre a aplicação de email
  var form = document.querySelector('form[data-mailto]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = new FormData(form);
      var body = f.get('mensagem') + '\n\n' + f.get('nome') + ' ' + f.get('sobrenome') + '\n' + f.get('email');
      window.location.href = 'mailto:' + form.dataset.mailto +
        '?subject=' + encodeURIComponent(f.get('assunto')) +
        '&body=' + encodeURIComponent(body);
    });
  }
})();
