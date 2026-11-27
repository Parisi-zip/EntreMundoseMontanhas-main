document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. CONTROLE DO MENU LATERAL & APARIÇÃO AUTOMÁTICA APÓS A TELA INICIAL
     ======================================================================== */
  const menuToggle = document.getElementById('menuToggle');
  const menuClose = document.getElementById('menuClose');
  const sidebarDrawer = document.getElementById('sidebarDrawer');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const heroSection = document.getElementById('inicio');
  const navLinks = document.querySelectorAll('.nav-link');

  const isDesktop = () => window.innerWidth > 960;

  function openSidebar() {
    if (!sidebarDrawer) return;
    document.body.classList.remove('sidebar-manually-closed');
    sidebarDrawer.classList.add('open');

    if (!isDesktop() || !document.body.classList.contains('past-hero')) {
      if (sidebarOverlay) sidebarOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
  }

  function closeSidebar() {
    if (!sidebarDrawer) return;
    sidebarDrawer.classList.remove('open');
    if (sidebarOverlay) sidebarOverlay.classList.remove('open');
    document.body.style.overflow = '';
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');

    if (document.body.classList.contains('past-hero')) {
      document.body.classList.add('sidebar-manually-closed');
    }
  }

  function handleHeroScroll() {
    if (!heroSection || !sidebarDrawer) return;
    const triggerPoint = heroSection.offsetHeight * 0.72;

    if (window.scrollY > triggerPoint) {
      document.body.classList.add('past-hero');
      if (isDesktop() && !document.body.classList.contains('sidebar-manually-closed')) {
        sidebarDrawer.classList.add('open');
        if (sidebarOverlay) sidebarOverlay.classList.remove('open');
        document.body.style.overflow = '';
      }
    } else {
      document.body.classList.remove('past-hero', 'sidebar-manually-closed');
      sidebarDrawer.classList.remove('open');
      if (sidebarOverlay) sidebarOverlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  window.addEventListener('scroll', handleHeroScroll, { passive: true });
  window.addEventListener('resize', handleHeroScroll, { passive: true });
  handleHeroScroll();

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isVisible =
        sidebarDrawer &&
        sidebarDrawer.classList.contains('open') &&
        !document.body.classList.contains('sidebar-manually-closed');
      isVisible ? closeSidebar() : openSidebar();
    });
  }

  if (menuClose) menuClose.addEventListener('click', closeSidebar);
  if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeSidebar);

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (!isDesktop()) {
        closeSidebar();
      }
    });
  });

  /* ========================================================================
     2. SCROLLSPY (DESTAQUE AMARELO AUTOMÁTICO NO MENU LATERAL)
     ======================================================================== */
  const sections = document.querySelectorAll('header[id], section[id]');

  function updateActiveNav() {
    const scrollPos = window.scrollY + window.innerHeight * 0.35;

    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  /* ========================================================================
     3. ANIMAÇÃO DE ENTRADA AO ROLAR (INTERSECTION OBSERVER)
     ======================================================================== */
  const revealElements = document.querySelectorAll('.reveal-up');

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* ========================================================================
     4. PARALLAX SUTIL NA COLAGEM DE FOTOS ("QUEM SOMOS")
     ======================================================================== */
  const parallaxItems = document.querySelectorAll('[data-parallax]');

  window.addEventListener(
    'scroll',
    () => {
      if (!isDesktop()) return;

      parallaxItems.forEach((item) => {
        const speed = parseFloat(item.dataset.parallax);
        const rect = item.parentElement.getBoundingClientRect();
        const offset = rect.top * speed;
        item.style.transform = `translateY(${offset}px)`;
      });
    },
    { passive: true }
  );

  /* ========================================================================
     5. MODAL DE DETALHES DAS TRILHAS
     ======================================================================== */
  const trailData = {
    travessia: {
      badge: '#EmBreve • 2 Dias',
      title: 'TRAVESSIA ENTRE MONTANHAS',
      desc: 'Uma jornada de dois dias cruzando cristas, vales e mirantes naturais com acampamento base, nascer do sol acima das nuvens e acompanhamento integral de guias experientes.',
      info: [
        '<strong>Duração:</strong> 2 dias e 1 noite',
        '<strong>Nível:</strong> Médio (recomendado condicionamento básico)',
        '<strong>Grupo reduzido:</strong> Máximo de 8 participantes',
        '<strong>Incluso:</strong> Guiamento especializado, seguro aventura e suporte pré-trilha'
      ],
      whatsapp: 'https://wa.me/5511999999999?text=Ol%C3%A1!%20Quero%20saber%20mais%20detalhes%20sobre%20a%20Travessia%20Entre%20Montanhas.'
    },
    estrelas: {
      badge: '#EmBreve • Noturna',
      title: 'NOITE SOB AS ESTRELAS',
      desc: 'Caminhada leve ao entardecer até um ponto estratégico longe das luzes da cidade, seguida de roda de conversa ao redor da fogueira e observação astronômica guiada.',
      info: [
        '<strong>Duração:</strong> Período noturno (início às 17h)',
        '<strong>Nível:</strong> Leve (ideal para iniciantes)',
        '<strong>Grupo:</strong> Máximo de 12 participantes',
        '<strong>Incluso:</strong> Guiamento, seguro aventura e kit café/fogueira'
      ],
      whatsapp: 'https://wa.me/5511999999999?text=Ol%C3%A1!%20Quero%20saber%20mais%20detalhes%20sobre%20a%20Noite%20Sob%20as%20Estrelas.'
    }
  };

  const trailModal = document.getElementById('trailModal');
  const modalClose = document.getElementById('modalClose');
  const detailButtons = document.querySelectorAll('.btn-details-toggle');

  function openTrailModal(key) {
    const data = trailData[key];
    if (!data || !trailModal) return;

    document.getElementById('modalBadge').textContent = data.badge;
    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalDesc').textContent = data.desc;
    document.getElementById('modalInfo').innerHTML = data.info.map((item) => `<div>${item}</div>`).join('');
    document.getElementById('modalWhatsappBtn').href = data.whatsapp;

    trailModal.classList.add('open');
    trailModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeTrailModal() {
    if (!trailModal) return;
    trailModal.classList.remove('open');
    trailModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  detailButtons.forEach((btn) => {
    btn.addEventListener('click', () => openTrailModal(btn.dataset.trail));
  });

  if (modalClose) modalClose.addEventListener('click', closeTrailModal);
  if (trailModal) {
    trailModal.addEventListener('click', (e) => {
      if (e.target === trailModal) closeTrailModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeSidebar();
      closeTrailModal();
    }
  });

  /* ========================================================================
     6. SETAS DO CARROSSEL DE TRILHAS
     ======================================================================== */
  const trailsTrack = document.getElementById('trailsTrack');
  const trailsPrev = document.getElementById('trailsPrev');
  const trailsNext = document.getElementById('trailsNext');

  if (trailsPrev && trailsNext && trailsTrack) {
    trailsPrev.addEventListener('click', () => {
      trailsTrack.scrollBy({ left: -360, behavior: 'smooth' });
    });
    trailsNext.addEventListener('click', () => {
      trailsTrack.scrollBy({ left: 360, behavior: 'smooth' });
    });
  }
});
