/**
* Template Name: iPortfolio - v3.9.1
* Template URL: https://bootstrapmade.com/iportfolio-bootstrap-portfolio-websites-template/
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/
(function() {
  "use strict";

  /**
   * Easy selector helper function
   */
  const select = (el, all = false) => {
    el = el.trim()
    if (all) {
      return [...document.querySelectorAll(el)]
    } else {
      return document.querySelector(el)
    }
  }

  /**
   * Easy event listener function
   */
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

  /**
   * Easy on scroll event listener 
   */
  const onscroll = (el, listener) => {
    el.addEventListener('scroll', listener)
  }

  /**
   * Navbar links active state on scroll
   */
  let navbarlinks = select('#navbar .scrollto', true)
  const navbarlinksActive = () => {
    let position = window.scrollY + 200
    navbarlinks.forEach(navbarlink => {
      if (!navbarlink.hash) return
      let section = select(navbarlink.hash)
      if (!section) return
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        navbarlink.classList.add('active')
      } else {
        navbarlink.classList.remove('active')
      }
    })
  }
  window.addEventListener('load', navbarlinksActive)
  onscroll(document, navbarlinksActive)

  /**
   * Respeita a preferência do sistema por movimento reduzido
   */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  /**
   * Scrolls to an element with header offset
   */
  const scrollto = (el) => {
    let elementPos = select(el).offsetTop
    window.scrollTo({
      top: elementPos,
      behavior: reduceMotion ? 'auto' : 'smooth'
    })
  }

  /**
   * Back to top button
   */
  let backtotop = select('.back-to-top')
  if (backtotop) {
    const toggleBacktotop = () => {
      if (window.scrollY > 100) {
        backtotop.classList.add('active')
      } else {
        backtotop.classList.remove('active')
      }
    }
    window.addEventListener('load', toggleBacktotop)
    onscroll(document, toggleBacktotop)
  }

  /**
   * Mobile nav toggle
   */
  const navToggle = select('.mobile-nav-toggle')
  const isMobileNavOpen = () => select('body').classList.contains('mobile-nav-active')
  const setMobileNav = (open) => {
    select('body').classList.toggle('mobile-nav-active', open)
    if (!navToggle) return
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false')
    navToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu')
    const icon = navToggle.querySelector('i')
    icon.classList.toggle('bi-list', !open)
    icon.classList.toggle('bi-x', open)
  }

  on('click', '.mobile-nav-toggle', function(e) {
    setMobileNav(!isMobileNavOpen())
  })

  // Fecha o menu quando o foco sai dele (ex.: Tab depois do último link),
  // para o foco não ficar escondido atrás do painel aberto
  const header = select('#header')
  if (header) {
    header.addEventListener('focusout', (e) => {
      const next = e.relatedTarget
      if (isMobileNavOpen() && next && !header.contains(next) && next !== navToggle) {
        setMobileNav(false)
      }
    })
  }

  // Esc fecha o menu e devolve o foco ao botão
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isMobileNavOpen()) {
      setMobileNav(false)
      navToggle.focus()
    }
  })

  /**
   * Scrool with ofset on links with a class name .scrollto
   */
  on('click', '.scrollto', function(e) {
    let target = select(this.hash)
    if (target) {
      e.preventDefault()

      if (isMobileNavOpen()) {
        setMobileNav(false)
      }
      scrollto(this.hash)

      // Move o foco para a seção, para quem navega por teclado ou leitor de tela
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })
    }
  }, true)

  /**
   * Scroll with ofset on page load with hash links in the url
   */
  window.addEventListener('load', () => {
    if (window.location.hash) {
      if (select(window.location.hash)) {
        scrollto(window.location.hash)
      }
    }
  });

  /**
   * Hero type effect
   */
  const typed = select('.typed')
  if (typed) {
    let typed_strings = typed.getAttribute('data-typed-items')
    typed_strings = typed_strings.split(',')
    if (reduceMotion) {
      typed.textContent = typed_strings[0]
    } else {
      new Typed('.typed', {
        strings: typed_strings,
        loop: true,
        typeSpeed: 100,
        backSpeed: 50,
        backDelay: 2000
      });
    }
  }

  /**
   * Ano do copyright (o HTML traz um ano fixo como alternativa sem JavaScript)
   */
  const year = select('#year')
  if (year) year.textContent = new Date().getFullYear()

  /**
   * Animation on scroll
   */
  window.addEventListener('load', () => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
      mirror: false,
      disable: reduceMotion
    })
  });

})()