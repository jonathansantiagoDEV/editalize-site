"use client";
import { useEffect } from "react";
import { EDITALIZE_HTML } from "../components/editalizeHtml";

// TROQUE PELO LINK REAL DO CHECKOUT DA KIWIFY (produto de pagamento único de R$ 50)
const KIWIFY_CHECKOUT_URL = "https://pay.kiwify.com.br/nbhkYom";

export default function Home() {
  useEffect(() => {
    const tabs = Array.from(document.querySelectorAll(".tabs button")) as HTMLButtonElement[];
    const panels: Record<string, HTMLElement | null> = {};
    tabs.forEach((t) => {
      panels[t.dataset.tab || ""] = document.getElementById("panel-" + t.dataset.tab);
    });
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let auto: ReturnType<typeof setInterval> | null = null;
    let idx = 0;
    let userTouched = false;

    function animatePanel(name: string) {
      if (name === "hoje") {
        const bar = document.getElementById("day-progress");
        if (bar) {
          bar.style.width = "0";
          requestAnimationFrame(() => setTimeout(() => { bar.style.width = "66%"; }, 60));
        }
      }
      if (name === "revisoes") {
        const fill = document.getElementById("rev-fill");
        const dots = document.querySelectorAll("#rev-dots .rev-dot");
        if (fill) {
          fill.style.width = "0";
          dots.forEach((d) => d.classList.remove("lit"));
          requestAnimationFrame(() => {
            setTimeout(() => { fill.style.width = "100%"; }, 60);
            dots.forEach((d, i) => {
              setTimeout(() => { d.classList.add("lit"); }, reduced ? 0 : 250 + i * 380);
            });
          });
        }
      }
    }

    function show(name: string) {
      tabs.forEach((t) => {
        const on = t.dataset.tab === name;
        t.setAttribute("aria-selected", on ? "true" : "false");
        panels[t.dataset.tab || ""]?.classList.toggle("on", on);
        if (on) idx = tabs.indexOf(t);
      });
      animatePanel(name);
    }

    tabs.forEach((t) => {
      t.addEventListener("click", () => {
        userTouched = true;
        if (auto) { clearInterval(auto); auto = null; }
        show(t.dataset.tab || "hoje");
      });
    });

    show("hoje");
    if (!reduced) {
      auto = setInterval(() => {
        if (userTouched) return;
        idx = (idx + 1) % tabs.length;
        show(tabs[idx].dataset.tab || "hoje");
      }, 4200);
    }

    const feedback = document.getElementById("q-feedback");
    document.querySelectorAll(".q-opts button").forEach((btn) => {
      btn.addEventListener("click", () => {
        userTouched = true;
        if (auto) { clearInterval(auto); auto = null; }
        document.querySelectorAll(".q-opts button").forEach((b) => {
          b.classList.remove("right", "wrong");
          if ((b as HTMLButtonElement).dataset.answer === "certo") b.classList.add("right");
        });
        const acertou = (btn as HTMLButtonElement).dataset.answer === "certo";
        if (!acertou) btn.classList.add("wrong");
        if (feedback) {
          feedback.innerHTML = acertou
            ? "<b>Acertou!</b> É o art. 3º, I, da Lei nº 12.527/2011: publicidade como regra, sigilo como exceção. No Editalize, cada questão vem com o comentário assim, na hora."
            : "<b>Quase!</b> O certo é <b>Certo</b>: o art. 3º, I, da Lei nº 12.527/2011 traz a publicidade como regra e o sigilo como exceção. No Editalize, o comentário aparece na hora — e a revisão já fica agendada.";
          feedback.classList.add("show");
        }
      });
    });

    const lawBox = document.getElementById("law-box");
    const grifoBtn = document.getElementById("grifo-btn");
    grifoBtn?.addEventListener("click", () => {
      userTouched = true;
      if (auto) { clearInterval(auto); auto = null; }
      const on = lawBox?.classList.toggle("grifado");
      if (grifoBtn) grifoBtn.textContent = on ? "Tirar o grifo" : "Grifar os trechos-chave";
    });

    // Aponta os botões do Pro para o checkout da Kiwify quando ele existir
    document.querySelectorAll('a[href="https://pay.kiwify.com.br/nbhkYom"]').forEach((a) => {
      (a as HTMLAnchorElement).href = KIWIFY_CHECKOUT_URL;
    });

    return () => { if (auto) clearInterval(auto); };
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: EDITALIZE_HTML }} />;
}
