/*!
    * Start Bootstrap - Resume v6.0.1 (https://startbootstrap.com/template-overviews/resume)
    * Copyright 2013-2020 Start Bootstrap
    * Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-resume/blob/master/LICENSE)
    */
    (function ($) {
    "use strict"; // Start of use strict

    // Smooth scrolling using jQuery easing
    $('a.js-scroll-trigger[href*="#"]:not([href="#"])').click(function () {
        if (
            location.pathname.replace(/^\//, "") ==
                this.pathname.replace(/^\//, "") &&
            location.hostname == this.hostname
        ) {
            var target = $(this.hash);
            target = target.length
                ? target
                : $("[name=" + this.hash.slice(1) + "]");
            if (target.length) {
                $("html, body").animate(
                    {
                        scrollTop: target.offset().top,
                    },
                    1000,
                    "easeInOutExpo"
                );
                return false;
            }
        }
    });

    // Closes responsive menu when a scroll trigger link is clicked
    $(".js-scroll-trigger").click(function () {
        $(".navbar-collapse").collapse("hide");
    });

    // Activate scrollspy to add active class to navbar items on scroll
    $("body").scrollspy({
        target: "#sideNav",
    });



// Simple slider: no autoplay, stops centered per image
const slides = document.getElementById('slides');
const totalSlides = slides.children.length;
let index = 0;

// move slider
function showSlide() {
  slides.style.transform = `translateX(-${index * 100}%)`;
}

// next
document.getElementById('nextBtn').addEventListener('click', () => {
  index = (index + 1) % totalSlides;
  showSlide();
});

// prev
document.getElementById('prevBtn').addEventListener('click', () => {
  index = (index - 1 + totalSlides) % totalSlides;
  showSlide();
});

// arrow keys
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') {
    index = (index - 1 + totalSlides) % totalSlides;
    showSlide();
  } 
  else if (e.key === 'ArrowRight') {
    index = (index + 1) % totalSlides;
    showSlide();
  }
});

// smooth scroll for nav (2 seconds)
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;

    const start = window.pageYOffset;
    const end = target.offsetTop - 70;
    const duration = 2000;
    const startTime = performance.now();

    function animateScroll(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      window.scrollTo(0, start + (end - start) * ease);
      if (elapsed < duration) requestAnimationFrame(animateScroll);
    }

    requestAnimationFrame(animateScroll);
  });
});

// start
showSlide();




})(jQuery); // End of use strict
