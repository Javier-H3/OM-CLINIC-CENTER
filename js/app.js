(function () {
  'use strict';

  var WHATSAPP_BASE_PHONE = '5610347396';

  var PROMOTIONS = [
    {
      id: 'botox',
      orderLabel: '01',
      shortName: 'Bótox -25%',
      title: '25% de Descuento en Bótox',
      subtitle: 'Toxina Botulínica · Expresión Natural y Descansada',
      badge: '25% DE DESCUENTO',
      category: 'Rejuvenecimiento Facial',
      zones: ['Frente', 'Entrecejo', 'Patas de gallo'],
      paragraphs: [
        'Un 25% de descuento en Bótox es uno de los regalos que tenemos para ti esta Navidad.',
        'Porque en OM Clinic Center queremos que disfrutes de estas fiestas luciendo hermosa, aprovecha nuestras promociones navideñas para suavizar las líneas de expresión de tu frente, entrecejo y las famosas patas de gallo.'
      ],
      closingQuote:
        'Todo el año has invertido en muchas cosas, pero esta Navidad es momento de invertir en ti.',
      images: [
        {
          id: 'botox-1',
          src: './public/BOTOX/BOTOX%201.jpg',
          alt: 'Antes y después de Bótox en contorno ocular y patas de gallo - OM Clinic Center',
          label: 'Caso Clínico 1 · Patas de gallo y contorno ocular',
          focusZone: 'Contorno ocular'
        },
        {
          id: 'botox-2',
          src: './public/BOTOX/BOTOX%202.jpg',
          alt: 'Antes y después de Bótox en frente y entrecejo - OM Clinic Center',
          label: 'Caso Clínico 2 · Líneas de frente y entrecejo',
          focusZone: 'Frente y entrecejo'
        }
      ],
      defaultWhatsappMessage:
        'Hola OM Clinic Center, me gustaría aprovechar la promoción navideña del 25% de descuento en Bótox. ¿Me pueden dar más información y disponibilidad?'
    },
    {
      id: 'quanta',
      orderLabel: '02',
      shortName: 'Quanta 4+4',
      title: '4 + 4 en Quanta Chrome',
      subtitle: 'Adquiere 4 sesiones y recibe +4 sesiones de regalo',
      badge: '4 + 4 SESIONES',
      category: 'Láser & Tono Uniforme',
      zones: ['Melasma', 'Manchas solares', 'Uniformidad del tono'],
      paragraphs: [
        'Cuatro sesiones de Quanta Chrome más cuatro completamente de regalo es una de las mejores ofertas que tenemos para ti esta Navidad.',
        'Porque en OM Clinic Center queremos que disfrutes de estas fiestas luciendo hermosa, aprovecha nuestras promociones navideñas para tratar el melasma, las manchas solares y mejorar la uniformidad del tono de tu piel.'
      ],
      closingQuote:
        'Todo el año has invertido en muchas cosas, pero esta Navidad es momento de invertir en ti.',
      images: [
        {
          id: 'quanta-1',
          src: './public/QUANTA/QUANTA%201.jpg',
          alt: 'Antes y después de Quanta Chrome en textura y uniformidad facial - OM Clinic Center',
          label: 'Caso Clínico 1 · Textura, rojeces y uniformidad',
          focusZone: 'Mejillas y textura'
        },
        {
          id: 'quanta-2',
          src: './public/QUANTA/QUANTA%202.jpg',
          alt: 'Antes y después de Quanta Chrome en manchas solares - OM Clinic Center',
          label: 'Caso Clínico 2 · Manchas solares en mejilla',
          focusZone: 'Manchas solares'
        },
        {
          id: 'quanta-3',
          src: './public/QUANTA/QUANTA%203.jpg',
          alt: 'Antes y después de Quanta Chrome en melasma - OM Clinic Center',
          label: 'Caso Clínico 3 · Melasma y tono uniforme',
          focusZone: 'Melasma y luminosidad'
        }
      ],
      defaultWhatsappMessage:
        'Hola OM Clinic Center, me interesa la promoción navideña 4+4 de Quanta Chrome (4 sesiones + 4 de regalo). ¿Me comparten detalles y precios?'
    },
    {
      id: 'venus',
      orderLabel: '03',
      shortName: 'Venus + Regalo',
      title: 'Venus Legacy + Regalo Navideño',
      subtitle: 'Adquiere 8 sesiones corporales y elige 1 de 2 regalos exclusivos',
      badge: '8 SESIONES + REGALO A ELEGIR',
      category: 'Corporal & Firmeza',
      zones: ['Abdomen', 'Piernas', 'Glúteos'],
      paragraphs: [
        'Esta Navidad, adquiere ocho sesiones de Venus Legacy para reafirmar tu abdomen, piernas y glúteos, y elige uno de nuestros dos regalos navideños pensados para potenciar tu transformación.'
      ],
      closingQuote:
        '¿Cuál de estos dos regalos elegirías para consentirte esta Navidad? Despide el año consintiéndote y comienza el 2027 con tu mejor versión.',
      giftOptions: [
        {
          id: 'gift-quanta',
          shortLabel: 'Rejuvenecimiento Quanta',
          title: 'Regalo 1: Rejuvenecimiento Fraccionado con Quanta',
          description:
            'Estimula el colágeno de tu rostro, mejora la textura de tu piel y suaviza las líneas de expresión.'
        },
        {
          id: 'gift-venus-plus',
          shortLabel: '+2 Sesiones Venus Legacy',
          title: 'Regalo 2: +2 Sesiones Adicionales de Venus Legacy',
          description:
            'Combate la flacidez y mejora la apariencia de la celulitis sumando 2 sesiones extra a tu tratamiento.'
        }
      ],
      images: [
        {
          id: 'venus-1',
          src: './public/VENUS/VENUS%201.jpg',
          alt: 'Antes y después de Venus Legacy en glúteos y celulitis - OM Clinic Center',
          label: 'Caso Clínico 1 · Firmeza en glúteos y celulitis',
          focusZone: 'Glúteos y piernas'
        },
        {
          id: 'venus-3',
          src: './public/VENUS/VENUS%203.jpg',
          alt: 'Antes y después de Venus Legacy en abdomen y flanco - OM Clinic Center',
          label: 'Caso Clínico 2 · Reafirmación en abdomen y flanco',
          focusZone: 'Abdomen y cintura'
        }
      ],
      defaultWhatsappMessage:
        'Hola OM Clinic Center, quiero información sobre las 8 sesiones de Venus Legacy con regalo navideño a elegir.'
    },
    {
      id: 'liftera',
      orderLabel: '04',
      shortName: 'Liftera 2 en 1',
      title: 'Dos en Uno: Liftera + Quanta',
      subtitle: 'Adquiere Liftera facial y llévate Rejuvenecimiento Fraccionado de regalo',
      badge: '2 EN 1 · REGALO INCLUIDO',
      category: 'Lifting sin Cirugía',
      zones: ['Firmeza facial', 'Contorno mandibular', 'Textura y poros'],
      paragraphs: [
        'Esta Navidad, adquiere tu tratamiento de Liftera para reafirmar la piel de tu rostro y llévate un rejuvenecimiento fraccionado con Quanta completamente de regalo.',
        'Con Liftera aprovechas el poder del ultrasonido focalizado para estimular tu colágeno, combatir la flacidez y recuperar la firmeza de tu piel; y con nuestro rejuvenecimiento fraccionado complementas el resultado mejorando la textura, la apariencia de los poros y las pequeñas líneas de expresión.'
      ],
      closingQuote:
        'Dos tecnologías de rejuvenecimiento para consentirte esta Navidad y empezar el 2027 con un rostro firme, luminoso y renovado.',
      images: [
        {
          id: 'liftera-2',
          src: './public/LIFTERA/LIFTERA%202.jpg',
          alt: 'Antes y después de Liftera en zona periocular - OM Clinic Center',
          label: 'Caso Clínico 1 · Contorno periocular y firmeza superior',
          focusZone: 'Zona periocular'
        },
        {
          id: 'liftera-3',
          src: './public/LIFTERA/LIFTERA%203.jpg',
          alt: 'Antes y después de Liftera en perfil mandibular y tercio inferior - OM Clinic Center',
          label: 'Caso Clínico 2 · Perfil mandibular y tercio inferior',
          focusZone: 'Óvalo facial y papada'
        }
      ],
      defaultWhatsappMessage:
        'Hola OM Clinic Center, me interesa la promoción Dos en Uno de Liftera con Rejuvenecimiento Fraccionado Quanta de regalo. ¿Me pueden brindar detalles?'
    }
  ];

  var ALL_LOOKBOOK_ITEMS = [];
  PROMOTIONS.forEach(function (promo) {
    promo.images.forEach(function (img, idx) {
      ALL_LOOKBOOK_ITEMS.push({
        promo: promo,
        img: img,
        caseIndexInPromo: idx
      });
    });
  });

  var state = {
    activeFilter: 'all',
    selectedVenusGift: 'gift-quanta',
    selectedGifts: [],
    cardCaseIndex: { botox: 0, quanta: 0, venus: 0, liftera: 0 },
    reelOpen: true,
    reelSlide: 0,
    reelPaused: false,
    reelProgress: 0,
    reelHasVideo: false,
    lightboxOpen: false,
    lightboxItems: [],
    lightboxTitle: '',
    lightboxBadge: '',
    lightboxWhatsappMsg: '',
    lightboxIndex: 0,
    drawerOpen: false
  };

  function buildWhatsAppUrl(message) {
    var encoded = message ? encodeURIComponent(message) : '';
    return (
      'https://api.whatsapp.com/send/?phone=' +
      WHATSAPP_BASE_PHONE +
      '&text=' +
      encoded +
      '&type=phone_number&app_absent=0'
    );
  }

  function getPromoWhatsappMessage(promo) {
    if (promo.id !== 'venus') return promo.defaultWhatsappMessage;
    var gift = promo.giftOptions.find(function (g) {
      return g.id === state.selectedVenusGift;
    });
    if (!gift) return promo.defaultWhatsappMessage;
    return (
      'Hola OM Clinic Center, quiero información sobre la promoción navideña de 8 sesiones de Venus Legacy eligiendo el ' +
      gift.title +
      '.'
    );
  }

  function getGiftsWhatsappMessage() {
    if (state.selectedGifts.length === 0) {
      return 'Hola OM Clinic Center, quiero información y disponibilidad sobre sus ofertas navideñas.';
    }
    var lines = PROMOTIONS.filter(function (p) {
      return state.selectedGifts.indexOf(p.id) !== -1;
    }).map(function (p) {
      if (p.id === 'venus') {
        var gift = p.giftOptions.find(function (g) {
          return g.id === state.selectedVenusGift;
        });
        return '• ' + p.title + ' (' + (gift ? gift.shortLabel : 'regalo incluido') + ')';
      }
      return '• ' + p.title;
    });
    return (
      'Hola OM Clinic Center, elegí estos regalos navideños:\n' +
      lines.join('\n') +
      '\n\n¿Me pueden compartir precios y disponibilidad?'
    );
  }

  function syncBodyScrollLock() {
    var anyOpen = state.reelOpen || state.lightboxOpen || state.drawerOpen;
    document.body.classList.toggle('modal-open', anyOpen);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ---------------- RENDER PROMOTIONS ---------------- */
  var promotionsGridEl = document.getElementById('promotions-grid');

  function renderPromotions() {
    var list =
      state.activeFilter === 'all'
        ? PROMOTIONS
        : PROMOTIONS.filter(function (p) {
            return p.id === state.activeFilter;
          });

    promotionsGridEl.innerHTML = list
      .map(function (promo) {
        var activeIdx = state.cardCaseIndex[promo.id] || 0;
        var currentImg = promo.images[activeIdx] || promo.images[0];
        var inGifts = state.selectedGifts.indexOf(promo.id) !== -1;
        var whatsappHref = buildWhatsAppUrl(getPromoWhatsappMessage(promo));

        var caseButtonsHtml =
          promo.images.length > 1
            ? '<div class="case-pills">' +
              promo.images
                .map(function (img, idx) {
                  return (
                    '<button type="button" class="case-pill ' +
                    (idx === activeIdx ? 'is-active' : '') +
                    '" data-action="switch-case" data-promo="' +
                    promo.id +
                    '" data-index="' +
                    idx +
                    '">Caso ' +
                    (idx + 1) +
                    '</button>'
                  );
                })
                .join('') +
              '</div>'
            : '';

        var venusHtml = '';
        if (promo.id === 'venus' && promo.giftOptions) {
          venusHtml =
            '<div class="venus-gift-box">' +
            '<p class="venus-gift-label">Elige tu regalo incluido:</p>' +
            promo.giftOptions
              .map(function (opt) {
                var selected = state.selectedVenusGift === opt.id;
                return (
                  '<button type="button" class="venus-gift-option ' +
                  (selected ? 'is-selected' : '') +
                  '" data-action="select-venus-gift" data-gift="' +
                  opt.id +
                  '">' +
                  '<div class="venus-gift-option-head">' +
                  '<span>' +
                  escapeHtml(opt.title) +
                  '</span>' +
                  '<span class="venus-radio-dot">' +
                  (selected ? '✓' : '') +
                  '</span>' +
                  '</div>' +
                  '<p>' +
                  escapeHtml(opt.description) +
                  '</p>' +
                  '</button>'
                );
              })
              .join('') +
            '</div>';
        }

        return (
          '<article class="promo-card" id="offer-' +
          promo.id +
          '">' +
          '<div class="promo-card-top">' +
          '<div class="promo-meta-row">' +
          '<span class="offer-badge">' +
          escapeHtml(promo.badge) +
          '</span>' +
          '<span class="offer-category">' +
          escapeHtml(promo.category) +
          '</span>' +
          '</div>' +
          '<div class="card-gallery-frame">' +
          '<img src="' +
          currentImg.src +
          '" alt="' +
          escapeHtml(currentImg.alt) +
          '" class="card-gallery-img" data-action="open-promo-lightbox" data-promo="' +
          promo.id +
          '" data-index="' +
          activeIdx +
          '" />' +
          '<div class="card-gallery-overlay-top">' +
          '<span class="pill-dark-blur">Antes y Después · ' +
          (activeIdx + 1) +
          '/' +
          promo.images.length +
          '</span>' +
          '<button type="button" class="zoom-pill-btn" data-action="open-promo-lightbox" data-promo="' +
          promo.id +
          '" data-index="' +
          activeIdx +
          '">Ampliar</button>' +
          '</div>' +
          '</div>' +
          '<div class="case-switcher-row">' +
          '<p class="case-caption">' +
          escapeHtml(currentImg.label) +
          '</p>' +
          caseButtonsHtml +
          '</div>' +
          '<div>' +
          '<h2 class="promo-title">' +
          escapeHtml(promo.title) +
          '</h2>' +
          '<p class="promo-subtitle">' +
          escapeHtml(promo.subtitle) +
          '</p>' +
          '</div>' +
          '<div class="zone-chips">' +
          promo.zones
            .map(function (z) {
              return '<span class="zone-chip">' + escapeHtml(z) + '</span>';
            })
            .join('') +
          '</div>' +
          '<div class="promo-paragraphs">' +
          promo.paragraphs
            .map(function (p) {
              return '<p>' + escapeHtml(p) + '</p>';
            })
            .join('') +
          '</div>' +
          venusHtml +
          '<blockquote class="promo-quote">“' +
          escapeHtml(promo.closingQuote) +
          '”</blockquote>' +
          '</div>' +
          '<div class="promo-card-actions">' +
          '<a href="' +
          whatsappHref +
          '" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-full">' +
          'Reservar por WhatsApp' +
          '</a>' +
          '<button type="button" class="btn btn-bag-toggle ' +
          (inGifts ? 'is-added' : '') +
          '" data-action="toggle-gift" data-promo="' +
          promo.id +
          '">' +
          (inGifts
            ? '✓ Agregada a Mis regalos navideños'
            : '+ Agregar a Mis regalos navideños') +
          '</button>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  promotionsGridEl.addEventListener('click', function (e) {
    var target = e.target.closest('[data-action]');
    if (!target) return;
    var action = target.getAttribute('data-action');
    var promoId = target.getAttribute('data-promo');

    if (action === 'switch-case') {
      state.cardCaseIndex[promoId] = parseInt(target.getAttribute('data-index'), 10) || 0;
      renderPromotions();
    } else if (action === 'select-venus-gift') {
      state.selectedVenusGift = target.getAttribute('data-gift');
      renderPromotions();
      syncGiftsUI();
    } else if (action === 'toggle-gift') {
      toggleGift(promoId);
    } else if (action === 'open-promo-lightbox') {
      var promo = PROMOTIONS.find(function (p) {
        return p.id === promoId;
      });
      if (!promo) return;
      var idx = parseInt(target.getAttribute('data-index'), 10) || 0;
      openLightbox({
        title: promo.title,
        badge: promo.badge,
        images: promo.images,
        index: idx,
        whatsappMessage: getPromoWhatsappMessage(promo)
      });
    }
  });

  /* ---------------- FILTERS ---------------- */
  var filterStripEl = document.getElementById('offer-filters');
  filterStripEl.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-filter]');
    if (!btn) return;
    state.activeFilter = btn.getAttribute('data-filter');
    var allBtns = filterStripEl.querySelectorAll('.filter-pill');
    allBtns.forEach(function (b) {
      b.classList.toggle('is-active', b === btn);
    });
    renderPromotions();
  });

  /* ---------------- MIS REGALOS NAVIDEÑOS ---------------- */
  var headerCountEl = document.getElementById('header-gifts-count');
  var dockCountEl = document.getElementById('dock-gifts-count');
  var dockWhatsappLink = document.getElementById('dock-whatsapp-link');
  var dockWhatsappLabel = document.getElementById('dock-whatsapp-label');
  var giftsDrawerOverlay = document.getElementById('gifts-drawer-overlay');
  var giftsDrawerBody = document.getElementById('gifts-drawer-body');
  var drawerWhatsappBtn = document.getElementById('drawer-whatsapp-btn');
  var drawerWhatsappLabel = document.getElementById('drawer-whatsapp-label');

  function toggleGift(promoId) {
    var idx = state.selectedGifts.indexOf(promoId);
    if (idx === -1) {
      state.selectedGifts.push(promoId);
    } else {
      state.selectedGifts.splice(idx, 1);
    }
    renderPromotions();
    syncGiftsUI();
  }

  function syncGiftsUI() {
    var count = state.selectedGifts.length;
    headerCountEl.textContent = String(count);
    dockCountEl.textContent = String(count);

    var waUrl = buildWhatsAppUrl(getGiftsWhatsappMessage());
    dockWhatsappLink.href = waUrl;
    drawerWhatsappBtn.href = waUrl;

    if (count > 0) {
      dockWhatsappLabel.textContent =
        'Solicitar ' + count + (count === 1 ? ' regalo' : ' regalos') + ' por WhatsApp';
      drawerWhatsappLabel.textContent = 'Pedir mis regalos navideños por WhatsApp';
    } else {
      dockWhatsappLabel.textContent = 'Consultar ofertas por WhatsApp';
      drawerWhatsappLabel.textContent = 'Recibir asesoría por WhatsApp';
    }

    if (count === 0) {
      giftsDrawerBody.innerHTML =
        '<div class="drawer-empty-box">' +
        '<p class="drawer-empty-text">¿Aún no has escogido nada? Selecciona algunas de nuestras ofertas de temporada y sal a encantar al mundo con tu nueva apariencia</p>' +
        '<button type="button" id="empty-go-offers-btn" class="btn btn-outline-gold btn-sm">Ver ofertas de temporada</button>' +
        '</div>';
    } else {
      var chosen = PROMOTIONS.filter(function (p) {
        return state.selectedGifts.indexOf(p.id) !== -1;
      });
      giftsDrawerBody.innerHTML =
        '<ul class="drawer-list">' +
        chosen
          .map(function (p) {
            var extra = '';
            if (p.id === 'venus') {
              var gift = p.giftOptions.find(function (g) {
                return g.id === state.selectedVenusGift;
              });
              extra = gift ? ' · ' + gift.shortLabel : '';
            }
            return (
              '<li class="drawer-item">' +
              '<div class="min-w-0">' +
              '<p class="drawer-item-tag">' +
              escapeHtml(p.shortName + extra) +
              '</p>' +
              '<p class="drawer-item-title">' +
              escapeHtml(p.title) +
              '</p>' +
              '</div>' +
              '<button type="button" class="remove-gift-btn" data-remove-gift="' +
              p.id +
              '">Quitar</button>' +
              '</li>'
            );
          })
          .join('') +
        '</ul>';
    }
  }

  function openGiftsDrawer() {
    state.drawerOpen = true;
    giftsDrawerOverlay.classList.add('is-open');
    syncGiftsUI();
    syncBodyScrollLock();
  }

  function closeGiftsDrawer() {
    state.drawerOpen = false;
    giftsDrawerOverlay.classList.remove('is-open');
    syncBodyScrollLock();
  }

  document
    .getElementById('open-gifts-dock-btn')
    .addEventListener('click', openGiftsDrawer);
  document
    .getElementById('open-gifts-header-btn')
    .addEventListener('click', openGiftsDrawer);
  document
    .getElementById('close-gifts-drawer-btn')
    .addEventListener('click', closeGiftsDrawer);

  giftsDrawerOverlay.addEventListener('click', function (e) {
    if (e.target === giftsDrawerOverlay) closeGiftsDrawer();
  });

  giftsDrawerBody.addEventListener('click', function (e) {
    var removeBtn = e.target.closest('[data-remove-gift]');
    if (removeBtn) {
      toggleGift(removeBtn.getAttribute('data-remove-gift'));
      return;
    }
    if (e.target.id === 'empty-go-offers-btn') {
      closeGiftsDrawer();
      var grid = document.getElementById('promotions-grid');
      if (grid) grid.scrollIntoView({ behavior: 'smooth' });
    }
  });

  /* ---------------- LEFT-TO-RIGHT CAROUSEL GALLERY ---------------- */
  var carouselViewport = document.getElementById('carousel-viewport');
  var carouselTrack = document.getElementById('carousel-track');
  var carouselHovering = false;
  var carouselDragging = false;
  var pointerDownX = 0;
  var pointerStartScroll = 0;
  var pointerMoved = false;

  function renderLookbookCarousel() {
    var doubled = ALL_LOOKBOOK_ITEMS.concat(ALL_LOOKBOOK_ITEMS);
    carouselTrack.innerHTML = doubled
      .map(function (entry, i) {
        var realIdx = i % ALL_LOOKBOOK_ITEMS.length;
        return (
          '<button type="button" class="carousel-card" data-lookbook-index="' +
          realIdx +
          '" aria-label="Ampliar ' +
          escapeHtml(entry.promo.shortName + ' - ' + entry.img.focusZone) +
          '">' +
          '<div class="carousel-thumb-wrap">' +
          '<img src="' +
          entry.img.src +
          '" alt="' +
          escapeHtml(entry.img.alt) +
          '" loading="lazy" class="carousel-thumb" />' +
          '<span class="carousel-zoom-hint">Ampliar</span>' +
          '</div>' +
          '<div class="carousel-card-meta">' +
          '<p class="carousel-card-tag">' +
          escapeHtml(entry.promo.shortName) +
          '</p>' +
          '<p class="carousel-card-zone">' +
          escapeHtml(entry.img.focusZone) +
          '</p>' +
          '</div>' +
          '</button>'
        );
      })
      .join('');

    requestAnimationFrame(function () {
      var half = carouselTrack.scrollWidth / 2;
      if (half > 0) {
        carouselViewport.scrollLeft = half;
      }
    });
  }

  function initCarouselAnimation() {
    var lastTs = performance.now();
    var speedPxPerSec = 36;

    function tick(now) {
      var dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      var half = carouselTrack.scrollWidth / 2;
      if (
        half > 0 &&
        !carouselHovering &&
        !carouselDragging &&
        !state.reelOpen &&
        !state.lightboxOpen &&
        !state.drawerOpen
      ) {
        // Decrease scrollLeft so visual track glides smoothly LEFT -> RIGHT
        carouselViewport.scrollLeft -= speedPxPerSec * dt;
        if (carouselViewport.scrollLeft <= 1) {
          carouselViewport.scrollLeft += half;
        }
      }
      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  carouselViewport.addEventListener('mouseenter', function () {
    carouselHovering = true;
  });
  carouselViewport.addEventListener('mouseleave', function () {
    carouselHovering = false;
  });

  carouselViewport.addEventListener('pointerdown', function (e) {
    carouselDragging = true;
    pointerMoved = false;
    pointerDownX = e.clientX;
    pointerStartScroll = carouselViewport.scrollLeft;
  });

  window.addEventListener('pointermove', function (e) {
    if (!carouselDragging) return;
    var delta = e.clientX - pointerDownX;
    if (Math.abs(delta) > 7) {
      pointerMoved = true;
      carouselViewport.scrollLeft = pointerStartScroll - delta;
      var half = carouselTrack.scrollWidth / 2;
      if (half > 0) {
        if (carouselViewport.scrollLeft <= 1) carouselViewport.scrollLeft += half;
        if (carouselViewport.scrollLeft >= half * 2 - 1) carouselViewport.scrollLeft -= half;
      }
    }
  });

  window.addEventListener('pointerup', function () {
    carouselDragging = false;
    setTimeout(function () {
      pointerMoved = false;
    }, 40);
  });

  carouselTrack.addEventListener('click', function (e) {
    if (pointerMoved) return;
    var card = e.target.closest('[data-lookbook-index]');
    if (!card) return;
    var idx = parseInt(card.getAttribute('data-lookbook-index'), 10) || 0;
    var entry = ALL_LOOKBOOK_ITEMS[idx];
    if (!entry) return;

    openLightbox({
      title: 'Galería Antes y Después · ' + entry.promo.shortName,
      badge: entry.promo.badge,
      images: ALL_LOOKBOOK_ITEMS.map(function (item) {
        return {
          src: item.img.src,
          alt: item.img.alt,
          label: item.promo.shortName + ' · ' + item.img.label,
          focusZone: item.img.focusZone,
          whatsappMsg: getPromoWhatsappMessage(item.promo)
        };
      }),
      index: idx,
      whatsappMessage: getPromoWhatsappMessage(entry.promo)
    });
  });

  document.getElementById('carousel-prev-btn').addEventListener('click', function () {
    var half = carouselTrack.scrollWidth / 2;
    if (half > 0 && carouselViewport.scrollLeft < 260) {
      carouselViewport.scrollLeft += half;
    }
    carouselViewport.scrollBy({ left: -240, behavior: 'smooth' });
  });

  document.getElementById('carousel-next-btn').addEventListener('click', function () {
    var half = carouselTrack.scrollWidth / 2;
    if (half > 0 && carouselViewport.scrollLeft > half * 1.6) {
      carouselViewport.scrollLeft -= half;
    }
    carouselViewport.scrollBy({ left: 240, behavior: 'smooth' });
  });

  /* ---------------- IMAGE LIGHTBOX ---------------- */
  var lightboxModal = document.getElementById('lightbox-modal');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxTitle = document.getElementById('lightbox-title');
  var lightboxBadge = document.getElementById('lightbox-badge');
  var lightboxCaseLabel = document.getElementById('lightbox-case-label');
  var lightboxCounter = document.getElementById('lightbox-counter');
  var lightboxPills = document.getElementById('lightbox-pills');
  var lightboxWhatsappBtn = document.getElementById('lightbox-whatsapp-btn');

  function renderLightbox() {
    var items = state.lightboxItems;
    if (!items.length) return;
    var curr = items[state.lightboxIndex] || items[0];

    lightboxBadge.textContent = state.lightboxBadge;
    lightboxTitle.textContent = state.lightboxTitle;
    lightboxImg.src = curr.src;
    lightboxImg.alt = curr.alt;
    lightboxCaseLabel.textContent = curr.label;
    lightboxCounter.textContent = state.lightboxIndex + 1 + ' / ' + items.length;
    lightboxWhatsappBtn.href = buildWhatsAppUrl(
      curr.whatsappMsg || state.lightboxWhatsappMsg
    );

    if (items.length > 1) {
      lightboxPills.innerHTML = items
        .map(function (it, idx) {
          return (
            '<button type="button" class="case-pill ' +
            (idx === state.lightboxIndex ? 'is-active' : '') +
            '" data-lb-idx="' +
            idx +
            '">' +
            (idx + 1) +
            ' · ' +
            escapeHtml(it.focusZone) +
            '</button>'
          );
        })
        .join('');
    } else {
      lightboxPills.innerHTML = '';
    }
  }

  function openLightbox(payload) {
    state.lightboxItems = payload.images;
    state.lightboxTitle = payload.title;
    state.lightboxBadge = payload.badge;
    state.lightboxWhatsappMsg = payload.whatsappMessage;
    state.lightboxIndex = payload.index || 0;
    state.lightboxOpen = true;
    renderLightbox();
    lightboxModal.classList.add('is-open');
    syncBodyScrollLock();
  }

  function closeLightbox() {
    state.lightboxOpen = false;
    lightboxModal.classList.remove('is-open');
    syncBodyScrollLock();
  }

  document
    .getElementById('close-lightbox-btn')
    .addEventListener('click', closeLightbox);
  lightboxModal.addEventListener('click', function (e) {
    if (e.target === lightboxModal) closeLightbox();
  });

  document.getElementById('lightbox-prev-btn').addEventListener('click', function () {
    if (!state.lightboxItems.length) return;
    state.lightboxIndex =
      (state.lightboxIndex - 1 + state.lightboxItems.length) %
      state.lightboxItems.length;
    renderLightbox();
  });

  document.getElementById('lightbox-next-btn').addEventListener('click', function () {
    if (!state.lightboxItems.length) return;
    state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxItems.length;
    renderLightbox();
  });

  lightboxPills.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-lb-idx]');
    if (!btn) return;
    state.lightboxIndex = parseInt(btn.getAttribute('data-lb-idx'), 10) || 0;
    renderLightbox();
  });

  /* ---------------- INITIAL AUTO-OPEN "OFERTAS NAVIDEÑAS OM" ---------------- */
  var reelModal = document.getElementById('story-reel-modal');
  var reelProgressBars = document.getElementById('reel-progress-bars');
  var reelStageImg = document.getElementById('reel-stage-img');
  var reelStageBadge = document.getElementById('reel-stage-badge');
  var reelStageCategory = document.getElementById('reel-stage-category');
  var reelStageTitle = document.getElementById('reel-stage-title');
  var reelStageDesc = document.getElementById('reel-stage-desc');
  var reelPauseBtn = document.getElementById('reel-pause-btn');
  var reelWhatsappBtn = document.getElementById('reel-whatsapp-btn');
  var reelWhatsappLabel = document.getElementById('reel-whatsapp-label');
  var reelVideoContainer = document.getElementById('reel-video-container');
  var reelStoryContainer = document.getElementById('reel-story-container');
  var reelVideoPlayer = document.getElementById('reel-video-player');
  var reelSubtitle = document.getElementById('reel-subtitle');

  function renderReelProgress() {
    reelProgressBars.innerHTML = PROMOTIONS.map(function (p, idx) {
      var width = 0;
      if (idx < state.reelSlide) width = 100;
      if (idx === state.reelSlide) width = state.reelProgress;
      return (
        '<button type="button" class="reel-progress-track" data-reel-idx="' +
        idx +
        '" aria-label="Ver ' +
        escapeHtml(p.shortName) +
        '">' +
        '<div class="reel-progress-fill" style="width:' +
        width +
        '%"></div>' +
        '</button>'
      );
    }).join('');
  }

  function renderReelSlide() {
    var promo = PROMOTIONS[state.reelSlide] || PROMOTIONS[0];
    var img = promo.images[0];
    reelStageImg.src = img.src;
    reelStageImg.alt = img.alt;
    reelStageBadge.textContent = promo.badge;
    reelStageCategory.textContent = 'Oferta ' + promo.orderLabel + ' · ' + promo.category;
    reelStageTitle.textContent = promo.title;
    reelStageDesc.textContent = promo.subtitle;
    reelWhatsappBtn.href = buildWhatsAppUrl(getPromoWhatsappMessage(promo));
    reelWhatsappLabel.textContent = 'Pedir ' + promo.shortName + ' por WhatsApp';
    reelPauseBtn.textContent = state.reelPaused ? '▶' : '❚❚';
    renderReelProgress();
  }

  function openReel() {
    state.reelOpen = true;
    state.reelPaused = false;
    state.reelProgress = 0;
    reelModal.classList.add('is-open');
    renderReelSlide();
    syncBodyScrollLock();
  }

  function closeReel() {
    state.reelOpen = false;
    reelModal.classList.remove('is-open');
    if (reelVideoPlayer && !reelVideoPlayer.paused) {
      reelVideoPlayer.pause();
    }
    syncBodyScrollLock();
  }

  reelVideoPlayer.addEventListener('loadedmetadata', function () {
    state.reelHasVideo = true;
    reelVideoContainer.hidden = false;
    reelStoryContainer.hidden = true;
    reelSubtitle.textContent = 'Video resumen de temporada';
  });

  setInterval(function () {
    if (!state.reelOpen || state.reelPaused || state.reelHasVideo) return;
    state.reelProgress += 2;
    if (state.reelProgress >= 100) {
      state.reelProgress = 0;
      state.reelSlide = (state.reelSlide + 1) % PROMOTIONS.length;
      renderReelSlide();
    } else {
      var fills = reelProgressBars.querySelectorAll('.reel-progress-fill');
      if (fills[state.reelSlide]) {
        fills[state.reelSlide].style.width = state.reelProgress + '%';
      }
    }
  }, 90);

  document.getElementById('close-reel-btn').addEventListener('click', closeReel);
  document
    .getElementById('open-reel-header-btn')
    .addEventListener('click', openReel);
  document.getElementById('open-reel-hero-btn').addEventListener('click', openReel);

  reelModal.addEventListener('click', function (e) {
    if (e.target === reelModal) closeReel();
  });

  reelPauseBtn.addEventListener('click', function () {
    state.reelPaused = !state.reelPaused;
    reelPauseBtn.textContent = state.reelPaused ? '▶' : '❚❚';
  });

  document.getElementById('reel-prev-btn').addEventListener('click', function () {
    state.reelSlide = (state.reelSlide - 1 + PROMOTIONS.length) % PROMOTIONS.length;
    state.reelProgress = 0;
    renderReelSlide();
  });

  document.getElementById('reel-next-btn').addEventListener('click', function () {
    state.reelSlide = (state.reelSlide + 1) % PROMOTIONS.length;
    state.reelProgress = 0;
    renderReelSlide();
  });

  reelProgressBars.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-reel-idx]');
    if (!btn) return;
    state.reelSlide = parseInt(btn.getAttribute('data-reel-idx'), 10) || 0;
    state.reelProgress = 0;
    renderReelSlide();
  });

  document.getElementById('reel-explore-btn').addEventListener('click', function () {
    var promo = PROMOTIONS[state.reelSlide];
    closeReel();
    if (promo) {
      var card = document.getElementById('offer-' + promo.id);
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (state.lightboxOpen) closeLightbox();
      else if (state.drawerOpen) closeGiftsDrawer();
      else if (state.reelOpen) closeReel();
    } else if (state.lightboxOpen && e.key === 'ArrowLeft') {
      document.getElementById('lightbox-prev-btn').click();
    } else if (state.lightboxOpen && e.key === 'ArrowRight') {
      document.getElementById('lightbox-next-btn').click();
    }
  });

  /* ---------------- BOOT ---------------- */
  renderPromotions();
  renderLookbookCarousel();
  initCarouselAnimation();
  syncGiftsUI();
  renderReelSlide();
  syncBodyScrollLock();
})();
