let analiticStep1 = false,
  analiticStep2 = false,
  analiticStep3 = false,
  analiticStep4 = false,
  analiticStep5 = false,
  analiticStep6 = false,
  analiticStep7 = false,
  analiticStep8 = false,
  analiticStep9 = false,
  analiticStep10 = false,
  analiticStep11 = false,
  analiticStepLast = false;
let counterN = 0;
$(document).ready(function () {
  waitForYm(null, function (counter, counterNum) {
    counterN = counterNum;
    $("form").each(function () {
      var $form = $(this);
      $form.append(
        "<input type='hidden' name='ym_c' value='" + counterNum + "' />"
      );
    });
  });

  addHints();
  doStatic();

  filteringTypeRem();
  if ($("#quiz-modal").length) {
    doModal();
  }

  logicByDostyp();

  doSendAnalitics(); //нужно было до настройки триггеров в гтм

  $(document).on("click", ".disable-btn-wrp.disable-on", function (event) {
    $(this).parents(".quiz-navbar__buttons").find(".tooltip-btn").show();
    setTimeout(() => {
      $(this).parents(".quiz-navbar__buttons").find(".tooltip-btn").hide();
    }, 1000);
  });

  $(".quiz-modal-diz .form-quiz-modal").each(function () {
    $(this).on("submit", function (event) {
        let $form = $(this);

    // Проверяем, прошла ли форма валидацию
    if ($form.valid()) {
      console.log('hq_r_form_send');
      ym(109723732, "reachGoal", "hq_r_form_send");
      if ($("#modal-step8").hasClass("hq_r_form_view_celevoy")) {
        console.log('hq_r_form_send_celevoy');
        ym(109723732, "reachGoal", "hq_r_form_send_celevoy");
      } else if ($("#modal-step8").hasClass("hq_r_form_view_sredniuy")) {
        console.log('hq_r_form_send_sredniy');
        ym(109723732, "reachGoal", "hq_r_form_send_sredniy");
      } else if ($("#modal-step8").hasClass("hq_r_form_view_necelevoy")) {
        console.log('hq_r_form_send_necelevoy');
        ym(109723732, "reachGoal", "hq_r_form_send_necelevoy");
      }
    }
    });
  });

  $(".quiz-full-static .form-quiz").each(function () {
    $(this).on("submit", function (event) {
        let $form = $(this);

    // Проверяем, прошла ли форма валидацию
    if ($form.valid()) {
      console.log('hq_r_form_send');
      ym(109723732, "reachGoal", "hq_r_form_send");
      if ($("#step8").hasClass("hq_r_form_view_celevoy")) {
        console.log('hq_r_form_view_celevoy');
        ym(109723732, "reachGoal", "hq_r_form_send_celevoy");
      } else if ($("#step8").hasClass("hq_r_form_view_sredniuy")) {
        console.log('hq_r_form_send_sredniy');
        ym(109723732, "reachGoal", "hq_r_form_send_sredniy");
      } else if ($("#step8").hasClass("hq_r_form_view_necelevoy")) {
        console.log('hq_r_form_send_necelevoy');
        ym(109723732, "reachGoal", "hq_r_form_send_necelevoy");
      }
    }
    });
  });
});
function doResult(parentId) {
  let result = "";
  $(`${parentId}`)
    .find(".question-wrapper_variants.answer")
    .each(function () {
      var res_s = "";
      if ($(this).find("input[type=radio]").length) {
        res_s = $(this)
          .find("input[type=radio]:checked ~ .control-label")
          .find(".answer__title")
          .text()
          .replace(/\s+/g, " ")
          .trim();
      } else if ($(this).find("input[type=checkbox]").length) {
        res_s =
          "\n " +
          $(this)
            .find("input[type=checkbox]:checked ~ .control-label")
            .find(".answer__title")
            .map(function () {
              return `- ${$(this).text().replace(/\s+/g, " ").trim()}`;
            })
            .get()
            .join(",\n ");
      } else {
        res_s = $(this)
          .find("input[type=text].input-variant")
          .val()
          .replace(/\s+/g, " ")
          .trim();
      }
      let dataTitle = $(this)
        .find(".title.quiz__question-title .is-block")
        .attr("data-title");
      let clearRes = res_s;
      if (dataTitle) {
        let formatTitle = dataTitle.replace(/\s+/g, " ").trim();
        result += formatTitle + ": " + clearRes + ";\n ";
      } else {
        let formatTitle1 = $(this)
          .find(".title.quiz__question-title .is-block")
          .text()
          .replace(/\s+/g, " ")
          .trim();
        result += formatTitle1 + ": " + clearRes + ";\n ";
      }
    });

  $(".form-quiz").find(".calcResult").val(result);
}
function validLeadDiz() {
  let statusForm2 = undefined;
  // nc
  const ne_object = $("#radio64").prop("checked");
  const ne_ploshad = $("#radio31").prop("checked");
  const ne_dostup = $("#radio23").prop("checked");
  const ne_geo = $("#radio73").prop("checked") || $("#radio74").prop("checked");

  // -cl 
  const object = $("#radio62").prop("checked") || $("#radio63").prop("checked");
  const ploshad = $("#radio32").prop("checked") || $("#radio34").prop("checked") || $("#radio35").prop("checked") || $("#radio37").prop("checked");
  const dostup = $("#radio21").prop("checked");
  const remont = $("#radio13").prop("checked") || $("#radio14").prop("checked") || ($("#radio11").prop("checked") && $("#radio63").prop("checked"));
  const geo = $("#radio71").prop("checked") || $("#radio72").prop("checked");

  setTimeout(() => {
    if (ne_object || ne_ploshad || ne_dostup || ne_geo) {
      $(".quiz-container-diz .form-quiz").each(function () {
        $(this).attr("action", "action_quiz_n.php");
      });
      $("#step8").each(function () {
        $(this).removeClass("hq_r_form_view_celevoy");
        $(this).removeClass("hq_r_form_view_sredniuy");
      });
      $("#step8").each(function () {
        $(this).addClass("hq_r_form_view_necelevoy");
      });
    } else if (object && ploshad && dostup && remont && geo) {
      $(".quiz-container-diz .form-quiz").each(function () {
        $(this).attr("action", "action_quiz_c.php");
      });
      $("#step8").each(function () {
        $(this).removeClass("hq_r_form_view_sredniuy");
        $(this).removeClass("hq_r_form_view_necelevoy");
      });
      $("#step8").each(function () {
        $(this).addClass("hq_r_form_view_celevoy");
      });
    } else {
        $(".quiz-container-diz .form-quiz").each(function () {
          $(this).attr("action", "action_quiz_s.php");
        });
        $("#step8").each(function () {
          $(this).removeClass("hq_r_form_view_celevoy");
          $(this).removeClass("hq_r_form_view_necelevoy");
        });
        $("#step8").each(function () {
          $(this).addClass("hq_r_form_view_sredniuy");
        });
    }
  }, 300);
}
function validLeadDizModal() {
  let statusForm3 = false;
 
  // nc
  const ne_object = $("#modal-radio33").prop("checked");
  const ne_ploshad = $("#modal-radio21").prop("checked");
  const ne_dostup = $("#modal-radio63").prop("checked");
  const ne_geo = $("#modal-radio83").prop("checked") || $("#modal-radio84").prop("checked");

  // -cl 
  const object = $("#modal-radio31").prop("checked") || $("#modal-radio32").prop("checked");
  const ploshad = $("#modal-radio24").prop("checked") || $("#modal-radio25").prop("checked") || $("#modal-radio22").prop("checked") || $("#modal-radio27").prop("checked");
  const dostup = $("#modal-radio61").prop("checked");
  const remont = $("#modal-radio13").prop("checked") || $("#modal-radio14").prop("checked") || ($("#modal-radio11").prop("checked") && $("#modal-radio32").prop("checked")); 
  const geo = $("#modal-radio81").prop("checked") || $("#modal-radio82").prop("checked");

  if (ne_object || ne_ploshad || ne_dostup || ne_geo) {
    $(".quiz-modal-diz .form-quiz").each(function () {
      $(this).attr("action", "action_quiz_n.php");
    });
    $("#modal-step8").each(function () {
      $(this).removeClass("hq_r_form_view_celevoy");
      $(this).removeClass("hq_r_form_view_sredniuy");
    });
    $("#modal-step8").each(function () {
      $("#modal-step8").addClass("hq_r_form_view_necelevoy");
    });
  } else if (object && ploshad && dostup && remont && geo) {
    $(".quiz-modal-diz .form-quiz").each(function () {
      $(this).attr("action", "action_quiz_c.php");
    });
    $("#modal-step8").each(function () {
      $("#modal-step8").removeClass("hq_r_form_view_necelevoy");
      $("#modal-step8").removeClass("hq_r_form_view_sredniuy");
    });
    $("#modal-step8").each(function () {
      $("#modal-step8").addClass("hq_r_form_view_celevoy");
    });
  } else {
    $(".quiz-modal-diz .form-quiz").each(function () {
      $(this).attr("action", "action_quiz_s.php");
    });
    $("#modal-step8").each(function () {
      $("#modal-step8").removeClass("hq_r_form_view_celevoy");
      $("#modal-step8").removeClass("hq_r_form_view_necelevoy");
    });
    $("#modal-step8").each(function () {
      $("#modal-step8").addClass("hq_r_form_view_sredniuy");
    });
  }
}
function filteringTypeRem() {
  $(document).on(
    "click",
    ".tip_pomesheniya_novostroika, .tip_pomesheniya_novostroika *",
    function () {
      $(".vr2").each(function () {
        $(this).hide();
      });
      $(".vr1").each(function () {
        $(this).show();
      });

      $("#step3 #question-remont2-title").text(
        "Уже получили ключи от застройцика?"
      );
      $("#modal-step3 #modal-question-remont2-title").text(
        "Уже получили ключи от застройцика?"
      );
    }
  );

  $(document).on(
    "click",
    ".tip_pomesheniya_vtorichka, .tip_pomesheniya_vtorichka *",
    function () {
      $(".vr1").each(function () {
        $(this).hide();
      });
      $(".vr2").each(function () {
        $(this).show();
      });
      $("#step3 #question-remont2-title").text("У вас есть доступ к квартире?");
      $("#modal-step3 #modal-question-remont2-title").text(
        "У вас есть доступ к квартире?"
      );
    }
  );
  $(document).on(
    "click",
    ".tip_pomesheniya_vtorichka, .tip_pomesheniya_vtorichka *",
    function () {
      $(".vr1").each(function () {
        $(this).hide();
      });
      $(".vr2").each(function () {
        $(this).show();
      });
      $("#step3 #question-remont2-title").text("У вас есть доступ к квартире?");
      $("#modal-step3 #modal-question-remont2-title").text(
        "У вас есть доступ к квартире?"
      );
    }
  );
}
function doStatic() {
  let currentStep = 1;
  let nextStep = 2;
  let prevStep = 0;
  const maxSteps = $(".question-wrapper_variants.answer").length;

  $(".info_current").on("change", function () {
    if (currentStep == maxSteps) {
      $(".discount.quiz__discount").hide();
    }
  });

  const containerQuestions = document.querySelectorAll(".question");
  const prevButtons = $(".prev");

  let isClickHandled = false;
  $(".quiz-full-dz").on("click", ".group-radio label", function (event) {
    event.stopPropagation(); // Предотвращение всплытия

    if (isClickHandled) return;
    isClickHandled = true;
    let nextQuestion = $(this)
      .parents(".answer-variants__variant")
      .attr("data-next");
    const currentQuestion = $(this).parents(".answer").attr("data-question");
    const idQuestion = $(this).parents(".answer").attr("id");

    if (idQuestion == "step7") {
      setTimeout(() => {
        if ($(this).find("input[type=radio]").is(":checked")) {
          $(".quiz-container-diz .quiz__questions").addClass("last-step");
          $(".quiz-container-diz .quiz__sidebar").addClass("last-step");
          if ($(window).width() > 1100) {
            $(".quiz-full-dz .form-send-wrp.form-send-wrp-desc").show();
          } else {
            $(".quiz-full-dz .form-send-wrp.form-send-wrp-mobile").show();
          }

          if ($(".quiz-full-dz").length) {
            validLeadDiz();
          }

          doResult(".quiz-full-static");

          if (analiticStep7 == false) {
            ym(109723732, "reachGoal", "hq_r_quiz-step7");
            analiticStep7 = true;
          }

          setTimeout(() => {
            ym(109723732, "reachGoal", "hq_r_form_view");
            if ($("#step8").hasClass("hq_r_form_view_celevoy")) {
              if (analiticStepLast == false) {
                ym(109723732, "reachGoal", "hq_r_form_view_celevoy");
                analiticStepLast = true;
              }
            } else if ($("#step8").hasClass("hq_r_form_view_sredniuy")) {
              if (analiticStepLast == false) {
                ym(109723732, "reachGoal", "hq_r_form_view_sredniuy");
                analiticStepLast = true;
              }
            } else if ($("#step8").hasClass("hq_r_form_view_necelevoy")) {
              if (analiticStepLast == false) {
                ym(109723732, "reachGoal", "hq_r_form_view_necelevoy");
                analiticStepLast = true;
              }
            }
          }, 1000);
        }
      }, 200);
    } else {
      $(".assistant.quiz__assistant").show(); //show asistent
    }
    if (nextQuestion != "") {
      let nowStep = $(this)
        .parents(".question-wrapper_variants")
        .attr("data-question");

      nextQuestion = Number(nowStep) + 1;
      $(document)
        .find(`[data-question="${currentQuestion}"]`)
        .css({ display: "none" });
      $(`[data-question="${nextQuestion}"]`).css({
        display: "block",
      });

      currentStep = nextQuestion;

      $(this).parents(".quiz").find(".info_current").text(currentStep);

      $(`[data-tooltip="${currentStep - 1}"]`).css({
        display: "none",
      });
      $(`[data-tooltip="${currentStep}"]`).css({
        display: "block",
      });

      $(this)
        .parents(".column1")
        .find(".quiz-navbar__button_next")
        .attr("data-btnnext", nextQuestion);
      $(prevButtons).attr("data-btnprev", nextQuestion - 2);
    }

    if (analiticStep1 == false && currentStep == 2) {
      ym(109723732, "reachGoal", `hq_r_quiz-step1`);
      analiticStep1 = true;
    }
    if (analiticStep2 == false && currentStep == 3) {
      ym(109723732, "reachGoal", `hq_r_quiz-step2`);
      analiticStep2 = true;
    }
    if (analiticStep3 == false && currentStep == 4) {
      ym(109723732, "reachGoal", `hq_r_quiz-step3`);
      analiticStep3 = true;
    }
    if (analiticStep4 == false && currentStep == 5) {
      ym(109723732, "reachGoal", `hq_r_quiz-step4`);
      analiticStep4 = true;
    }
    if (analiticStep5 == false && currentStep == 6) {
      ym(109723732, "reachGoal", `hq_r_quiz-step5`);
      analiticStep5 = true;
    }
    if (analiticStep6 == false && currentStep == 7) {
      ym(109723732, "reachGoal", `hq_r_quiz-step6`);
      analiticStep6 = true;
    }
    // if (analiticStep7 == false && currentStep == 8) {
    //   ym(109723732, "reachGoal", `hq_r_quiz-step7`);
    //   analiticStep7 = true;
    // }

    setTimeout(() => (isClickHandled = false), 100); // Сброс через короткий таймаут
  });

  $(document).on(
    "click",
    ".quiz-container-diz #step7 .answer-variants__variant label",
    function () {
      if ($(this).find("input[type=radio]").is(":checked")) {
        $(".quiz-container-diz .quiz__questions").addClass("last-step");
        $(".quiz-container-diz .quiz__sidebar").addClass("last-step");
        if ($(window).width() > 1100) {
          $(".quiz-full-dz .form-send-wrp.form-send-wrp-desc").show();
        } else {
          $(".quiz-full-dz .form-send-wrp.form-send-wrp-mobile").show();
        }

        if ($(".quiz-full-dz").length) {
          validLeadDiz();
        }

        doResult(".quiz-full-static");

        if (analiticStep7 == false) {
          ym(109723732, "reachGoal", "hq_r_quiz-step7");
          analiticStep7 = true;
        }
        setTimeout(() => {
          ym(109723732, "reachGoal", "hq_r_form_view");
          if ($("#step8").hasClass("hq_r_form_view_celevoy")) {
            if (analiticStepLast == false) {
              ym(109723732, "reachGoal", "hq_r_form_view_celevoy");
              analiticStepLast = true;
            }
          } else if ($("#step8").hasClass("hq_r_form_view_sredniuy")) {
            if (analiticStepLast == false) {
              ym(109723732, "reachGoal", "hq_r_form_view_sredniuy");
              analiticStepLast = true;
            }
          } else if ($("#step8").hasClass("hq_r_form_view_necelevoy")) {
            if (analiticStepLast == false) {
              ym(109723732, "reachGoal", "hq_r_form_view_necelevoy");
              analiticStepLast = true;
            }
          }
        }, 1000);
      }
    }
  );

  $(".quiz-navbar__button_next").on("click", function () {
    const nextQuestion = $(this).attr("data-btnnext");
    const currentQuestion = $(this).attr("data-current");

    if (currentStep < maxSteps) {
      currentStep = Number(currentStep) + 1;
    } else if (currentStep == maxSteps) {
      currentStep = maxSteps;
    }

    $(this)
      .parents(".quiz-navbar__buttons")
      .find(".info_current")
      .text(currentStep);
    let current = $(".info .info_current").text();

    if (nextQuestion === "results") {
    } else {
      $(`[data-question="${currentStep - 1}"]`).css({ display: "none" });
      $(`[data-question="${currentStep}"]`).css({ display: "block" });
      $(`[data-tooltip="${currentStep - 1}"]`).css({ display: "none" });
      $(`[data-tooltip="${currentStep}"]`).css({ display: "block" });
    }
    if (current == maxSteps) {
      $(".quiz__navbar").hide();
      $(this).addClass("last-btn");
    } else if (current == maxSteps - 1) {
    } else if (current == maxSteps) {
    } else {
      $(".quiz__questions").removeClass("last-step");
    }
  });

  $(".quiz-navbar__button_prev").on("click", function () {
    const prevQuestion = $(this).attr("data-btnprev");
    const currentQuestion = $(this).attr("data-current");
    if (currentStep > 1) {
      currentStep = Number(currentStep) - 1;
    } else if (currentStep <= 1) {
      currentStep = 1;
    }

    $(this)
      .parents(".quiz-navbar__buttons")
      .find(".info_current")
      .text(currentStep);
    let current = $(".info .info_current").text();

    if (current == maxSteps) {
      $(".quiz__navbar").hide();
    } else if (current == maxSteps - 2) {
    } else if (current == maxSteps - 1) {
    } else {
      $(".quiz__questions").removeClass("last-step");
    }

    $(`[data-question="${currentStep + 1}"]`).css({ display: "none" });
    $(`[data-question="${currentStep}"]`).css({ display: "block" });
    $(`[data-tooltip="${currentStep + 1}"]`).css({ display: "none" });
    $(`[data-tooltip="${currentStep}"]`).css({ display: "block" });
  });

  for (let i = 0, len = containerQuestions.length; i < len; i++) {
    containerQuestions[i].addEventListener("click", () => {
      $('input[type="radio"]').on("change", function () {
        $(".answer-variants__variant").removeClass("selected");
        if ($(this).is(":checked")) {
          $(this).closest(".answer-variants__variant").addClass("selected");
        }
      });
    });
  }

  $('input[type="checkbox"]').on("change", function () {
    if ($(this).is(":checked")) {
      $(this).closest(".answer-variants__variant").addClass("selected");
    } else {
      $(".answer-variants__variant").removeClass("selected");
    }
  });

  $(document).on("click", ".last-btn", function () {
    $(".quiz__questions").addClass("last-step");
    $(".quiz__sidebar").addClass("last-step");
  });
  selectContactType(".quiz-full-static");

  for (let i = 0, len = containerQuestions.length; i < len; i++) {
    containerQuestions[i].addEventListener("click", () => {
      $(".b-radio, .b-radio input, .b-radio .check").on("click", function () {
        $(this)
          .parents(".question-wrapper_variants")
          .find(".quiz-navbar__button_next")
          .prop("disabled", false);

        let hasCheckedInput = false;

        $(this)
          .parents(".answer-variants__group")
          .find(".answer-variants__variant")
          .each(function () {
            if ($(this).find("input").is(":checked")) {
              hasCheckedInput = true;
              return false; // Прерываем цикл, если нашли выбранный input
            }
          });

        if (hasCheckedInput) {
          $(this)
            .parents(".question-wrapper_variants")
            .find(".disable-btn-wrp")
            .removeClass("disable-on");
            console.log($(this).parents(".question-wrapper_variants").find(".disable-btn-wrp") + '- true')
          $(this)
            .parents(".question-wrapper_variants")
            .find(".quiz-navbar__button_next")
            .removeClass("disable-btn");
        } else {
          $(this)
            .parents(".question-wrapper_variants")
            .find(".disable-btn-wrp:not(.disable-none-important)")
            .addClass("disable-on");
          console.log($(this).parents(".question-wrapper_variants").find(".disable-btn-wrp") + '- false')
          $(this)
            .parents(".question-wrapper_variants")
            .find(
              ".disable-btn-wrp:not(.disable-none-important) .quiz-navbar__button_next"
            )
            .addClass("disable-btn");
        }
      });
    });
  }
}
function doModal() {
  const maxSteps = $(
    ".quiz__questions-modal .question-wrapper_variants.answer"
  ).length;
  let currentStepModal = 1;
  const containerQuestions = document.querySelectorAll(".question-modal");

  let isClickHandledModal = false;
  $(".quiz-modal-diz").on("click", ".group-radio-modal label", function () {
    if (isClickHandledModal) return;
    isClickHandledModal = true;
    let nextQuestion = $(this)
      .parents(".answer-variants__variant")
      .attr("data-next");

    let currentQuestion = $(this)
      .parents(".answer")
      .attr("data-question-modal");

    nextQuestion = Number(currentQuestion) + 1;
    currentStepModal = nextQuestion;
    const idQuestionModal = $(this).parents(".answer").attr("id");

    if (idQuestionModal == "modal-step7") {

    } else {
      $(".assistant.quiz__assistant").show(); //show asistent
    }

    if (currentQuestion != "") {
      $(document)
        .find(`[data-question-modal="${currentStepModal - 1}"]`)
        .css({ display: "none" });

      $(`[data-question-modal="${currentStepModal}"]`).css({
        display: "block",
      });

      $(`[data-tooltip-modal="${currentStepModal - 1}"]`).css({
        display: "none",
      });
      $(`[data-tooltip-modal="${currentStepModal}"]`).css({
        display: "block",
      });
    }

    $(".b-radio-modal").on("click", function () {
      $(this)
        .parents(".question-wrapper_variants")
        .find(".quiz-navbar__button_next-modal")
        .prop("disabled", false);
      $(this)
        .parents(".question-wrapper_variants")
        .find(".disable-btn-wrp")
        .removeClass("disable-on");
    });

    setTimeout(() => (isClickHandledModal = false), 100); // Сброс через короткий таймаут

    if (analiticStep1 == false && currentStepModal == 2) {
      ym(109723732, "reachGoal", `hq_r_quiz-step1`);
      analiticStep1 = true;
    }
    if (analiticStep2 == false && currentStepModal == 3) {
      ym(109723732, "reachGoal", `hq_r_quiz-step2`);
      analiticStep2 = true;
    }
    if (analiticStep3 == false && currentStepModal == 4) {
      ym(109723732, "reachGoal", `hq_r_quiz-step3`);
      analiticStep3 = true;
    }
    if (analiticStep4 == false && currentStepModal == 5) {
      ym(109723732, "reachGoal", `hq_r_quiz-step4`);
      analiticStep4 = true;
    }

    if (analiticStep5 == false && currentStepModal == 6) {
      ym(109723732, "reachGoal", `hq_r_quiz-step5`);
      analiticStep5 = true;
    }
    if (analiticStep6 == false && currentStepModal == 7) {
      ym(109723732, "reachGoal", `hq_r_quiz-step6`);
      analiticStep6 = true;
    }
    // if (analiticStep7 == false && currentStepModal == 8) {
    //   ym(109723732, "reachGoal", `hq_r_quiz-step7`);
    //   analiticStep7 = true;
    // }
  });

  $(document).on("click", ".quiz-navbar__button_next-modal", function () {
    let nowStep = $(this)
      .parents(".question-wrapper_variants")
      .attr("data-question-modal");
    let nextModal = Number(nowStep);
    current = nextModal;
    $(`[data-question-modal="${current}"]`).css({
      display: "none",
    });
    $(`[data-question-modal="${Number(current) + 1}"]`).css({
      display: "block",
    });

    if (current == maxSteps) {
      $(".quiz__navbar").hide();
      $(this).addClass("last-btn");
    } else if (current == maxSteps - 1) {
    } else if (current == maxSteps) {
    } else {
      $(".quiz__questions").removeClass("last-step");
    }

    let currentNext = Number(current) + 1;
    $(`[data-tooltip-modal="${current}"]`).css({ display: "none" });
    $(`[data-tooltip-modal="${currentNext}"]`).css({
      display: "block",
    });
  });

  $(document).on("click", ".quiz-navbar__button_prev-modal", function () {
    let nowStep = $(this)
      .parents(".question-wrapper_variants")
      .attr("data-question-modal");
    let nextModal = Number(nowStep);
    current = nextModal;

    if (current > 1) {
      current = Number(current) - 1;
    } else if (current <= 1) {
      current = 1;
    }

    if (current == maxSteps) {
      $(".quiz__navbar").hide();
    } else if (current == maxSteps - 2) {
    } else if (current == maxSteps - 1) {
    } else {
      $(".quiz__questions-modal").removeClass("last-step");
    }

    $(`[data-question-modal="${current + 1}"]`).css({
      display: "none",
    });
    $(`[data-question-modal="${current}"]`).css({
      display: "block",
    });
    $(`[data-tooltip-modal="${current + 1}"]`).css({ display: "none" });
    $(`[data-tooltip-modal="${current}"]`).css({ display: "block" });
  });

  $('input[type="radio"]').on("change", function () {
    $(".answer-variants__variant").removeClass("selected");
    if ($(this).is(":checked")) {
      $(this).closest(".answer-variants__variant").addClass("selected");
    }
  });
  $('input[type="checkbox"]').on("change", function () {
    if ($(this).is(":checked")) {
      $(this).closest(".answer-variants__variant").addClass("selected");
    } else {
      $(".answer-variants__variant").removeClass("selected");
    }
  });
  $(document).on("click touchstart", ".last-btn-modal", function () {
    $(".quiz__questions-modal").addClass("last-step");
    $(".quiz__sidebar-modal").addClass("last-step");
  });

  $(document).on(
    "click",
    ".quiz-container-diz #modal-step7 .answer-variants__variant label",
    function () {
      if ($(this).find("input[type=radio]").is(":checked")) {
        $(".quiz__questions-modal").addClass("last-step");
        $(".quiz__sidebar-modal").addClass("last-step");
        if ($(window).width() > 1100) {
          $(".quiz-modal-diz .form-send-wrp.form-send-wrp-desc").show();
        } else {
          $(".quiz-modal-diz .form-send-wrp.form-send-wrp-mobile").show();
        }

        if ($(".quiz-modal-diz").length) {
          validLeadDizModal();
        }
        doResult("#quiz-modal");

        if (analiticStep7 == false) {
          ym(109723732, "reachGoal", "hq_r_quiz-step7");
          analiticStep7 = true;
        }
        setTimeout(() => {
          ym(109723732, "reachGoal", "hq_r_form_view");
          if ($("#modal-step8").hasClass("hq_r_form_view_celevoy")) {
            if (analiticStepLast == false) {
              ym(109723732, "reachGoal", "hq_r_form_view_celevoy");
              analiticStepLast = true;
            }
          } else if ($("#modal-step8").hasClass("hq_r_form_view_sredniuy")) {
            if (analiticStepLast == false) {
              ym(109723732, "reachGoal", "hq_r_form_view_sredniuy");
              analiticStepLast = true;
            }
          } else if ($("#modal-step8").hasClass("hq_r_form_view_necelevoy")) {
            if (analiticStepLast == false) {
              ym(109723732, "reachGoal", "hq_r_form_view_necelevoy");
              analiticStepLast = true;
            }
          }
        }, 1300);
      }
    }
  );

  $("#quiz-modal .button-mess").on("click", function () {
    if ($(window).width() < 1100) {
      $("#quiz-modal .form-btns-mobile.form-btns").show();
    } else {
      $("#quiz-modal .quiz__sidebar-modal.last-step .form-btns").show();
    }

    $("#quiz-modal .form-send-wrp").hide();
  });

  for (let i = 0, len = containerQuestions.length; i < len; i++) {
    containerQuestions[i].addEventListener("click", () => {
      $(".b-radio-modal, .b-radio-modal input, .b-radio-modal .check").on(
        "click",
        function () {
          $(this)
            .parents(".question-wrapper_variants")
            .find(".quiz-navbar__button_next")
            .prop("disabled", false);

          let hasCheckedInput = false;

          $(this)
            .parents(".answer-variants__group")
            .find(".answer-variants__variant")
            .each(function () {
              if ($(this).find("input").is(":checked")) {
                hasCheckedInput = true;
                return false; // Прерываем цикл, если нашли выбранный input
              }
            });

          if (hasCheckedInput) {
            $(this)
              .parents(".question-wrapper_variants")
              .find(".disable-btn-wrp")
              .removeClass("disable-on");
            $(this)
              .parents(".question-wrapper_variants")
              .find(".quiz-navbar__button_next")
              .removeClass("disable-btn");
          } else {
            $(this)
              .parents(".question-wrapper_variants")
              .find(".disable-btn-wrp:not(.disable-none-important)")
              .addClass("disable-on");
            $(this)
              .parents(".question-wrapper_variants")
              .find(
                ".disable-btn-wrp:not(.disable-none-important) .quiz-navbar__button_next"
              )
              .addClass("disable-btn");
          }
        }
      );
    });
  }
  selectContactType("#quiz-modal");
  $("#quiz-modal .call-btns button").on("click", function () {
    doResult("#quiz-modal");
  });
}
function doSendAnalitics() {
  $(document).on(
    "click",
    "#step3 .quiz-navbar__button_next, #modal-step3 .quiz-navbar__button_next-modal",
    function () {
      if (analiticStep3 == false) {
        ym(109723732, "reachGoal", "hq_r_quiz-step3");
        analiticStep3 = true;
      }
    }
  );
}
$(document).ready(function () {
  $('[data-toggle="tooltip"]').tooltip();
  if ($(window).width() < 1000) {
    $(document).on(
      "click",
      "#step11 .answer-variants__variant .info-icon",
      function () {
        $(this + '[data-toggle="tooltip"]').tooltip("show");
      }
    );
  }

  updateRemontOptions();
});
function selectContactType(parent) {
  const iconPhone =
    '<svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14.125 15C12.3889 15 10.6736 14.6217 8.97917 13.865C7.28472 13.1083 5.74306 12.0353 4.35417 10.6458C2.96528 9.25694 1.8925 7.71528 1.13583 6.02083C0.379167 4.32639 0.000555556 2.61111 0 0.875C0 0.625 0.0833333 0.416667 0.25 0.25C0.416667 0.0833333 0.625 0 0.875 0H4.25C4.44444 0 4.61806 0.066111 4.77083 0.198333C4.92361 0.330555 5.01389 0.486667 5.04167 0.666667L5.58333 3.58333C5.61111 3.80556 5.60417 3.99306 5.5625 4.14583C5.52083 4.29861 5.44444 4.43056 5.33333 4.54167L3.3125 6.58333C3.59028 7.09722 3.92 7.59361 4.30167 8.0725C4.68333 8.55139 5.10361 9.01333 5.5625 9.45833C5.99306 9.88889 6.44444 10.2883 6.91667 10.6567C7.38889 11.025 7.88889 11.3617 8.41667 11.6667L10.375 9.70833C10.5 9.58333 10.6633 9.48972 10.865 9.4275C11.0667 9.36528 11.2644 9.34778 11.4583 9.375L14.3333 9.95833C14.5278 10.0139 14.6875 10.1147 14.8125 10.2608C14.9375 10.4069 15 10.57 15 10.75V14.125C15 14.375 14.9167 14.5833 14.75 14.75C14.5833 14.9167 14.375 15 14.125 15Z" fill="black" fill-opacity="0.5" /></svg>';
  const iconTelegram =
    '<svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17.2218 3.14112L2.44681 8.85824C1.43847 9.26463 1.44431 9.82907 2.26181 10.0808L6.05514 11.2682L14.8318 5.71161C15.2468 5.45824 15.626 5.59454 15.3143 5.87216L8.20347 12.3118H8.20181L8.20347 12.3126L7.94181 16.236C8.32514 16.236 8.49431 16.0596 8.70931 15.8514L10.5518 14.0536L14.3843 16.8941C15.091 17.2846 15.5985 17.084 15.7743 16.2377L18.2901 4.34024C18.5476 3.30418 17.896 2.83507 17.2218 3.14112Z" fill="#13BCF2" /></svg>';
  const iconWhtsapp =
    '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15.8737 4.09155C15.1097 3.31982 14.1997 2.70794 13.1967 2.2916C12.1938 1.87525 11.118 1.66277 10.032 1.66655C5.48203 1.66655 1.7737 5.37489 1.7737 9.92489C1.7737 11.3832 2.15703 12.7999 2.8737 14.0499L1.70703 18.3332L6.08203 17.1832C7.29036 17.8416 8.6487 18.1916 10.032 18.1916C14.582 18.1916 18.2904 14.4832 18.2904 9.93322C18.2904 7.72489 17.432 5.64989 15.8737 4.09155ZM10.032 16.7916C8.7987 16.7916 7.59036 16.4582 6.53203 15.8332L6.28203 15.6832L3.68203 16.3666L4.3737 13.8332L4.20703 13.5749C3.52182 12.4807 3.15798 11.2159 3.15703 9.92489C3.15703 6.14155 6.24036 3.05822 10.0237 3.05822C11.857 3.05822 13.582 3.77489 14.8737 5.07489C15.5133 5.71152 16.0201 6.46877 16.3649 7.30274C16.7096 8.13671 16.8854 9.03081 16.882 9.93322C16.8987 13.7166 13.8154 16.7916 10.032 16.7916ZM13.7987 11.6582C13.5904 11.5582 12.5737 11.0582 12.3904 10.9832C12.1987 10.9166 12.0654 10.8832 11.9237 11.0832C11.782 11.2916 11.3904 11.7582 11.2737 11.8916C11.157 12.0332 11.032 12.0499 10.8237 11.9416C10.6154 11.8416 9.9487 11.6166 9.16536 10.9166C8.5487 10.3666 8.14036 9.69155 8.01536 9.48322C7.8987 9.27489 7.9987 9.16655 8.10703 9.05822C8.1987 8.96655 8.31536 8.81655 8.41536 8.69989C8.51536 8.58322 8.55703 8.49155 8.6237 8.35822C8.69036 8.21655 8.65703 8.09989 8.60703 7.99989C8.55703 7.89989 8.14036 6.88322 7.9737 6.46655C7.80703 6.06655 7.63203 6.11655 7.50703 6.10822H7.10703C6.96536 6.10822 6.7487 6.15822 6.55703 6.36655C6.3737 6.57489 5.84036 7.07489 5.84036 8.09155C5.84036 9.10822 6.58203 10.0916 6.68203 10.2249C6.78203 10.3666 8.14036 12.4499 10.207 13.3416C10.6987 13.5582 11.082 13.6832 11.382 13.7749C11.8737 13.9332 12.3237 13.9082 12.682 13.8582C13.082 13.7999 13.907 13.3582 14.0737 12.8749C14.2487 12.3916 14.2487 11.9832 14.1904 11.8916C14.132 11.7999 14.007 11.7582 13.7987 11.6582Z" fill="#00CF08" /></svg>';

  $(parent)
    .find(".call-btns button")
    .on("click", function () {
      let dataCall = $(this).attr("data-call");

      switch (dataCall) {
        case "phone":
          $(parent).find(".icon-input-number").html(iconPhone);
          $(parent).find("input[name=form_callback]").val(" Телефон");
          $(parent).find(".ttl-wrp").text(" ");
          $(parent)
            .find(".form-send-wrp-mobile .ttl-input")
            .text("Введите телефон");
          break;
        case "whatsapp":
          $(parent).find(".icon-input-number").html(iconWhtsapp);
          $(parent).find(".icon-mess").html("");
          $(parent).find("input[name=form_callback]").val(" Whtsapp");
          $(parent).find(".ttl-wrp").text("Пришлем в WhatsApp");
          $(parent)
            .find(".form-send-wrp-mobile .ttl-input")
            .text("Введите телефон What’sApp");
          break;
        case "telegram":
          $(parent).find(".icon-input-number").html(iconTelegram);
          $(parent).find("input[name=form_callback]").val(" Telegram");
          $(parent).find(".ttl-wrp").text("Пришлем в Telegram");
          $(parent)
            .find(".form-send-wrp-mobile .ttl-input")
            .text("Введите телефон Telegram");
          break;
        default:
          $(parent).find(".icon-input-number").html(iconPhone);
          $(parent).find("input[name=form_callback]").val(" Телефон");
          $(parent).find(".ttl-wrp").text(" ");
          $(parent)
            .find(".form-send-wrp-mobile .ttl-input")
            .text("Введите телефон");
          break;
      }

      $(parent).find(".last-step .form-btns").hide();
      $(parent).find(".form-btns-mobile.form-btns").hide();
      if ($(window).width() < 1100) {
        $(parent).find(".form-send-wrp-mobile").css({ display: "flex" });
      } else {
        $(parent).find(".form-send-wrp-desc").css({ display: "block" });
      }
    });
}
function logicByDostyp() {
  $("#modal-step1 .answer-variants__variant").on("click", function () {
    setTimeout(function () {
      if ($("#modal-radio11").prop("checked")) {
        //для новостройки dostup_kluchi_polucheny
        //для вторички dostup_yes
        $(document).find("#modal-step3 .dostup_kluchi_polucheny").show();

        $(document).find("#modal-step3 .dostup_yes").hide();

        //dlya novostroyki modal-radio11
        $(document).find("#modal-step3 .dostup_kluchi_polgoda").show();

        $(document).find("#modal-step3 .dostup_planiruy_pokupku").hide();

        $(document)
          .find("#modal-step3 .dostup_kluchi_polucheny .answer__title")
          .text("Ключи получены");
        $(document)
          .find("#modal-step3 .dostup_kluchi_month .answer__title")
          .text("Доступ в этом месяце");
      } else {
        $(document).find("#modal-step3 .dostup_kluchi_polucheny").hide();

        $(document).find("#modal-step3 .dostup_yes").show();
        //dlya vtorichki i drygih

        $(document).find("#modal-step3 .dostup_kluchi_polgoda").hide();

        $(document).find("#modal-step3 .dostup_planiruy_pokupku").show();

        $(document)
          .find("#modal-step3 .dostup_kluchi_polucheny .answer__title")
          .text("Да, доступ есть");
        $(document)
          .find("#modal-step3 .dostup_kluchi_month .answer__title")
          .text("Получу ключи в этом месяце");
      }
    }, 300);
  });

  $("#step1 .answer-variants__variant").on("click", function () {
    setTimeout(function () {
      if ($("#radio11").prop("checked")) {
        $("#step3")
          .find(".answer-variants__variant.dostup_kluchi_polucheny")
          .show();

        $("#step3").find(".answer-variants__variant.dostup_yes").hide();

        //dlya novostroyki modal-radio11
        $("#step3")
          .find(".answer-variants__variant.dostup_kluchi_polgoda")
          .show();

        $("#step3")
          .find(".answer-variants__variant.dostup_planiruy_pokupku")
          .hide();

        $("#step3")
          .find(
            ".answer-variants__variant.dostup_kluchi_polucheny .answer__title"
          )
          .text("Ключи получены");
        $("#step3")
          .find(".answer-variants__variant.dostup_kluchi_month .answer__title")
          .text("Доступ в этом месяце");
      } else {
        $("#step3")
          .find(".answer-variants__variant.dostup_kluchi_polucheny")
          .hide();

        $("#step3").find(".answer-variants__variant.dostup_yes").show();
        //dlya vtorichki i drygih
        $("#step3")
          .find(".answer-variants__variant.dostup_kluchi_polgoda")
          .hide();
        $("#step3")
          .find(".answer-variants__variant.dostup_planiruy_pokupku")
          .show();

        $("#step3")
          .find(
            ".answer-variants__variant.dostup_kluchi_polucheny .answer__title"
          )
          .text("Да, доступ есть");
        $("#step3")
          .find(".answer-variants__variant.dostup_kluchi_month .answer__title")
          .text("Получу ключи в этом месяце");
      }
    }, 300);
  });
}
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
const addHints = () => {
  const hints = document.querySelectorAll('[data-hint]');

  if(hints.length) {
    hints.forEach( hint => {
      hint.querySelector('[data-hint-btn]').onclick = function() {
        this.classList.toggle('active')
        hint.querySelector('[data-hint-text]').classList.toggle('active')
        hint.querySelector('[data-hint-question]').classList.toggle('hint')
      }
    })
  }
}
function updateRemontOptions() {
  const firstStepRadios = document.querySelectorAll('input[name="step_radio62"], input[name="modal_step_radio31"]');
  
  function updateSecondStep(isNovostroika) {
    const titleElements = document.querySelectorAll('.quiz__question-title span.is-block');
    titleElements.forEach(title => {
      if (title.textContent.includes('Какой ремонт')) {
        title.textContent = isNovostroika 
          ? 'Какой ремонт новостройки вам нужен?' 
          : 'Какой ремонт вам нужен?';
      }
    });

    updateStep2Elements(isNovostroika, false);
    updateStep2Elements(isNovostroika, true);
  }
  
  function updateStep2Elements(isNovostroika, isModal) {
    const prefix = isModal ? 'modal-' : '';
    
    const option1Radio = document.getElementById(`${prefix}radio11`);
    const option1Label = option1Radio?.closest('.answer-variants__variant');
    
    if (option1Label) {
      if (isNovostroika) {
        option1Label.classList.remove('gtm_hq_r_user_tip_remonta_celevoy_kapitalniy');
        option1Label.classList.add('gtm_hq_r_user_tip_remonta_sredniy_chernovoy');
        
        const titleElement = option1Label.querySelector('.answer__title');
        if (titleElement) {
          titleElement.textContent = 'Черновой';
        }
      } else {
        option1Label.classList.remove('gtm_hq_r_user_tip_remonta_sredniy_chernovoy');
        option1Label.classList.add('gtm_hq_r_user_tip_remonta_celevoy_kapitalniy');
        
        const titleElement = option1Label.querySelector('.answer__title');
        if (titleElement) {
          titleElement.textContent = 'Капитальный';
        }
      }
    }
    
    const option2Radio = document.getElementById(`${prefix}radio12`);
    const option2Label = option2Radio?.closest('.answer-variants__variant');
    
    if (option2Label) {
      if (isNovostroika) {
        option2Label.classList.remove('gtm_hq_r_user_tip_remonta_celevoy_kapitalniy');
        option2Label.classList.add('gtm_hq_r_user_tip_remonta_sredniy_chistovoy');
        
        const titleElement = option2Label.querySelector('.answer__title');
        if (titleElement) {
          titleElement.textContent = 'Чистовой';
        }
      } else {
        option2Label.classList.remove('gtm_hq_r_user_tip_remonta_sredniy_chistovoy');
        const titleElement = option2Label.querySelector('.answer__title');
        if (titleElement) {
          titleElement.textContent = 'Косметический';
        }
      }
    }
  }
  
  function handleFirstStepChange() {
    const selectedRadio62 = document.querySelector('input[name="step_radio62"]:checked');
    let isNovostroika = false;
    
    if (selectedRadio62) {
      isNovostroika = selectedRadio62.id === 'radio62';
    } else {
      const selectedModalRadio31 = document.querySelector('input[name="modal_step_radio31"]:checked');
      if (selectedModalRadio31) {
        isNovostroika = selectedModalRadio31.id === 'modal-radio31';
      }
    }
    
    updateSecondStep(isNovostroika);
  }
  
  firstStepRadios.forEach(radio => {
    radio.addEventListener('change', handleFirstStepChange);
  });
  
  handleFirstStepChange();
}