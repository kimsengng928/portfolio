/**
* Template Name: MyPortfolio
* Updated: Sep 18 2023 with Bootstrap v5.3.2
* Template URL: https://bootstrapmade.com/myportfolio-bootstrap-portfolio-website-template/
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/
(function() {
  "use strict";

  const select = (el, all = false) => {
    el = el.trim()
    if (all) {
      return [...document.querySelectorAll(el)]
    } else {
      return document.querySelector(el)
    }
  }

  const on = (type, el, listener, all = false) => {
    let selectEl = select(el, all)
    if (selectEl) {
      if (all) {
        selectEl.forEach(e => e.addEventListener(type, listener))
      } else {
        selectEl.addEventListener(type, listener)
      }
    }
  }


  // Shared, always-visible navigation; no hidden menu required.
  // Paintings lives under About, so it keeps About Me highlighted.
  const onAboutPage = /\/(?:about|paintings)\.html$/.test(window.location.pathname)
  const onHomePage = /(?:\/|\/index\.html)$/.test(window.location.pathname)
  const onWorkPage = !onAboutPage && !onHomePage
  document.querySelectorAll('.custom-navbar .container-fluid').forEach((container) => {
    container.innerHTML = '<nav class="portfolio-topnav" aria-label="Primary navigation">' +
      '<a href="index.html#selected-projects" data-nav="home" class="portfolio-topnav__link' + (onHomePage ? ' is-current' : '') + '">Home</a>' +
      '<a href="all-work.html" class="portfolio-topnav__link' + (onWorkPage ? ' is-current' : '') + '">The Work</a>' +
      '<a href="about.html" class="portfolio-topnav__link' + (onAboutPage ? ' is-current' : '') + '">About Me</a>' +
      '</nav>' +
      '<div class="portfolio-topnav__actions">' +
      '<a class="portfolio-topnav__linkedin" href="https://www.linkedin.com/in/kim-seng-ng-047b543/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)"><i class="bi bi-linkedin" aria-hidden="true"></i></a>' +
      '<a class="portfolio-topnav__contact" href="mailto:kimseng.ng@gmail.com">Contact <span aria-hidden="true">↗</span></a>' +
      '</div>'
  })

  // Keep the underline in sync when the user navigates to or away from The Work anchor.
  const syncPrimaryNav = () => {
    document.querySelectorAll('.portfolio-topnav__link').forEach((link) => {
      const destination = link.getAttribute('href')
      const active = link.dataset.nav === 'home'
        ? onHomePage
        : destination === 'all-work.html'
          ? onWorkPage
          : onAboutPage
      link.classList.toggle('is-current', active)
      if (active) link.setAttribute('aria-current', 'page')
      else link.removeAttribute('aria-current')
    })
  }
  syncPrimaryNav()
  window.addEventListener('hashchange', syncPrimaryNav)
  document.querySelectorAll('.portfolio-topnav__link').forEach((link) => {
    link.addEventListener('click', () => {
      if (onHomePage && link.getAttribute('href') === 'index.html#selected-projects') {
        syncPrimaryNav()
        return
      }
      document.querySelectorAll('.portfolio-topnav__link').forEach((item) => {
        const active = item === link
        item.classList.toggle('is-current', active)
        if (active) item.setAttribute('aria-current', 'page')
        else item.removeAttribute('aria-current')
      })
    })
  })

  // Return from case studies directly to the project gallery.
  document.querySelectorAll('a[href="index.html"], a[href="./index.html"]').forEach((link) => {
    if (/\bback to (?:the )?portfolio\b/i.test(link.textContent)) {
      link.setAttribute('href', 'index.html#selected-projects')
    }
  })

  const oldExpandedMenu = document.querySelector('#main-navbar')
  if (oldExpandedMenu) oldExpandedMenu.remove()

  const burgerMenu = select('.burger')
  on('click', '.burger', function() {
    if (burgerMenu) {
      burgerMenu.classList.toggle('active');
    }
  })

  const navCollapse = select('#main-navbar')
  const menuToggle = select('#main-menu-toggle')
  if (navCollapse && menuToggle && typeof bootstrap !== 'undefined' && bootstrap.Collapse) {
    navCollapse.addEventListener('shown.bs.collapse', function() {
      menuToggle.setAttribute('aria-expanded', 'true')
      menuToggle.setAttribute('aria-label', 'Close menu')
    })
    navCollapse.addEventListener('hidden.bs.collapse', function() {
      menuToggle.setAttribute('aria-expanded', 'false')
      menuToggle.setAttribute('aria-label', 'Open menu')
    })
  }

  window.addEventListener('load', () => {
    let portfolioContainer = select('#portfolio-grid');
    if (portfolioContainer && typeof Isotope !== 'undefined') {
      let portfolioIsotope = new Isotope(portfolioContainer, {
        itemSelector: '.item',
      });

      let portfolioFilters = select('#filters [data-filter]', true);

      on('click', '#filters [data-filter]', function(e) {
        e.preventDefault();
        portfolioFilters.forEach(function(el) {
          el.classList.remove('active');
          if (el.setAttribute) {
            el.setAttribute('aria-pressed', 'false')
          }
        });
        this.classList.add('active');
        if (this.setAttribute) {
          this.setAttribute('aria-pressed', 'true')
        }

        portfolioIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        portfolioIsotope.on('arrangeComplete', function() {
          if (typeof AOS !== 'undefined' && AOS.refresh) {
            AOS.refresh()
          }
        });
      }, true);
    }

  });

  const testimonialsEl = select('.testimonials-slider')
  if (testimonialsEl && typeof Swiper !== 'undefined') {
    new Swiper('.testimonials-slider', {
      speed: 600,
      loop: true,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false
      },
      slidesPerView: 'auto',
      pagination: {
        el: '.swiper-pagination',
        type: 'bullets',
        clickable: true
      }
    });
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.addEventListener('load', () => {
    if (typeof AOS === 'undefined' || reducedMotion) {
      return
    }
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    })
  });


  /**
   * Case study image lightbox: click an image to see it larger
   */
  if (document.body.classList.contains('case-page')) {
    const imgs = [...document.querySelectorAll('main img')].filter(img => !img.closest('a, button'))
    if (imgs.length) {
      const css = document.createElement('style')
      css.textContent = `.lb-zoom{cursor:zoom-in}.lb-zoom:focus-visible{outline:3px solid #21694d;outline-offset:4px}
.lb{position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;flex-direction:column;gap:14px;background:rgba(14,24,20,.92);padding:56px 64px 32px}
.lb.open{display:flex}.lb img{max-width:100%;max-height:calc(100vh - 140px);object-fit:contain;border-radius:8px;background:#fff;box-shadow:0 20px 60px rgba(0,0,0,.4)}
.lb p{color:#e8efe9;font:500 15px/1.4 'Plus Jakarta Sans',sans-serif;margin:0;text-align:center;max-width:900px}
.lb button{position:absolute;border:0;background:rgba(255,255,255,.12);color:#fff;width:48px;height:48px;border-radius:50%;font-size:26px;line-height:1;cursor:pointer}
.lb button:hover,.lb button:focus-visible{background:rgba(255,255,255,.25);outline:none}
.lb .lb-close{top:16px;right:16px}.lb .lb-prev{left:12px;top:50%;transform:translateY(-50%)}.lb .lb-next{right:12px;top:50%;transform:translateY(-50%)}
@media(max-width:600px){.lb{padding:56px 12px 24px}.lb .lb-prev,.lb .lb-next{top:auto;bottom:16px;transform:none}}`
      document.head.appendChild(css)
      const box = document.createElement('div')
      box.className = 'lb'
      box.setAttribute('role', 'dialog')
      box.setAttribute('aria-modal', 'true')
      box.setAttribute('aria-label', 'Enlarged image')
      box.innerHTML = '<button class="lb-close" aria-label="Close">×</button><button class="lb-prev" aria-label="Previous image">‹</button><img alt=""><p></p><button class="lb-next" aria-label="Next image">›</button>'
      document.body.appendChild(box)
      const big = box.querySelector('img'), cap = box.querySelector('p')
      let current = 0, opener = null
      const show = i => {
        current = (i + imgs.length) % imgs.length
        const src = imgs[current]
        big.src = src.currentSrc || src.src
        big.alt = src.alt || ''
        const fc = src.closest('figure')?.querySelector('figcaption')
        cap.textContent = (fc && fc.textContent.trim()) || (src.alt && src.alt !== 'Image' ? src.alt : '')
      }
      const open = i => { opener = document.activeElement; show(i); box.classList.add('open'); document.body.style.overflow = 'hidden'; box.querySelector('.lb-close').focus() }
      const close = () => { box.classList.remove('open'); document.body.style.overflow = ''; opener && opener.focus() }
      const multi = imgs.length > 1
      box.querySelector('.lb-prev').hidden = !multi
      box.querySelector('.lb-next').hidden = !multi
      imgs.forEach((img, i) => {
        img.classList.add('lb-zoom')
        img.tabIndex = 0
        img.setAttribute('role', 'button')
        img.setAttribute('aria-label', 'Enlarge image' + (img.alt && img.alt !== 'Image' ? ': ' + img.alt : ''))
        img.addEventListener('click', () => open(i))
        img.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i) } })
      })
      box.querySelector('.lb-close').addEventListener('click', close)
      box.querySelector('.lb-prev').addEventListener('click', e => { e.stopPropagation(); show(current - 1) })
      box.querySelector('.lb-next').addEventListener('click', e => { e.stopPropagation(); show(current + 1) })
      box.addEventListener('click', e => { if (e.target === box) close() })
      document.addEventListener('keydown', e => {
        if (!box.classList.contains('open')) return
        if (e.key === 'Escape') close()
        else if (e.key === 'ArrowLeft' && multi) show(current - 1)
        else if (e.key === 'ArrowRight' && multi) show(current + 1)
        else if (e.key === 'Tab') {
          const f = [...box.querySelectorAll('button:not([hidden])')]
          const k = f.indexOf(document.activeElement)
          e.preventDefault()
          f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus()
        }
      })
    }
  }

})()
