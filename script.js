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


  function setupFlavorShowcase() {
    const flavors = {
      "morango-banana-leite-em-po": { name: "Morango, banana & leite em pó", description: "Camadas de açaí cremoso, morango, banana e leite em pó, montadas para você sentir cada ingrediente na colherada.", image: "public/assets/acai-dez/morango-banana-leite-em-po-poster.png" },
      "cupuacu-abacaxi": { name: "Cupuaçu & abacaxi", description: "Creme de cupuaçu com abacaxi, em uma combinação tropical, refrescante e bem cremosa.", image: "public/assets/acai-dez/cupuacu-abacaxi-poster.png" },
      "smoothie-morango": { name: "Smoothie de morango", description: "Morango batido em um smoothie geladinho, leve e cheio de sabor de fruta.", image: "public/assets/acai-dez/smoothie-morango-poster.png" },
      "leite-em-po-creme-de-avela": { name: "Leite em pó & creme de avelã", description: "Camadas de açaí, leite em pó e creme de avelã para quem gosta de um copo mais doce e cremoso.", image: "public/assets/acai-dez/leite-em-po-creme-de-avela-poster.png" },
      "smoothie-manga-coco": { name: "Smoothie de manga & coco", description: "Manga e coco em um smoothie tropical, refrescante e com textura suave.", image: "public/assets/acai-dez/smoothie-manga-coco-poster.png" }
    };
    const image = document.querySelector("#flavor-image");
    const name = document.querySelector("#flavor-name");
    const description = document.querySelector("#flavor-description");
    document.querySelectorAll("[data-flavor]").forEach((button) => {
      button.addEventListener("click", () => {
        const flavor = flavors[button.dataset.flavor];
        if (!flavor || !image || !name || !description) return;
        image.src = flavor.image;
        image.alt = `Copo de ${flavor.name}`;
        name.textContent = flavor.name;
        description.textContent = flavor.description;
        document.querySelectorAll("[data-flavor]").forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
      });
    });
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
        .to(".flavor-showcase", { opacity: 1, scale: 1, duration: .9, ease: "back.out(1.5)" }, "-=.55");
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
    setupFlavorShowcase();
    setupAnimations();
    window.setTimeout(() => preloader.classList.add("is-hidden"), prefersReducedMotion ? 0 : 650);
    window.setTimeout(() => preloader.remove(), prefersReducedMotion ? 350 : 1200);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
