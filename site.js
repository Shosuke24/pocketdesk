// サイトの動き: ふわっと出る・表紙の iPhone の傾き
(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ふわっと出る（並んだものは少しずつずらす）
  var els = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  els.forEach(function (el) {
    var sibs = Array.prototype.filter.call(el.parentElement.children, function (c) { return c.classList.contains("reveal"); });
    if (sibs.length > 2) el.style.transitionDelay = Math.min(sibs.indexOf(el), 5) * 70 + "ms";
  });
  function show(el) {
    el.classList.add("shown");
    setTimeout(function () { el.style.transitionDelay = ""; }, 1400);
  }
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(show);
  }

  // 表紙の iPhone: 少し寝かせておき、下へ送ると起き上がる
  var tilt = document.querySelector(".tilt");
  if (tilt && !reduce) {
    var ticking = false;
    var update = function () {
      ticking = false;
      var t = Math.min(1, Math.max(0, window.scrollY / 520));
      tilt.style.setProperty("--tilt", (16 * (1 - t)).toFixed(2) + "deg");
      tilt.style.setProperty("--sc", (0.95 + 0.05 * t).toFixed(3));
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  // 購入ページ: Mac の PocketDesk Host の札から来たとき（buy.html?plan=yearly|lifetime）、そのプランへ移って目立たせる
  var plan = new URLSearchParams(location.search).get("plan");
  var card = (plan === "yearly" || plan === "lifetime") && document.getElementById(plan);
  if (card) {
    card.classList.add("picked");
    show(card);
    setTimeout(function () {
      card.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    }, 150);
  }
})();
