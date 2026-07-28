document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".exp-card");

    cards.forEach(card => {

        const header = card.querySelector(".exp-header");

        header.addEventListener("click", () => {

            if (card.classList.contains("active")) {
                card.classList.remove("active");
                return;
            }

            cards.forEach(c => c.classList.remove("active"));
            card.classList.add("active");

        });

    });

});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.2
});

document.querySelectorAll(".project-card").forEach(card => {
    observer.observe(card);
});

const certObserver = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{threshold:.2});

document.querySelectorAll(".cert-card").forEach(card=>{

certObserver.observe(card);

});

const params = new URLSearchParams(window.location.search);
const image = params.get("img");

document.getElementById("certificateImage").src = image;



  document.addEventListener('DOMContentLoaded', function () {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav-links');
    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        nav.classList.toggle('mobile-active');
        // toggle aria-expanded for accessibility
        const expanded = nav.classList.contains('mobile-active');
        toggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      });

      // close menu when tapping outside (optional)
      document.addEventListener('click', (e) => {
        if (!nav.contains(e.target) && !toggle.contains(e.target)) {
          nav.classList.remove('mobile-active');
          toggle.setAttribute('aria-expanded', 'false');
        }
      });
    }
  });
