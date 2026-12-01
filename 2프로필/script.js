/* global jQuery, gsap, ScrollTrigger */
(function () {
  "use strict";

  // 01. 프로젝트 팝업: 열기·닫기 및 카드 크기 동기화
  const popup = document.querySelector(".project-popup");
  const popupButtons = document.querySelectorAll(".back-btn");

  if (popup) {
    let activeTrigger = null;

    function syncPopupSize() {
      const source = activeTrigger && activeTrigger.closest(".back");
      if (!source) return;
      const bounds = source.getBoundingClientRect();
      popup.style.setProperty("--popup-width", bounds.width + "px");
      popup.style.setProperty("--popup-height", bounds.height + "px");
    }

    popupButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        popupButtons.forEach(function (item) {
          item.classList.remove("active");
        });
        button.classList.add("active");
        activeTrigger = button;
        syncPopupSize();
        if (!popup.open) popup.showModal();
      });
    });

    window.addEventListener("resize", function () {
      if (popup.open) syncPopupSize();
    });
    popup.querySelector(".project-popup__close").addEventListener("click", function () {
      popup.close();
    });
    popup.addEventListener("close", function () {
      activeTrigger = null;
      popupButtons.forEach(function (button) {
        button.classList.remove("active");
      });
    });
    popup.addEventListener("click", function (event) {
      const bounds = popup.getBoundingClientRect();
      const outside =
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom;
      if (event.target === popup && outside) popup.close();
    });
  }

  // 02. 애니메이션 준비: 라이브러리와 이미지 로딩 확인
  if (!window.jQuery) return;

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

    // 03. 화면 크기와 동작 줄이기 설정에 따른 애니메이션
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

      // 04. 작업물: PC 가로 스크롤과 키보드 탐색
      const showcase = document.querySelector(".showcase");
      const viewport = showcase.querySelector(".showcase__viewport");
      const track = showcase.querySelector(".showcase__track");
      let horizontal;
      if (desktop) {
        // PC의 목업은 세로 스크롤을 가로 이동 거리와 연동합니다.
        showcase.classList.add("is-enhanced");
        viewport.scrollLeft = 0;
        const travelDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
        const travelScroll = () => travelDistance() * 1.35;
        horizontal = gsap.to(track, {
          x: () => -travelDistance(),
          ease: "none",
          scrollTrigger: {
            id: "showcase",
            trigger: showcase,
            start: "top top",
            end: () => "+=" + travelScroll(),
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true
          }
        });
        // 고정된 가로 영역도 방향키와 Home/End 키로 탐색할 수 있습니다.
        $(viewport).on("keydown.showcase", function (event) {
          if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
          event.preventDefault();
          const trigger = horizontal.scrollTrigger;
          const travelEnd = trigger.end;
          const step = (travelEnd - trigger.start) / 2;
          const target =
            event.key === "Home" ? trigger.start :
            event.key === "End" ? travelEnd :
            window.scrollY + (event.key === "ArrowRight" ? step : -step);
          window.scrollTo(0, gsap.utils.clamp(trigger.start, travelEnd, target));
        });
      }

      return function () {
        // 반응형·동작 줄이기 변경 시 GSAP 컨텍스트가 스타일과 트리거를 복구합니다.
        showcase.classList.remove("is-enhanced");
        $(viewport).off("keydown.showcase");
      };
    });

    // 05. 레이아웃 갱신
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
