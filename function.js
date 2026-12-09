    //Animaciones
    $(function () {
    new WOW().init();
    });
    //Menu
        $(".boton_hamburguesa").click(function () {
            $(".barra_nav").slideToggle(300);
        });

    //Modal
        $("#abrir_modal").click(function () {
        $("#modal").css("display", "flex");
    });

    $("#cerrar_modal").click(function () {
        $("#modal").css("display", "none");
    });
    // Flechas slide
            $(function () {
    $("#slider4").responsiveSlides({
        auto: false,
        nav: true,
        speed: 500,
        navContainer: "#slider4",
        prevText: '<i class="fa-solid fa-chevron-left" aria-hidden="true"></i><span class="fa-sr-only"></span>',
        nextText: '<i class="fa-solid fa-chevron-right" aria-hidden="true"></i><span class="fa-sr-only"></span>'
        });
            });
    //Acordeon
        $(".acordeon_titulo").click(function(){
            var t =$(this);
            var tp = t.next();
            tp.slideToggle();
        });
    //Carrusel
        function autoplayCarousel() {
  const carouselEl = document.getElementById("carousel");
  const slideContainerEl = carouselEl.querySelector("#slide-container");
  const slideEl = carouselEl.querySelector(".slide");
  let slideWidth = slideEl.offsetWidth;
  // Add click handlers
  document
    .querySelector("#back-button")
    .addEventListener("click", () => navigate("backward"));
  document
    .querySelector("#forward-button")
    .addEventListener("click", () => navigate("forward"));
  document.querySelectorAll(".slide-indicator").forEach((dot, index) => {
    dot.addEventListener("click", () => navigate(index));
    dot.addEventListener("mouseenter", () => clearInterval(autoplay));
  });
  // Add keyboard handlers
  document.addEventListener("keydown", (e) => {
    if (e.code === "ArrowLeft") {
      clearInterval(autoplay);
      navigate("backward");
    } else if (e.code === "ArrowRight") {
      clearInterval(autoplay);
      navigate("forward");
    }
  });
  // Add resize handler
  window.addEventListener("resize", () => {
    slideWidth = slideEl.offsetWidth;
  });
  // Autoplay
  const autoplay = setInterval(() => navigate("forward"), 3000);
  slideContainerEl.addEventListener("mouseenter", () =>
    clearInterval(autoplay)
  );
  // Slide transition
  const getNewScrollPosition = (arg) => {
    const gap = 10;
    const maxScrollLeft = slideContainerEl.scrollWidth - slideWidth;
    if (arg === "forward") {
      const x = slideContainerEl.scrollLeft + slideWidth + gap;
      return x <= maxScrollLeft ? x : 0;
    } else if (arg === "backward") {
      const x = slideContainerEl.scrollLeft - slideWidth - gap;
      return x >= 0 ? x : maxScrollLeft;
    } else if (typeof arg === "number") {
      const x = arg * (slideWidth + gap);
      return x;
    }
  };
  const navigate = (arg) => {
    slideContainerEl.scrollLeft = getNewScrollPosition(arg);
  };
  // Slide indicators
  const slideObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const slideIndex = entry.target.dataset.slideindex;
          carouselEl
            .querySelector(".slide-indicator.active")
            .classList.remove("active");
          carouselEl
            .querySelectorAll(".slide-indicator")
            [slideIndex].classList.add("active");
        }
      });
    },
    { root: slideContainerEl, threshold: 0.1 }
  );
  document.querySelectorAll(".slide").forEach((slide) => {
    slideObserver.observe(slide);
  });
}
autoplayCarousel();

//Fancybox
Fancybox.bind('[data-fancybox="gallery"]', {});
//Flecha subir
$("#btn_subir").click(function (e) {
            e.preventDefault();
            $("html, body").animate({
                scrollTop: 0
            }, 400);
        });
//Validación
$(document).ready(function() {
        $("#btn_validar").click(function () {

            //Nombre Completo
            if ($("#nombrecompleto").val().trim() == '') {
                alert("NO escribiste tu NOMBRE COMPLETO");
                $("#nombrecompleto").focus();
                return 0;
            }

            // Teléfono
            var valorTelefono = $("#telefono").val().trim();
            if (valorTelefono == '') {
                alert("NO escribiste tu NÚMERO DE TELÉFONO");
                $("#telefono").focus();
                return 0;
            }

            //Solo números
            var reglaNumeros = /^[0-9]+$/;
            if (!reglaNumeros.test(valorTelefono)) {
                alert("El número de teléfono SOLO debe contener NÚMEROS");
                $("#telefono").focus();
                return 0;
            }

            //10 dígitos
            if (valorTelefono.length !== 10) {
                alert("El número de teléfono DEBE tener exactamente 10 dígitos");
                $("#telefono").focus();
                return 0;
            }
        });
    });