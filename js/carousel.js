(() => {
  const carouselElement = document.querySelector(".carousel");
  if (!carouselElement) return;

  const slides = Array.from(
    carouselElement.querySelectorAll(".carousel-slide"),
  );
  const previousButton = carouselElement.querySelector(".prev-slide");
  const nextButton = carouselElement.querySelector(".next-slide");
  const dots = Array.from(
    carouselElement.querySelectorAll(".pagination-dot"),
  );

  if (slides.length === 0) return;

  let activeIndex = slides.findIndex((slide) =>
    slide.classList.contains("active"),
  );
  if (activeIndex < 0) activeIndex = 0;

  function showSlide(index) {
    activeIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === activeIndex;
      slide.classList.toggle("active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });

    dots.forEach((dot, dotIndex) => {
      const active = dotIndex === activeIndex;
      dot.classList.toggle("active", active);
      if (active) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  }

  previousButton?.addEventListener("click", () => showSlide(activeIndex - 1));
  nextButton?.addEventListener("click", () => showSlide(activeIndex + 1));

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => showSlide(index));
  });

  showSlide(activeIndex);
})();
