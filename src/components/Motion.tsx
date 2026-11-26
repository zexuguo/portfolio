"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Todas las animaciones de la página (GSAP + ScrollTrigger), en un solo sitio.
 * Solo con movimiento permitido: con prefers-reduced-motion todo se ve quieto desde el principio.
 * Sin JS el contenido también se ve (ningún estado oculto vive en el HTML, salvo la entrada,
 * que <html class="motion"> esconde y una red de seguridad de 4 s destapa).
 */
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. Entrada de la portada
      const tl = gsap.timeline({ defaults: { ease: "expo.out" }, onComplete: () => document.documentElement.classList.remove("motion") });
      tl.fromTo(".intro-letra", { y: 0, yPercent: 110 }, { y: 0, yPercent: 0, duration: 1.5, stagger: 0.045 }, 0.1)
        .fromTo(".intro-foto", { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: 1.6 }, 0.35)
        .fromTo(".intro-orbita", { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 2 }, 0.6)
        .fromTo(".intro-meta", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.08 }, 0.9);

      // 2. Aparición suave de bloques
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, { y: 50, opacity: 0, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });

      // 3. Manifiesto: se ilumina palabra a palabra
      gsap.fromTo(".manifiesto .w", { opacity: 0.14 }, {
        opacity: 1, stagger: 0.1, ease: "none",
        scrollTrigger: { trigger: ".manifiesto", start: "top 78%", end: "bottom 45%", scrub: 0.6 },
      });

      // 4. Imágenes: se abren al entrar y hacen parallax por dentro.
      //    En móvil, más suave: con recorte y zoom grandes el título de cada portada salía cortado.
      const estrecho = window.matchMedia("(max-width: 767px)").matches;
      const recorte = estrecho ? "inset(5% 3% 5% 3% round 18px)" : "inset(12% 6% 12% 6% round 18px)";
      const zoom = estrecho ? { desde: 1.08, hasta: 1.04, y: 1.5 } : { desde: 1.15, hasta: 1.02, y: 4 };
      gsap.utils.toArray<HTMLElement>("[data-imagen]").forEach((el) => {
        gsap.fromTo(el, { clipPath: recorte }, {
          clipPath: "inset(0% 0% 0% 0% round 18px)", ease: "none",
          scrollTrigger: { trigger: el, start: "top 96%", end: estrecho ? "top 65%" : "top 40%", scrub: 0.6 },
        });
        const img = el.querySelector("img");
        if (img) gsap.fromTo(img, { scale: zoom.desde, yPercent: -zoom.y }, {
          scale: zoom.hasta, yPercent: zoom.y, ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      // 5. Cifras que cuentan hasta su valor
      gsap.utils.toArray<HTMLElement>("[data-cuenta]").forEach((el) => {
        const fin = Number(el.dataset.cuenta);
        const o = { v: 0 };
        gsap.to(o, {
          v: fin, duration: 1.8, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
          onStart: () => { el.textContent = "0"; },
          onUpdate: () => { el.textContent = String(Math.round(o.v)); },
        });
      });

      // 6. La cinta de herramientas se inclina con la velocidad del scroll y vuelve a 0 al parar
      const inclinar = gsap.quickTo(".cinta-envoltura", "skewX", { duration: 0.5, ease: "power3.out" });
      let quieto: gsap.core.Tween | null = null;
      ScrollTrigger.create({
        trigger: ".cinta-envoltura", start: "top bottom", end: "bottom top",
        onUpdate: (st) => {
          inclinar(gsap.utils.clamp(-9, 9, st.getVelocity() / -260));
          quieto?.kill();
          quieto = gsap.delayedCall(0.12, () => inclinar(0));
        },
      });
    });

    return () => mm.revert();
  }, []);

  return null;
}
