// Analítica liviana sin cookies para Jhon Cultivo (GitHub Pages -> Render -> Google Sheets)
// 1. Pegá la URL pública de tu servicio en Render antes de subirlo a jhon-cultivo-web:
const RENDER_WEB_EVENT_URL = "https://TU-SERVICIO.onrender.com/web-evento";

(function () {
  "use strict";

  if (!RENDER_WEB_EVENT_URL || RENDER_WEB_EVENT_URL.includes("TU-SERVICIO")) {
    return;
  }

  const STORAGE_SID = "jc_sid_v1";
  const STORAGE_VISIT = "jc_visit_sent_v1";
  const STORAGE_SCROLL_50 = "jc_scroll50_v1";
  const STORAGE_SCROLL_90 = "jc_scroll90_v1";

  function obtenerSessionId() {
    try {
      let sid = sessionStorage.getItem(STORAGE_SID);
      if (!sid) {
        sid = "web-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);
        sessionStorage.setItem(STORAGE_SID, sid);
      }
      return sid;
    } catch (_) {
      return "web-anon-" + Math.random().toString(36).slice(2, 8);
    }
  }

  function detectarOrigenTrafico() {
    try {
      const params = new URLSearchParams(window.location.search || "");
      const utmSource = (params.get("utm_source") || "").trim();
      const utmCampaign = (params.get("utm_campaign") || "").trim();
      if (utmSource) {
        return utmCampaign ? `${utmSource} (${utmCampaign})` : utmSource;
      }
      const ref = (document.referrer || "").toLowerCase();
      if (!ref) return "Directo / Link";
      if (ref.includes("instagram.com") || ref.includes("l.instagram.com")) return "Instagram";
      if (ref.includes("facebook.com") || ref.includes("fb.com") || ref.includes("lm.facebook.com")) return "Facebook";
      if (ref.includes("whatsapp.com") || ref.includes("wa.me")) return "WhatsApp";
      if (ref.includes("google.")) return "Google";
      if (ref.includes("tiktok.com")) return "TikTok";
      try {
        return new URL(document.referrer).hostname.replace(/^www\./, "");
      } catch (_) {
        return "Referido";
      }
    } catch (_) {
      return "Directo";
    }
  }

  function detectarDispositivo() {
    const ua = (navigator.userAgent || "").toLowerCase();
    if (/mobi|android|iphone|ipad/.test(ua) || window.innerWidth <= 768) {
      return "Movil";
    }
    return "PC";
  }

  const SESSION_ID = obtenerSessionId();
  const ORIGEN_TRAFICO = detectarOrigenTrafico();
  const DISPOSITIVO = detectarDispositivo();
  let ultimoEnvioClave = "";
  let ultimoEnvioTs = 0;

  function enviarEvento(evento, detalle, seccion) {
    const detLimpio = String(detalle || "").replace(/\s+/g, " ").trim().slice(0, 140);
    const secLimpia = String(seccion || window.location.hash || "inicio").trim().slice(0, 60);
    const claveDedup = `${evento}|${detLimpio}`;
    const ahora = Date.now();
    if (claveDedup === ultimoEnvioClave && ahora - ultimoEnvioTs < 2500) {
      return;
    }
    ultimoEnvioClave = claveDedup;
    ultimoEnvioTs = ahora;

    const payload = JSON.stringify({
      sid: SESSION_ID,
      evento: evento,
      origen: ORIGEN_TRAFICO,
      dispositivo: DISPOSITIVO,
      detalle: detLimpio,
      seccion: secLimpia,
    });

    try {
      if (navigator.sendBeacon) {
        const blob = new Blob([payload], { type: "text/plain;charset=UTF-8" });
        if (navigator.sendBeacon(RENDER_WEB_EVENT_URL, blob)) {
          return;
        }
      }
    } catch (_) {}

    try {
      fetch(RENDER_WEB_EVENT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=UTF-8" },
        body: payload,
        keepalive: true,
        mode: "cors",
      }).catch(function () {});
    } catch (_) {}
  }

  // 1. Registrar visita única por pestaña (sin inflación por F5)
  try {
    if (!sessionStorage.getItem(STORAGE_VISIT)) {
      sessionStorage.setItem(STORAGE_VISIT, "1");
      enviarEvento("visita_web", document.title || "Jhon Cultivo Web", window.location.pathname || "/");
    }
  } catch (_) {
    enviarEvento("visita_web", "Jhon Cultivo Web", "/");
  }

  // 2. Delegación de clics: botones de WhatsApp, combos, productos y guía de espacios
  document.addEventListener(
    "click",
    function (ev) {
      const target = ev.target && ev.target.closest ? ev.target.closest("a, button, [data-sku], .card, .combo-card, .producto-card") : null;
      if (!target) return;

      const href = (target.getAttribute && target.getAttribute("href")) || "";
      const textoBtn = (target.innerText || target.textContent || "").replace(/\s+/g, " ").trim();

      // Clic hacia WhatsApp
      if (href.includes("wa.me") || href.includes("api.whatsapp.com") || /whatsapp/i.test(textoBtn)) {
        let detalleWa = textoBtn || "Boton WhatsApp";
        try {
          if (href) {
            const urlObj = new URL(href, window.location.origin);
            const msgWa = urlObj.searchParams.get("text");
            if (msgWa) {
              detalleWa = msgWa.replace(/^Hola Jhon Cultivo!?\s*/i, "").slice(0, 140);
            }
          }
        } catch (_) {}
        const seccionParent = target.closest("section[id]");
        enviarEvento("clic_whatsapp", detalleWa, seccionParent ? `#${seccionParent.id}` : "whatsapp");
        return;
      }

      // Clic en botón de medida de carpa (Guía de Espacios: 60x60, 80x80, etc.)
      if (/^(60x60|80x80|100x100|120x120|60 x 60|80 x 80|100 x 100|120 x 120)/i.test(textoBtn)) {
        enviarEvento("clic_item", `Guia Espacio: ${textoBtn}`, "#guia-espacios");
        return;
      }

      // Clic en tarjeta de producto o combo
      const card = target.closest("[data-sku], .combo-card, .producto-card, .product-card, article");
      if (card) {
        const sku = card.getAttribute("data-sku") || "";
        const heading = card.querySelector("h2, h3, h4, .titulo, .nombre");
        const nombreItem = heading ? heading.textContent.trim() : textoBtn.slice(0, 80);
        if (nombreItem) {
          const etiqueta = sku ? `[${sku}] ${nombreItem}` : nombreItem;
          const seccionParent = card.closest("section[id]");
          enviarEvento("clic_item", etiqueta, seccionParent ? `#${seccionParent.id}` : "catalogo");
        }
      }
    },
    { passive: true }
  );

  // 3. Buscador del catálogo (espera 1,5 s tras dejar de escribir para no mandar letra por letra)
  let timerBusqueda = null;
  document.addEventListener(
    "input",
    function (ev) {
      const el = ev.target;
      if (!el || el.tagName !== "INPUT") return;
      const tipo = (el.type || "").toLowerCase();
      const ph = (el.placeholder || "").toLowerCase();
      if (tipo !== "search" && !ph.includes("buscar") && !ph.includes("filtrar")) return;

      clearTimeout(timerBusqueda);
      const termino = (el.value || "").trim();
      if (termino.length < 3) return;
      timerBusqueda = setTimeout(function () {
        enviarEvento("busqueda_web", termino, "#catalogo");
      }, 1500);
    },
    { passive: true }
  );

  // 4. Profundidad de lectura (scroll 50% y 90%)
  let tickScroll = false;
  window.addEventListener(
    "scroll",
    function () {
      if (tickScroll) return;
      tickScroll = true;
      requestAnimationFrame(function () {
        tickScroll = false;
        const doc = document.documentElement;
        const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
        const pct = Math.round((window.scrollY / maxScroll) * 100);
        try {
          if (pct >= 50 && !sessionStorage.getItem(STORAGE_SCROLL_50)) {
            sessionStorage.setItem(STORAGE_SCROLL_50, "1");
            enviarEvento("scroll_profundo", "Scroll 50% (Catalogo/Combos)", "scroll-50");
          }
          if (pct >= 90 && !sessionStorage.getItem(STORAGE_SCROLL_90)) {
            sessionStorage.setItem(STORAGE_SCROLL_90, "1");
            enviarEvento("scroll_profundo", "Scroll 90% (Pie/Guia)", "scroll-90");
          }
        } catch (_) {}
      });
    },
    { passive: true }
  );
})();
