jQuery(function ($) {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  $(".image-carousel").slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    arrowsPlacement: "beforeSlides",
    prevArrow: '<button type="button" class="carousel-arrow">Previous slide</button>',
    nextArrow: '<button type="button" class="carousel-arrow">Next slide</button>',
    dots: true,
    autoplay: false,
    infinite: true,
    speed: prefersReducedMotion ? 0 : 250,
    regionLabel: "Class image slideshow"
  });
});