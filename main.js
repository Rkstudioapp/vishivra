/* ==========================================================================
   Visivra Editorial Review — Lightweight Progressive Enhancement JS
   ========================================================================== */
(function () {
  "use strict";

  // 1. Update copyright year automatically
  var yearNodes = document.querySelectorAll("[data-year]");
  var currentYear = String(new Date().getFullYear());
  yearNodes.forEach(function (el) {
    el.textContent = currentYear;
  });

  // 2. Sticky header elevation + mobile sticky bottom CTA visibility
  var header = document.querySelector(".site-header");
  var mobileCta = document.querySelector(".mobile-sticky-cta");
  var heroSection = document.querySelector(".hero");

  function onScroll() {
    var scrollY = window.scrollY || window.pageYOffset || 0;
    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 10);
    }
    if (mobileCta && heroSection) {
      var heroBottom = heroSection.getBoundingClientRect().bottom;
      mobileCta.classList.toggle("is-visible", heroBottom < 0);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 3. Scroll-spy for Table of Contents (desktop sidebar + mobile)
  var tocLinks = Array.prototype.slice.call(
    document.querySelectorAll('.toc-sidebar a[href^="#"]')
  );
  if (tocLinks.length > 0 && "IntersectionObserver" in window) {
    var linkMap = {};
    var sections = [];

    tocLinks.forEach(function (link) {
      var id = link.getAttribute("href").slice(1);
      var target = document.getElementById(id);
      if (target) {
        linkMap[id] = link;
        sections.push(target);
      }
    });

    function setActive(id) {
      tocLinks.forEach(function (l) {
        l.classList.remove("is-active");
        l.removeAttribute("aria-current");
      });
      if (linkMap[id]) {
        linkMap[id].classList.add("is-active");
        linkMap[id].setAttribute("aria-current", "true");
      }
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-15% 0px -70% 0px",
        threshold: 0
      }
    );

    sections.forEach(function (sec) {
      observer.observe(sec);
    });

    if (sections[0]) {
      setActive(sections[0].id);
    }
  }

  // 4. Close mobile TOC automatically after clicking a section link
  var mobileToc = document.querySelector(".toc-mobile");
  if (mobileToc) {
    mobileToc.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function () {
        mobileToc.open = false;
      });
    });
  }

  // 5. Optional GA4 event tracking for outbound affiliate CTAs
  document.querySelectorAll('a[href*="mwebtracepoint.com"]').forEach(function (cta) {
    cta.addEventListener("click", function () {
      if (typeof window.gtag === "function") {
        window.gtag("event", "affiliate_click", {
          event_category: "outbound_cta",
          event_label: cta.getAttribute("data-cta-label") || cta.textContent.trim().slice(0, 60)
        });
      }
    });
  });

  // 6. Contact form mailto handoff (no server required on static hosting)
  var contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (contactForm.querySelector("#contact-name") || {}).value || "";
      var email = (contactForm.querySelector("#contact-email") || {}).value || "";
      var topic = (contactForm.querySelector("#contact-topic") || {}).value || "General Inquiry";
      var message = (contactForm.querySelector("#contact-message") || {}).value || "";
      var status = document.getElementById("form-status");

      var subject = encodeURIComponent("[Vishivra.com] " + topic + " — " + name.trim());
      var body = encodeURIComponent(
        "Name: " + name.trim() + "\n" +
        "Email: " + email.trim() + "\n" +
        "Topic: " + topic + "\n\n" +
        message.trim()
      );

      if (status) {
        status.classList.add("is-visible");
        status.textContent =
          "Your message draft is ready. Opening your default email app addressed to contact@vishivra.com. If it doesn't open automatically, email contact@vishivra.com directly.";
      }

      window.location.href = "mailto:contact@vishivra.com?subject=" + subject + "&body=" + body;
    });
  }
})();
