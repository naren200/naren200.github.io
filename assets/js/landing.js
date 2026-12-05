// Smooth in-page anchor scrolling, driven per-frame so the on-scroll
// navbar handler below can't interrupt it (native CSS smooth-scroll here
// gets aborted ~1/4 of the way). Re-asserts the scroll position every
// frame until it reaches the target.
(function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function tweenTo(targetY, duration) {
    var startY = window.pageYOffset;
    var delta = targetY - startY;
    var start = null;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min(1, (ts - start) / duration);
      var eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      window.scrollTo(0, startY + delta * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // Capture phase so this runs before any other handler can stop the
  // event from bubbling, and before the native jump/smooth-scroll fires.
  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href^="#"]');
    if (!link) return;
    var id = link.getAttribute('href');
    if (id === '#' || id.length < 2) return;
    var target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    history.pushState(null, '', id);
    if (reduceMotion) {
      target.scrollIntoView();
    } else {
      tweenTo(target.getBoundingClientRect().top + window.pageYOffset, 600);
    }
  }, true);
})();

var lastScrollTop = 0;
var navbar = document.querySelector(".navbar");
var talkPill = document.querySelector(".talk-pill");
navbar.style.position = "absolute";
navbar.style.top = "-100px";

window.addEventListener("scroll", function() {
  var currentScroll = window.pageYOffset || document.documentElement.scrollTop;

  if (currentScroll > 900) {
    // Scroll down past 900px, fix the navbar
    navbar.style.position = "fixed";
    navbar.style.top = "0";
    navbar.style.transition = "top 0.5s ease"; // Add transition effect
  } else {
    // Scroll up or not past 700px, hide the navbar
    navbar.style.position = "absolute";
    navbar.style.top = "-100px";
    navbar.style.transition = "none"; // Remove transition effect

  }

  // Reveal the sticky "Let's talk" pill once the hero has scrolled off.
  if (talkPill) {
    talkPill.classList.toggle("talk-pill--visible", currentScroll > 700);
  }

  lastScrollTop = currentScroll;
});

// Scroll-reveal: every block tagged `.rd-reveal` settles in as it enters
// view. Gated behind html.js (the hiding CSS only applies with JS on), so a
// JS failure leaves content simply visible — never blank.
(function () {
  var els = Array.prototype.slice.call(document.querySelectorAll('.rd-reveal'));
  if (!els.length) return;

  function revealAll() {
    els.forEach(function (el) { el.classList.add('reveal-visible'); });
  }

  try {
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealAll();
      return;
    }

    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    els.forEach(function (el) { observer.observe(el); });

    // Safety net: never let a stalled observer leave content invisible.
    setTimeout(revealAll, 3000);
  } catch (e) {
    revealAll();
  }
})();

// Contact-signal pointer glow (cut-able garnish): feed the cursor position
// to instrument surfaces as --mx/--my so a soft bloom tracks the pointer.
// Pure enhancement — if this never runs, the ::after glow simply stays hidden.
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var sel = '.rd-proj__media, .research-card';
  document.addEventListener('pointermove', function (e) {
    var el = e.target.closest && e.target.closest(sel);
    if (!el) return;
    var r = el.getBoundingClientRect();
    el.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
    el.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
  }, { passive: true });
})();
