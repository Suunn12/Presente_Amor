// Troque estes arquivos pelas suas fotos, mantendo os mesmos nomes ao lado do index.html.
const memories = [
  {
    src: "./img/ft1.jpg",
    title: "Nosso cantinho favorito",
    caption: "Onde qualquer lugar vira lar",
  },
  {
    src: "./img/ft2.jpg",
    title: "Em Todo Momento",
    caption: "A Melhor Compainha é a Tua",
  },
  {
    src: "./img/ft3.jpg",
    title: "Encontro Maravilhoso",
    caption: "Momentos que Nunca vou Esquecer",
  },
  {
    src: "./img/ft4.jpg",
    title: "Nos teus Braços",
    caption: "Qualquer Lugar vira Meu lar",
  },
  {
    src: "./img/ft5.jpg",
    title: "Nas Nuvens",
    caption: "Como me que Sinto ao Te Beijar",
  },
  {
    src: "./img/ft6.jpg",
    title: "Em Sintonia",
    caption: "Mesmo sem Querer Combinamos em Tudo",
  },
  {
    src: "./img/ft7.jpg",
    title: "Na Terra ou no Mar",
    caption: "Não Importa a onde, Sempre vou Te Amar",
  },
];

const carousel = document.querySelector("#carousel");
const dotsContainer = document.querySelector("#carousel-dots");
const previousButton = document.querySelector("#previous");
const nextButton = document.querySelector("#next");
let currentSlide = 0;
let autoplay;

function createSlides() {
  memories.forEach((memory, index) => {
    const slide = document.createElement("article");
    slide.className = `slide${index === 0 ? " active" : ""}`;
    slide.setAttribute("aria-hidden", index === 0 ? "false" : "true");

    slide.innerHTML = `
      <div class="slide-background gradient-${index + 1}">
        <div class="placeholder-sun"></div>
        <div class="placeholder-hill hill-one"></div>
        <div class="placeholder-hill hill-two"></div>
        <div class="placeholder-heart">♥</div>
      </div>
      <img src="${memory.src}" alt="${memory.title}">
      <div class="slide-shade"></div>
      <div class="slide-copy">
        <p class="slide-number">Memória ${String(index + 1).padStart(2, "0")}</p>
        <h2>${memory.title}</h2>
        <p>${memory.caption}</p>
      </div>
    `;

    const image = slide.querySelector("img");
    image.addEventListener("error", () => {
      image.style.display = "none";
    });

    carousel.insertBefore(slide, previousButton);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `carousel-dot${index === 0 ? " active" : ""}`;
    dot.setAttribute("aria-label", `Ir para foto ${index + 1}`);
    dot.addEventListener("click", () => {
      showSlide(index);
      restartAutoplay();
    });
    dotsContainer.appendChild(dot);
  });
}

function showSlide(index) {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".carousel-dot");

  currentSlide = (index + memories.length) % memories.length;

  slides.forEach((slide, slideIndex) => {
    const isActive = slideIndex === currentSlide;
    slide.classList.toggle("active", isActive);
    slide.setAttribute("aria-hidden", String(!isActive));
  });

  dots.forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === currentSlide);
  });
}

function startAutoplay() {
  autoplay = window.setInterval(() => showSlide(currentSlide + 1), 10000);
}

function restartAutoplay() {
  window.clearInterval(autoplay);
  startAutoplay();
}

previousButton.addEventListener("click", () => {
  showSlide(currentSlide - 1);
  restartAutoplay();
});

nextButton.addEventListener("click", () => {
  showSlide(currentSlide + 1);
  restartAutoplay();
});

createSlides();
startAutoplay();
