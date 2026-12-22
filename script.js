(function () {
  'use strict';

  var destinationMedia = [
    { image: 'assets/images/santorini.webp', position: 'center 54%' },
    { image: 'assets/images/giappone.webp', position: 'center 48%' },
    { image: 'assets/images/indonesia.webp', position: 'center 53%' },
    { image: 'assets/images/islanda.webp', position: 'center 50%' },
    { image: 'assets/images/dolomiti.webp', position: 'center 48%' }
  ];
  var dictionaries = window.DendeTranslations;
  var activeLanguage = 'it';
  var destinations = [];

  var hero = document.querySelector('.hero');
  var menuToggle = document.querySelector('.menu-toggle');
  var navigation = document.querySelector('#navigazione');
  var languagePicker = document.querySelector('.language-picker');
  var languageTrigger = document.querySelector('.language-trigger');
  var languageMenu = document.querySelector('.language-menu');
  var languageOptions = Array.prototype.slice.call(document.querySelectorAll('.language-option'));
  var heroPhotos = document.querySelectorAll('.hero-photo');
  var titleLines = [
    document.querySelector('#title-line-one'),
    document.querySelector('#title-line-two'),
    document.querySelector('#title-line-three')
  ];
  var description = document.querySelector('#hero-description');
  var region = document.querySelector('#slide-region');
  var currentSlide = document.querySelector('#current-slide');
  var progressBar = document.querySelector('#progress-bar');
  var slideButtons = Array.prototype.slice.call(document.querySelectorAll('[data-slide]'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('[data-card]'));
  var inspirationButtons = document.querySelectorAll('[data-destination]');
  var autoToggle = document.querySelector('.autoplay-toggle');
  var autoplayLabel = document.querySelector('.autoplay-label');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var activeIndex = 0;
  var activePhotoIndex = 0;
  var pausedByUser = reduceMotion.matches;
  var duration = 7200;
  var elapsed = 0;
  var lastTick = 0;
  var timer = null;
  var focusPause = false;
  var pointerPause = false;
  var testimonialIndex = 0;
  var testimonialSlides = Array.prototype.slice.call(document.querySelectorAll('.testimonial-slide'));
  var testimonialTrack = document.querySelector('.testimonial-track');
  var testimonialCount = document.querySelector('#testimonial-current');
  var originalTestimonials = testimonialSlides.map(function (slide) {
    return {
      title: slide.querySelector('.testimonial-title').textContent,
      quote: slide.querySelector('blockquote').textContent,
      author: slide.querySelector('.testimonial-author').textContent
    };
  });

  function buildDestinations(language) {
    return dictionaries[language].destinations.map(function (destination, index) {
      return Object.assign({}, destination, destinationMedia[index]);
    });
  }

  function setText(selector, value) {
    var element = document.querySelector(selector);
    if (element) element.textContent = value;
  }

  function setLeadingText(selector, value) {
    var element = document.querySelector(selector);
    if (element && element.firstChild) element.firstChild.textContent = value + ' ';
  }

  function setHtml(selector, value) {
    var element = document.querySelector(selector);
    if (element) element.innerHTML = value;
  }

  function setKicker(selector, number, value) {
    setHtml(selector, '<span>' + number + '</span> ' + value);
  }

  function applyLanguage(language, persist) {
    if (!dictionaries[language]) language = 'it';
    var previousScrollX = window.scrollX;
    var previousScrollY = window.scrollY;
    activeLanguage = language;
    var t = dictionaries[language];
    destinations = buildDestinations(language);
    document.documentElement.lang = language;
    document.title = t.meta.title;
    var descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) descriptionMeta.setAttribute('content', t.meta.description);

    setText('.skip-link', t.a11y.skip);
    setText('.menu-toggle .sr-only', menuToggle.getAttribute('aria-expanded') === 'true' ? t.a11y.menuClose : t.a11y.menuOpen);
    document.querySelector('.glass-nav').setAttribute('aria-label', t.a11y.nav);
    document.querySelector('.footer-nav').setAttribute('aria-label', t.a11y.footerNav);
    document.querySelector('.destination-showcase').setAttribute('aria-label', t.a11y.showcase);
    document.querySelector('.slide-rail').setAttribute('aria-label', t.a11y.choose);
    document.querySelector('.header-social').setAttribute('aria-label', t.a11y.instagram);
    document.querySelector('.brand').setAttribute('aria-label', 'Atlas Journeys, ' + t.nav.home);
    languageTrigger.setAttribute('aria-label', t.a11y.language);
    languageMenu.setAttribute('aria-label', t.a11y.language);
    document.querySelector('.language-current-code').textContent = language.toUpperCase();
    document.querySelector('.language-current-flag').className = 'language-current-flag flag flag-' + language;
    document.querySelector('.testimonial-prev').setAttribute('aria-label', t.a11y.previous);
    document.querySelector('.testimonial-next').setAttribute('aria-label', t.a11y.next);
    languageOptions.forEach(function (button) {
      var optionLanguage = button.getAttribute('data-language');
      button.setAttribute('aria-selected', String(optionLanguage === language));
      button.setAttribute('aria-label', t.a11y.languageNames[optionLanguage]);
      button.querySelector('.language-option-name').textContent = t.a11y.languageNames[optionLanguage];
    });

    var navLabels = [t.nav.home, t.nav.adventures, t.nav.story, t.nav.create, t.nav.groups, t.nav.contact];
    document.querySelectorAll('.nav-link').forEach(function (link, index) { link.textContent = navLabels[index]; });
    setText('.hero-kicker .kicker-copy', t.hero.kicker);
    setText('.hero-cta > span:first-child', t.hero.cta);
    setText('.hero-caption .caption-copy', t.hero.caption);
    setText('.hero-side-label .side-title', t.hero.side);
    setText('.hero-side-label .side-note', t.hero.disclaimer);
    setText('.autoplay-label', window.matchMedia('(prefers-reduced-motion: reduce)').matches ? t.hero.disabled : (pausedByUser ? t.hero.resume : t.hero.pause));
    setText('.scroll-cue > span:first-child', t.hero.scroll);

    setKicker('.story-copy .section-kicker', '01', t.story.kicker);
    setHtml('#story-title', t.story.title);
    setHtml('.story-photo-stamp', t.story.stamp);
    setText('.image-credit', t.story.credit);
    setText('.story-lead', t.story.lead);
    setText('.story-copy > p:not(.section-kicker):not(.story-lead)', t.story.body);
    setLeadingText('.story-copy .arrow-link', t.story.cta);
    document.querySelector('.story-photo').alt = t.story.alt;

    setKicker('.inspiration-head .section-kicker', '02', t.inspiration.kicker);
    setHtml('#inspiration-title', t.inspiration.title);
    setText('.inspiration-head > p', t.inspiration.intro);
    document.querySelectorAll('.inspiration-card').forEach(function (card, index) {
      var destination = destinations[index];
      card.setAttribute('aria-label', t.a11y.inspiration + ' ' + destination.name);
      card.querySelector('img').alt = destination.alt;
      card.querySelector('.inspiration-name').textContent = destination.name;
      card.querySelector('.inspiration-place').textContent = destination.place;
      card.querySelector('.inspiration-action').firstChild.textContent = t.inspiration.action + ' ';
    });

    setKicker('.tailor-copy .section-kicker', '03', t.tailor.kicker);
    setHtml('#tailor-title', t.tailor.title);
    setText('.tailor-photo-label', t.tailor.label);
    setText('.tailor-lead', t.tailor.lead);
    setText('.tailor-copy > p:not(.section-kicker):not(.tailor-lead)', t.tailor.body);
    setLeadingText('.tailor-copy .light-cta', t.tailor.cta);
    document.querySelector('.tailor-photo img').alt = t.tailor.alt;

    setKicker('.services-heading .section-kicker', '04', t.services.kicker);
    setHtml('#services-title', t.services.title);
    setText('.services-intro', t.services.intro);
    document.querySelectorAll('.service-row').forEach(function (row, index) {
      row.querySelector('h3').textContent = t.services.items[index][0];
      row.querySelector('p').textContent = t.services.items[index][1];
    });

    setKicker('.group-copy .section-kicker', '05', t.groups.kicker);
    setHtml('#group-title', t.groups.title);
    setText('.group-copy > p:not(.section-kicker)', t.groups.body);
    setLeadingText('.group-copy .light-cta', t.groups.cta);
    setHtml('.group-image-stamp', t.groups.stamp);
    document.querySelector('.group-image img').alt = t.groups.alt;

    setKicker('.testimonial-heading .section-kicker', '06', t.testimonials.kicker);
    setHtml('#testimonials-title', t.testimonials.title);
    testimonialSlides.forEach(function (slide, index) {
      var review = language === 'it' ? originalTestimonials[index] : {
        title: t.testimonials.items[index][0], quote: t.testimonials.items[index][1], author: t.testimonials.items[index][2]
      };
      slide.querySelector('.testimonial-title').textContent = review.title;
      slide.querySelector('blockquote').textContent = review.quote;
      slide.querySelector('.testimonial-author').textContent = review.author;
    });

    setKicker('.newsletter-copy .section-kicker', '07', t.newsletter.kicker);
    setHtml('#newsletter-title', t.newsletter.title);
    setText('.newsletter-copy > p:not(.section-kicker)', t.newsletter.body);
    setLeadingText('.newsletter-link', t.newsletter.newsletter);
    document.querySelector('.newsletter-photo img').alt = t.newsletter.alt;

    setKicker('.contact-section .section-kicker', '08', t.contact.kicker);
    setHtml('#contact-title', t.contact.title);
    setLeadingText('.contact-cta', t.contact.cta);
    setHtml('.footer-motto', t.footer.motto);
    setText('.footer-follow > span', t.footer.follow);
    setText('.footer-bottom > span:first-child', t.footer.rights);
    setText('.footer-bottom > a', t.footer.privacy);
    var technical = document.querySelector('.footer-bottom > span:nth-child(2)');
    if (technical) technical.firstChild.textContent = t.footer.technical + ' ';
    var footerLinks = document.querySelectorAll('.footer-nav a');
    [t.nav.adventures, t.nav.story, t.nav.create, t.nav.groups].forEach(function (label, index) {
      if (footerLinks[index]) footerLinks[index].textContent = label;
    });

    titleLines.forEach(function (line, index) { line.textContent = destinations[activeIndex].lines[index]; });
    description.textContent = destinations[activeIndex].description;
    region.textContent = destinations[activeIndex].region;
    slideButtons.forEach(function (button, index) {
      button.setAttribute('aria-label', t.a11y.show + ' ' + destinations[index].name);
    });
    renderCards();
    if (persist) {
      try { window.localStorage.setItem('Atlas Journeys-language', language); } catch (error) { /* Storage may be unavailable in private browsing. */ }
    }
    window.scrollTo({ left: previousScrollX, top: previousScrollY, behavior: 'instant' });
  }

  var languagePreference = 'it';
  try {
    var savedLanguage = window.localStorage.getItem('Atlas Journeys-language');
    if (savedLanguage && dictionaries[savedLanguage]) languagePreference = savedLanguage;
  } catch (error) { /* The preview still works when storage is blocked. */ }
  applyLanguage(languagePreference, false);
  function setLanguageMenu(open, focusCurrent) {
    languagePicker.classList.toggle('is-open', open);
    languageTrigger.setAttribute('aria-expanded', String(open));
    if (open && focusCurrent) {
      var selected = languageOptions.find(function (option) { return option.getAttribute('aria-selected') === 'true'; });
      if (selected) selected.focus();
    }
  }

  languageTrigger.addEventListener('click', function () {
    setLanguageMenu(languageTrigger.getAttribute('aria-expanded') !== 'true', false);
  });
  languageOptions.forEach(function (button) {
    button.addEventListener('click', function () {
      applyLanguage(button.getAttribute('data-language'), true);
      setLanguageMenu(false, false);
      languageTrigger.focus();
    });
    button.addEventListener('keydown', function (event) {
      var index = languageOptions.indexOf(button);
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        var step = event.key === 'ArrowDown' ? 1 : -1;
        languageOptions[(index + step + languageOptions.length) % languageOptions.length].focus();
      } else if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        languageOptions[event.key === 'Home' ? 0 : languageOptions.length - 1].focus();
      }
    });
  });
  languageTrigger.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setLanguageMenu(true, false);
      var selected = languageOptions.find(function (option) { return option.getAttribute('aria-selected') === 'true'; });
      if (event.key === 'ArrowUp') selected = languageOptions[languageOptions.length - 1];
      if (selected) selected.focus();
    }
  });
  document.addEventListener('pointerdown', function (event) {
    if (!languagePicker.contains(event.target)) setLanguageMenu(false, false);
  });
  languagePicker.addEventListener('focusout', function (event) {
    if (!languagePicker.contains(event.relatedTarget)) setLanguageMenu(false, false);
  });

  function renderCards() {
    cards.forEach(function (card) {
      var slot = Number(card.getAttribute('data-card'));
      var index = (activeIndex + slot + 1) % destinations.length;
      var destination = destinations[index];
      var image = card.querySelector('img');
      var title = card.querySelector('strong');
      var overline = card.querySelector('.card-overline');
      var locale = card.querySelector('.card-locale');

      image.src = destination.image;
      image.alt = destination.alt;
      title.textContent = destination.name;
      overline.textContent = slot === 0 ? dictionaries[activeLanguage].hero.next : String(index + 1).padStart(2, '0') + ' / 05';
      if (locale) locale.textContent = destination.region;
      card.setAttribute('data-destination-index', String(index));
      card.setAttribute('aria-label', dictionaries[activeLanguage].a11y.explore + ' ' + destination.name);
    });
  }

  renderCards();

  function updateAutoplayControl() {
    var motionDisabled = reduceMotion.matches;
    autoToggle.disabled = motionDisabled;
    autoToggle.setAttribute('aria-pressed', String(pausedByUser));
    var heroText = dictionaries[activeLanguage].hero;
    autoplayLabel.textContent = motionDisabled ? heroText.disabled : (pausedByUser ? heroText.resume : heroText.pause);
  }
  updateAutoplayControl();

  function setSlide(index, restartTimer) {
    activeIndex = (index + destinations.length) % destinations.length;
    var destination = destinations[activeIndex];
    var nextPhotoIndex = 1 - activePhotoIndex;
    var nextPhoto = heroPhotos[nextPhotoIndex];

    if (nextPhoto.getAttribute('src') !== destination.image) {
      nextPhoto.src = destination.image;
    }
    nextPhoto.alt = '';
    nextPhoto.style.objectPosition = destination.position;
    heroPhotos[activePhotoIndex].classList.remove('is-active');
    nextPhoto.classList.add('is-active');
    activePhotoIndex = nextPhotoIndex;

    titleLines.forEach(function (line, lineIndex) { line.textContent = destination.lines[lineIndex]; });
    description.textContent = destination.description;
    region.textContent = destination.region;
    currentSlide.textContent = String(activeIndex + 1).padStart(2, '0');
    slideButtons.forEach(function (button, buttonIndex) {
      if (buttonIndex === activeIndex) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
    renderCards();
    if (restartTimer) elapsed = 0;
  }

  cards.forEach(function (card) {
    card.addEventListener('click', function () {
      setSlide(Number(card.getAttribute('data-destination-index')), true);
    });
  });

  slideButtons.forEach(function (button) {
    button.addEventListener('click', function () { setSlide(Number(button.getAttribute('data-slide')), true); });
  });

  inspirationButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      setSlide(Number(button.getAttribute('data-destination')), true);
      hero.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    });
  });

  autoToggle.addEventListener('click', function () {
    if (reduceMotion.matches) return;
    pausedByUser = !pausedByUser;
    updateAutoplayControl();
    elapsed = 0;
  });

  function animationTick(now) {
    if (!lastTick) lastTick = now;
    var delta = Math.min(now - lastTick, 100);
    lastTick = now;

    if (!pausedByUser && !focusPause && !pointerPause && !document.hidden) {
      elapsed += delta;
      progressBar.style.width = Math.min(100, (elapsed / duration) * 100) + '%';
      if (elapsed >= duration) setSlide(activeIndex + 1, true);
    }
    timer = window.requestAnimationFrame(animationTick);
  }
  if (!reduceMotion.matches) timer = window.requestAnimationFrame(animationTick);

  hero.addEventListener('focusin', function () { focusPause = true; });
  hero.addEventListener('focusout', function (event) {
    if (!hero.contains(event.relatedTarget)) focusPause = false;
  });
  hero.addEventListener('mouseenter', function () { pointerPause = true; });
  hero.addEventListener('mouseleave', function () { pointerPause = false; });
  document.addEventListener('visibilitychange', function () { lastTick = 0; });
  reduceMotion.addEventListener('change', function (event) {
    if (event.matches) {
      pausedByUser = true;
      if (timer) window.cancelAnimationFrame(timer);
      timer = null;
    } else if (!timer) {
      lastTick = 0;
      timer = window.requestAnimationFrame(animationTick);
    }
    updateAutoplayControl();
  });

  document.addEventListener('keydown', function (event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowRight') setSlide(activeIndex + 1, true);
    if (event.key === 'ArrowLeft') setSlide(activeIndex - 1, true);
  });

  function closeMenu() {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.querySelector('.sr-only').textContent = dictionaries[activeLanguage].a11y.menuOpen;
    navigation.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  }
  menuToggle.addEventListener('click', function () {
    var open = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!open));
    menuToggle.querySelector('.sr-only').textContent = !open ? dictionaries[activeLanguage].a11y.menuClose : dictionaries[activeLanguage].a11y.menuOpen;
    navigation.classList.toggle('is-open', !open);
    document.body.classList.toggle('menu-open', !open);
  });
  navigation.addEventListener('click', function (event) {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('pointerdown', function (event) {
    if (menuToggle.getAttribute('aria-expanded') === 'true' && !navigation.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && languageTrigger.getAttribute('aria-expanded') === 'true') {
      setLanguageMenu(false, false);
      languageTrigger.focus();
    }
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuToggle.focus();
    }
  });
  window.addEventListener('resize', function () {
    setLanguageMenu(false, false);
    if (window.innerWidth > 700) closeMenu();
  }, { passive: true });

  function setTestimonial(index) {
    testimonialIndex = (index + testimonialSlides.length) % testimonialSlides.length;
    testimonialTrack.style.transform = 'translate3d(-' + (testimonialIndex * 100) + '%,0,0)';
    testimonialCount.textContent = String(testimonialIndex + 1).padStart(2, '0');
    testimonialSlides.forEach(function (slide, slideIndex) {
      slide.setAttribute('aria-hidden', String(slideIndex !== testimonialIndex));
    });
  }
  document.querySelector('.testimonial-prev').addEventListener('click', function () { setTestimonial(testimonialIndex - 1); });
  document.querySelector('.testimonial-next').addEventListener('click', function () { setTestimonial(testimonialIndex + 1); });
  setTestimonial(0);

  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    revealItems.forEach(function (item) { revealObserver.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add('is-visible'); });
  }

  var parallaxPending = false;
  window.addEventListener('scroll', function () {
    if (parallaxPending || reduceMotion.matches) return;
    parallaxPending = true;
    window.requestAnimationFrame(function () {
      var offset = Math.min(window.scrollY * -0.08, 0);
      hero.style.setProperty('--parallax-y', offset + 'px');
      parallaxPending = false;
    });
  }, { passive: true });
}());

