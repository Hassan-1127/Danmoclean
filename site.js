(function(){
  // WhatsApp: 0332 1428556 -> international 92 332 1428556
  var WA = "https://wa.me/923321428556?text=" + encodeURIComponent("Hi Danmo Clean, I'd like a quote for solar panel cleaning.\nLocation: \nNumber of panels: ");
  document.querySelectorAll(".wa-link").forEach(function(a){ a.href = WA; });

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var header = document.querySelector("header");
  var fab = document.querySelector(".wa-float");
  function onScroll(){
    var y = window.scrollY;
    header.classList.toggle("scrolled", y > 16);
    fab.classList.toggle("show", y > 480);
  }
  window.addEventListener("scroll", onScroll, {passive:true});
  onScroll();

  var btn = document.getElementById("menuBtn");
  btn.addEventListener("click", function(){
    var open = document.body.classList.toggle("menu-open");
    btn.setAttribute("aria-expanded", open);
  });
  document.querySelectorAll(".nav-links a").forEach(function(a){
    a.addEventListener("click", function(){ document.body.classList.remove("menu-open"); btn.setAttribute("aria-expanded", false); });
  });

  // Theme switch: light by default, dark only when the visitor picks it
  var root = document.documentElement;
  var themeBtn = document.getElementById("themeBtn");
  function currentTheme(){ return root.getAttribute("data-theme") === "dark" ? "dark" : "light"; }
  function syncThemeUi(){
    var dark = currentTheme() === "dark";
    themeBtn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#0F1715" : "#F7F4EE");
  }
  themeBtn.addEventListener("click", function(){
    var next = currentTheme() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try{ localStorage.setItem("danmo-theme", next); }catch(e){}
    syncThemeUi();
  });
  syncThemeUi();

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Work video plays (muted) only while on screen
  var vid = document.getElementById("workVideo");
  if (vid && !reduce && "IntersectionObserver" in window){
    new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting){ var pr = vid.play(); if (pr && pr.catch) pr.catch(function(){}); }
        else vid.pause();
      });
    }, {threshold:.4}).observe(vid);
  }
  var targets = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, {threshold:.16, rootMargin:"0px 0px -40px 0px"});
    targets.forEach(function(t){ io.observe(t); });
  } else {
    targets.forEach(function(t){ t.classList.add("in"); });
  }

})();
