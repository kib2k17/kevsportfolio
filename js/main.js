(function () {
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var navLinks = document.querySelectorAll(".float-nav-link");
  var sectionIds = ["top", "portfolio", "experience", "skills", "contact"];
  var sections = sectionIds
    .map(function (id) {
      return document.getElementById(id);
    })
    .filter(Boolean);

  function setActiveNav(hash) {
    navLinks.forEach(function (link) {
      var href = link.getAttribute("href") || "";
      var isHome = href === "#top" || href === "#";
      var match =
        (hash === "#top" || hash === "" || hash === "#") && isHome
          ? true
          : href && href === hash;
      link.classList.toggle("is-active", !!match);
      if (match && isHome) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function onScroll() {
    var offset = 130;
    var activeId = "top";
    for (var i = sections.length - 1; i >= 0; i--) {
      var el = sections[i];
      if (!el) continue;
      if (el.getBoundingClientRect().top <= offset) {
        activeId = el.id;
        break;
      }
    }
    if ((window.scrollY || document.documentElement.scrollTop || 0) < 72) {
      activeId = "top";
    }
    setActiveNav("#" + activeId);
  }

  if (navLinks.length && sections.length && "IntersectionObserver" in window) {
    var ticking = false;
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(function () {
            onScroll();
            ticking = false;
          });
        }
      },
      { passive: true }
    );
    onScroll();
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      var href = link.getAttribute("href") || "";
      if (href.startsWith("#")) {
        setActiveNav(href);
      }
    });
  });

  var reveals = document.querySelectorAll("[data-reveal]");
  if (!reveals.length || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  var prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced) {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );

  reveals.forEach(function (el) {
    observer.observe(el);
  });
})();
