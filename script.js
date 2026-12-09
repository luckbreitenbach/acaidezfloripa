(() => {
  "use strict";

  // Troque pelo telefone da loja com DDI e DDD, somente números.
  const WHATSAPP_PHONE = "5500000000000";
  const whatsappBase = `https://wa.me/${WHATSAPP_PHONE}`;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const preloader = document.querySelector(".preloader");

  const products = {
    bowls: [
      { name: "Clássico", description: "Açaí, banana, granola e leite condensado.", size: "Médio", price: 24, image: "photo-1590301157890-4810ed352733", tag: "Queridinho" },
      { name: "Fit", description: "Açaí, morango, banana e granola.", size: "Médio", price: 27, image: "photo-1511690743698-d9d85f2fbf38", tag: "Levinho" },
      { name: "Crocante", description: "Açaí, paçoca, granola e pasta de amendoim.", size: "Médio", price: 29, image: "photo-1490645935967-10de6ba17061", tag: "Textura boa" },
      { name: "Tropical", description: "Açaí, manga, morango e coco.", size: "Médio", price: 28, image: "photo-1490474418585-ba9bad8fd0ea", tag: "Frutado" },
      { name: "Cremoso", description: "Açaí, creme de cupuaçu e leite em pó.", size: "Médio", price: 29, image: "photo-1490645935967-10de6ba17061", tag: "Bem cremoso" },
      { name: "Energia", description: "Açaí, banana, pasta de amendoim e granola.", size: "Médio", price: 28, image: "photo-1511690743698-d9d85f2fbf38", tag: "Pra seguir" }
    ],
    smoothies: [
      { name: "Açaí Batido", description: "Açaí batido com banana e um toque de mel.", size: "Copo", price: 18, image: "photo-1553530666-ba11a7da3888", tag: "Geladinho" },
      { name: "Fruta Roxa", description: "Açaí, morango e banana batidos na hora.", size: "Copo", price: 20, image: "photo-1505252585461-04db1eb84625", tag: "Frutado" },
      { name: "Cupuaçu Cremoso", description: "Creme de cupuaçu, banana e leite vegetal.", size: "Copo", price: 21, image: "photo-1553530666-ba11a7da3888", tag: "Vegano" }
    ],
    extras: [
      { name: "Granola", description: "Crocância gostosa pra completar seu açaí.", size: "Porção", price: 3, icon: "🌾" },
      { name: "Leite em pó", description: "Um toque cremoso que combina com tudo.", size: "Porção", price: 3, icon: "🥛" },
      { name: "Morango", description: "Morangos fresquinhos, cortados na hora.", size: "Porção", price: 4, icon: "🍓" }
    ],
    drinks: [
      { name: "Água", description: "Água mineral para acompanhar seu pedido.", size: "Garrafa", price: 5, icon: "💧" },
      { name: "Água de coco", description: "Leve e refrescante, do jeitinho que combina.", size: "Garrafa", price: 9, icon: "🥥" },
      { name: "Suco natural", description: "Fruta de verdade, espremida na hora.", size: "Copo", price: 10, icon: "🍊" }
    ]
  };

  const formatPrice = (value) => `R$ ${value.toFixed(2).replace(".", ",")}`;
  const safeText = (value) => {
    const element = document.createElement("span");
    element.textContent = value;
    return element.innerHTML;
  };
  const imageUrl = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=720&q=78`;

  function renderMenu(category = "bowls") {
    const grid = document.querySelector("#menu-grid");
    const tab = document.querySelector(`.menu-tab[data-category="${category}"]`);
    if (!grid || !tab) return;
    document.querySelectorAll(".menu-tab").forEach((item) => {
      const active = item === tab;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", String(active));
      item.tabIndex = active ? 0 : -1;
    });
    grid.setAttribute("aria-labelledby", tab.id);
    grid.innerHTML = products[category].map((item) => {
      const image = item.image
        ? `<img src="${imageUrl(item.image)}" alt="${safeText(`${item.name}: ${item.description}`)}" loading="lazy" width="720" height="530">`
        : `<span aria-hidden="true">${item.icon}</span>`;
      const tag = item.tag ? `<span class="menu-card__tag">${safeText(item.tag)}</span>` : "";
      return `<article class="menu-card${item.image ? "" : " menu-card--simple"}">
        <div class="menu-card__image">${image}${tag}</div>
        <div class="menu-card__body">
          <div class="menu-card__top"><h3>${safeText(item.name)}</h3><span class="menu-card__price">${formatPrice(item.price)}</span></div>
          <p>${safeText(item.description)}</p>
          <div class="menu-card__footer"><span>${safeText(item.size)}</span><a class="menu-card__order" href="${whatsappBase}?text=${encodeURIComponent(`Oi! Quero pedir ${item.name} (${item.size}) — ${formatPrice(item.price)}.`)}" target="_blank" rel="noopener noreferrer">Pedir agora ↗</a></div>
        </div>
      </article>`;
    }).join("");
    if (window.gsap && !prefersReducedMotion) {
      window.gsap.fromTo(".menu-card", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .38, stagger: .07, clearProps: "transform" });
    }
  }

  const builderState = { size: "Médio", sizePrice: 24, base: "Açaí", basePrice: 0, toppings: [] };
  function updateBuilder() {
    const total = builderState.sizePrice + builderState.basePrice + builderState.toppings.reduce((sum, item) => sum + item.price, 0);
    const toppings = builderState.toppings.map((item) => item.name);
    const summary = `${builderState.size} · ${builderState.base}${toppings.length ? ` · ${toppings.join(", ")}` : ""}`;
    document.querySelector("#builder-total").textContent = formatPrice(total);
    document.querySelector("#builder-summary").textContent = summary;
    const order = document.querySelector("#builder-order");
    const message = `Oi! Quero pedir um açaí ${builderState.size.toLowerCase()} com base de ${builderState.base}${toppings.length ? ` e acompanhamentos: ${toppings.join(", ")}` : ""}. Total: ${formatPrice(total)}.`;
    order.href = `${whatsappBase}?text=${encodeURIComponent(message)}`;
    order.setAttribute("aria-label", `Pedir pelo WhatsApp: ${summary}, total ${formatPrice(total)}`);
  }

  function bindBuilder() {
    document.querySelectorAll('[data-choice-group="size"], [data-choice-group="base"]').forEach((group) => {
      group.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-value]");
        if (!button) return;
        group.querySelectorAll("button").forEach((item) => {
          const selected = item === button;
          item.classList.toggle("is-selected", selected);
          item.setAttribute("aria-pressed", String(selected));
        });
        if (group.dataset.choiceGroup === "size") {
          builderState.size = button.dataset.value;
          builderState.sizePrice = Number(button.dataset.price);
        } else {
          builderState.base = button.dataset.value;
          builderState.basePrice = Number(button.dataset.price);
        }
        updateBuilder();
      });
    });
    const toppingGroup = document.querySelector('[data-choice-group="toppings"]');
    toppingGroup.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-value]");
      if (!button) return;
      const selected = button.getAttribute("aria-pressed") !== "true";
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
      const topping = { name: button.dataset.value, price: Number(button.dataset.price) };
      builderState.toppings = selected
        ? [...builderState.toppings, topping]
        : builderState.toppings.filter((item) => item.name !== topping.name);
      const splash = document.querySelector(".bowl-splash");
      splash.classList.remove("is-falling");
      void splash.offsetWidth;
      splash.classList.add("is-falling");
      updateBuilder();
    });
  }

  function setupNavigation() {
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".site-nav");
    const closeMenu = () => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menu");
      nav.classList.remove("is-open");
      document.body.classList.remove("menu-open");
    };
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  function setupContactForm() {
    const form = document.querySelector("#contact-form");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const message = [
        `Oi! Meu nome é ${data.get("name")}.`,
        `Meu e-mail: ${data.get("email")}.`,
        `Assunto: ${data.get("subject")}.`,
        `Mensagem: ${data.get("message")}`
      ].join("\n");
      window.open(`${whatsappBase}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
      document.querySelector("#form-note").textContent = "Sua mensagem está pronta no WhatsApp. É só enviar por lá!";
    });
  }

  function setupWhatsAppLinks() {
    document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
      link.href = `${whatsappBase}?text=${encodeURIComponent("Oi! Quero saber mais sobre a Açaí Dez!.")}`;
    });
  }


  function setupHeroCarousel() {
    const carousel = document.querySelector("[data-hero-carousel]");
    if (!carousel) return;

    const cups = [...carousel.querySelectorAll(".hero-cup")];
    const videos = cups.map((cup) => cup.querySelector("video"));
    const total = cups.length;
    let position = 0;
    let target = 0;
    let frontIndex = -1;
    let lastInteraction = performance.now();
    let hovering = false;
    let lastFrame = performance.now();

    function wrappedOffset(index, currentPosition) {
      let offset = index - currentPosition;
      offset = ((offset + total / 2) % total + total) % total - total / 2;
      return offset;
    }

    function setFront(index) {
      if (index === frontIndex) return;
      frontIndex = index;
      cups.forEach((cup, cupIndex) => {
        const video = videos[cupIndex];
        cup.classList.toggle("is-front", cupIndex === index);
        if (!video) return;
        if (cupIndex === index && !prefersReducedMotion && !document.hidden) {
          // Reinicia para a explosão original acontecer sempre que o copo vem para a frente.
          try { video.currentTime = 0; } catch (error) { /* vídeo ainda carregando */ }
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    }

    function render(now) {
      const elapsed = Math.min(now - lastFrame, 50);
      lastFrame = now;

      // Com o mouse em cima, o carrossel passa sozinho.
      // Sem interação por alguns segundos, gira devagar (útil no celular).
      if (!prefersReducedMotion && hovering) {
        target += elapsed / 1900;
        lastInteraction = now;
      } else if (!prefersReducedMotion && now - lastInteraction > 4200) {
        target += elapsed / 3000;
      }

      position += (target - position) * .065;
      if (Math.abs(target - position) < .001) position = target;

      const radiusX = Math.min(330, carousel.clientWidth * .42);
      cups.forEach((cup, index) => {
        const offset = wrappedOffset(index, position);
        const angle = offset * (Math.PI * 2 / total);
        const sin = Math.sin(angle);
        const cos = Math.cos(angle);
        const x = sin * radiusX;
        const y = (1 - cos) * 30;
        const z = (cos - 1) * 310;
        const scale = .78 + cos * .44; // frente: 1.22, laterais e fundo menores
        cup.style.transform = `translate(-50%, -50%) translateX(${x}px) translateY(${y}px) translateZ(${z}px) rotateY(${sin * -24}deg) scale(${scale})`;
        cup.style.zIndex = String(30 + Math.round(cos * 10));
        cup.style.opacity = String(.42 + ((cos + 1) / 2) * .58);
        cup.style.filter = `saturate(${.82 + ((cos + 1) / 2) * .18}) brightness(${.86 + ((cos + 1) / 2) * .14})`;
      });

      setFront(((Math.round(position) % total) + total) % total);
      window.requestAnimationFrame(render);
    }

    carousel.addEventListener("pointerenter", () => {
      hovering = true;
      lastInteraction = performance.now();
    });
    carousel.addEventListener("pointerleave", () => {
      hovering = false;
      target = Math.round(target);
      lastInteraction = performance.now();
    });
    carousel.addEventListener("pointerdown", () => {
      hovering = true;
      lastInteraction = performance.now();
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) videos.forEach((video) => video && video.pause());
      else if (frontIndex >= 0 && videos[frontIndex] && !prefersReducedMotion) {
        videos[frontIndex].play().catch(() => {});
      }
    });

    window.requestAnimationFrame(render);
  }

  function setupAnimations() {
    if (window.gsap && window.ScrollTrigger && !prefersReducedMotion) {
      document.documentElement.classList.add("js-motion");
      window.gsap.registerPlugin(window.ScrollTrigger);
      if (window.Lenis) {
        const lenis = new window.Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: .9 });
        lenis.on("scroll", window.ScrollTrigger.update);
        window.gsap.ticker.add((time) => lenis.raf(time * 1000));
        window.gsap.ticker.lagSmoothing(0);
      }
      const heroTimeline = window.gsap.timeline({ delay: .12 });
      heroTimeline.to(".hero-copy > *", { y: 0, opacity: 1, duration: .65, stagger: .1, ease: "power3.out" })
        .to(".hero-carousel", { opacity: 1, scale: 1, duration: .9, ease: "back.out(1.5)" }, "-=.55");
      window.gsap.utils.toArray(".reveal").forEach((element) => {
        window.gsap.to(element, {
          y: 0, opacity: 1, duration: .7, ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true }
        });
      });
      document.querySelectorAll(".magnetic").forEach((button) => {
        button.addEventListener("pointermove", (event) => {
          if (event.pointerType === "touch") return;
          const rect = button.getBoundingClientRect();
          window.gsap.to(button, { x: (event.clientX - rect.left - rect.width / 2) * .12, y: (event.clientY - rect.top - rect.height / 2) * .12, duration: .25 });
        });
        button.addEventListener("pointerleave", () => window.gsap.to(button, { x: 0, y: 0, duration: .35 }));
      });
    }
  }

  function init() {
    document.querySelectorAll(".menu-tab").forEach((tab) => tab.addEventListener("click", () => renderMenu(tab.dataset.category)));
    document.querySelector(".menu-tabs").addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      const tabs = [...document.querySelectorAll(".menu-tab")];
      const currentIndex = tabs.indexOf(document.activeElement);
      const offset = event.key === "ArrowRight" ? 1 : -1;
      const next = tabs[(currentIndex + offset + tabs.length) % tabs.length];
      next.focus();
      next.click();
    });
    renderMenu();
    bindBuilder();
    updateBuilder();
    setupNavigation();
    setupContactForm();
    setupWhatsAppLinks();
    setupHeroCarousel();
    setupAnimations();
    window.setTimeout(() => preloader.classList.add("is-hidden"), prefersReducedMotion ? 0 : 650);
    window.setTimeout(() => preloader.remove(), prefersReducedMotion ? 350 : 1200);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
