/**
* Template Name: EstateAgency - v4.8.0
* Template URL: https://bootstrapmade.com/real-estate-agency-bootstrap-template/
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/
(function() {
  "use strict";

  /**
   * Easy selector helper function
   */
  const select = (el, all = false) => {
    el = el.trim()
    if (all) {
      return [...document.querySelectorAll(el)]
    } else {
      return document.querySelector(el)
    }
  }

  /**
   * Easy event listener function
   */
  const on = (type, el, listener, all = false) => {
    let selectEl = select(el, all)
    if (selectEl) {
      if (all) {
        selectEl.forEach(e => e.addEventListener(type, listener))
      } else {
        selectEl.addEventListener(type, listener)
      }
    }
  }

  /**
   * Easy on scroll event listener 
   */
  const onscroll = (el, listener) => {
    el.addEventListener('scroll', listener)
  }

  /**
   * Toggle .navbar-reduce
   */
  let selectHNavbar = select('.navbar-default')
  if (selectHNavbar) {
    onscroll(document, () => {
      if (window.scrollY > 100) {
        selectHNavbar.classList.add('navbar-reduce')
        selectHNavbar.classList.remove('navbar-trans')
      } else {
        selectHNavbar.classList.remove('navbar-reduce')
        selectHNavbar.classList.add('navbar-trans')
      }
    })
  }

  /**
   * Back to top button
   */
  let backtotop = select('.back-to-top')
  if (backtotop) {
    const toggleBacktotop = () => {
      if (window.scrollY > 100) {
        backtotop.classList.add('active')
      } else {
        backtotop.classList.remove('active')
      }
    }
    window.addEventListener('load', toggleBacktotop)
    onscroll(document, toggleBacktotop)
  }

  /**
   * Preloader
   */
  let preloader = select('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove()
    });
  }

  /**
   * Search window open/close
   */
  let body = select('body');
  on('click', '.navbar-toggle-box', function(e) {
    e.preventDefault()
    body.classList.add('box-collapse-open')
    body.classList.remove('box-collapse-closed')
  })

  on('click', '.close-box-collapse', function(e) {
    e.preventDefault()
    body.classList.remove('box-collapse-open')
    body.classList.add('box-collapse-closed')
  })

  /**
   * Intro Carousel
   */
  new Swiper('.intro-carousel', {
    speed: 600,
    loop: true,
    autoplay: {
      delay: 2000,
      disableOnInteraction: false
    },
    slidesPerView: 'auto',
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      clickable: true
    }
  });

  /**
   * Property carousel
   */
  new Swiper('#property-carousel', {
    speed: 600,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false
    },
    slidesPerView: 'auto',
    pagination: {
      el: '.propery-carousel-pagination',
      type: 'bullets',
      clickable: true
    },
    breakpoints: {
      320: {
        slidesPerView: 1,
        spaceBetween: 20
      },

      1200: {
        slidesPerView: 3,
        spaceBetween: 20
      }
    }
  });

  /**
   * News carousel
   */
  new Swiper('#news-carousel', {
    speed: 600,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false
    },
    slidesPerView: 'auto',
    pagination: {
      el: '.news-carousel-pagination',
      type: 'bullets',
      clickable: true
    },
    breakpoints: {
      320: {
        slidesPerView: 1,
        spaceBetween: 20
      },

      1200: {
        slidesPerView: 3,
        spaceBetween: 20
      }
    }
  });

  /**
   * Testimonial carousel
   */
  new Swiper('#testimonial-carousel', {
    speed: 600,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false
    },
    slidesPerView: 'auto',
    pagination: {
      el: '.testimonial-carousel-pagination',
      type: 'bullets',
      clickable: true
    }
  });

  /**
   * Property Single carousel
   */
  new Swiper('#property-single-carousel', {
    speed: 600,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false
    },
    pagination: {
      el: '.property-single-carousel-pagination',
      type: 'bullets',
      clickable: true
    }
  });

})()
function calcularCredito() {
  try {
    // LIMPIAR SALIDA SIEMPRE QUE SE INICIA LA FUNCIÓN
    document.getElementById("resultado").innerHTML = "";
    document.getElementById("tablaPagos").innerHTML = "";

    // ======================
    // 1. Obtener valores
    // ======================
    const correo = document.getElementById("email").value.trim();
    const nombre = document.getElementById("nombre").value.trim();
    const fecha = document.getElementById("fechaNacimiento").value;
    const salario = Number(document.getElementById("salario").value);
    const tasaAnual = Number(document.getElementById("tasa").value);
    const plazoAnios = Number(document.getElementById("plazo").value);
    const valorVivienda = Number(document.getElementById("valorVivienda").value);
    const montoSolicitar = Number(document.getElementById("monto").value);

    // ======================
    // 2. Validaciones base
    // ======================
    if (!correo || !nombre || !fecha || !salario || !valorVivienda || !montoSolicitar) {
      alert("Debe completar todos los campos del formulario.");
      return;
    }

    // Validación correo
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexCorreo.test(correo)) {
      alert("El correo electrónico no es válido.");
      return;
    }

    // Validación: nombre NO numérico
    if (!isNaN(nombre)) {
      alert("El nombre no puede ser un valor numérico.");
      return;
    }

    // Validación numérica
    if (isNaN(salario) || isNaN(valorVivienda) || isNaN(montoSolicitar)) {
      alert("El salario, valor de vivienda y monto solicitado deben ser valores numéricos.");
      return;
    }

    // Validación del 80%
    const minimoPermitido = valorVivienda * 0.80;
    if (montoSolicitar < minimoPermitido) {
      alert("El monto solicitado NO puede ser inferior al 80% del valor de la vivienda.");
      return;
    }

    // ======================
    // 3. Cálculo de edad
    // ======================
    const hoy = new Date();
    const nacimiento = new Date(fecha);

    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mes = hoy.getMonth() - nacimiento.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
      edad--;
    }

    let msgEdad =
      edad >= 22 && edad <= 55
        ? "Cliente con edad suficiente para el crédito"
        : "Cliente NO califica para crédito por edad";

    // ======================
    // 4. Cálculo del crédito
    // ======================
    const plazoMeses = plazoAnios * 12;
    const tasaMensual = tasaAnual / 12 / 100;

    const pagoMensual =
      (montoSolicitar * tasaMensual * Math.pow(1 + tasaMensual, plazoMeses)) /
      (Math.pow(1 + tasaMensual, plazoMeses) - 1);

    const ingresoRequerido = pagoMensual / 0.40;
    const porcentajeFinanciar = (montoSolicitar / valorVivienda) * 100;

    let msgSalario =
      salario >= ingresoRequerido
        ? "Monto de salario suficiente para el crédito"
        : "Monto de salario insuficiente para el crédito";

    // ======================
    // 5. Mostrar resultados
    // ======================
    document.getElementById("resultado").innerHTML = `
      <div class="p-3 border rounded">
        <h4 class="text-center fw-bold">Crédito Happy Eart</h4>
        <p><b>Correo Electrónico:</b> ${correo}</p>
        <p><b>Nombre:</b> ${nombre}</p>
        <p><b>Fecha de Nacimiento:</b> ${fecha}</p>
        <p><b>Salario Neto Mensual:</b> ₡${salario.toLocaleString()}</p>
        <p><b>Valor de la Vivienda:</b> ₡${valorVivienda.toLocaleString()}</p>
        <p><b>Monto a Solicitar:</b> ₡${montoSolicitar.toLocaleString()}</p>
        <p><b>Plazo en Años:</b> ${plazoAnios}</p>
        <p><b>Tasa Interés:</b> ${tasaAnual}%</p>
        <p><b>Cuota Mensual:</b> ₡${pagoMensual.toLocaleString(undefined, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        })}</p>
        <p><b>Ingreso Neto Requerido:</b> ₡${ingresoRequerido.toLocaleString(undefined, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        })}</p>
        <p><b>% a Financiar:</b> ${porcentajeFinanciar.toFixed(2)}%</p>
        <p class="fw-bold">${msgSalario}</p>
        <p class="fw-bold">${msgEdad}</p>
      </div>
    `;

    // ======================
    // 6. Guardar LocalStorage
    // ======================
    const datos = {
      correo,
      nombre,
      fecha,
      salario,
      valorVivienda,
      montoSolicitar,
      plazoAnios,
      tasaAnual,
      pagoMensual,
      ingresoRequerido,
      porcentajeFinanciar,
      msgSalario,
      msgEdad
    };

    localStorage.setItem("datosCredito", JSON.stringify(datos));

  } catch (error) {
    alert("Ocurrió un error inesperado al procesar el cálculo.");
    console.error(error);

    // LIMPIAR TODO SI HAY ERROR
    document.getElementById("resultado").innerHTML = "";
    document.getElementById("tablaPagos").innerHTML = "";
  }
}
