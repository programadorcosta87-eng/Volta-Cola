/* VOLTA Cola — JavaScript sem dependências ou requisições externas. */
(() => {
  'use strict';


  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];

  const nav = $('#nav');
  const bar = $('#progress-bar');
  const toTop = $('#to-top');
  const burger = $('#burger');
  const links = $('#nav-links');
  // querySelectorAll é necessário: existem vários elementos com parallax.
  const parallaxElements = $$('.orb[data-speed], .exp-wave[data-speed]');
  const mobileMenu = window.matchMedia('(max-width: 760px)');

  /* Menu móvel com Escape, foco inicial, retorno de foco e contenção por Tab. */
  const menuIsOpen = () => burger.getAttribute('aria-expanded') === 'true';
  const setMenu = (open, returnFocus = true) => {
    const visible = open && mobileMenu.matches;
    burger.setAttribute('aria-expanded', String(visible));
    burger.setAttribute('aria-label', visible ? 'Fechar menu' : 'Abrir menu');
    links.classList.toggle('open', visible);
    document.body.classList.toggle('menu-open', visible);
    if (visible) {
      const firstLink = $('a', links);
      if (firstLink) firstLink.focus();
    } else if (returnFocus) {
      burger.focus();
    }
  };

  burger.addEventListener('click', () => setMenu(!menuIsOpen()));
  links.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
    else if (event.target === links) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (!menuIsOpen()) return;
    if (event.key === 'Escape') {
      setMenu(false);
      return;
    }
    if (event.key === 'Tab' && mobileMenu.matches) {
      const focusable = $$('a', links);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || document.activeElement === burger)) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  const syncMenuForViewport = () => {
    if (!mobileMenu.matches) setMenu(false, false);
  };
  if (mobileMenu.addEventListener) mobileMenu.addEventListener('change', syncMenuForViewport);
  else mobileMenu.addListener(syncMenuForViewport);

  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });

  /* Barra de progresso, navbar, botão de topo e parallax em um único rAF. */
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    bar.style.transform = 'scaleX(' + progress + ')';
    nav.classList.toggle('scrolled', y > 24);
    toTop.classList.toggle('show', y > 700);

    if (!reduce) {
      const viewportHeight = window.innerHeight;
      parallaxElements.forEach(element => {
        const rect = element.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > viewportHeight + 200) return;
        const speed = Number.parseFloat(element.dataset.speed);
        if (!Number.isFinite(speed)) return;
        const offset = (rect.top + rect.height / 2 - viewportHeight / 2) * speed;
        element.style.setProperty('--parallax-y', offset.toFixed(1) + 'px');
      });
    }
    ticking = false;
  };

  const requestScrollUpdate = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(onScroll);
  };
  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', () => {
    syncMenuForViewport();
    requestScrollUpdate();
  }, { passive: true });
  syncMenuForViewport();
  onScroll();

  /* Reveal ao rolar. */
  const revealElements = $$('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    revealElements.forEach(element => element.classList.add('in'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    revealElements.forEach(element => revealObserver.observe(element));
  }
  window.requestAnimationFrame(() => {
    $$('.hero .reveal').forEach(element => element.classList.add('in'));
  });

  /* Contadores. */
  const counters = $$('[data-count]');
  const runCount = element => {
    const target = Number(element.dataset.count);
    if (!Number.isFinite(target)) return;
    if (reduce || target === 0) {
      element.textContent = String(target);
      return;
    }
    const duration = 1200;
    const start = performance.now();
    const step = now => {
      const progress = Math.min((now - start) / duration, 1);
      element.textContent = String(Math.round(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          runCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(element => counterObserver.observe(element));
  } else {
    counters.forEach(runCount);
  }

  /* Tilt 3D apenas em dispositivos com ponteiro preciso. */
  if (!reduce && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $$('[data-tilt]').forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = 'rotateY(' + (x * 10).toFixed(2) + 'deg) rotateX(' + (-y * 10).toFixed(2) + 'deg) translateZ(0)';
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }
  // Só ativa os estados visuais dependentes de JS após a inicialização completa.
  // Se ocorrer uma exceção antes daqui, o conteúdo permanece visível.
  document.documentElement.classList.add('js');
})();
