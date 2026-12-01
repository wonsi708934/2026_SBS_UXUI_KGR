
/* global jQuery, gsap, ScrollTrigger */
(function () {
  "use strict";

  const popup = document.querySelector(".project-popup");
  const popupButtons = document.querySelectorAll(".back-btn");

  /* 프로젝트 팝업 열기 및 닫기 */
  if (popup) {

    popupButtons.forEach(function (button) {
      button.addEventListener("click", function () {

        popupButtons.forEach(function (item) {
          item.classList.remove("active");
        });

        button.classList.add("active");

        if (!popup.open) {
          popup.showModal();
        }

      });
    });

    popup.querySelector(".project-popup__close")
      .addEventListener("click", function () {
        popup.close();
      });

    popup.addEventListener("close", function () {

      popupButtons.forEach(function (button) {
        button.classList.remove("active");
      });

    });

    /* 팝업 바깥 영역을 클릭하면 닫기 */
    popup.addEventListener("click", function (event) {

      const bounds = popup.getBoundingClientRect();

      const outside =
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom;

      if (event.target === popup && outside) {
        popup.close();
      }

    });

  }

  if (!window.jQuery) return;

  /* 교수님 과제: if문을 활용한 이미지 표시 및 숨김 */
  jQuery(function ($) {

    let count = 0;

    $(".popup-img").click(function () {

      count++;

      if (count % 2 == 0) {

        $(".project-popup__image-slot").removeClass("active");
        $(this).attr("aria-expanded", "false");

      }
      else {

        $(".project-popup__image-slot").addClass("active");
        $(this).attr("aria-expanded", "true");

      }

    });

    /* 팝업이 닫히면 클릭 횟수 및 이미지 상태 초기화 */
    $(".project-popup").on("close", function () {

      count = 0;

      $(".project-popup__image-slot").removeClass("active");
      $(".popup-img").attr("aria-expanded", "false");

    });

  });


  /* 기존 GSAP 및 ScrollTrigger 애니메이션 */
  jQuery(async function ($) {

    if (!window.gsap || !window.ScrollTrigger) return;

    gsap.registerPlugin(ScrollTrigger);

    // 웹폰트와 Hero 원본 이미지가 준비된 뒤 스크롤 위치를 계산합니다.
    if (document.fonts) await document.fonts.ready;

    await Promise.all(
      Array.from(document.querySelectorAll(".hero img"), function (image) {
        return image.decode().catch(function () {
          /* 개별 이미지 실패가 텍스트 표시를 막지 않도록 합니다. */
        });
      })
    );

    const media = gsap.matchMedia();

    media.add({
      motion: "(prefers-reduced-motion: no-preference)",
      desktop: "(min-width: 1051px)"
    }, function (context) {

      if (!context.conditions.motion) return;

      const desktop = context.conditions.desktop;

      // Scroll Reveal: 화면 진입 시 28px 아래에서 위로 드러냅니다.
      $("[data-reveal]").each(function () {

        gsap.from(this, {
          autoAlpha: 0,
          y: 28,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: this,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        });

      });

      // 자격증·기술은 제목과 아이콘을 같은 래퍼로 이동시켜 함께 드러냅니다.
      $("[data-reveal-group]").each(function () {

        gsap.from(this.querySelector(".resume-block__content"), {
          autoAlpha: 0,
          y: 28,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: this,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        });

      });

      const showcase = document.querySelector(".showcase");
      const viewport = showcase.querySelector(".showcase__viewport");
      const track = showcase.querySelector(".showcase__track");

      let horizontal;

      if (desktop) {

        // PC의 목업은 세로 스크롤을 가로 이동 거리와 연동합니다.
        showcase.classList.add("is-enhanced");
        viewport.scrollLeft = 0;

        const travelDistance = () =>
          Math.max(0, track.scrollWidth - viewport.clientWidth);

        const travelScroll = () =>
          travelDistance() * 1.35;

        horizontal = gsap.to(track, {
          x: () => -travelDistance(),
          ease: "none",
          scrollTrigger: {
            id: "showcase",
            trigger: showcase,
            start: "top top",
            // 높은 화면에서도 페이지 끝 안에서 가로 이동을 완료합니다.
            end: () => "clamp(+=" + travelScroll() + ")",
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true
          }
        });

        // 고정된 가로 영역도 방향키와 Home/End 키로 탐색할 수 있습니다.
        $(viewport).on("keydown.showcase", function (event) {

          if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
            return;
          }

          event.preventDefault();

          const trigger = horizontal.scrollTrigger;
          const travelEnd = trigger.end;
          const step = (travelEnd - trigger.start) / 2;

          const target =
            event.key === "Home"
              ? trigger.start
              : event.key === "End"
                ? travelEnd
                : window.scrollY +
                  (event.key === "ArrowRight" ? step : -step);

          window.scrollTo(
            0,
            gsap.utils.clamp(trigger.start, travelEnd, target)
          );

        });

      }

      return function () {

        // 반응형·동작 줄이기 변경 시 GSAP 컨텍스트가 스타일과 트리거를 복구합니다.
        showcase.classList.remove("is-enhanced");
        $(viewport).off("keydown.showcase");

      };

    });

    // 지연 로딩 이미지로 문서 높이가 바뀌어도 스크롤 시작 위치를 다시 계산합니다.
    $("img").on("load error", function () {
      ScrollTrigger.refresh();
    });

    $(window).on("load", function () {
      ScrollTrigger.refresh();
    });

    ScrollTrigger.refresh();

  });

})();
