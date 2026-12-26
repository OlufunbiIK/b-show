/* Oh Baby! gender reveal invite · Eventlybuilt
   Settings: GENDER ("girl" or "boy") and PARTY date are at the top of start(). */
(function boot() {
  if (
    !window.gsap ||
    !window.ScrollTrigger ||
    !document.getElementById("intro")
  ) {
    return setTimeout(boot, 30);
  }
  start();
})();
function start() {
  /* ---------- settings: the couple sets GENDER ---------- */
  var GENDER = "girl"; // "girl" or "boy"
  var PARTY = new Date(2027, 0, 16, 14, 0, 0);

  var $ = function (s) {
      return document.querySelector(s);
    },
    $$ = function (s) {
      return Array.prototype.slice.call(document.querySelectorAll(s));
    };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches,
    M = window.Motion || null;
  var store = {
    get: function (k, d) {
      try {
        var v = localStorage.getItem("ob2_" + k);
        return v ? JSON.parse(v) : d;
      } catch (e) {
        return d;
      }
    },
    set: function (k, v) {
      try {
        localStorage.setItem("ob2_" + k, JSON.stringify(v));
      } catch (e) {}
    },
  };
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function toast(t) {
    var el = $("#toast");
    el.textContent = t;
    gsap.killTweensOf(el);
    gsap
      .timeline()
      .to(el, { y: 0, duration: 0.5, ease: "back.out(1.5)" })
      .to(el, { y: 140, duration: 0.35, delay: 2.2, ease: "power2.in" });
  }
  function spring(el) {
    if (M && M.animate && !reduce)
      M.animate(
        el,
        { scale: [1, 0.93, 1] },
        { type: "spring", stiffness: 520, damping: 15 },
      );
  }
  // springy press on every button
  document.addEventListener("pointerdown", function (e) {
    var b = e.target.closest && e.target.closest("button,.btn");
    if (b) spring(b);
  });

  /* ---------- background: soft drifting light (bokeh) + twinkling sparkles ---------- */
  var sky = $("#sky"),
    MOTE = [
      "rgba(217,194,154,.55)",
      "rgba(185,196,173,.5)",
      "rgba(236,227,211,.9)",
      "rgba(179,143,85,.35)",
    ];
  function mote(first, cols) {
    var m = document.createElement("i"),
      sz = 6 + Math.random() * 22,
      soft = sz > 16;
    m.className = "mote";
    m.style.width = m.style.height = sz + "px";
    m.style.left = Math.random() * 100 + "%";
    var c = (cols || MOTE)[Math.floor(Math.random() * (cols || MOTE).length)];
    m.style.background =
      "radial-gradient(circle at 35% 35%,rgba(255,255,255,.9)," +
      c +
      " 45%,transparent 72%)";
    if (soft) m.style.filter = "blur(2px)";
    sky.appendChild(m);
    var h = innerHeight + 60,
      d = 18 + Math.random() * 16;
    gsap.fromTo(
      m,
      { y: first ? -Math.random() * h : 0, opacity: 0 },
      {
        y: -h,
        duration: first ? d * 0.6 : d,
        ease: "none",
        onComplete: function () {
          m.remove();
          if (!cols) mote(false);
        },
      },
    );
    gsap.to(m, {
      opacity: 0.35 + Math.random() * 0.5,
      duration: 2,
      delay: Math.random(),
    });
    gsap.to(m, {
      x: "+=" + gsap.utils.random(-30, 30),
      duration: 3 + Math.random() * 3,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    });
  }
  function sparkle() {
    var s = document.createElement("i");
    s.className = "spark";
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";
    var k = 0.5 + Math.random() * 0.8;
    s.style.transform = "scale(" + k + ")";
    sky.appendChild(s);
    gsap.fromTo(
      s,
      { opacity: 0, rotation: 0 },
      {
        opacity: 0.9,
        rotation: 90,
        duration: 1.1,
        yoyo: true,
        repeat: 1,
        ease: "sine.inOut",
        onComplete: function () {
          s.remove();
        },
      },
    );
  }
  function floatOne(first) {
    mote(first);
  }
  setInterval(function () {
    if (!document.hidden && !document.body.classList.contains("locked"))
      sparkle();
  }, 900);

  /* ---------- confetti ---------- */
  var cv = $("#fx"),
    cx = cv.getContext("2d"),
    parts = [],
    running = false;
  function fit() {
    var d = Math.min(devicePixelRatio || 1, 2);
    cv.width = innerWidth * d;
    cv.height = innerHeight * d;
    cx.setTransform(d, 0, 0, d, 0, 0);
  }
  addEventListener("resize", fit);
  fit();
  function burst(x, y, pal, n, spread) {
    for (var i = 0; i < (n || 150); i++) {
      var a = Math.random() * Math.PI * 2,
        v = (spread || 1) * (3 + Math.random() * 9);
      parts.push({
        x: x,
        y: y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - 5,
        w: 4 + Math.random() * 6,
        h: 3 + Math.random() * 4,
        c: pal[i % pal.length],
        rot: Math.random() * 6,
        vr: (Math.random() - 0.5) * 0.35,
        life: 1,
        sh: Math.random() < 0.35 ? 0 : 1,
        wob: Math.random() * 6,
      });
    }
    if (!running) {
      running = true;
      requestAnimationFrame(tick);
    }
  }
  function tick() {
    cx.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter(function (p) {
      p.vy += 0.2;
      p.vx *= 0.985;
      p.vy *= 0.995;
      p.x += p.vx + Math.sin((p.wob += 0.1)) * 0.6;
      p.y += p.vy;
      p.rot += p.vr;
      p.life -= 0.0055;
      cx.save();
      cx.globalAlpha = Math.max(p.life, 0);
      cx.translate(p.x, p.y);
      cx.rotate(p.rot);
      cx.fillStyle = p.c;
      if (p.sh)
        cx.fillRect(
          -p.w / 2,
          -p.h / 2,
          p.w,
          p.h * Math.abs(Math.cos(p.rot * 2)),
        );
      else {
        cx.beginPath();
        cx.arc(0, 0, p.w * 0.45, 0, 7);
        cx.fill();
      }
      cx.restore();
      return p.life > 0 && p.y < innerHeight + 40;
    });
    if (parts.length) requestAnimationFrame(tick);
    else {
      running = false;
      cx.clearRect(0, 0, innerWidth, innerHeight);
    }
  }
  var NEUTRAL = ["#d9c29a", "#b38f55", "#b9c4ad", "#ece3d3", "#ffffff"];

  /* ---------- intro: press & hold, the gift floats away ---------- */
  var opened = false;
  gsap.from("#intro .fl.tl", {
    x: -60,
    y: -60,
    opacity: 0,
    duration: 1.4,
    ease: "power3.out",
  });
  gsap.from("#intro .fl.br", {
    x: 60,
    y: 60,
    opacity: 0,
    duration: 1.4,
    ease: "power3.out",
  });
  gsap.from("#intro > :not(.fl)", {
    y: 26,
    opacity: 0,
    stagger: 0.1,
    duration: 0.9,
    ease: "power3.out",
    delay: 0.2,
  });
  var bals = $$(".bundle .bal"),
    tilt = [-14, -5, 6, 15];
  bals.forEach(function (b, i) {
    gsap.set(b, { rotation: tilt[i] });
    gsap.to(b, {
      rotation: tilt[i] + (i % 2 ? 3 : -3),
      y: -6,
      duration: 1.8 + i * 0.25,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
      delay: i * 0.2,
    });
  });
  var bob = gsap.to("#bundle", {
    y: -6,
    duration: 2.2,
    yoyo: true,
    repeat: -1,
    ease: "sine.inOut",
  });
  gsap.to("#shadow", {
    scaleX: 0.9,
    opacity: 0.75,
    duration: 2.2,
    yoyo: true,
    repeat: -1,
    ease: "sine.inOut",
  });
  var pulse = gsap.to(".holdbtn", {
    scale: 1.06,
    duration: 0.9,
    yoyo: true,
    repeat: -1,
    ease: "sine.inOut",
  });
  // the hold: ring fills, balloons tug, box trembles and glows
  var holdTl = gsap.timeline({ paused: true, onComplete: release });
  holdTl
    .to("#prog", { strokeDashoffset: 0, duration: 1.4, ease: "none" }, 0)
    .to(bals, { y: -22, duration: 1.4, ease: "power1.in" }, 0)
    .to(".bundle .gbox", { scale: 1.04, duration: 1.4, ease: "power1.in" }, 0)
    .to(".bundle .halo", { opacity: 0.9, duration: 1.4, ease: "power1.in" }, 0)
    .to(
      ".bundle .gbox",
      {
        keyframes: { rotation: [0, -1, 1.2, -1.5, 1.8, -2.2, 2.5, -2.8, 0] },
        duration: 1.4,
        ease: "none",
      },
      0,
    );
  var startY = null,
    holding = false;
  function down(e) {
    if (opened) return;
    holding = true;
    startY = e.clientY;
    pulse.pause();
    gsap.to(".holdbtn", { scale: 0.94, duration: 0.2 });
    holdTl.timeScale(1).play();
    $("#holdB").textContent = "Keep holding";
    $("#holdS").textContent = "almost there…";
    if (navigator.vibrate) navigator.vibrate(15);
  }
  function up() {
    if (opened || !holding) return;
    holding = false;
    gsap.to(".holdbtn", { scale: 1, duration: 0.4, ease: "back.out(2)" });
    pulse.play();
    holdTl.timeScale(2.4).reverse();
    $("#holdB").textContent = "Press & hold";
    $("#holdS").textContent = "to let the gift float open";
  }
  function move(e) {
    if (holding && startY !== null && startY - e.clientY > 70) {
      holdTl.progress(1);
    }
  }
  ["#hold", "#bundle"].forEach(function (sel) {
    var el = $(sel);
    el.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      try {
        el.setPointerCapture(e.pointerId);
      } catch (_) {}
      down(e);
    });
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("contextmenu", function (e) {
      e.preventDefault();
    });
  });
  $("#hold").addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      holdTl.progress(1);
    }
  });
  function release() {
    if (opened) return;
    opened = true;
    holding = false;
    bob.kill();
    pulse.kill();
    if (navigator.vibrate) navigator.vibrate([30, 40, 60]);
    var r = $("#bundle").getBoundingClientRect();
    $("#holdB").textContent = "Here we go";
    $("#holdS").textContent = "";
    gsap
      .timeline()
      .add(function () {
        burst(r.left + r.width / 2, r.top + r.height * 0.6, NEUTRAL, 130, 0.8);
      })
      .to(
        ".bundle .gbox",
        { rotation: 0, duration: 0.3, ease: "power2.out" },
        0,
      )
      .to(
        ".bundle .halo",
        { opacity: 0, scale: 1.6, duration: 1.2, ease: "sine.out" },
        0,
      )
      // a little dip, then the balloons carry the gift up and away
      .to("#bundle", { y: 10, duration: 0.35, ease: "power2.out" }, 0)
      .to(
        "#bundle",
        {
          y: function () {
            return -(r.bottom + 80);
          },
          duration: 2.8,
          ease: "power1.in",
        },
        0.35,
      )
      .to(
        "#bundle",
        {
          keyframes: { rotation: [0, -4, 3, -3, 2, 0] },
          duration: 2.8,
          ease: "sine.inOut",
        },
        0.35,
      )
      .to("#bundle", { scale: 0.82, duration: 2.8, ease: "sine.in" }, 0.35)
      .to(
        "#shadow",
        { scaleX: 0.2, opacity: 0, duration: 1.2, ease: "sine.out" },
        0.35,
      )
      .to(
        ".i-tag,.i-title,.i-sub,#hold",
        {
          opacity: 0,
          y: -12,
          duration: 0.6,
          stagger: 0.06,
          ease: "sine.inOut",
        },
        0.3,
      )
      .to(
        "#intro .fl.tl",
        { x: -80, y: -60, opacity: 0, duration: 1.3, ease: "sine.inOut" },
        1,
      )
      .to(
        "#intro .fl.br",
        { x: 80, y: 60, opacity: 0, duration: 1.3, ease: "sine.inOut" },
        1,
      )
      .to("#intro", { opacity: 0, duration: 1, ease: "sine.inOut" }, 2)
      .add(function () {
        $("#intro").remove();
        document.body.classList.remove("locked");
        startPage();
      }, 2.7);
  }

  function startPage() {
    for (var i = 0; i < 16; i++) floatOne(true);
    gsap
      .timeline()
      .from(".h-photo", {
        y: 40,
        opacity: 0,
        scale: 0.96,
        duration: 1.1,
        ease: "power3.out",
      })
      .from(
        ".h-photo>img",
        { scale: 1.18, duration: 2.2, ease: "power2.out" },
        "<",
      )
      .from(
        ".h-over > *",
        { y: 20, opacity: 0, stagger: 0.12, duration: 0.8, ease: "power3.out" },
        "-=1.6",
      )
      .from(
        ".h-title > span",
        {
          y: 70,
          opacity: 0,
          rotation: function (i) {
            return [-6, 0, 6][i];
          },
          stagger: 0.12,
          duration: 1,
          ease: "back.out(1.6)",
        },
        "-=.3",
      )
      .from(
        ".h-sub,.pill",
        { y: 16, opacity: 0, stagger: 0.07, duration: 0.6 },
        "-=.6",
      );
    if (window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      $$(".rv").forEach(function (el) {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%" },
        });
      });
      gsap.to("#tlLine", {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "#tl",
          start: "top 75%",
          end: "bottom 60%",
          scrub: true,
        },
      });
      $$(".step").forEach(function (st) {
        gsap.from(st.querySelector(".dot"), {
          scale: 0,
          duration: 0.5,
          ease: "back.out(3)",
          scrollTrigger: { trigger: st, start: "top 80%" },
        });
        gsap.from(st.querySelectorAll("time,b,p"), {
          x: 14,
          opacity: 0,
          stagger: 0.06,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: { trigger: st, start: "top 85%" },
        });
      });
      $$(".course").forEach(function (c) {
        gsap.from(c.querySelectorAll("h4,li"), {
          y: 12,
          opacity: 0,
          stagger: 0.06,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: { trigger: c, start: "top 88%" },
        });
      });
      gsap.to(".h-photo>img", {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: ".h-photo",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.from(".s-photo img", {
        scale: 1.2,
        ease: "none",
        scrollTrigger: {
          trigger: ".story",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.from(".s-quote", {
        x: 40,
        rotation: 3,
        ease: "none",
        scrollTrigger: {
          trigger: ".story",
          start: "top 85%",
          end: "center 55%",
          scrub: true,
        },
      });
      gsap.from(".fl3", {
        y: -40,
        opacity: 0,
        scrollTrigger: {
          trigger: "footer",
          start: "top 90%",
          end: "top 40%",
          scrub: true,
        },
      });
    } else
      $$(".rv").forEach(function (el) {
        el.style.opacity = 1;
        el.style.transform = "none";
      });
  }

  /* ---------- countdown + calendar ---------- */
  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }
  var last = {};
  function cd() {
    var s = Math.max(0, Math.floor((PARTY - new Date()) / 1000)),
      v = {
        d: Math.floor(s / 86400),
        h: Math.floor((s % 86400) / 3600),
        m: Math.floor((s % 3600) / 60),
        s: s % 60,
      };
    for (var k in v) {
      var el = $("#cd-" + k),
        t = pad(v[k]);
      if (last[k] !== t) {
        el.textContent = t;
        if (last[k] !== undefined && k !== "d")
          gsap.fromTo(
            el,
            { y: -6, opacity: 0.4 },
            { y: 0, opacity: 1, duration: 0.35 },
          );
        last[k] = t;
      }
    }
  }
  cd();
  setInterval(cd, 1000);
  $("#calBtn").href =
    "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
    encodeURIComponent("Tolu & Seyi's Gender Reveal") +
    "&dates=20270116T130000Z/20270116T170000Z&location=" +
    encodeURIComponent(
      "The Garden Loft, 14 Admiralty Way, Lekki Phase 1, Lagos",
    ) +
    "&details=" +
    encodeURIComponent("Boy or Girl? Wear your guess!");

  /* ---------- guess ---------- */
  var votes = store.get("votes", { boy: 14, girl: 17 }),
    mine = store.get("mine", null);
  function meter() {
    var t = votes.boy + votes.girl,
      pb = Math.round((votes.boy / t) * 100);
    gsap.to("#barB", { width: pb + "%", duration: 1.1, ease: "power3.out" });
    gsap.to("#barG", {
      width: 100 - pb + "%",
      duration: 1.1,
      ease: "power3.out",
    });
    $("#pB").textContent = "BOY " + pb + "%";
    $("#pG").textContent = 100 - pb + "% GIRL";
    $("#nBoy").textContent = votes.boy + " votes";
    $("#nGirl").textContent = votes.girl + " votes";
  }
  function markMine() {
    $$(".team").forEach(function (t) {
      var on = t.dataset.team === mine.team;
      t.classList.toggle("sel", on);
      t.setAttribute("aria-pressed", on);
      gsap.to(t.querySelector(".chk"), {
        opacity: on ? 1 : 0,
        scale: on ? 1 : 0.4,
        duration: 0.4,
        ease: "back.out(2)",
      });
    });
    $("#voted").textContent =
      "Welcome to Team " +
      (mine.team === "boy" ? "Boy" : "Girl") +
      ", " +
      mine.name +
      "!";
    unlock();
  }
  $$(".team").forEach(function (t) {
    t.addEventListener("click", function () {
      var name = $("#gName").value.trim() || (mine && mine.name);
      if (!name) {
        $("#gName").focus();
        toast("Please add your name first");
        gsap.fromTo(
          "#gName",
          { x: -10 },
          { x: 0, duration: 0.6, ease: "elastic.out(1,.3)" },
        );
        return;
      }
      if (mine && mine.team === t.dataset.team) return;
      if (mine) votes[mine.team]--;
      votes[t.dataset.team]++;
      mine = { name: name, team: t.dataset.team };
      store.set("mine", mine);
      store.set("votes", votes);
      meter();
      markMine();
      gsap.fromTo(
        t.querySelector("img"),
        { y: 0 },
        { y: -16, duration: 0.35, yoyo: true, repeat: 1, ease: "power2.out" },
      );
      var r = t.getBoundingClientRect();
      burst(
        r.left + r.width / 2,
        r.top + 50,
        t.dataset.team === "boy"
          ? ["#8aa6c1", "#c7d6e4", "#d9c29a", "#fff"]
          : ["#c98d99", "#ecc9cf", "#d9c29a", "#fff"],
        60,
        0.8,
      );
      toast("Vote counted. The reveal is unlocked!");
    });
  });
  meter();
  if (mine) {
    $("#gName").value = mine.name;
    markMine();
  }

  /* ---------- reveal ---------- */
  var taps = 0,
    popped = false,
    idle = gsap.to("#big", {
      y: -14,
      rotation: 2,
      duration: 1.8,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
      paused: true,
    });
  function unlock() {
    var l = $("#lock");
    if (l && !l.dataset.gone) {
      l.dataset.gone = 1;
      gsap.to(l, {
        opacity: 0,
        scale: 0.97,
        duration: 0.5,
        onComplete: function () {
          l.remove();
        },
      });
      idle.play();
    }
  }
  function hit() {
    if (popped || $("#lock")) return;
    taps++;
    $$(".dots i").forEach(function (d, i) {
      d.classList.toggle("on", i < taps);
    });
    if (navigator.vibrate) navigator.vibrate(25);
    if (taps < 3) {
      gsap
        .timeline()
        .to("#big", {
          scale: 1 + taps * 0.14,
          duration: 0.25,
          ease: "back.out(3)",
        })
        .to(
          "#big",
          {
            rotation: taps % 2 ? -7 : 7,
            duration: 0.07,
            yoyo: true,
            repeat: 5,
          },
          "<",
        )
        .to("#big", { rotation: 0, duration: 0.1 });
      return;
    }
    popped = true;
    idle.kill();
    if (navigator.vibrate) navigator.vibrate([50, 30, 140]);
    var girl = GENDER === "girl",
      r = $("#big").getBoundingClientRect();
    var pal = girl
      ? ["#c98d99", "#e7b6bf", "#f3d9dc", "#d9c29a", "#b38f55", "#fff"]
      : ["#8aa6c1", "#b9cde0", "#dbe6f0", "#d9c29a", "#b38f55", "#fff"];
    gsap
      .timeline()
      .to("#big", { scale: 1.62, duration: 0.16, ease: "power4.in" })
      .add(function () {
        burst(r.left + r.width / 2, r.top + r.height * 0.35, pal, 260, 1.15);
        setTimeout(function () {
          burst(innerWidth * 0.1, innerHeight * 0.3, pal, 90);
          burst(innerWidth * 0.9, innerHeight * 0.3, pal, 90);
        }, 260);
      })
      .to("#big,#taps", { opacity: 0, scale: 2.3, duration: 0.14 })
      .set("#big,#taps", { display: "none" })
      .add(function () {
        document.body.classList.add(girl ? "is-girl" : "is-boy");
        showResult(girl);
      });
  }
  $("#big").addEventListener("click", hit);
  $("#big").addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") hit();
  });
  function showResult(girl) {
    $("#rImg").src = girl ? "/img/girls.webp" : "/img/boys.webp";
    var w = girl ? "Girl" : "Boy";
    $("#rWord").innerHTML = w
      .split("")
      .map(function (c) {
        return "<span>" + c + "</span>";
      })
      .join("");
    $("#rLine").textContent = girl
      ? "Bring all things pink and pretty"
      : "Bring all things blue and bold";
    if (mine) {
      var right = mine.team === GENDER;
      $("#verdict").hidden = false;
      $("#verdict").textContent = right
        ? "You guessed right, " + mine.name + "!"
        : "So close, " + mine.name + ". Team " + w + " wins!";
    }
    gsap.set("#result", { opacity: 1, pointerEvents: "auto" });
    gsap.to("#wash", { opacity: 0.55, duration: 1.6 });
    gsap
      .timeline()
      .from("#rImg", {
        y: 220,
        opacity: 0,
        scale: 0.7,
        duration: 1.2,
        ease: "back.out(1.3)",
      })
      .from("#result small", { y: 14, opacity: 0, duration: 0.5 }, "-=.6")
      .from(
        "#rWord span",
        {
          y: 70,
          opacity: 0,
          scale: 0.4,
          rotation: function () {
            return gsap.utils.random(-25, 25);
          },
          stagger: 0.08,
          duration: 0.9,
          ease: "back.out(2)",
        },
        "-=.3",
      )
      .from("#rLine", { y: 12, opacity: 0, duration: 0.5 }, "-=.4")
      .from(
        "#verdict",
        { scale: 0.6, opacity: 0, duration: 0.5, ease: "back.out(2)" },
        "-=.2",
      )
      .add(function () {
        gsap.to("#rImg", {
          y: -10,
          duration: 2.4,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });
      });
    for (var i = 0; i < 7; i++)
      (function (i) {
        setTimeout(function () {
          tinted(girl);
        }, i * 260);
      })(i);
    palette(girl);
  }
  function tinted(girl) {
    var cols = girl
      ? [
          "rgba(201,141,153,.55)",
          "rgba(236,201,207,.8)",
          "rgba(217,194,154,.5)",
        ]
      : [
          "rgba(138,166,193,.55)",
          "rgba(199,214,228,.8)",
          "rgba(217,194,154,.5)",
        ];
    for (var k = 0; k < 3; k++) mote(true, cols);
  }
  function palette(girl) {
    var sw = girl
      ? ["#f6e3e5", "#ecc9cf", "#d7a2ad", "#fbf8f1"]
      : ["#e2ebf3", "#c3d4e4", "#93afc8", "#fbf8f1"];
    $$("#palette i").forEach(function (s, i) {
      gsap.to(s, {
        backgroundColor: sw[i],
        duration: 0.9,
        delay: 0.4 + i * 0.1,
      });
    });
    gsap.fromTo(
      "#palette i",
      { scale: 0.6 },
      {
        scale: 1,
        duration: 0.7,
        stagger: 0.1,
        ease: "back.out(2.2)",
        delay: 0.4,
      },
    );
    $("#palLead").textContent = girl
      ? "It's a girl! Think blush, rose and soft pink."
      : "It's a boy! Think powder blue, sky and soft navy.";
    $("#palNote").textContent = girl
      ? "Blush · Rose · Peony · Cream"
      : "Powder · Sky · Cornflower · Cream";
  }

  /* ---------- gifts ---------- */
  var GIFTS = [
    { c: "essentials", img: "diapers", n: "Diapers", d: "Sizes 1 and 2" },
    {
      c: "essentials",
      img: "bottle",
      n: "Feeding bottles",
      d: "Anti-colic, 4oz and 9oz",
    },
    {
      c: "essentials",
      img: "pacifier",
      n: "Pacifiers",
      d: "Newborn, BPA-free",
    },
    {
      c: "clothes",
      img: "onesie",
      n: "Onesies",
      d: "0–3 months, reveal colour",
    },
    { c: "clothes", img: "booties", n: "Knitted booties", d: "For tiny toes" },
    {
      c: "clothes",
      img: "muslin",
      n: "Muslin swaddles",
      d: "Soft, breathable, 3-pack",
    },
    {
      c: "play",
      img: "teddy",
      n: "Cuddly teddy",
      d: "Baby's first best friend",
    },
    { c: "play", img: "rattle", n: "Wooden rattle", d: "Natural, baby-safe" },
  ];
  var claimed = store.get("claimed", { 1: "Aunty Bisi", 5: "The Okafors" }),
    cat = "all";
  function drawGifts() {
    var list = $("#giftList");
    list.innerHTML = "";
    var me = (mine && mine.name) || "You";
    GIFTS.forEach(function (g, ix) {
      if (cat !== "all" && g.c !== cat) return;
      var by = claimed[ix],
        mineG = by === me;
      var el = document.createElement("div");
      el.className = "gift";
      el.innerHTML =
        '<div class="ph"><img src="/img/g-' +
        g.img +
        '.webp" alt="' +
        esc(g.n) +
        '" loading="lazy"></div><div class="tx"><b>' +
        esc(g.n) +
        "</b><p>" +
        (by
          ? mineG
            ? "You're bringing this"
            : "Claimed by " + esc(by)
          : esc(g.d)) +
        '</p><button class="claim' +
        (mineG ? " on" : "") +
        '"' +
        (by && !mineG ? " disabled" : "") +
        ">" +
        (mineG ? "Claimed" : by ? "Taken" : "I'll bring this") +
        "</button></div>";
      el.querySelector("button").addEventListener("click", function () {
        if (by && !mineG) return;
        if (mineG) delete claimed[ix];
        else {
          claimed[ix] = me;
          toast("Thank you! The parents will see this.");
          var r = el.getBoundingClientRect();
          burst(r.left + r.width / 2, r.top + r.height / 2, NEUTRAL, 40, 0.6);
        }
        store.set("claimed", claimed);
        drawGifts();
      });
      el.addEventListener("pointerenter", function () {
        gsap.to(el.querySelector(".ph img"), { scale: 1.06, duration: 0.5 });
      });
      el.addEventListener("pointerleave", function () {
        gsap.to(el.querySelector(".ph img"), { scale: 1, duration: 0.5 });
      });
      list.appendChild(el);
    });
    gsap.from("#giftList .gift", {
      y: 18,
      opacity: 0,
      stagger: 0.05,
      duration: 0.45,
      ease: "power2.out",
    });
  }
  $$(".gtab").forEach(function (b) {
    b.addEventListener("click", function () {
      $$(".gtab").forEach(function (x) {
        x.classList.toggle("on", x === b);
      });
      cat = b.dataset.cat;
      drawGifts();
    });
  });
  drawGifts();
  $("#copyAcct").addEventListener("click", function () {
    try {
      navigator.clipboard.writeText("0123456789");
    } catch (e) {}
    toast("Account number copied");
  });

  /* ---------- messages + voice notes ---------- */
  var SEED = [
    {
      n: "Aunty Bisi",
      t: "girl",
      m: "Welcome, little one. You are already so loved.",
    },
    { n: "Grandma Ade", t: "girl", m: "", v: 1 },
    {
      n: "Kunle",
      t: "boy",
      m: "Can't wait to teach you football. Team Boy all the way!",
    },
  ];
  var wall = $("#wall");
  function waveHTML() {
    var h = "";
    for (var i = 0; i < 28; i++)
      h += '<i style="height:' + (18 + Math.random() * 82) + '%"></i>';
    return h;
  }
  function addNote(o, fresh) {
    var el = document.createElement("div");
    el.className = "note";
    var tag = o.t
      ? '<span class="team-tag ' +
        o.t +
        '">Team ' +
        (o.t === "boy" ? "Boy" : "Girl") +
        "</span>"
      : "";
    var body = o.m ? "<q>" + esc(o.m) + "</q>" : "";
    if (o.v)
      body +=
        '<div class="vplay"' +
        (o.m ? "" : ' style="margin-top:22px"') +
        '><button aria-label="Play voice note"><svg><use href="#i-play"/></svg></button><div class="wave">' +
        waveHTML() +
        "</div></div>";
    el.innerHTML =
      body +
      '<div class="who"><i>' +
      esc(o.n.charAt(0)) +
      "</i>" +
      esc(o.n) +
      tag +
      "</div>";
    var pb = el.querySelector(".vplay button");
    if (pb) {
      var a = o.url ? new Audio(o.url) : null,
        bars = el.querySelectorAll(".wave i"),
        anim = null;
      var stop = function () {
        pb.dataset.p = "";
        pb.innerHTML = '<svg><use href="#i-play"/></svg>';
        if (anim) anim.kill();
        gsap.to(bars, { opacity: 1, scaleY: 1, duration: 0.2 });
      };
      pb.addEventListener("click", function () {
        if (pb.dataset.p) {
          if (a) a.pause();
          stop();
          return;
        }
        pb.dataset.p = "1";
        pb.innerHTML = '<svg><use href="#i-pause"/></svg>';
        anim = gsap.fromTo(
          bars,
          { scaleY: 0.4, opacity: 0.5 },
          {
            scaleY: 1,
            opacity: 1,
            stagger: { each: 0.05, repeat: -1, yoyo: true },
            duration: 0.3,
          },
        );
        if (a) {
          a.currentTime = 0;
          a.play().catch(stop);
          a.onended = stop;
        } else setTimeout(stop, 3200);
      });
    }
    if (fresh) {
      wall.insertBefore(el, wall.firstChild);
      wall.scrollTo({ left: 0, behavior: "smooth" });
      gsap.from(el, {
        scale: 0.75,
        opacity: 0,
        rotation: -3,
        duration: 0.8,
        ease: "back.out(1.8)",
      });
    } else wall.appendChild(el);
  }
  SEED.forEach(function (o) {
    addNote(o);
  });

  var rec = null,
    chunks = [],
    voiceURL = null,
    secs = 0,
    timer = null,
    stream = null,
    idleTxt = $("#recTxt").innerHTML;
  $("#recBtn").addEventListener("click", function () {
    var btn = $("#recBtn");
    if (rec && rec.state === "recording") {
      rec.stop();
      return;
    }
    if (!navigator.mediaDevices || !window.MediaRecorder) {
      toast("Voice notes need a newer browser");
      return;
    }
    navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then(function (s) {
        stream = s;
        chunks = [];
        rec = new MediaRecorder(s);
        rec.ondataavailable = function (e) {
          if (e.data.size) chunks.push(e.data);
        };
        rec.onstop = function () {
          clearInterval(timer);
          stream.getTracks().forEach(function (t) {
            t.stop();
          });
          voiceURL = URL.createObjectURL(
            new Blob(chunks, { type: rec.mimeType || "audio/webm" }),
          );
          btn.classList.remove("live");
          btn.innerHTML = '<svg><use href="#i-mic"/></svg>';
          $("#recTxt").innerHTML =
            "<b>Voice note ready · " +
            secs +
            "s</b><br>Tap the mic to record again.";
        };
        rec.start();
        secs = 0;
        btn.classList.add("live");
        btn.innerHTML = '<svg><use href="#i-stop"/></svg>';
        $("#recTxt").innerHTML = "<b>Recording · 0s</b><br>Tap to stop.";
        timer = setInterval(function () {
          secs++;
          $("#recTxt").innerHTML =
            "<b>Recording · " + secs + "s</b><br>Tap to stop.";
          if (secs >= 60) rec.stop();
        }, 1000);
      })
      .catch(function () {
        toast("Microphone isn't available here");
      });
  });
  $("#sendMsg").addEventListener("click", function () {
    var n = $("#mName").value.trim() || (mine && mine.name),
      m = $("#mText").value.trim();
    if (!n) {
      toast("Please add your name");
      $("#mName").focus();
      return;
    }
    if (!m && !voiceURL) {
      toast("Write a message or record a voice note");
      return;
    }
    addNote(
      { n: n, m: m, t: mine && mine.team, v: !!voiceURL, url: voiceURL },
      true,
    );
    $("#mText").value = "";
    voiceURL = null;
    $("#recTxt").innerHTML = idleTxt;
    var r = $("#sendMsg").getBoundingClientRect();
    burst(r.left + r.width / 2, r.top, NEUTRAL, 50, 0.7);
    toast("Sent with love");
  });

  /* ---------- rsvp ---------- */
  var rs = store.get("rsvp", null),
    cnt = 1;
  function rsvpDone(r, anim) {
    $("#rForm").hidden = true;
    $("#rDone").hidden = false;
    $("#rTitle").textContent = r.yes
      ? "See you there, " + r.name.split(" ")[0] + "!"
      : "We'll miss you, " + r.name.split(" ")[0];
    $("#rMsg").textContent = r.yes
      ? "We've saved " +
        r.count +
        (r.count > 1 ? " seats" : " seat") +
        " for you. Now cast your guess below."
      : "Thank you for letting us know. You can still leave baby a note below.";
    if (!$("#gName").value) $("#gName").value = r.name;
    if (!$("#mName").value) $("#mName").value = r.name;
    if (anim) {
      var len = $("#rDone path").getTotalLength();
      gsap
        .timeline()
        .from("#rDone", {
          y: 20,
          opacity: 0,
          scale: 0.96,
          duration: 0.6,
          ease: "power3.out",
        })
        .fromTo(
          "#rDone circle",
          { strokeDasharray: 151, strokeDashoffset: 151 },
          { strokeDashoffset: 0, duration: 0.6, ease: "power2.out" },
          "-=.2",
        )
        .fromTo(
          "#rDone path",
          { strokeDasharray: len, strokeDashoffset: len },
          { strokeDashoffset: 0, duration: 0.4, ease: "power2.out" },
          "-=.1",
        )
        .from(
          "#rTitle,#rMsg,#rEdit",
          { y: 10, opacity: 0, stagger: 0.08, duration: 0.5 },
          "-=.2",
        );
      if (r.yes) {
        var b = $("#rDone").getBoundingClientRect();
        burst(b.left + b.width / 2, b.top + 40, NEUTRAL, 90, 0.8);
      }
    }
  }
  $$(".r-count button").forEach(function (b) {
    b.addEventListener("click", function () {
      cnt = Math.max(1, Math.min(6, cnt + Number(b.dataset.d)));
      $("#rCount").textContent = cnt;
      gsap.fromTo(
        "#rCount",
        { y: b.dataset.d > 0 ? -8 : 8, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.3 },
      );
    });
  });
  function answer(yes) {
    var n = $("#rName").value.trim();
    if (!n) {
      $("#rName").focus();
      toast("Please add your name");
      gsap.fromTo(
        "#rName",
        { x: -10 },
        { x: 0, duration: 0.6, ease: "elastic.out(1,.3)" },
      );
      return;
    }
    rs = { name: n, yes: yes, count: yes ? cnt : 0 };
    store.set("rsvp", rs);
    gsap.to("#rForm", {
      opacity: 0,
      y: -10,
      duration: 0.3,
      onComplete: function () {
        gsap.set("#rForm", { clearProps: "all" });
        rsvpDone(rs, true);
      },
    });
  }
  $("#rYes").addEventListener("click", function () {
    answer(true);
  });
  $("#rNo").addEventListener("click", function () {
    answer(false);
  });
  $("#rEdit").addEventListener("click", function () {
    $("#rDone").hidden = true;
    $("#rForm").hidden = false;
    $("#rName").value = rs ? rs.name : "";
    gsap.from("#rForm", {
      y: 16,
      opacity: 0,
      duration: 0.5,
      ease: "power3.out",
    });
  });
  if (rs) rsvpDone(rs, false);

  /* ---------- fun ---------- */
  var polls = store.get("polls", {
      looks: { Mum: 12, Dad: 9 },
      hair: { "Full hair": 15, "No hair": 7 },
    }),
    pv = store.get("pv", {});
  function drawPoll(card) {
    var k = card.dataset.poll,
      p = polls[k],
      t = 0,
      key;
    for (key in p) t += p[key];
    card.querySelectorAll(".opt").forEach(function (o) {
      var pc = Math.round(((p[o.dataset.k] || 0) / t) * 100);
      o.querySelector("em").textContent = pv[k] ? pc + "%" : "";
      o.querySelector("i").style.width = pv[k] ? pc + "%" : "0";
      o.classList.toggle("mine", pv[k] === o.dataset.k);
    });
  }
  $$(".poll").forEach(function (card) {
    drawPoll(card);
    card.querySelectorAll(".opt").forEach(function (o) {
      o.addEventListener("click", function () {
        var k = card.dataset.poll;
        if (pv[k] === o.dataset.k) return;
        if (pv[k]) polls[k][pv[k]]--;
        polls[k][o.dataset.k]++;
        pv[k] = o.dataset.k;
        store.set("polls", polls);
        store.set("pv", pv);
        drawPoll(card);
      });
    });
  });
  var wt = $("#wt");
  wt.value = store.get("wt", 3.4);
  $("#wtv").textContent = Number(wt.value).toFixed(1) + " kg";
  wt.addEventListener("input", function () {
    $("#wtv").textContent = Number(wt.value).toFixed(1) + " kg";
    store.set("wt", wt.value);
  });
  function addName() {
    var v = $("#nm").value.trim();
    if (!v) return;
    var s = document.createElement("span");
    s.textContent = v;
    $("#names").appendChild(s);
    gsap.from(s, { scale: 0, duration: 0.6, ease: "back.out(2.4)" });
    $("#nm").value = "";
  }
  $("#addNm").addEventListener("click", addName);
  $("#nm").addEventListener("keydown", function (e) {
    if (e.key === "Enter") addName();
  });
}
