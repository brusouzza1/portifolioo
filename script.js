document.addEventListener("DOMContentLoaded", () => {

  // MENU RESPONSIVO
  const menuButton = document.querySelector(".menu-toggle");
  const navbar = document.querySelector(".navbar");

  if (menuButton && navbar) {
    menuButton.addEventListener("click", () => {
      const aberto = navbar.classList.toggle("open");

      menuButton.setAttribute("aria-expanded", String(aberto));
      menuButton.setAttribute(
        "aria-label",
        aberto ? "Fechar menu" : "Abrir menu"
      );

      const icone = menuButton.querySelector("i");
      if (icone) {
        icone.className = aberto ? "bx bx-x" : "bx bx-menu";
      }
    });

    navbar.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navbar.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Abrir menu");

        const icone = menuButton.querySelector("i");
        if (icone) icone.className = "bx bx-menu";
      });
    });
  }

  // ANIMAÇÕES AO ROLAR A PÁGINA
  const elementos = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entradas) => {
      entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observer.unobserve(entrada.target);
        }
      });
    }, {
      threshold: 0.1
    });

    elementos.forEach(elemento => observer.observe(elemento));
  } else {
    elementos.forEach(elemento => {
      elemento.classList.add("visible");
    });
  }

  // EFEITO 3D NA FOTO
  const foto = document.querySelector(".photo-tilt");
  const areaFoto = document.querySelector(".photo-orbit");

  const movimentoReduzido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  if (foto && areaFoto && !movimentoReduzido.matches) {
    areaFoto.addEventListener("pointermove", (evento) => {
      if (evento.pointerType === "touch") return;

      const area = areaFoto.getBoundingClientRect();

      const x = (evento.clientX - area.left) / area.width;
      const y = (evento.clientY - area.top) / area.height;

      const rotacaoY = (x - 0.5) * 24;
      const rotacaoX = (0.5 - y) * 24;

      foto.style.transform =
        `rotateX(${rotacaoX}deg) rotateY(${rotacaoY}deg) scale(1.04)`;
    });

    areaFoto.addEventListener("pointerleave", () => {
      foto.style.transform =
        "rotateX(0deg) rotateY(0deg) scale(1)";
    });
  }

  // FRASE DO RODAPÉ
  const frase = document.getElementById("frase-api");

  if (frase) {
    frase.textContent = "Criatividade transforma ideias em realidade.";

    fetch("https://api.adviceslip.com/advice", {
      cache: "no-store"
    })
      .then(resposta => {
        if (!resposta.ok) {
          throw new Error("Erro ao buscar frase");
        }
        return resposta.json();
      })
      .then(dados => {
        if (dados.slip && dados.slip.advice) {
          frase.textContent = dados.slip.advice;
        }
      })
      .catch(erro => {
        console.log("Não foi possível carregar a frase:", erro);
      });
  }

});
