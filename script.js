document.addEventListener('DOMContentLoaded', () => {
  const wrapper = document.querySelector('.wrapper');
  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('.main-nav');
  const navOverlay = document.querySelector('.nav-overlay');
  const navLinks = document.querySelectorAll('.nav-link');
  const body = document.body;

  let isMenuOpen = false;

  function toggleMenu(event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    
    isMenuOpen = !isMenuOpen;
    
    if (isMenuOpen) {
      menuToggle.classList.add('active');
      mainNav.classList.add('active');
      navOverlay.classList.add('active');
      wrapper.classList.add('menu-active');
      body.style.overflow = 'hidden';
    } else {
      menuToggle.classList.remove('active');
      mainNav.classList.remove('active');
      navOverlay.classList.remove('active');
      wrapper.classList.remove('menu-active');
      body.style.overflow = '';
    }
    
    menuToggle.setAttribute('aria-expanded', isMenuOpen);
  }

  function closeMenu() {
    if (isMenuOpen) {
      isMenuOpen = false;
      menuToggle.classList.remove('active');
      mainNav.classList.remove('active');
      navOverlay.classList.remove('active');
      wrapper.classList.remove('menu-active');
      body.style.overflow = '';
      menuToggle.setAttribute('aria-expanded', 'false');

      // Cierra todos los submenús abiertos al cerrar el menú principal
      document.querySelectorAll('.submenu.active').forEach(submenu => {
        submenu.classList.remove('active');
      });
      document.querySelectorAll('.dropdown-arrow.open').forEach(arrow => {
        arrow.classList.remove('open');
      });
    }
  }

  function smoothScrollToSection(targetId) {
    // Primero, revisa si el elemento está en la página actual
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
      const targetPosition = targetSection.offsetLeft;
      
      window.scrollTo({
        left: targetPosition,
        behavior: 'smooth'
      });
    } else {
      // Si no está, navega a index.html + ancla
      window.location.href = 'index.html' + targetId;
    }
  }

  menuToggle.addEventListener('click', toggleMenu);

  // ===== LÓGICA DE CLIC DEL MENÚ ACTUALIZADA =====
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      
      const targetHref = link.getAttribute('href');
      const parentDropdown = link.closest('.nav-item-dropdown');

      // 1. Si es un enlace a OTRA PÁGINA (contiene .html)
      if (targetHref.includes('.html')) {
        e.preventDefault(); // <-- AÑADIDO: Prevenir la navegación inmediata
        e.stopPropagation(); 
        closeMenu(); // <-- Inicia la animación de cierre
        
        // Espera a que la animación de 600ms termine y LUEGO navega
        setTimeout(() => {
            window.location.href = targetHref;
        }, 600); 
        
        return; 
      }
      
      // 2. Si es un enlace ANCLA (empieza con #)
      e.preventDefault(); 
      e.stopPropagation();

      // Comprobar si es un botón dropdown (el link padre)
      if (link.classList.contains('dropdown-toggle')) {
        
        // Si el dropdown SÓLO abre submenú (ej: Hobbies, que tiene href="#")
        if (targetHref === '#') {
            const submenu = link.nextElementSibling;
            submenu.classList.toggle('active');
            const arrow = link.querySelector('.dropdown-arrow');
            arrow.classList.toggle('open');
        } else {
            // Si el dropdown TAMBIÉN navega (ej: Vida Académica, que tiene href="#familia")
            // Cierra el menú y navega
            closeMenu();
            setTimeout(() => {
                smoothScrollToSection(targetHref);
            }, 400);
        }
        
      } else {
        // Es un enlace de ancla normal (como #home o un sub-item como "Secundaria")
        closeMenu();
        setTimeout(() => {
          smoothScrollToSection(targetHref); 
        }, 400); 
      }
    });
  });
  // ===== FIN DE LA LÓGICA DE CLIC =====

  navOverlay.addEventListener('click', closeMenu);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isMenuOpen) {
      closeMenu();
    }
  });

  // ===== LÓGICA PARA LOS ICONOS DEL ESCRITORIO ELIMINADA =====
  // (Se eliminó el bloque que prevenía el clic y mostraba una alerta)
  // ===== Lightbox para imágenes de los iconos del escritorio =====
  (function(){
    const desktopAnchors = Array.from(document.querySelectorAll('.desktop-icons a.desktop-icon'));
    const lightbox = document.getElementById('lightbox');
    if (!lightbox || desktopAnchors.length === 0) return;

    const imgEl = lightbox.querySelector('.lightbox-img');
    const captionEl = lightbox.querySelector('.lightbox-caption');
    const overlay = lightbox.querySelector('.lightbox-overlay');
    const closeButtons = lightbox.querySelectorAll('[data-close]');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');

    const images = desktopAnchors.map(a => a.getAttribute('href'));
    const captions = desktopAnchors.map(a => {
      const label = a.querySelector('.icon-label');
      return label ? label.textContent.trim() : '';
    });

    let currentIndex = 0;

    function openLightbox(index) {
      currentIndex = index;
      imgEl.src = images[currentIndex];
      imgEl.alt = captions[currentIndex] || `Imagen ${currentIndex+1}`;
      captionEl.textContent = captions[currentIndex] || '';
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox(){
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      imgEl.src = '';
    }

    function showPrev(){ openLightbox((currentIndex - 1 + images.length) % images.length); }
    function showNext(){ openLightbox((currentIndex + 1) % images.length); }

    desktopAnchors.forEach((a,i) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        openLightbox(i);
      });
    });

    closeButtons.forEach(btn => btn.addEventListener('click', closeLightbox));
    overlay.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', (e) => { e.stopPropagation(); showPrev(); });
    nextBtn.addEventListener('click', (e) => { e.stopPropagation(); showNext(); });

    document.addEventListener('keydown', (e) => {
      if (lightbox.classList.contains('open')){
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPrev();
        if (e.key === 'ArrowRight') showNext();
      }
    });
  })();

});
