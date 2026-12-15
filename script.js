(() => {
  "use strict";

  // Troque pelo telefone da loja com DDI e DDD, somente números.
  const WHATSAPP_PHONE = "5500000000000";
  const whatsappBase = `https://wa.me/${WHATSAPP_PHONE}`;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const preloader = document.querySelector(".preloader");

  const formatPrice = (value) => `R$ ${value.toFixed(2).replace(".", ",")}`;
  const safeText = (value) => {
    const element = document.createElement("span");
    element.textContent = value;
    return element.innerHTML;
  };
  const imageUrl = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=720&q=78`;

  const builderState = { size: "400ml", sizePrice: 24, base: "Açaí", basePrice: 0, toppings: [] };
  function renderCup() {
    const cup = document.querySelector("#builder-cup");
    if (!cup) return;
    cup.dataset.size = builderState.size;
    cup.dataset.base = builderState.base;
    const label = document.querySelector("#cup-label");
    if (label) label.textContent = `${builderState.size} · ${builderState.base}`;
    const readyCombos = { "Açaí": ["creme-avela", "granola", "abacaxi", "morango", "banana", "coco", "mirtillo", "pitaya", "leite-em-po", "pacoca"], "Creme de cupuaçu": ["creme-avela", "granola", "abacaxi", "morango", "banana", "coco", "mirtillo", "pitaya", "leite-em-po", "pacoca"], "Smoothie": ["abacaxi", "morango", "banana", "coco", "mirtillo", "pitaya"] };
    const toppingOrder = ["creme-avela", "granola", "abacaxi", "morango", "banana", "coco", "mirtillo", "pitaya", "leite-em-po", "pacoca"];
    const readyPairs = { "Açaí": ["creme-avela-granola", "creme-avela-abacaxi", "creme-avela-morango", "creme-avela-banana", "creme-avela-coco", "creme-avela-mirtillo", "creme-avela-pitaya", "creme-avela-leite-em-po", "creme-avela-pacoca", "granola-abacaxi", "granola-morango", "granola-banana", "granola-coco", "granola-mirtillo", "granola-pitaya", "granola-leite-em-po", "granola-pacoca", "abacaxi-morango", "abacaxi-banana", "abacaxi-coco", "abacaxi-mirtillo", "abacaxi-pitaya", "abacaxi-leite-em-po", "abacaxi-pacoca", "morango-banana", "morango-coco", "morango-mirtillo", "morango-pitaya", "morango-leite-em-po", "morango-pacoca", "banana-coco", "banana-mirtillo", "banana-pitaya", "banana-leite-em-po", "banana-pacoca", "coco-mirtillo", "coco-pitaya", "coco-leite-em-po", "coco-pacoca", "mirtillo-pitaya", "mirtillo-leite-em-po", "mirtillo-pacoca", "pitaya-leite-em-po", "pitaya-pacoca", "leite-em-po-pacoca"], "Creme de cupuaçu": ["creme-avela-granola", "creme-avela-abacaxi", "creme-avela-morango", "creme-avela-banana", "creme-avela-coco", "creme-avela-mirtillo", "creme-avela-pitaya", "creme-avela-leite-em-po", "creme-avela-pacoca", "granola-abacaxi", "granola-morango", "granola-banana", "granola-coco", "granola-mirtillo", "granola-pitaya", "granola-leite-em-po", "granola-pacoca", "abacaxi-morango", "abacaxi-banana", "abacaxi-coco", "abacaxi-mirtillo", "abacaxi-pitaya", "abacaxi-leite-em-po", "abacaxi-pacoca", "morango-banana", "morango-coco", "morango-mirtillo", "morango-pitaya", "morango-leite-em-po", "morango-pacoca", "banana-coco", "banana-mirtillo", "banana-pitaya", "banana-leite-em-po", "banana-pacoca", "coco-mirtillo", "coco-pitaya", "coco-leite-em-po", "coco-pacoca", "mirtillo-pitaya", "mirtillo-leite-em-po", "mirtillo-pacoca", "pitaya-leite-em-po", "pitaya-pacoca", "leite-em-po-pacoca"], "Smoothie": ["abacaxi-morango", "abacaxi-banana", "abacaxi-coco", "abacaxi-mirtillo", "abacaxi-pitaya", "morango-banana", "morango-coco", "morango-mirtillo", "morango-pitaya", "banana-coco", "banana-mirtillo", "banana-pitaya", "coco-mirtillo", "coco-pitaya", "mirtillo-pitaya"] };
    const comboKey = [...builderState.toppings].sort((a, b) => toppingOrder.indexOf(a.layer) - toppingOrder.indexOf(b.layer)).map((item) => item.layer).join("-");
    const exactCombo = builderState.toppings.length === 0 ? "puro" : (builderState.toppings.length === 1 && readyCombos[builderState.base]?.includes(comboKey)) || (builderState.toppings.length === 2 && readyPairs[builderState.base]?.includes(comboKey)) ? comboKey : null;
    const basePhoto = document.querySelector("#cup-base-photo");
    if (basePhoto) {
      const baseSlug = builderState.base === "Creme de cupuaçu" ? "cena-base-cupuacu" : builderState.base === "Smoothie" ? "cena-base-smoothie" : "cena-base-acai";
      const src = exactCombo ? `public/assets/acai-dez/montagem/combinacoes/${builderState.base === "Creme de cupuaçu" ? "cupuacu" : builderState.base === "Smoothie" ? "smoothie" : "acai"}-${exactCombo}.jpg?v=20261214-1` : `public/assets/acai-dez/montagem/${baseSlug}.jpg`;
      if (!basePhoto.src.endsWith(src)) basePhoto.src = src;
    }
    document.querySelector(".cup-toppings")?.classList.toggle("is-hidden", Boolean(exactCombo));
    document.querySelectorAll(".cup-fruit-top").forEach((top) => {
      const fruit = [...top.classList].find((item) => item.startsWith("fruit-top-"))?.replace("fruit-top-", "");
      top.classList.toggle("is-visible", !exactCombo && builderState.toppings.some((item) => item.layer === fruit));
    });
    const selectedLayers = new Set(builderState.toppings.map((item) => item.layer));
    const orderedLayers = builderState.toppings.map((item) => item.layer);
    cup.querySelectorAll(".cup-layer").forEach((layer) => {
      const name = [...layer.classList].find((item) => item.startsWith("layer-"))?.replace("layer-", "");
      const index = orderedLayers.indexOf(name);
      layer.classList.toggle("is-visible", index >= 0);
      if (index >= 0) layer.style.bottom = `${index * 34}px`;
    });
    cup.classList.remove("is-building");
    void cup.offsetWidth;
    cup.classList.add("is-building");
  }
  function updateBuilder() {
    const total = builderState.sizePrice + builderState.basePrice + builderState.toppings.reduce((sum, item) => sum + item.price, 0);
    const toppings = builderState.toppings.map((item) => item.name);
    const summary = `${builderState.size} · ${builderState.base}${toppings.length ? ` · ${toppings.join(", ")}` : ""}`;
    document.querySelector("#builder-total").textContent = formatPrice(total);
    document.querySelector("#builder-summary").textContent = summary;
    const order = document.querySelector("#builder-order");
    const message = `Oi! Quero pedir um copo de ${builderState.size} com base de ${builderState.base}${toppings.length ? ` e acompanhamentos: ${toppings.join(", ")}` : ""}. Total: ${formatPrice(total)}.`;
    order.href = `${whatsappBase}?text=${encodeURIComponent(message)}`;
    order.setAttribute("aria-label", `Pedir pelo WhatsApp: ${summary}, total ${formatPrice(total)}`);
    const confirmBtn = document.querySelector("#builder-confirm");
    if (confirmBtn) { confirmBtn.classList.remove("is-confirmed"); confirmBtn.textContent = "Confirmar meu pedido"; }
    const confirmNote = document.querySelector("#builder-confirm-note");
    if (confirmNote) confirmNote.textContent = "Confira seu copo e confirme antes de pedir pelo WhatsApp.";
    renderCup();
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
          const fruits = ["abacaxi", "morango", "banana", "coco", "mirtillo", "pitaya"];
          if (builderState.base === "Smoothie") builderState.toppings = builderState.toppings.filter((item) => fruits.includes(item.layer));
          document.querySelectorAll(".topping-button").forEach((item) => {
            const allowed = builderState.base !== "Smoothie" || fruits.includes(item.dataset.layer);
            const selected = builderState.toppings.some((topping) => topping.layer === item.dataset.layer);
            item.disabled = !allowed;
            item.classList.toggle("is-selected", selected);
            item.setAttribute("aria-pressed", String(selected));
          });
        }
        updateBuilder();
      });
    });
    const toppingGroup = document.querySelector('[data-choice-group="toppings"]');
    toppingGroup.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-value]");
      if (!button) return;
      const selected = button.getAttribute("aria-pressed") !== "true";
      if (selected && builderState.toppings.length >= 2) return;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
      const topping = { name: button.dataset.value, layer: button.dataset.layer, price: Number(button.dataset.price) };
      builderState.toppings = selected
        ? [...builderState.toppings, topping]
        : builderState.toppings.filter((item) => item.name !== topping.name);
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
    let hovering = false;
    let lastInteraction = performance.now();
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
          video.currentTime = 0;
          video.playbackRate = 1;
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    }
    function render(now) {
      const elapsed = Math.min(now - lastFrame, 50);
      lastFrame = now;
      if (!prefersReducedMotion && hovering) {
        target += elapsed / 1900;
        lastInteraction = now;
      } else if (!prefersReducedMotion && now - lastInteraction > 4200) {
        target += elapsed / 8000;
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
        const scale = .78 + cos * .44;
        cup.style.transform = `translate(-50%, -50%) translateX(${x}px) translateY(${y}px) translateZ(${z}px) rotateY(${sin * -24}deg) scale(${scale})`;
        cup.style.zIndex = String(30 + Math.round(cos * 10));
        cup.style.opacity = ".9";
        cup.style.filter = "saturate(1) brightness(1)";
      });
      setFront(((Math.round(position) % total) + total) % total);
      window.requestAnimationFrame(render);
    }
    carousel.addEventListener("pointerenter", () => { hovering = true; lastInteraction = performance.now(); });
    carousel.addEventListener("pointerleave", () => { hovering = false; target = Math.round(target); lastInteraction = performance.now(); });
    carousel.addEventListener("pointerdown", () => { hovering = true; lastInteraction = performance.now(); });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) videos.forEach((video) => video && video.pause());
      else if (!prefersReducedMotion) videos.forEach((video) => video && video.play().catch(() => {}));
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

  document.querySelector("#builder-confirm")?.addEventListener("click", () => {
    const btn = document.querySelector("#builder-confirm");
    const summary = document.querySelector("#builder-summary")?.textContent || "";
    const total = document.querySelector("#builder-total")?.textContent || "";
    btn.classList.add("is-confirmed");
    btn.textContent = "Pedido confirmado ✓";
    const note = document.querySelector("#builder-confirm-note");
    if (note) note.textContent = `Confirmado: ${summary} · ${total}. Agora é só pedir pelo WhatsApp.`;
    document.querySelector("#builder-order")?.focus();
  });
  document.querySelectorAll(".flavor-order").forEach((link) => {
    const flavor = link.dataset.flavor;
    link.href = `${whatsappBase}?text=${encodeURIComponent(`Oi! Quero pedir o copo de 400 ml de ${flavor}.`)}`;
    link.setAttribute("aria-label", `Pedir esse: ${flavor}, copo de 400 ml, pelo WhatsApp`);
  });
