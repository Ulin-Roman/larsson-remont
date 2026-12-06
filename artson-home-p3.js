let typeBrand = "✳️ Бренд"; //type_brand
let typeAccount = "LSRM-3.3"; //type_account
let typeServices = "Ремонт"; //type_services
// slick on mobile
function slick_on_pc(slider, settings, size) {
  $(window).on("load resize", function () {
    if ($(window).width() < size) {
      if (slider.hasClass("slick-initialized")) {
        slider.slick("unslick");
      }
      return;
    }
    if (!slider.hasClass("slick-initialized")) {
      return slider.slick(settings);
    }
  });
}
// slick on mobile
function slick_on_mobile(slider, settings, size) {
  $(window).on("load resize", function () {
    if ($(window).width() >= size) {
      if (slider.hasClass("slick-initialized")) {
        slider.slick("unslick");
      }
      return;
    }
    if (!slider.hasClass("slick-initialized")) {
      return slider.slick(settings);
    }
  });
}
function doRates() {
  if ($(".rates_slider").length > 0) {
    $(".rates_slider").slick({
      lazyLoad: "ondemand",
      infinite: false,
      slidesToShow: 1,
      slidesToScroll: 1,
      mobileFirst: true,
      arrows: true,
      dots: true,
      prevArrow: '<button class="slick-arrow arrow_prev"></button>',
      nextArrow: '<button class="slick-arrow arrow_next"></button>',
      adaptiveHeight: true,
      responsive: [
        {
          breakpoint: 767,
          settings: {
            slidesToShow: 2,
          },
        },
        {
          breakpoint: 991,
          settings: {
            slidesToShow: 3,
          },
        },
      ],
    });
  }
  $(".fancy_rate .btn").bind("click", function () {
    $.fancybox.close();
  });
}
function doService() {
  if ($(".service_slider").length > 0) {
    $(".service_slider").slick({
      lazyLoad: "ondemand",
      slidesToShow: 1,
      slidesToScroll: 1,
      initialSlide: 0,
      mobileFirst: true,
      arrows: true,
      dots: true,
      prevArrow: '<button class="slick-arrow arrow_prev"></button>',
      nextArrow: '<button class="slick-arrow arrow_next"></button>',
      adaptiveHeight: true,
      responsive: [
        {
          breakpoint: 767,
          settings: {
            slidesToShow: 2,
          },
        },
        {
          breakpoint: 991,
          settings: {
            slidesToShow: 3,
          },
        },
      ],
    });
  }
}
function doShowMore() {
  let showItem = 2;
  let counter = 0;
  function doShow() {
    $(".show_parent").each(function () {
      showItem = 2;
      counter = 0;
      $(this)
        .find(".show_item")
        .each(function () {
          if ($(this).css("display") === "none" && counter < showItem) {
            $(this).fadeIn();
            counter++;
          }
        });
    });
  }
  doShow();

  // feedback show more
  $(".show_parent .show_more").each(function () {
    $(this).bind("click", function () {
      counter = 0;
      $(this)
        .parents(".show_parent")
        .find(".show_item")
        .each(function () {
          var $this = $(this);
          if ($(this).css("display") === "none" && counter < showItem) {
            $(this).fadeIn();
            if ($(this).hasClass("port_item")) {
              $this.find(".port_img_cont").slick("refresh");
            }
            counter++;
          }
        });
      counter = 0;
      $(this)
        .parents(".show_parent")
        .find(".show_item")
        .each(function () {
          if ($(this).css("display") === "none") {
            counter++;
          }
        });
      if (counter === 0) $(this).fadeOut();
    });
  });
}
$.fn.dataImg = function (options) {
  var settings = $.extend(
    {
      sml: 400,
      med: 800,
      lrg: 1000,
      resize: false,
    },
    options
  );
  var elements = $(this);
  function getSrc(element) {
    var screen = $(window).width();
    if (screen > settings.med) {
      return element.data("lrg");
    } else if (screen <= settings.med && screen > settings.sml) {
      return element.data("med");
    }
    return element.data("sml");
  }
  function breakpoints() {
    elements.each(function () {
      var e = $(this);
      var src = getSrc(e);
      if (src != undefined) {
        if (e.is("img")) {
          e.attr("src", src);
        } else {
          e.css("background-image", "url(" + src + ")");
        }
      }
    });
  }
  breakpoints();
  if (settings.resize == true) {
    $(window).resize(function () {
      breakpoints();
    });
  }
};
function doImg() {
  $(".data-img, .data_img").dataImg({
    sml: 400,
    med: 800,
    lrg: 1000,
    resize: true,
  });
}
function doCalcWide() {
  if ($(".calc_wide").length > 0) {
    var rangeSlider = document.getElementById("slider_range_wide");
    noUiSlider.create(rangeSlider, {
      start: [70],
      connect: [true, false],
      step: 1,
      range: {
        min: [15],
        max: [200],
      },
    });
    var rangeSliderValueElement = document.getElementById(
      "input_range_wide_value"
    );
    let inputFormat = document.querySelector(".calc_wide .input-format");
    rangeSlider.noUiSlider.on("update", function (values) {
      rangeSliderValueElement.innerHTML = parseInt(values[0]);
      inputFormat.value = parseInt(values[0]);
    });
    inputFormat.addEventListener("change", function () {
      rangeSlider.noUiSlider.set(this.value);
    });

    $(".calc_wide_obj .btn2").click(function () {
      $(this).button("toggle");
      let cur = $(this).find("input").attr("id");
      cur = cur.slice(-1) - 1;
      $(".calc_wide_rem_block .calc_wide_rem_item").removeClass("active");
      $(".calc_wide_rem_block .calc_wide_rem_item").eq(cur).addClass("active");
    });
    $(".calc_wide .btn, .calc_wide .btn3").bind("click", function () {
      let enji = "";
      $(".calc_wide_engi input:checked").each(function () {
        enji += $(this).next().text() + "; ";
      });
      let calc_additional = "";
      $(".calc_additional input:checked").each(function () {
        calc_additional += $(this).next().text() + "; ";
      });
      let calc_result =
        "Тип квартиры: " +
        $('.calc_wide_obj input[name="calc_w_obj"]:checked').val() +
        "; \nСостояние квартиры: " +
        $(".calc_wide_rem_item.active option:selected").text() +
        "; \nКомнат в квартире: " +
        $(".calc_wide_room option:selected").text() +
        "; \nПлощадь: " +
        $("#input_range_wide_value").text() +
        "кв.м" +
        "; \nТип ремонта: " +
        $(".calc_wide_type option:selected").text() +
        "; \nВыравнивание стен: " +
        $('.calc_wide_wall input[name="calc_w_wall"]:checked').val() +
        "; \nВыравнивание пола: " +
        $('.calc_wide_floor input[name="calc_w_floor"]:checked').val() +
        "; \nДизайн-проект: " +
        $(".calc_wide_design option:selected").text() +
        "; \nИнженерные сети: " +
        enji +
        ";\nНачало ремонта: " +
        $(".calc_wide_time option:selected").text() +
        "; \nДополнительные услуги: " +
        calc_additional;
      $(".call_calc_wide_1 .calc_result").val(calc_result);
      $(".call_calc_wide_2 .calc_result2").val(calc_result);
    });
  }

  $(".btn-group .btn3").click(function () {
    $(this).button("toggle");
    if ($(this).hasClass("btn_phone")) {
      $(".form__group_name").removeClass("d-none");
    } else {
      $(".form__group_name").addClass("d-none");
    }
  });

  $("#call_popup_quiz_form .btn").bind("click", function () {
    let calc_result = $(".btn__goup_quiz input:checked").next().text();
    if ($("#call_popup_quiz_form .btn-group").length > 0) {
      calc_result +=
        "\nСпособ связи: " +
        $("#call_popup_quiz_form .btn-group .btn3.active").text().trim();
    }
    $("#call_popup_quiz_form .calc_result").val(calc_result);
  });
}
function doCalc() {
  if ($(".calc").length > 0) {
    let area_default = 20;
    if (window.location.href.match(/oneroom/g)) {
      area_default = 20;
    }
    var rangeSlider = document.getElementById("slider_range");
    noUiSlider.create(rangeSlider, {
      start: [area_default],
      connect: [true, false],
      step: 1,
      range: {
        min: [20],
        max: [200],
      },
    });
    var rangeSliderValueElement = document.getElementById("input_range_value");
    let inputFormat = document.querySelector(".calc .input-format");
    rangeSlider.noUiSlider.on("update", function (values) {
      rangeSliderValueElement.innerHTML = parseInt(values[0]);
      inputFormat.value = parseInt(values[0]);
    });
    inputFormat.addEventListener("change", function () {
      rangeSlider.noUiSlider.set(this.value);
    });

    $(".calc_room_btn a").click(function () {
      $(".calc_room_btn a").removeClass("active");
      $(this).addClass("active");
      return false;
    });

    $(".calc_obj .btn2").click(function () {
      $(this).button("toggle");
      let cur = $(this).find("input").attr("id");
      cur = cur.slice(-1) - 1;
      $(".calc_rem_block .calc_rem_item").removeClass("active");
      $(".calc_rem_block .calc_rem_item").eq(cur).addClass("active");
    });

    let calc_result = "";
    $(".btn-contact").bind("click", function () {
      let additional = "";
      calc_result = "";
      $(".calc_mat input:checked").each(function () {
        additional += $(this).next().text() + "; ";
      });
      calc_result +=
        "Площадь: " +
        $("#input_range_value").text() +
        "кв.м" +
        "; \nКоличество комнат: " +
        $(".calc_room_btn a.active").text() +
        "; \nТип объекта: " +
        $('.calc_obj input[name="calc_obj"]:checked').val() +
        "; \nТип ремонта: " +
        $(".calc_rem_item.active input:checked").val() +
        "; \nВключить: " +
        additional;
      $("#call_calc .calc_result").val(calc_result);
      $("#call_calc_wt .calc_result").val(calc_result);
    });
    $(".call_calc_form .btn").bind("click", function () {
      let calc_result2 = "";
      if ($(".call_calc_form .btn-group").length > 0) {
        calc_result2 =
          "Способ связи: " +
          $(".call_calc_form .btn-group .btn3.active").text().trim();
      }
      $("#call_calc .calc_result").val(calc_result + "\n" + calc_result2);
      $("#call_calc_wt .calc_result").val(calc_result + "\n" + calc_result2);
    });
  }
}
function doHeader() {
  if ($(window).scrollTop() > 0) {
    $("#header").addClass("white");
  } else {
    $("#header").removeClass("white");
  }
}
function doAnchor() {
  $("a.anchor").on("click", function (e) {
    e.preventDefault();
    $(document).off("scroll");
    var target = this.hash,
      menu = target;
    console.log(target);
    console.log(menu);
    console.log($target.offset().top - 100);
    var $target = $(target);
    $("html, body")
      .stop()
      .animate(
        {
          scrollTop: $target.offset().top - 100,
        },
        500,
        "swing",
        function () {
          window.location.hash = target;
          $("html,body").scrollTop($target.offset().top - 100);
        }
      );
  });

  $("#menu .navbar-nav a[href^='#']").on("click", function (e) {
    e.preventDefault();
    $(document).off("scroll");
    $("#menu .navbar-nav a").each(function () {
      $("#menu .navbar-nav a").removeClass("active");
    });
    if ($(window).width() < 992) {
      $(".navbar-toggler").click();
    }
    $(this).addClass("active");
    var target = this.hash,
      menu = target;
    var $target = $(target);
    $("html, body")
      .stop()
      .animate(
        {
          scrollTop: $target.offset().top - 100,
        },
        500,
        "swing",
        function () {
          window.location.hash = target;
          $("html,body").scrollTop($target.offset().top - 100);
        }
      );
  });

  $(".phone_block a").bind("click", function () {
    if ($(window).width() < 992) {
      $(".navbar-toggler").click();
    }
  });

  $(".to_top").click(function () {
    $("html, body").stop().animate({ scrollTop: 0 }, 500, "swing");
    return false;
  });
}
function doValid() {
  //input file
  $(".custom-file-input").on("change", function (e) {
    var fileName = e.target.files[0].name;
    $(this).next(".custom-file-label").addClass("selected").html(fileName);
  });
  $.validator.addMethod(
    "regex",
    function (value, element, regexp) {
      if (regexp.constructor != RegExp) regexp = new RegExp(regexp);
      else if (regexp.global) regexp.lastIndex = 0;
      return this.optional(element) || regexp.test(value);
    },
    "Please check your input."
  );
  $("form").each(function (indx, element) {
    $(element).prepend(
      '<input type="hidden" value="' +
        typeBrand +
        '" name="type_brand"><input type="hidden" value="' +
        typeAccount +
        '" name="type_account"><input type="hidden" value="' +
        typeServices +
        '" name="type_services">' 
    );
  });

  $("form").each(function () {
    var $form = $(this);
    $form.attr("action", "../ver_3.1/send.php");
    if ($form.attr("id") === "consultation_form") {
      $form.attr("action", "../ver_3.1/send-capt.php");
    }
    $form.attr("method", "post");
    $form.validate({
      rules: {
        name: "required",
        phone: {
          required: true,
          regex:
            /^(\+7|8)?[\s-]?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2,3}$/,
        },
        comment: {
          required: true,
          minlength: 5,
        },
        checkform: "required",
      },
      messages: {
        name: "",
        phone: {
          required: " ",
          minlength: "",
        },
        comment: {
          required: " ",
          minlength: "",
        },
        checkform: "Пожалуйста, дайте согласние на обработку данных",
      },
      submitHandler: function (form) {
        if ($form.valid()) {
          const name = $form.find('input[name="name"]').val() || "";
          const phone = $form.find('input[name="phone"]').val() || "";
          document.cookie = `nm=${encodeURIComponent(name)}; path=/`;
          document.cookie = `tel=${encodeURIComponent(phone)}; path=/`;
          ym(109723732, "reachGoal", "form_send");
          switch ($form.attr("id")) {
            case "call_header_form":
              ym(109723732, "reachGoal", "header_form");
              break;
            case "call_calc_form":
              ym(109723732, "reachGoal", "calc_form");
              break;
            case "call_calc_form_wt":
              ym(109723732, "reachGoal", "calc_form");
              break;
            case "call_serv_form":
              ym(109723732, "reachGoal", "serv_form");
              break;
            case "call_service_1_form":
              ym(109723732, "reachGoal", "service_1_form");
              break;
            case "call_service_2_form":
              ym(109723732, "reachGoal", "service_2_form");
              break;
            case "call_service_3_form":
              ym(109723732, "reachGoal", "service_3_form");
              break;
            case "call_service_4_form":
              ym(109723732, "reachGoal", "service_4_form");
              break;
            case "call_how_form":
              ym(109723732, "reachGoal", "how_form");
              break;
            case "call_condition_form":
              ym(109723732, "reachGoal", "condition_form");
              break;
            case "visit_form":
              ym(109723732, "reachGoal", "visit_form");
              break;
            case "call_advance_1_form":
              ym(109723732, "reachGoal", "advance_1_form");
              break;
            case "call_advance_2_form":
              ym(109723732, "reachGoal", "advance_2_form");
              break;
            case "call_advance_3_form":
              ym(109723732, "reachGoal", "advance_3_form");
              break;
            case "timer_form":
              ym(109723732, "reachGoal", "timer_form");
              break;
            case "call_design_form":
              ym(109723732, "reachGoal", "design_form");
              break;
            case "call_contacts_form":
              ym(109723732, "reachGoal", "contacts_form");
              break;
            case "call_portfolio_form":
              ym(109723732, "reachGoal", "portfolio_form");
              break;
            case "call_rate_1_form":
              ym(109723732, "reachGoal", "rate_1_form");
              break;
            case "call_rate_2_form":
              ym(109723732, "reachGoal", "rate_2_form");
              break;
            case "call_rate_3_form":
              ym(109723732, "reachGoal", "rate_3_form");
              break;
            case "call_rate_4_form":
              ym(109723732, "reachGoal", "rate_4_form");
              break;
            case "consultation_form":
              ym(109723732, "reachGoal", "consultation_form");
              break;
            case "calc_wide_1_form":
              ym(109723732, "reachGoal", "calc_wide_1_form");
              break;
            case "calc_wide_2_form":
              ym(109723732, "reachGoal", "calc_wide_2_form");
              break;
            case "call_office_form":
              ym(109723732, "reachGoal", "call_office_form");
              break;

            default:
          }
          form.submit();
        }
      },
    });
  });
}
$(window).scroll(function () {
  doHeader();
});
function waitForYm(ymCounterNum, callback, interval) {
  if (!callback) return;
  if (!ymCounterNum) {
    let metrikaObj =
      (window.Ya && (window.Ya.Metrika || window.Ya.Metrika2)) || null;
    ymCounterNum =
      (metrikaObj &&
        metrikaObj.counters &&
        (metrikaObj.counters() || [0])[0].id) ||
      0;
  }
  let ymCounterObj = window["yaCounter" + ymCounterNum] || null;
  if (ymCounterObj) return callback(ymCounterObj, ymCounterNum), undefined;
  setTimeout(function () {
    waitForYm(ymCounterNum, callback, interval);
  }, interval || 250);
}
function doUtm() {
  if (location.search != "") {
    setCookie("utm_content_c", urlData("utm_content"), 1);
    setCookie("utm_campaign_c", urlData("utm_campaign"), 1);
    setCookie("utm_medium_c", urlData("utm_medium"), 1);
    setCookie("utm_source_c", urlData("utm_source"), 1);
    setCookie("utm_term_c", urlData("utm_term"), 1);
    setCookie("utm_keyword_c", urlData("utm_keyword"), 1);
    setCookie("utm_place_c", urlData("utm_place"), 1);
    setCookie("utm_banner_c", urlData("utm_banner"), 1);
    setCookie("utm_placement_c", urlData("utm_placement"), 1);
    setCookie("utm_device_c", urlData("utm_device"), 1);
    setCookie("utm_region_c", urlData("utm_region"), 1);
    setCookie("utm_block_c", urlData("utm_block"), 1);
    setCookie("utm_position_c", urlData("utm_position"), 1);
    setCookie("rs_c", urlData("rs"), 1);
  }
}
function urlData(e) {
  var e = e.replace(/[\[]/, "\\[").replace(/[\]]/, "\\]"),
    t = new RegExp("[\\?&]" + e + "=([^&#]*)"),
    a = t.exec(location.search);
  return null === a ? "" : decodeURIComponent(a[1].replace(/\+/g, " "));
}
function setCookie(name, value, days) {
  var expires = "";
  if (days) {
    var date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    expires = "; expires=" + date.toUTCString();
  }
  document.cookie = name + "=" + (value || "") + expires + "; path=/";
}
function artsonInitPortfolioSliders(root){
  root.querySelectorAll(".portfolio-item").forEach(function(elem){
    if(elem.closest(".portfolio_item")?.hidden) return;
      const main = elem.querySelector(".portfolio-slider-main");
      const nextM = elem.querySelector(".portfolio-slider-main .swiper-button-next");
      const prevM = elem.querySelector(".portfolio-slider-main .swiper-button-prev");
      const paginM = elem.querySelector(".portfolio-slider-main .swiper-pagination");
      const thumb = elem.querySelector(".portfolio-slider-thumbs");
      const nextTh = elem.querySelector(".portfolio-slider-thumbs__container .swiper-button-next");
      const prevTh = elem.querySelector(".portfolio-slider-thumbs__container .swiper-button-prev");
      if(!main||!thumb||!nextM||!prevM||!nextTh||!prevTh) return;
      if(main.swiper && !main.swiper.destroyed) return;
      const swiper = new Swiper(thumb, {
        spaceBetween: 10,
        slidesPerView: 4,
        allowTouchMove: false,
        watchSlidesProgress: true,
        loop: true,
        lazy: {
          enabled: true,
          loadOnTransitionStart: true, // можно false, если важнее плавность
          loadPrevNext: true, // подгружать соседние
          loadPrevNextAmount: 1, // сколько соседних
          checkInView: true, // если слайдер может быть ниже фолда
        },
        lazyLoad: "ondemand",
        navigation: {
          nextEl: nextTh,
          prevEl: prevTh,
        },
        // breakpoints: {
        //   768: {
        //     slideToClickedSlide: true,
        //   }
        // }
        // on: {
        //   init: function () {
        //     lazyLoadAll(this); // подгружаем первый / соседние
        //   },
        //   slideChange: function () {
        //     lazyLoadAll(this); // подгружаем при листании
        //   },
        // },
      });
      const swiper2 = new Swiper(main, {
        slidesPerView: 1,
        spaceBetween: 10,
        loop: true,
        lazy: {
          enabled: true,
          loadOnTransitionStart: true, // можно false, если важнее плавность
          loadPrevNext: true, // подгружать соседние
          loadPrevNextAmount: 1, // сколько соседних
          checkInView: true, // если слайдер может быть ниже фолда
        },
        // lazyLoad: "ondemand",
        thumbs: {
          swiper: swiper,
        },
        pagination: {
          el: paginM,
          clickable: true,
          dynamicBullets: true,
          dynamicMainBullets: 5, 
        },
        navigation: {
          nextEl: nextM,
          prevEl: prevM,
        },
        // on: {
        //   init: function () {
        //     lazyLoadVisible(this); // подгружаем первый / соседние
        //   },
        //   slideChange: function () {
        //     lazyLoadAll(this); // подгружаем при листании
        //   },
        // },
      });
  });
}

function artsonInitServicePortfolio() {
  const section = document.getElementById('portfolio');
  if (!section) return;
  const grid = section.querySelector('#home-portfolio-grid');
  const nav = section.querySelector('.port_nav');
  const more = section.querySelector('.js-portfolio-btn');
  const status = section.querySelector('.artson-portfolio-status');
  if (!grid || !nav || !more || !status) return;
  const tabs = [...nav.querySelectorAll('[data-portfolio-service]')];
  const pages = {"capital":"/larsson-remont/kapitalnyj-remont.html?v=photos-20261207-1","design":"/larsson-remont/dizajnerskij-remont.html?v=photos-20261207-1","materials":"/larsson-remont/remont-s-materialami.html?v=photos-20261207-1","new-building":"/larsson-remont/remont-novostrojki.html?v=photos-20261207-1","secondary":"/larsson-remont/remont-vtorichki.html?v=photos-20261207-1","one-room":"/larsson-remont/remont-odnokomnatnoj-kvartiry.html?v=photos-20261207-1","two-room":"/larsson-remont/remont-dvuhkomnatnoj-kvartiry.html?v=photos-20261207-1","three-room":"/larsson-remont/remont-trehkomnatnoj-kvartiry.html?v=photos-20261207-1"};
  const cache = new Map([['all', grid.innerHTML]]);
  let active = 'all', pending = '', generation = 0, controller = null;

  function announce(text, error = false) {
    status.classList.toggle('is-error', error);
    status.textContent = text;
  }

  function setTabState() {
    tabs.forEach(tab => {
      const key = tab.dataset.portfolioService, selected = key === active;
      tab.classList.toggle('active', selected);
      tab.classList.toggle('is-pending', key === pending);
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    const selected = tabs.find(tab => tab.dataset.portfolioService === active);
    if (selected) grid.setAttribute('aria-labelledby', selected.id);
    grid.setAttribute('aria-busy', String(!!pending));
  }

  function updateSliders() {
    artsonInitPortfolioSliders(grid);
    requestAnimationFrame(() => {
      grid.querySelectorAll('.swiper').forEach(el => {
        if (el.offsetParent !== null && el.swiper && !el.swiper.destroyed) {
          el.swiper.update();
          if (el.swiper.lazy?.load) el.swiper.lazy.load();
        }
      });
    });
  }

  function setVisibleCount(count) {
    const cards = [...grid.children].filter(el => el.classList.contains('portfolio_item'));
    cards.forEach((card, index) => {
      const visible = index < count;
      card.hidden = !visible;
      card.style.display = visible ? 'block' : 'none';
      card.style.opacity = visible ? '1' : '0';
    });
    const canShowMore = cards.length > count;
    more.hidden = !canShowMore;
    more.style.display = canShowMore ? 'block' : 'none';
    more.setAttribute('aria-expanded', String(!canShowMore));
    updateSliders();
  }

  // Parse only the exact portfolio grid of our own static service page, not its
  // document. The inert template prevents unrelated images/iframes loading.
  function extractCards(html) {
    const marker = '<div class="btn_portfolio portfolio-container" id="service-portfolio-grid">';
    const first = html.indexOf(marker);
    if (first < 0) throw Error('Portfolio grid not found');
    const start = first + marker.length;
    const end = html.indexOf('</div><button class="btn-grey btn-more js-portfolio-btn"', start);
    if (end < 0) throw Error('Portfolio grid close not found');
    const template = document.createElement('template');
    template.innerHTML = html.slice(start, end);
    const cards = [...template.content.children];
    if (cards.length !== 6 || cards.some(card => !card.matches('.portfolio_item') || !card.querySelector('.portfolio-item[data-swiper]'))) {
      throw Error('Unexpected portfolio markup');
    }
    // Keep the same calculator modal on the main page, regardless of which
    // service's exact project cards the customer is previewing.
    template.content.querySelectorAll('a.portfolio-btn').forEach(link => {
      const button = document.createElement('button');
      button.className = link.className;
      button.classList.add('btn_forma_click');
      button.type = 'button';
      button.setAttribute('data-bs-target', '#quiz-modal');
      button.setAttribute('data-bs-toggle', 'modal');
      button.textContent = link.textContent;
      link.replaceWith(button);
    });
    return template.innerHTML;
  }

  function disposeCurrent() {
    // The linked thumbnail instances outlive their main instances only until
    // the main is destroyed. Clear both before replacing the grid children.
    for (const selector of ['.portfolio-slider-main', '.portfolio-slider-thumbs']) {
      grid.querySelectorAll(selector).forEach(el => {
        if (el.swiper && !el.swiper.destroyed) el.swiper.destroy(true, true);
      });
    }
  }

  function display(key, markup) {
    const template = document.createElement('template');
    template.innerHTML = markup;
    disposeCurrent();
    grid.replaceChildren(template.content);
    active = key;
    pending = '';
    setTabState();
    setVisibleCount(4);
    announce('');
  }

  async function select(key) {
    if (key !== 'all' && !Object.prototype.hasOwnProperty.call(pages, key)) return;
    if (key === pending) return;
    const request = ++generation;
    if (controller) controller.abort();
    controller = null;
    pending = '';
    if (key === active) {
      setTabState();
      announce('');
      return;
    }
    if (cache.has(key)) {
      display(key, cache.get(key));
      return;
    }
    pending = key;
    setTabState();
    announce('Загружаем проекты…');
    controller = typeof AbortController === 'function' ? new AbortController() : null;
    try {
      const response = await fetch(pages[key], {credentials:'same-origin', signal:controller?.signal});
      if (!response.ok) throw Error('HTTP '+response.status);
      const markup = extractCards(await response.text());
      if (request !== generation) return;
      cache.set(key, markup);
      controller = null;
      display(key, markup);
    } catch (error) {
      if (request !== generation) return;
      controller = null;
      pending = '';
      setTabState();
      announce('Не удалось загрузить проекты. Нажмите на нужный раздел ещё раз.', true);
    }
  }

  tabs.forEach((tab,index) => {
    tab.addEventListener('click', () => select(tab.dataset.portfolioService));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index+1)%tabs.length;
      else if (event.key === 'ArrowLeft') next = (index+tabs.length-1)%tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length-1;
      else return;
      event.preventDefault();
      tabs[next].focus();
      select(tabs[next].dataset.portfolioService);
    });
  });
  more.addEventListener('click', () => setVisibleCount(6));
  setTabState();
  setVisibleCount(4);
}


$(document).ready(function () {
  getUC();


  // карта
  let flagMapScript = false;
  $(".map-page-wrp").one("mouseenter", function () {
    if (!flagMapScript) {
      jQuery.getScript(
        "https://api-maps.yandex.ru/2.1/?lang=ru_RU&apikey=ae03d1dc-0527-4743-8f9b-e3c61f2a15bc",
        function () {
          doMapPageContacts("map-page", ".map-page-wrp");
        }
      );
      flagMapScript = !0;
    } else {
      doMapPageContacts("map-page", ".map-page-wrp");
    }
  });

  setupAgreementValidation();
  doMetrika();
  doAnchor();
  doHeader();
  doCalc();
  doCalcWide();
  doImg();
  doValid();
  doShowMore();
  doService();
  doRates();
  morePortfolio();
  portfolioLoadImage();
  doRev();
  artsonInitServicePortfolio();
  initExpandableBlock('.js-calcw', '.js-calcw-open');

  $(".nav-link").on("click", function () {
    $(".navbar-collapse").collapse("hide");
  });
  if ($("*").is(".master-slider")) {
    $(".master-slider").each(function (i, elem) {
      const swiper33 = new Swiper(`.js-slider-33${i}`, {
        lazy: {
          enabled: true,
          loadOnTransitionStart: true, // можно false, если важнее плавность
          loadPrevNext: true, // подгружать соседние
          loadPrevNextAmount: 1, // сколько соседних
          checkInView: true, // если слайдер может быть ниже фолда
        },
        slidesPerView: 2,
        spaceBetween: 15,
        pagination: {
          el: `.js-slider-33${i} .swiper-pagination`,
          clickable: true,
        },
        navigation: {
          nextEl: `.js-slider-33${i} ~ .swiper-button-next`,
          prevEl: `.js-slider-33${i} ~ .swiper-button-prev`,
        },
        breakpoints: {
          992: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
        },
        // on: {
        //   init: function () {
        //     lazyLoadVisible(this); // подгружаем первый / соседние
        //   },
        //   slideChange: function () {
        //     lazyLoadAll(this); // подгружаем при листании
        //   },
        // },
      });
    });
  }
  $('[data-toggle="tooltip"]').tooltip();
  waitForYm(null, function (counter, counterNum) {
    $("form").each(function () {
      var $form = $(this);
      $form.append(
        "<input type='hidden' name='ym_c' value='" + counterNum + "' />"
      );
    });
  });

  $(".calc_item .btn2").click(function () {
    $(this).button("toggle");
  });

  $(".rate_item_text .js-open").click(function () {
    $(this).hide();
    $(this).parent().find(".list_3").addClass("active");
  });

  $(".sh-mail_btn").click(function () {
    navigator.clipboard
      .writeText($(".sh-mail").text())
      .then(function () {
        console.log("Copy");
      })
      .catch(function (error) {
        console.error("Error:", error);
      });
  });
  $(".sh-tel_btn").click(function () {
    navigator.clipboard
      .writeText($(".sh-tel").text())
      .then(function () {
        console.log("Copy");
      })
      .catch(function (error) {
        console.error("Error:", error);
      });
  });

  doUtm();
});
// открыть портфолио
function morePortfolio() {
  if ($("*").is(".portfolio_slider")) {
    $(".js-porfolio-btn").on("click", function (e) {
      e.preventDefault();
      $(this).parent().parent().find(".portfolio_item").fadeIn("slow");
      $(this).fadeOut("slow");
      $(this).parent().find(".js-porfolio-hide").fadeIn("slow");
    });
  }
}
// больше текстовых отзывов
function moreTextReviews() {
  if ($("*").is("#text-review")) {
    $("#text-review__btn").on("click", function (e) {
      e.preventDefault();
      $("#text-review")
        .find(".text-review:not(:visible):lt(3)")
        .slice(0, 3)
        .css("display", "flex");
      if ($("#text-review").find(".text-review:not(:visible)").length == 0) {
        $(this).fadeOut("slow");
      }
    });
  }
}
//блок видеоотзывов
function moreVideoRev() {
  const panel = ".video-review__container-0";
  $(".video-review__container-0 ~ .btn-more").on("click", function (e) {
    e.preventDefault();
    videoWork(panel, this);
    loadTabImages($("#pills-21"));
  });

  const panel1 = ".video-review__container-1";
  $(".video-review__container-1 ~ .btn-more").on("click", function (e) {
    e.preventDefault();
    videoWork(panel1, this);
    loadTabImages($("#pills-21"));
  });

  const panel2 = ".video-review__container-2";
  $(".video-review__container-2 ~ .btn-more").on("click", function (e) {
    e.preventDefault();
    videoWork(panel2, this);
  });

  function videoWork(pan, btn) {
    $(pan).find(".video-review:not(:visible):lt(3)").slice(0, 3).show();
    if ($(pan).find(".video-review:not(:visible)").length == 0) {
      $(btn).fadeOut("slow");
    }
  }
  if($(window).width() <= 768) {
    loadTabImages($("#pills-21"));
  }
}
function doRev() {
  loadTabImages($("#pills-21"), 3);
  moreVideoRev();
  moreTextReviews();
}
function doMapPageContacts(map_id, parent) {
  ymaps.ready(init);
  var arrParametr = [];
  console.log(map_id, parent);
  $(parent)
    .find(".map-list .itm")
    .each(function (index) {
      var s = jQuery(this).find("input[name=m1]").val(),
        d = jQuery(this).find("input[name=m2]").val(),
        h = jQuery(this).find(".head").text(),
        b = jQuery(this).find(".nm").text(),
        p = jQuery(this).find(".pin").text();
      arrParametr[index] = [[s, d], h, b, p];
    });
  function init() {
    var i;
    var place;
    var pointer = arrParametr;
    console.log("pointer", pointer);
    var myMap = new ymaps.Map(map_id, {
      center: [55.746481, 37.682619],
      zoom: 16,
    });
    for (i = 0; i < pointer.length; ++i) {
      place = new ymaps.Placemark(
        pointer[i][0],
        {
          hintContent: pointer[i][1],
          balloonContentHeader: pointer[i][1],
          balloonContentBody: pointer[i][2],
        },
        {
          iconLayout: "default#image",
          iconImageHref: "/ver_3.1/img/icon-map.svg",
          iconImageSize: [34, 41],
          iconImageOffset: [-5, -38],
          hideIconOnBalloonOpen: !1,
        }
      );
      myMap.geoObjects.add(place);
    }
  }
}
function setupAgreementValidation() {
  // Находим все чекбоксы согласия
  const checkboxes = document.querySelectorAll(
    'input[type="checkbox"][data-agree]'
  );

  // Функция для обновления состояния связанных кнопок
  function updateRelatedButtons(checkbox) {
    const agreeValue = checkbox.getAttribute("data-agree");
    const relatedButtons = document.querySelectorAll(
      `button[data-agree="${agreeValue}"], input[type="submit"][data-agree="${agreeValue}"]`
    );

    relatedButtons.forEach((button) => {
      button.disabled = !checkbox.checked;
    });
  }

  // Назначаем обработчики событий на чекбоксы
  checkboxes.forEach((checkbox) => {
    // Обновляем состояние при загрузке
    updateRelatedButtons(checkbox);

    // Обновляем при изменении
    checkbox.addEventListener("change", function () {
      updateRelatedButtons(this);
    });
  });
}
//загружаем изобаражения в табе. Если не пераем второй аргумент то загружаются все фото
function loadTabImages($tabPane, limit) {
  const $images = $tabPane.find("img[data-src]");

  // Если limit не передан или limit <= 0 — грузим все
  const count = typeof limit === "number" && limit > 0 ? limit : $images.length;

  $images.slice(0, count).each(function () {
    const $img = $(this);
    const src = $img.attr("data-src");

    if (src) {
      $img.attr("src", src).removeAttr("data-src");
    }
  });
}
function portfolioLoadImage() {
  // Функция подгрузки изображений внутри таба

  // При первой загрузке — загружаем картинки в активном табе
  // const $activeTab = $(".tab-pane.active.show");
  // if ($activeTab.length) {
  //   loadTabImages($activeTab);
  // }

  // При переключении вкладок (Bootstrap событие)
  $(
    '.port_nav button[data-bs-toggle="pill"], .portfolio-nav button[data-bs-toggle="pill"]'
  ).on("shown.bs.tab", function (e) {
    const targetSelector = $(e.target).attr("data-bs-target"); // например "#tab-2"
    const $targetTab = $(targetSelector);

    // Проверяем, не загружены ли уже картинки
    if (!$targetTab.data("loaded")) {
      loadTabImages($targetTab);
      $targetTab.data("loaded", true); // чтобы не грузить повторно
    }
  });
}
// активный + соседние (можно оставить только activeIndex, если хочешь ещё жёстче экономить)
function lazyLoadVisible(swiper) {
  const idxs = [
    swiper.activeIndex,
    swiper.activeIndex + 1,
    swiper.activeIndex - 1,
  ];
  console.log("idxs", idxs);
  idxs.forEach((i) => {
    const slide = swiper.slides[i];
    if (!slide) return;

    slide.querySelectorAll("img[data-src]").forEach((img) => {
      if (!img.dataset.loaded) {
        img.src = img.dataset.src;
        img.dataset.loaded = "true";
      }
    });
  });
}
function lazyLoadAll(swiper) {
  swiper.slides.forEach((slide) => {
    slide.querySelectorAll("img[data-src]").forEach((img) => {
      if (!img.dataset.loaded) {
        img.src = img.dataset.src;
        img.dataset.loaded = "true";
      }
    });
  });
}
function getUC() {
  // валидация значения
  function isValidPhone(phone) {
    const phoneRegex =
      /^(\+7|8)?[\s-]?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2,3}$/;
    return phoneRegex.test(phone.replace(/\s/g, "").replace(/[-()]/g, ""));
  }

  // установка куки
  function setCookie(name, value, seconds) {
    const date = new Date();
    date.setTime(date.getTime() + seconds * 1000);
    document.cookie = `${name}=${value}; expires=${date.toUTCString()}; path=/`;
  }

  // получение куки
  function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(";");
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) === " ") c = c.substring(1, c.length);
      if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
  }

  // отправка данных через AJAX
  function sendPhoneEmail(phone) {
    // Создаем объект FormData
    const formData = new FormData();
    formData.append("phone", phone);
    formData.append("type_brand", typeBrand);
    formData.append("type_account", typeAccount);
    formData.append("type_services", typeServices);
    formData.append("type", "automatic_phone_capture");

    // UTM-метки
    const utmParams = [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_content",
      "utm_term",
    ];
    utmParams.forEach((param) => {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.has(param)) {
        formData.append(param, urlParams.get(param));
      }
    });

    // Отправляем AJAX запрос
    fetch("send-not-thanks.php", {
      method: "POST",
      body: formData,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Ошибка отправки");
        }
        return response.text();
      })
      .then((data) => {
        console.log("Данные успешно отправлены:", data);

        // Чистим куки после успешной отправки
        document.cookie =
          "lr_uc=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      })
      .catch((error) => {
        console.error("Ошибка при отправке данных:", error);

        // В случае ошибки можно попробовать отправить старым способом
        // или просто очистить куки
        document.cookie =
          "lr_uc=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      });
  }

  let phoneTimer = null;

  // таймер
  function startPhoneTimer(phone) {
    // Очищаем предыдущий таймер
    if (phoneTimer) {
      clearTimeout(phoneTimer);
    }

    // Устанавливаем новый таймер на 90 секунд
    phoneTimer = setTimeout(() => {
      if (getCookie("lr_uc") === phone) {
        sendPhoneEmail(phone);
      }
    }, 90000); // 90 секунд
  }

  // ввод данных
  function handlePhoneInput(event) {
    const phone = event.target.value.replace(/\s/g, "").replace(/[-()]/g, "");

    if (isValidPhone(phone)) {
      setCookie("lr_uc", phone, 1800);
      startPhoneTimer(phone);
    }
  }

  // если отправил форму таймер и куки
  function handleFormSubmit(event) {
    if (phoneTimer) {
      clearTimeout(phoneTimer);
    }
    document.cookie = "lr_uc=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  }

  // если уходит
  function handleBeforeUnload(event) {
    const savedPhone = getCookie("lr_uc");

    if (savedPhone && !event.defaultPrevented) {
      const formData = new FormData();
      formData.append("phone", savedPhone);
      formData.append("type", "automatic_phone_capture");

      const utmParams = [
        "utm_source",
        "utm_medium",
        "utm_campaign",
        "utm_content",
        "utm_term",
      ];
      utmParams.forEach((param) => {
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.has(param)) {
          formData.append(param, urlParams.get(param));
        }
      });

      if (navigator.sendBeacon) {
        navigator.sendBeacon("send-not-thanks.php", formData);
      } else {
        sendPhoneEmail(savedPhone);
      }

      document.cookie =
        "lr_uc=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    }
  }

  function init() {
    const phoneInputs = document.querySelectorAll('input[type="tel"]:not(.not-catch-tel)');

    phoneInputs.forEach((input) => {
      input.addEventListener("input", handlePhoneInput);
      input.addEventListener("blur", handlePhoneInput);
    });

    const forms = document.querySelectorAll("form");
    forms.forEach((form) => {
      form.addEventListener("submit", handleFormSubmit);
    });

    // уход со страницы
    window.addEventListener("beforeunload", handleBeforeUnload);

    // переключение вкладок
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") {
        const savedPhone = getCookie("lr_uc");
        if (savedPhone) {
          sendPhoneEmail(savedPhone);
        }
      }
    });
  }

  init();
}
function initPortfolioFilter() {
  const portfolioItems = document.querySelectorAll('.portfolio_item');
  const navButtons = document.querySelectorAll('.port_nav .nav-lk');
  const showMoreBtn = document.querySelector('.js-portfolio-btn');
  
  let activeRoomFilter = 'all';
  let activeTagFilter = null;
  let isAllProjectsVisible = false;
  
  function checkTagsMatch(item) {
    if (!activeTagFilter) return true;
    
    const itemTags = item.querySelectorAll('.portfolio-tags li');
    for (const tag of itemTags) {
      if (tag.textContent.trim() === activeTagFilter.textContent.trim()) {
        return true;
      }
    }
    return false;
  }
  
  function filterPortfolio() {
    const visibleItems = [];
    
    portfolioItems.forEach(item => {
      const roomType = item.getAttribute('data-room');
      const shouldShowByRoom = activeRoomFilter === 'all' || roomType === activeRoomFilter;
      const shouldShowByTag = checkTagsMatch(item);
      
      if (shouldShowByRoom && shouldShowByTag) {
        visibleItems.push(item);
      }
    });

    if (!isAllProjectsVisible) {
      isAllProjectsVisible = false;
    }
    
    // Определяем сколько элементов показывать
    const itemsToShow = isAllProjectsVisible ? visibleItems : visibleItems.slice(0, 4);
    
    portfolioItems.forEach(item => {
      const shouldShow = itemsToShow.includes(item);
      item.style.display = shouldShow ? 'block' : 'none';
      item.style.opacity = shouldShow ? '1' : '0';
      item.style.transition = 'opacity 0.3s ease';
    });
    
    updateShowMoreButton(visibleItems.length);
  }

  function updateShowMoreButton(visibleCount) {
    if (!showMoreBtn) return;
    
    if (visibleCount <= 4) {
      showMoreBtn.style.display = 'none';
    } else {
      showMoreBtn.style.display = 'block';
    }
  }
  
  function toggleAllProjects() {
    isAllProjectsVisible = !isAllProjectsVisible;
    filterPortfolio();
    showMoreBtn.style.display = 'none';
  }

  navButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      
      navButtons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');
      
      activeRoomFilter = this.id === 'all' ? 'all' : this.id;
      isAllProjectsVisible = false; // Сброс при смене фильтра
      
      filterPortfolio();
    });
  });

  if (showMoreBtn) {
    showMoreBtn.addEventListener('click', toggleAllProjects);
  }

  filterPortfolio();
}
function initExpandableBlock(blockSelector, buttonSelector) {
    const $block = $(blockSelector);
    const $button = $(buttonSelector);

    if (!$block.length || !$button.length) {
        console.warn('Элементы не найдены:', { blockSelector, buttonSelector });
        return;
    }
    
    $button.on('click', function() {
        toggleExpandableBlock($block, $button);
    });
}
function toggleExpandableBlock($block, $button) {
    const isExpanded = $block.hasClass('expanded');
    
    if (isExpanded) {
        collapseBlock($block, $button);
    } else {
        expandBlock($block, $button);
    }
}
function collapseBlock($block, $button) {
    $block.removeClass('expanded');
    $button.removeClass('expanded');
    $button.text('Открыть доп.опции');
}
function expandBlock($block, $button) {
    $block.addClass('expanded');
    $button.addClass('expanded');
    $button.text('Скрыть');
}
function doMetrika() {
  const celi = [
    {
      selector: "FormCalculator1Click",
      state: false,
    },
    {
      selector: "ButtonCalculator1Click",
      state: false,
    },
    {
      selector: "ButtonCalculator1Click_Telephone",
      state: false,
    },
    {
      selector: "ButtonCalculator1Click_Whatsapp",
      state: false,
    },
    {
      selector: "FormCalculator2Click",
      state: false,
    },
    {
      selector: "FormCalculator",
      state: false,
    },
    {
      selector: "ButtonCalculator2Click",
      state: false,
    },
    {
      selector: "btn_forma_click",
      state: false,
    },
  ];

  celi.forEach((elem) => {
    callMetrik(elem.selector, elem.state);
  });

  function callMetrik(selectorClass, state) {
    document.body.addEventListener('click', (e) => {
      const button = e.target.closest(`.${selectorClass}`);
      if (button && !state) {
        ym(109723732, "reachGoal", selectorClass);
        state = true;
      }
    });
  }

  const ploshad = [
    {
      selector: "FormCalculator1Click_Ploschad",
      state: false,
    },
    {
      selector: "form_calculator2_ploschad_click",
      state: false,
    },
  ];
  const ploshad_unique =  {
    selector: "FormPloshad",
    state: false,
  }

  ploshad.forEach((elem) => {
    callMetrikPloshad(elem.selector, elem.state);
  });

  function callMetrikPloshad(selectorClass, state) {
      const input = document.querySelector(`.${selectorClass} .ym-ploshad`);

      if (!input) return;

      let goalSent = state; // используем локальную переменную, чтобы избежать проблем с передачей по значению
      let isInitMutation = false;

      const observer = new MutationObserver((mutations) => {
          mutations.forEach((mutation) => {
              if (isInitMutation && (mutation.type === 'characterData' || mutation.type === 'childList') && !goalSent) {
                  ym(109723732, "reachGoal", selectorClass);
                  goalSent = true;
                  if(!ploshad_unique.state) {
                    ym(109723732, "reachGoal", ploshad_unique.selector);
                    ploshad_unique.state = true;
                  }
                  observer.disconnect();
              }
              isInitMutation = true;
          });
      });

      observer.observe(input, {
          childList: true,
          subtree: true,
          characterData: true
      });
  }
}
