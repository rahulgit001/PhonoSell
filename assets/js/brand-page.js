document.addEventListener("DOMContentLoaded", () => {
  const highlightTarget = () => {
    document
      .querySelectorAll(".brand-directory-card.is-targeted")
      .forEach((card) => {
        card.classList.remove("is-targeted");
      });

    if (!window.location.hash) {
      return;
    }

    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) {
      return;
    }

    const card = target.closest(".brand-directory-card") || target;
    card.classList.add("is-targeted");
  };

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      window.setTimeout(highlightTarget, 350);
    });
  });

  window.addEventListener("hashchange", highlightTarget);
  highlightTarget();

  const brandsScroll = document.querySelector("#brandsScroll");
  const brandsLeft = document.querySelector("#brandsLeft");
  const brandsRight = document.querySelector("#brandsRight");

  if (brandsScroll && brandsLeft && brandsRight) {
    const scrollBrands = (direction) => {
      brandsScroll.scrollBy({
        left: direction * brandsScroll.clientWidth * 0.75,
        behavior: "smooth",
      });
    };

    brandsLeft.addEventListener("click", () => scrollBrands(-1));
    brandsRight.addEventListener("click", () => scrollBrands(1));
  }
});
