const cards = document.querySelectorAll(".project-card");

const showCard = (card) => {
  requestAnimationFrame(() => {
    card.classList.add("is-visible");
  });
};

cards.forEach((card, index) => {
  card.classList.add("is-ready");
  card.style.transitionDelay = `${index * 110}ms`;
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          showCard(entry.target);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2,
    }
  );

  cards.forEach((card) => {
    revealObserver.observe(card);
  });
} else {
  cards.forEach(showCard);
}

window.addEventListener("load", () => {
  cards.forEach((card) => {
    const cardTop = card.getBoundingClientRect().top;
    if (cardTop < window.innerHeight * 0.95) {
      showCard(card);
    }
  });
});
