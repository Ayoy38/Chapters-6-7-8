"use strict";
/* ================= CHAPTER 8 · SECRETS BENEATH OUR FEET =================
   Lesson 1 = c8a1-c8a6 (soil and water)   Lesson 2 = c8b1-c8b4 (giant statues)   + General Exercise + Keys
   Questions live in questions8.js, Keys cards in keys8.js                                                */
const L8A = lessonFromCfg(CFG.chapter8.lesson1);
const L8B = lessonFromCfg(CFG.chapter8.lesson2);
[L8A.d, L8A.o, L8B.d, L8B.o].forEach((k) => {
  state[k] = state[k] || [];
});
function resetCh8() {
  state[L8A.d] = [];
  state[L8A.o] = [];
  state[L8B.d] = [];
  state[L8B.o] = [];
  save();
}
const first8 = (L) => {
  let i = 0;
  while (i < L.stages.length - 1 && state[L.d].includes(L.stages[i].id)) i++;
  return L.stages[i].id;
};
function complete8(L, id) {
  if (!state[L.d].includes(id)) {
    state[L.d].push(id);
    save();
  }
  if (nextBtn) {
    nextBtn.disabled = false;
    nextBtn.style.opacity = 1;
  }
}

/* ---------- calm pharaonic music (made in the browser, very quiet) ---------- */
const Music8 = (() => {
  let timer = null,
    nextT = 0,
    step = 0,
    master = null;
  const M = CFG.chapter8.music;
  const D = M.scale; /* D phrygian dominant */
  const MEL = M.melody;
  const PAT = M.pattern;
  function bus(a) {
    if (master) return master;
    master = a.createGain();
    master.gain.value = M.master;
    const dl = a.createDelay(1),
      fb = a.createGain(),
      lp = a.createBiquadFilter();
    dl.delayTime.value = M.delaySec;
    fb.gain.value = M.feedback;
    lp.type = "lowpass";
    lp.frequency.value = M.lowpass;
    master.connect(a.destination);
    master.connect(dl);
    dl.connect(lp);
    lp.connect(fb);
    fb.connect(dl);
    lp.connect(a.destination);
    return master;
  }
  function pluck(a, f, t, d, v) {
    const g = a.createGain(),
      lp = a.createBiquadFilter(),
      o = a.createOscillator(),
      o2 = a.createOscillator();
    o.type = "triangle";
    o2.type = "sine";
    o.frequency.value = f;
    o2.frequency.value = f * 2;
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(2600, t);
    lp.frequency.exponentialRampToValueAtTime(500, t + d);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(lp);
    o2.connect(lp);
    lp.connect(g);
    g.connect(bus(a));
    o.start(t);
    o2.start(t);
    o.stop(t + d + 0.05);
    o2.stop(t + d + 0.05);
  }
  function drone(a, t, d) {
    const g = a.createGain(),
      o = a.createOscillator();
    o.type = "sine";
    o.frequency.value = CFG.chapter8.music.droneHz;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.035, t + 0.8);
    g.gain.linearRampToValueAtTime(0.0001, t + d);
    o.connect(g);
    g.connect(bus(a));
    o.start(t);
    o.stop(t + d + 0.05);
  }
  function drum(a, t, v) {
    const g = a.createGain(),
      o = a.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(130, t);
    o.frequency.exponentialRampToValueAtTime(62, t + 0.18);
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    o.connect(g);
    g.connect(bus(a));
    o.start(t);
    o.stop(t + 0.35);
  }
  function tick() {
    if (state.muted) return;
    const a = audio();
    if (!a) return;
    if (nextT < a.currentTime) nextT = a.currentTime + 0.1;
    while (nextT < a.currentTime + 1.2) {
      const s = step % 32,
        B = CFG.chapter8.music.eighthSec; /* eighth note, about 70 bpm */
      if (s % 16 === 0) drone(a, nextT, B * 16);
      if (s % 8 === 0) drum(a, nextT, 0.07);
      if (s % 8 === 4) drum(a, nextT, 0.035);
      if (PAT[s] && MEL[s] >= 0) pluck(a, D[MEL[s]], nextT, 0.9, 0.055);
      nextT += B;
      step++;
    }
  }
  return {
    start() {
      if (timer || state.muted) return;
      if (!audio()) return;
      timer = setInterval(tick, 300);
      tick();
    },
    stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    },
  };
})();
const _modal8 = modal;
modal = function (...a) {
  const d = _modal8(...a);
  if (current.startsWith("c8")) d.style.background = "rgba(255,243,205,.6)";
  return d;
};
const _go8 = go;
go = function (n, a) {
  try {
    typeof n === "string" && n.startsWith("c8")
      ? Music8.start()
      : Music8.stop();
  } catch (e) {}
  return _go8(n, a);
};
document.addEventListener(
  "click",
  () => {
    try {
      if (current.startsWith("c8")) Music8.start();
    } catch (e) {}
  },
  true,
);

/* ---------- frame: stone sidebar with the icons from the design ---------- */
function chrome8(L, i) {
  const S = L.stages,
    done = state[L.d],
    opn = state[L.o];
  const unl = (k) => stageIsOpen(k, S, done, opn);
  const side = el("div", "", $stage);
  side.id = "side8";
  let tip;
  const lg = el("img", "", side);
  lg.src = asset("logo_ch8");
  const showTip = (t, e) => {
    tip && tip.remove();
    tip = el("div", "", $stage, t);
    tip.id = "tip8";
    css(tip, { top: e.parentElement.offsetTop + e.offsetTop + 30 });
    const x = tip;
    setTimeout(() => x.remove(), CFG.ui.tipMs);
  };
  S.forEach((s, k) => {
    const open = unl(k),
      b = el(
        "div",
        "p8" + (k === i ? " now" : "") + (open ? "" : " locked"),
        side,
      );
    b.title = s.name;
    const p = el("img", "", b);
    p.src = asset(L.pill + (k + 1));
    p.draggable = false;
    el("b", "", b, done.includes(s.id) ? "✅" : open ? "" : "🔒");
    let hold;
    b.onpointerdown = () => {
      if (!open)
        hold = setTimeout(() => {
          opn.push(s.id);
          save();
          sfx.win();
          go(s.id);
        }, CFG.ui.unlockHoldMs);
    };
    b.onpointerup =
      b.onpointerleave =
      b.onpointercancel =
        () => clearTimeout(hold);
    b.onclick = () => {
      if (open) {
        sfx.click();
        if (k !== i) go(s.id);
        else showTip(s.name, b);
      } else showTip("🔒 " + s.name, b);
    };
  });
  const bar = el("div", "", $stage);
  bar.id = "bar8";
  el("i", "", bar).style.width = (done.length / S.length) * 100 + "%";
  const nav = (t, right, fn, title) => {
    const b = el("button", "round", $stage, t);
    css(b, { right, bottom: 16 });
    b.title = title;
    b.onclick = () => {
      sfx.click();
      fn();
    };
    return b;
  };
  nav("⏮", 280, () => go(i ? S[i - 1].id : "c8menu"), "Previous");
  nav("🔁", 192, () => go(S[i].id), "Replay");
  nav("🏠", 104, () => go("c8menu"), "Lessons");
  nextBtn = nav(
    "⏭",
    16,
    () => go(i < S.length - 1 ? S[i + 1].id : L.end),
    "Next",
  );
  const can = canAdvance(S[i].id, done);
  nextBtn.disabled = !can;
  nextBtn.style.opacity = can ? 1 : 0.4;
}
const S8 = (L, i, fn) => (arg) => {
  fn(arg);
  chrome8(L, i);
};
/* standing picture: bottom edge on the ground line */
function stand(name, x, w, groundY, parent) {
  const e = img(name, x, 0, w, parent);
  e.style.top = "auto";
  e.style.bottom = CFG.app.stage.height - groundY + "px";
  return e;
}
function say8(text, x, y, w, parent) {
  const b = el(
    "div",
    "card pop",
    parent || $scene,
    `<p class="med" style="font-size:31px">${text}</p>`,
  );
  css(b, { left: x, top: y, width: w, padding: "12px 22px" });
  return b;
}
const ask8 = (html, opts, fn, x, y, w) => {
  /* a small question card with buttons, calls fn(label) */
  const c = el(
    "div",
    "card pop",
    $scene,
    `<p class="med" style="font-size:32px">${html}</p>`,
  );
  css(c, { left: x, top: y, width: w, padding: "14px 24px" });
  const row = el("div", "", c);
  css(row, {
    display: "flex",
    gap: 20,
    justifyContent: "center",
    marginTop: 12,
    flexWrap: "wrap",
  });
  opts.forEach((o) => {
    const b = button(
      o,
      { cls: "small blue" },
      () => {
        c.remove();
        fn(o);
      },
      row,
    );
    b.style.position = "static";
  });
  return c;
};

/* ---------- opening + chapter menu (your designs) ---------- */
SCENES.c8open = () => {
  bg("open8");
  const h = el("button", "hz8", $scene);
  css(h, { left: 300, top: 690, width: 1000, height: 140, borderRadius: 70 });
  h.setAttribute("aria-label", "start the chapter");
  h.onclick = () => {
    sfx.win();
    go("c8menu");
  };
  button("⬅ Chapters", { cls: "small blue", left: 30, top: 24 }, () =>
    go("chapters"),
  );
};
SCENES.c8menu = () => {
  bg("menu8");
  const zone = (x, y, w, h, fn, done) => {
    const b = el("button", "hz8", $scene);
    css(b, { left: x, top: y, width: w, height: h });
    b.onclick = () => {
      sfx.click();
      fn();
    };
    if (done) {
      const t = el("div", "tag", $scene, "✅ Done");
      css(t, {
        left: x + w - 130,
        top: y - 12,
        background: "#35b52d",
        fontSize: 26,
        zIndex: 12,
      });
    }
  };
  const H = CFG.chapter8.menuHotspots;
  zone(
    H.lesson1.x,
    H.lesson1.y,
    H.lesson1.w,
    H.lesson1.h,
    () => go(first8(L8A)),
    state[L8A.d].length >= L8A.stages.length,
  );
  zone(
    H.lesson2.x,
    H.lesson2.y,
    H.lesson2.w,
    H.lesson2.h,
    () => go(first8(L8B)),
    state[L8B.d].length >= L8B.stages.length,
  );
  zone(H.exercise.x, H.exercise.y, H.exercise.w, H.exercise.h, () => go("c8g"));
  zone(H.keys.x, H.keys.y, H.keys.w, H.keys.h, () => go("c8keys"));
  button("⬅ Chapters", { cls: "small blue", left: 30, top: 24 }, () =>
    go("chapters"),
  );
  button("🔄 New class", { cls: "small white", right: 200, top: 20 }, () =>
    modal(
      '<p class="say">Start again for a new class?</p><p class="med">Chapter 8 stages will be locked again.</p>',
      [
        ["Cancel", null, "white"],
        [
          "Yes, restart",
          () => {
            resetCh8();
            go("c8menu");
          },
          "",
        ],
      ],
      900,
    ),
  );
};

/* ---------- a plant drawn in code: set(0..1 wilt, ms), grow(size) ---------- */
function plant8(parent, x, y, w, soil, start) {
  /* image plant: soil 'clay'|'sandy'; states seedling / grown / wilted (sandy only). API: set(0|1) wilt, grow(size) */
  const k = soil === "clay" ? "clay" : "sand",
    h = w * 1.25,
    d = div(x, y, w, h, parent),
    im = {};
  (k === "clay"
    ? ["seedling", "grown"]
    : ["seedling", "wilted", "grown"]
  ).forEach((n) => {
    const e = img("pl_" + k + "_" + n, 0, 0, w, d);
    css(e, {
      position: "absolute",
      left: 0,
      top: 0,
      width: w,
      height: h,
      opacity: 0,
      transition: "opacity .9s ease",
      filter: "drop-shadow(0 8px 8px #0004)",
    });
    im[n] = e;
  });
  d.style.transformOrigin = "50% 100%";
  d.style.transition = "transform 1s cubic-bezier(.3,1.6,.5,1)";
  let cur = start || "grown";
  im[cur].style.opacity = 1;
  const show = (n, ms) => {
    if (!im[n] || n === cur) return wait(ms || 1);
    im[cur].style.transitionDuration = ms / 1000 + "s";
    im[n].style.transitionDuration = ms / 1000 + "s";
    im[cur].style.opacity = 0;
    im[n].style.opacity = 1;
    cur = n;
    d.style.transform =
      n === "grown"
        ? "scale(1.04)"
        : n === "seedling"
          ? "scale(.96)"
          : "scale(1)";
    return wait(ms);
  };
  d.set = (t, ms = 1600) =>
    show(t >= 0.5 && k === "sand" ? "wilted" : "grown", ms);
  d.grow = (sz, ms = 1600) => show(sz <= 0.6 ? "seedling" : "grown", ms);
  return d;
}
function stamp8(text, x, y, color) {
  const s = el("div", "", $scene, text);
  css(s, {
    position: "absolute",
    left: x,
    top: y,
    padding: "8px 26px",
    border: "7px solid " + (color || "#c2263f"),
    color: color || "#c2263f",
    borderRadius: 14,
    fontSize: 44,
    fontWeight: 900,
    rotate: "-8deg",
    background: "#fff8",
    zIndex: 30,
    transform: "scale(2.4)",
    opacity: 0,
    transition: "all .35s cubic-bezier(.3,1.6,.5,1)",
  });
  setTimeout(() => {
    s.style.transform = "scale(1)";
    s.style.opacity = 1;
  }, 30);
  return s;
}

/* =============== LESSON 1 · A1 · CASE FILE: THE THIRSTY PLANT =============== */
SCENES.c8a1 = S8(L8A, 0, () => {
  bg("bg_rain8");
  el("div", "title", $scene, "🔎 Case File: The Thirsty Plant");
  const kk = stand("kiko_think", 235, 230, 800, $scene);
  kk.classList.add("float");
  const P1 = plant8($scene, 640, 440, 250, "clay"),
    P2 = plant8($scene, 1120, 440, 250, "sandy");
  const tg = (t, x) => {
    const e = el("div", "tag y", $scene, t);
    css(e, { left: x, top: 392, fontSize: 30 });
  };
  tg("Plant A · clay soil", 630);
  tg("Plant B · sandy soil", 1100);
  const cl1 = img("cloud_rain", 580, 110, 380),
    cl2 = img("cloud_rain", 1060, 110, 380);
  cl1.classList.add("float");
  cl2.classList.add("float");
  const drops = [];
  const mkDrops = (x0, x1) => {
    for (let n = 0; n < 26; n++) {
      const d = el("div", "rd8", $scene);
      css(d, { left: x0 + Math.random() * (x1 - x0), top: 260 });
      d.style.setProperty("--fall", "480px");
      d.style.animationDelay = Math.random() * 0.75 + "s";
      d.style.opacity = 1;
      drops.push(d);
    }
  };
  const info = say8(
    "Kiko planted two plants. <b>Same seeds. Same rain.</b>",
    420,
    95,
    860,
  );
  const rain = button(
    "☔ Make it rain!",
    { cls: "blue", left: 690, top: 795, fontSize: 40 },
    () => {
      rain.remove();
      sfx.wind(3, 0.18);
      mkDrops(600, 880);
      mkDrops(1080, 1360);
      setTimeout(() => drops.forEach((d) => d.remove()), 3200);
      setTimeout(() => {
        info.querySelector("p").innerHTML =
          "Both plants are happy. 🌱 Now let's wait a few days…";
        const sun = button(
          "☀️ 3 days later",
          { cls: "yellow", left: 690, top: 795, fontSize: 40 },
          async () => {
            sun.remove();
            sfx.good();
            const day = el("div", "tag", $scene, "☀️ Day 3");
            css(day, { left: 740, top: 330, fontSize: 48, zIndex: 30 });
            await Promise.all([P1.set(0, 800), P2.set(1, 2400)]);
            sfx.bad();
            info.querySelector("p").innerHTML =
              "<b>Plant A</b> is fine. <b>Plant B</b> is thirsty! 🥀<br>Same rain. Different results. <b>WHY?</b>";
            stamp8("CASE OPENED", 780, 590, "#c2263f");
            complete8(L8A, "c8a1");
          },
          "",
        );
      }, 3400);
    },
  );
  rain.style.zIndex = 30;
});

/* =============== A2 · MEET THE SOILS =============== */
SCENES.c8a2 = S8(L8A, 1, () => {
  bg("bg_zoom8");
  el("div", "title", $scene, "🔎 Clue 1: Meet the Soils");
  stand("clay_char", 270, 190, 420, $scene);
  const zc = img("soil_clay_zoom", 470, 95, 320);
  const zs = img("soil_sand_zoom", 800, 95, 320);
  stand("sandy_char", 1150, 190, 420, $scene);
  const t1 = el("div", "tag", $scene, "Clay soil");
  css(t1, { left: 480, top: 445, fontSize: 30 });
  const t2 = el("div", "tag", $scene, "Sandy soil");
  css(t2, { left: 830, top: 445, fontSize: 30 });
  const card = el("div", "card", $scene);
  css(card, { left: 300, top: 500, width: 1160, padding: "12px 20px" });
  const ROWS = [
    ["Texture", "Smooth", "Rough"],
    ["Particle size", "Small and fine", "Large"],
    ["Spaces between particles", "Small and narrow", "Large and wide"],
  ];
  const tbl = () =>
    `<table class="wt8"><tr><th></th><th>Clay soil</th><th>Sandy soil</th></tr>${ROWS.slice(
      0,
      n,
    )
      .map((r) => `<tr><th>${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`)
      .join("")}</table>`;
  let n = 0;
  card.innerHTML =
    '<p class="med">👆 Tap the button to discover the soils, one fact at a time.</p>';
  const nb = button(
    "🔍 Zoom in ➜",
    { cls: "green", left: 1230, top: 395, fontSize: 34 },
    () => {
      n++;
      card.innerHTML = tbl();
      sfx.good();
      [zc, zs].forEach((z) => {
        z.style.transition = "transform .4s";
        z.style.transform = "scale(1.12)";
        setTimeout(() => (z.style.transform = ""), 450);
      });
      if (n >= ROWS.length) {
        nb.remove();
        card.innerHTML =
          tbl() +
          '<p class="say" style="margin-top:12px;color:#0f4c96;font-size:38px">Different particles. Different spaces.</p>';
        css(card, { top: 476 });
        complete8(L8A, "c8a2");
      }
    },
  );
});

/* =============== A3 · WATER ESCAPE =============== */
SCENES.c8a3 = S8(L8A, 2, () => {
  bg("bg_maze8");
  el("div", "title", $scene, "🔎 Clue 2: Water Escape");
  const W = 600,
    H = 440,
    X = [255, 935],
    Y = 225;
  const mk = (x, kind) => {
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    $scene.appendChild(c);
    css(c, {
      position: "absolute",
      left: x,
      top: Y,
      borderRadius: 34,
      border: "6px solid #fff3",
      background: "#8a4a1f",
      zIndex: 3,
    });
    const g = c.getContext("2d");
    let seed = kind === "clay" ? 11 : 7;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    const r = kind === "clay" ? 10 : 36,
      st = kind === "clay" ? 21 : 84;
    for (let y = r + 4; y < H; y += st * 0.9)
      for (let x = r + (Math.round(y / st) % 2 ? st / 2 : 0); x < W; x += st) {
        const px = x + (rnd() - 0.5) * (kind === "clay" ? 2 : 10),
          py = y + (rnd() - 0.5) * (kind === "clay" ? 2 : 10),
          rr = r * (0.86 + rnd() * 0.14);
        const gr = g.createRadialGradient(
          px - rr * 0.3,
          py - rr * 0.3,
          rr * 0.1,
          px,
          py,
          rr,
        );
        if (kind === "clay") {
          gr.addColorStop(0, "#c98a55");
          gr.addColorStop(1, "#6b3a18");
        } else {
          gr.addColorStop(0, "#fff0b4");
          gr.addColorStop(1, "#d9a73f");
        }
        g.fillStyle = gr;
        g.beginPath();
        g.arc(px, py, rr, 0, 7);
        g.fill();
      }
    return c;
  };
  mk(X[0], "clay");
  mk(X[1], "sandy");
  const lab = (t, x) => {
    const e = el("div", "tag y", $scene, t);
    css(e, { left: x, top: Y + H + 16, fontSize: 28 });
  };
  lab("Clay soil · small particles · narrow spaces", X[0] - 10);
  lab("Sandy soil · large particles · wide spaces", X[1] - 10);
  const mkDrop = (x) => {
    const d = el(
      "div",
      "",
      $scene,
      '<div style="font-size:30px;line-height:44px;text-align:center">😊</div>',
    );
    css(d, {
      position: "absolute",
      left: x + W / 2 - 22,
      top: Y - 52,
      width: 44,
      height: 60,
      borderRadius: "50% 50% 50% 50%/62% 62% 38% 38%",
      background: "linear-gradient(#9fdcff,#1f8fe8)",
      border: "3px solid #fff",
      zIndex: 6,
    });
    return d;
  };
  const d1 = mkDrop(X[0]),
    d2 = mkDrop(X[1]);
  let started = false;
  const q = say8(
    "Which drop will escape first? Tap a soil, then press <b>Pour water</b>.",
    250,
    85,
    1100,
  );
  css(q, { padding: "6px 20px", zIndex: 9 });
  q.querySelector("p").style.fontSize = "28px";
  let pick = null;
  const pk = [];
  [
    ["Clay soil", X[0]],
    ["Sandy soil", X[1]],
  ].forEach(([t, x]) => {
    const b = button(
      "👆 " + t,
      { cls: "small white", left: x + 150, top: Y + H + 64 },
      () => {
        pick = t;
        pk.forEach((k) => k.classList.remove("sel"));
        b.classList.add("sel");
      },
      null,
    );
    pk.push(b);
  });
  const go1 = button(
    "💧 Pour water",
    { cls: "blue", left: 700, top: 790, fontSize: 34 },
    () => {
      if (!pick) return toast("Choose a soil first!", false);
      if (started) return;
      started = true;
      go1.remove();
      pk.forEach((b) => b.remove());
      sfx.wind(2, 0.1);
      const run = (d, ms, wob) => {
        const t0 = performance.now();
        loop(() => {
          const p = Math.min(1, (performance.now() - t0) / ms);
          d.style.top = Y - 52 + p * (H + 10) + "px";
          d.style.marginLeft = Math.sin(p * (wob / 3)) * wob + "px";
          return p < 1;
        });
        return wait(ms);
      };
      Promise.all([
        run(d1, 7000, 9),
        run(d2, 1400, 34).then(() => {
          toast("Sandy soil: the water escapes quickly!");
        }),
      ]).then(() => {
        const right = pick === "Sandy soil";
        modal(
          `<p class="say">${right ? "You predicted it! ✔" : "Now you know!"}</p><p class="med">Water escaped <b>quickly</b> through the sandy soil and <b>slowly</b> through the clay soil.<br>Why? Because of…</p>`,
          [
            [
              "The spaces between its particles are wide",
              () => {
                sfx.good();
                defn();
              },
              "green",
            ],
            [
              "Its color",
              () => {
                toast("Try again!", false);
                go("c8a3");
              },
              "white",
            ],
            [
              "It has more nutrients",
              () => {
                toast("Try again!", false);
                go("c8a3");
              },
              "white",
            ],
          ],
          1250,
        );
      });
    },
  );
  go1.style.zIndex = 30;
  function defn() {
    confetti();
    modal(
      `<p class="say">💧 Water infiltration</p><p class="med"><b>Infiltration</b> is the water soaking into the soil through the <b>spaces between its particles</b>.<br>The rate of water infiltration depends on the <b>particles size</b> of the soil.</p>`,
      [["Got it!", () => complete8(L8A, "c8a3"), "green"]],
      1150,
    );
  }
});

/* =============== A4 · WATER RACE =============== */
SCENES.c8a4 = S8(L8A, 3, () => {
  bg("bg_race8");
  el("div", "title", $scene, "🔎 Clue 3: The Water Race");
  const kk = img("kiko_hello", 235, 330, 190);
  kk.classList.add("float");
  const rig = (x, kind) => {
    const w = el("div", "", $scene);
    css(w, {
      position: "absolute",
      left: x,
      top: 330,
      width: 250,
      height: 250,
    });
    const c = el("img", "", w);
    c.src = asset("container_empty");
    css(c, {
      position: "absolute",
      left: 0,
      top: 0,
      width: 250,
      pointerEvents: "none",
    });
    const water = el("div", "", w);
    css(water, {
      position: "absolute",
      left: "14%",
      right: "14%",
      bottom: "7%",
      height: "0%",
      background: "linear-gradient(#d9f2ff,#58b4f0 35%,#1f78d1)",
      opacity: 0.88,
      borderTop: "4px solid #fff",
      boxShadow: "inset 0 0 14px #fff8",
      borderRadius: "6px 6px 18px 18px",
    });
    const cup = el("img", "", $scene);
    cup.src = kind === "clay" ? asset("cup_clay") : asset("cup_sand");
    css(cup, {
      position: "absolute",
      left: x + 18,
      top: 196,
      width: 214,
      pointerEvents: "none",
      zIndex: 3,
    });
    const top = el("div", "", $scene);
    css(top, {
      position: "absolute",
      left: x + 40,
      top: 262,
      width: 170,
      height: 0,
      background: "linear-gradient(#a8e0ff,#4aa8ec)",
      opacity: 0.75,
      borderRadius: 14,
      zIndex: 4,
    });
    const stream = el("div", "", $scene);
    css(stream, {
      position: "absolute",
      left: x + 116,
      top: 110,
      width: 18,
      height: 0,
      background: "linear-gradient(#8fd6ff,#2d8fe0)",
      borderRadius: 9,
      zIndex: 5,
    });
    const tm = el("div", "tag", $scene, "0:00.0");
    css(tm, {
      left: x + 55,
      top: 606,
      fontSize: 38,
      background: "#12355b",
      zIndex: 6,
    });
    const lb = el(
      "div",
      "tag y",
      $scene,
      kind === "clay" ? "Clay soil" : "Sandy soil",
    );
    css(lb, { left: x + 50, top: 146, fontSize: 30 });
    return { water, top, stream, tm };
  };
  const R1 = rig(480, "clay"),
    R2 = rig(1010, "sandy");
  const sw = img("stopwatch", 770, 330, 115);
  sw.classList.add("float");
  const fmt = (s) =>
    Math.floor(s / 60) + ":" + (s % 60).toFixed(1).padStart(4, "0");
  let pick = null,
    started = false;
  const q = ask8(
    "Same amount of water, poured at the same time. Which cup lets the water through faster?",
    ["Clay soil", "Sandy soil"],
    (p) => {
      pick = p;
      pour.style.display = "";
    },
    460,
    90,
    820,
  );
  q.style.zIndex = 30;
  css(q, { padding: "10px 20px" });
  q.querySelector("p").style.fontSize = "28px";
  const pour = button(
    "💧 Pour the water!",
    { cls: "blue", left: 640, top: 690, fontSize: 36 },
    () => {
      if (started) return;
      started = true;
      pour.remove();
      sfx.wind(2, 0.12);
      [R1, R2].forEach((r) => {
        r.stream.style.transition = "height .5s";
        r.stream.style.height = "96px";
        r.top.style.height = "30px";
      });
      setTimeout(
        () =>
          [R1, R2].forEach((r) => {
            r.stream.style.height = "0px";
          }),
        1300,
      );
      const W = CFG.chapter8.waterRace;
      const T = [
        { r: R1, real: W.clay.realMs, sim: W.clay.simSec },
        { r: R2, real: W.sandy.realMs, sim: W.sandy.simSec },
      ];
      const t0 = performance.now() + 600;
      let finished = 0;
      T.forEach((o) =>
        loop(() => {
          const t = Math.max(0, performance.now() - t0),
            p = Math.min(1, t / o.real);
          o.r.tm.textContent = fmt(p * o.sim);
          o.r.water.style.height = p * 62 + "%";
          o.r.top.style.height = 30 * (1 - p) + "px";
          if (p >= 1) {
            finished++;
            o.r.tm.style.background = "#35b52d";
            if (finished === 2) done();
            return false;
          }
          return true;
        }),
      );
    },
  );
  pour.style.display = "none";
  function done() {
    const right = pick === "Sandy soil";
    sfx.win();
    modal(
      `<p class="say">${right ? "You predicted it! ✔" : "Now you know!"} Results:</p>
      <table class="wt8" style="margin:10px 0"><tr><th></th><th>Time</th><th>Water movement</th><th>Rate of infiltration</th></tr>
      <tr><th>Clay soil</th><td>about 2 minutes</td><td>With difficulty</td><td>Slowly</td></tr>
      <tr><th>Sandy soil</th><td>about 20 seconds</td><td>Easily</td><td>Quickly</td></tr></table>
      <p class="med" style="margin-top:10px"><b>Different soils, different speeds!</b><br>Soil particles and the spaces between them control how quickly water moves through soil.</p>`,
      [["Got it!", () => complete8(L8A, "c8a4"), "green"]],
      1250,
    );
  }
});

/* =============== A5 · SOLVE THE CASE: KIKO'S FARM =============== */
SCENES.c8a5 = S8(L8A, 4, () => {
  bg("bg_apply8");
  el("div", "title", $scene, "🔎 Solve the Case: Kiko's Farm");
  const kk = img("kiko_think", 245, 560, 150);
  kk.classList.add("float");
  const info = say8(
    "Where will Kiko's plants stay <b>happy</b>? Plant a seed in each field, then wait a week!",
    420,
    625,
    1100,
  );
  const seen = {},
    F = {};
  const field = (x, bgn, label, kind) => {
    const f = el("div", "", $scene);
    css(f, {
      position: "absolute",
      left: x,
      top: 100,
      width: 600,
      height: 500,
      borderRadius: 40,
      border: "8px solid #e2ae3a",
      backgroundImage: `url(${asset(bgn)})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      zIndex: 5,
    });
    const t = el("div", "tag", $scene, label);
    css(t, { left: x + 90, top: 560, fontSize: 30, zIndex: 9 });
    const b = button(
      "🌱 Plant a seed",
      { cls: "small green", left: x + 190, top: 500 },
      () => {
        b.remove();
        sfx.good();
        F[kind] = plant8(
          $scene,
          x + 185,
          235,
          230,
          kind === "nile" ? "clay" : "sandy",
          "seedling",
        );
        F[kind].style.zIndex = 9;
        seen[kind] = 1;
        if (seen.nile && seen.desert) ff.style.display = "";
      },
    );
    b.style.zIndex = 9;
  };
  field(260, "bg_nile_farm", "Nile River silt", "nile");
  field(940, "bg_desert_farm", "Desert sand", "desert");
  const ff = button(
    "⏩ One week later",
    { cls: "yellow", left: 690, top: 812, fontSize: 34 },
    async () => {
      ff.remove();
      sfx.good();
      const drops = [];
      for (let i = 0; i < 10; i++) {
        const d = el("div", "rd8", $scene);
        css(d, { left: 960 + Math.random() * 440, top: 150, zIndex: 9 });
        d.style.setProperty("--fall", "380px");
        d.style.animationDuration = ".5s";
        d.style.opacity = 1;
        d.style.animationDelay = Math.random() + "s";
        drops.push(d);
        setTimeout(() => d.remove(), 2500);
      }
      await Promise.all([F.nile.grow(1.15, 2200), F.desert.set(1, 2600)]);
      info.querySelector("p").innerHTML =
        "<b>Nile River silt</b> retains water and nutrients for a long time, so the plant grows. In the desert, water passes quickly through sand… <b>the plant is thirsty!</b>";
      const sp = button(
        "💧 Use a special farming method",
        { cls: "blue", left: 560, top: 812, fontSize: 32 },
        async () => {
          sp.remove();
          sfx.win();
          F.desert.set(0, 1800);
          info.querySelector("p").innerHTML =
            "<b>Special farming methods</b> are used in the Egyptian desert to <b>conserve water</b>.";
          stamp8("CASE SOLVED ✔", 660, 330, "#2f9e44");
          confetti();
          complete8(L8A, "c8a5");
        },
      );
      sp.style.zIndex = 30;
    },
  );
  ff.style.display = "none";
  ff.style.zIndex = 30;
});

/* =============== A6 · APPLY =============== */
SCENES.c8a6 = S8(L8A, 5, () =>
  applyScene(
    L8A_Q,
    [],
    () => {
      complete8(L8A, "c8a6");
      go("c8enda");
    },
    "bg_apply8",
  ),
);

function endScreen8(msg, nextLabel, nextFn) {
  bg("bg_ch8_lessons");
  const c = el("div", "title", $scene, "🔎 CASE CLOSED! 🎉");
  c.style.fontSize = "48px";
  const k = img("kiko_happy", 260, 420, 300);
  k.classList.add("float");
  const k2 = el(
    "div",
    "card",
    $scene,
    `<p class="med" style="font-size:32px"><b>${msg}</b></p>`,
  );
  css(k2, { left: 640, top: 260, width: 850, padding: "16px 26px" });
  k2.style.zIndex = 5;
  confetti();
  sfx.win();
  if (nextLabel)
    button(
      nextLabel,
      { cls: "yellow", right: 40, bottom: 30, fontSize: 36 },
      nextFn,
    );
  button("⬅ Lessons", { cls: "small blue", left: 30, bottom: 30 }, () =>
    go("c8menu"),
  );
}
SCENES.c8enda = () =>
  endScreen8(
    "Soil with SMALL particles has narrow spaces: water infiltrates slowly and the soil retains water and nutrients.<br>Soil with LARGE particles has wide spaces: water infiltrates quickly.",
    "Start Lesson 2 ➜",
    () => go(first8(L8B)),
  );
SCENES.c8endb = () =>
  endScreen8(
    "Many people pulling in the SAME direction combine their forces. Sprinkling water on sand makes it more slippery, so less force is needed.",
    "General Exercise ➜",
    () => go("c8g"),
  );
SCENES.c8g = () => {
  applyScene(
    GENERAL8,
    [],
    () =>
      modal(
        '<p class="say">Well done! 🏆</p><p class="med">You finished the General Exercise.</p>',
        [["Lessons", () => go("c8menu"), "green"]],
        800,
      ),
    "bg_apply8",
  );
  button("⬅ Lessons", { cls: "small blue", left: 30, top: 24 }, () =>
    go("c8menu"),
  );
};

/* =============== LESSON 2 · the statue crew (statue on the left, pulled to the RIGHT, toward the temple) =============== */
function crew(parent, o) {
  const s = o.s,
    sw = 300 * s,
    sh = sw / 0.9,
    ww = 220 * s,
    wh = ww / 1.14,
    hx = 0.72 * ww,
    hy = 0.33 * wh,
    R = o.G - 60 * s;
  const g = div(0, 0, CFG.app.stage.width, CFG.app.stage.height, parent),
    C = { g, R, sw, sh, s, ww, wh, hx, hy, workers: [], n: 0 };
  C.sled = img("statue_sled", o.x, o.G - sh, sw, g);
  C.rope = img("rope", o.x + sw - 24 * s, R - 8 * s, 10, g, 16 * s);
  C.rope.style.zIndex = 1;
  C.left = (i) => o.x + sw + 8 * s + i * o.sp;
  C.hand = (i) => ({ x: C.left(i) + hx, y: R });
  C.setN = (n) => {
    C.workers.forEach((w) => w.remove());
    C.workers = [];
    C.n = n;
    for (let i = n - 1; i >= 0; i--) {
      const w = img("worker_pull", C.left(i), R - hy, ww, g);
      w.style.zIndex = 2 + (n - i);
      w.classList.add("pop");
      C.workers[i] = w;
    }
    C.rope.style.width =
      (n ? C.hand(n - 1).x - (o.x + sw - 24 * s) : 10) + "px";
  };
  C.setN(o.n || 0);
  return C;
}
const slide = (g, dx, ms) => {
  g.style.transition = `transform ${ms}ms ease-in-out`;
  void g.offsetWidth;
  g.style.transform = `translateX(${dx}px)`;
  return wait(ms);
};
const shake = (g) => {
  let k = 0;
  return new Promise((res) => {
    const t = setInterval(() => {
      g.style.transform = `translateX(${k % 2 ? 6 : -6}px)`;
      if (++k > 9) {
        clearInterval(t);
        g.style.transform = "";
        res();
      }
    }, 60);
  });
};

/* =============== B1 · THE GIANT STATUE =============== */
SCENES.c8b1 = S8(L8B, 0, () => {
  bg("bg_statue_road");
  el("div", "title", $scene, "The Giant Statue");
  const C = crew($scene, { x: 330, G: 700, s: 0.9, sp: 90, n: 0 });
  const kw = 230,
    kh = kw / 1.1,
    kx = C.left(0) + 60,
    kiko = img("kiko_pull", kx, C.R - 0.62 * kh, kw);
  kiko.style.zIndex = 4;
  C.rope.style.width = kx + 0.8 * kw - (330 + C.sw - 24 * C.s) + "px";
  const info = say8("This statue is HUGE! Help Kiko pull it.", 480, 100, 760);
  const b = button(
    "💪 Pull!",
    { cls: "blue", left: 680, top: 790, fontSize: 38 },
    async () => {
      b.disabled = true;
      await shake(kiko);
      await shake(kiko);
      kiko.src = asset("kiko_tired");
      kiko.style.width = "200px";
      kiko.style.top = C.R - 0.72 * 200 + "px";
      sfx.bad();
      info.querySelector("p").innerHTML =
        "Oh no! The statue does <b>not</b> move.<br><b>How can we move this giant statue?</b> 🤔";
      const i2 = button(
        "💡 I have an idea!",
        { cls: "green", left: 680, top: 790, fontSize: 38 },
        () => {
          complete8(L8B, "c8b1");
          i2.remove();
          info.querySelector("p").innerHTML =
            "Think: <b>How many people</b> can pull? What about <b>the ground</b>? Let's find out!";
        },
      );
      b.remove();
    },
  );
});

/* =============== B2 · COMBINING FORCES =============== */
SCENES.c8b2 = S8(L8B, 1, () => {
  bg("bg_statue_road");
  el("div", "title", $scene, "Combining Forces");
  const NEED = CFG.chapter8.statue.needWorkers;
  const C = crew($scene, { x: 300, G: 690, s: 0.85, sp: 82, n: 0 });
  let n = 0,
    rev = false,
    busy = false,
    moved = false;
  const arrows = [];
  const info = say8("Add workers, then press <b>Pull!</b>", 440, 100, 820);
  const cnt = el("div", "tag y", $scene, "Workers: 0");
  css(cnt, { left: 260, top: 100, fontSize: 32 });
  const comb = el("div", "arr8", $scene);
  css(comb, {
    left: 300 + C.sw * 0.1,
    top: C.R - C.sh - 50,
    height: 28,
    width: 0,
    background: "#1682e8",
    color: "#1682e8",
    zIndex: 20,
  });
  const lab = el("div", "tag", $scene, "Combined force");
  css(lab, {
    left: 300 + C.sw * 0.1,
    top: C.R - C.sh - 95,
    fontSize: 26,
    display: "none",
    zIndex: 20,
  });
  const flipN = () => (rev ? Math.floor(n / 2) : 0);
  function refresh() {
    C.setN(n);
    arrows.forEach((a) => a.remove());
    arrows.length = 0;
    for (let i = 0; i < n; i++) {
      const h = C.hand(i),
        back = i >= n - flipN();
      const a = el("div", "arr8" + (back ? " l" : ""), $scene);
      const col = back ? "#e2543b" : "#2fb344";
      css(a, {
        left: h.x - 26 + (back ? 10 : 0),
        top: C.R - C.hy - 40,
        width: 42,
        background: col,
        color: col,
      });
      a.style.zIndex = 30;
      arrows.push(a);
    }
    const net = n - 2 * flipN();
    comb.style.width = Math.max(0, net) * 46 + "px";
    lab.style.display = net > 0 ? "" : "none";
    cnt.textContent = "Workers: " + n;
  }
  const bt = (t, cls, x, fn) =>
    button(t, { cls: "small " + cls, left: x, top: 800 }, fn);
  bt("➕ Add a worker", "green", 230, () => {
    if (n < CFG.chapter8.statue.maxWorkers && !moved) {
      n++;
      refresh();
      sfx.good();
    }
  });
  bt("➖ Remove", "white", 480, () => {
    if (n > 0 && !moved) {
      n--;
      refresh();
    }
  });
  bt("↔ Change direction", "yellow", 670, () => {
    if (moved) return;
    rev = !rev;
    refresh();
    if (rev)
      info.querySelector("p").innerHTML =
        "Some workers now pull in a <b>different direction</b>.";
    else
      info.querySelector("p").innerHTML =
        "Everyone pulls the <b>same direction</b>.";
  });
  const pull = bt("💪 Pull!", "blue", 1030, async () => {
    if (busy || moved) return;
    busy = true;
    const net = n - 2 * flipN();
    if (net >= NEED) {
      sfx.win();
      await slide(C.g, 230, 2600);
      arrows.forEach((a) => a.remove());
      comb.remove();
      lab.remove();
      moved = true;
      confetti();
      modal(
        '<p class="say">It moves! 🎉</p><p class="med">Many people pulling in the <b>same direction</b> add up their <b>small forces</b> to create a <b>large force</b>.</p><p class="med" style="color:#a46a12">(Example: this statue needs 5 workers on dry sand)</p>',
        [["Got it!", () => complete8(L8B, "c8b2"), "green"]],
        1050,
      );
    } else {
      await shake(C.g);
      toast(
        n === 0
          ? "Add some workers first!"
          : rev && n >= NEED
            ? "Forces in different directions cancel each other!"
            : "Not enough force. Add more workers!",
        false,
      );
    }
    busy = false;
  });
  refresh();
});

/* =============== B3 · THE SECRET OF WATER =============== */
SCENES.c8b3 = S8(L8B, 2, () => {
  bg("bg_statue_road");
  el("div", "title", $scene, "The Secret of Water");
  const lane = (G, txt, wet) => {
    const b = el("div", "", $scene);
    css(b, {
      position: "absolute",
      left: 240,
      top: G - 48,
      width: 1350,
      height: 100,
      background: wet ? "rgba(120,80,30,.0)" : "rgba(214,170,90,.55)",
      borderRadius: 30,
      zIndex: 0,
      transition: "background 1.5s",
    });
    const t = el("div", "tag y", $scene, txt);
    css(t, { left: 250, top: G - 150, fontSize: 28, zIndex: 30 });
    return b;
  };
  lane(400, "Dry sand");
  const bandB = lane(720, "Dry sand");
  const tagB = document.querySelectorAll(".tag.y");
  const tb = tagB[tagB.length - 1];
  const A = crew($scene, { x: 300, G: 400, s: 0.5, sp: 46, n: 3 }),
    B = crew($scene, { x: 300, G: 720, s: 0.5, sp: 46, n: 3 });
  const info = say8(
    "Same statue. Same <b>3 workers</b>. Press <b>Pull!</b>",
    540,
    95,
    860,
  );
  let phase = 0,
    busy = false;
  const btn = button(
    "💪 Pull!",
    { cls: "blue", left: 700, top: 790, fontSize: 36 },
    async () => {
      if (busy) return;
      busy = true;
      if (phase === 0) {
        await Promise.all([shake(A.g), shake(B.g)]);
        toast("Too hard on dry sand!", false);
        info.querySelector("p").innerHTML =
          "The statue <b>does not move</b> on dry sand.<br>Let's sprinkle water on the <b>lower path</b>!";
        btn.textContent = "💧 Pour water on the lower path";
        phase = 1;
      } else if (phase === 1) {
        const jar = img("water_jar", 640, 470, 150, $scene);
        jar.style.zIndex = 40;
        jar.style.transition = "all 1s";
        jar.style.top = "455px";
        const st = el("div", "", $scene);
        css(st, {
          position: "absolute",
          left: 732,
          top: 540,
          width: 14,
          height: 0,
          background: "linear-gradient(#8fd6ff,#2d8fe0)",
          borderRadius: 7,
          zIndex: 39,
          transition: "height .6s",
        });
        await wait(300);
        st.style.height = "170px";
        sfx.wind(1.5, 0.12);
        await wait(900);
        bandB.style.background = "rgba(92,58,24,.62)";
        tb.textContent = "Wet sand";
        await wait(1200);
        st.remove();
        jar.style.opacity = 0;
        jar.style.transition = "opacity .6s";
        info.querySelector("p").innerHTML =
          "The lower path is <b>wet sand</b>. Pull again!";
        btn.textContent = "💪 Pull again!";
        phase = 2;
      } else if (phase === 2) {
        btn.remove();
        sfx.win();
        shake(A.g);
        await slide(B.g, 620, 2600);
        confetti();
        info.querySelector("p").innerHTML =
          "<b>Sprinkling water on sand makes it more slippery.</b><br>So <b>less force</b> is needed to move the statue.";
        complete8(L8B, "c8b3");
      }
      busy = false;
    },
  );
});

/* =============== B4 · BUILD THE TEMPLE =============== */
SCENES.c8b4 = S8(L8B, 3, () => {
  bg("bg_statue_road");
  el("div", "title", $scene, "Build the Temple");
  const NEED = CFG.chapter8.statue.templeNeed;
  let n = 2,
    ground = "dry",
    busy = false,
    C;
  const info = say8(
    "<b>Mission:</b> move the statue to the temple with the <b>fewest workers</b>.",
    440,
    95,
    900,
  );
  info.style.zIndex = 30;
  const band = el("div", "", $scene);
  css(band, {
    position: "absolute",
    left: 240,
    top: 652,
    width: 1350,
    height: 96,
    background: "rgba(214,170,90,.5)",
    borderRadius: 30,
    zIndex: 0,
    transition: "background 1s",
  });
  const build = () => {
    C && C.g.remove();
    C = crew($scene, { x: 300, G: 720, s: 0.7, sp: 58, n });
  };
  const cnt = el("div", "tag y", $scene, "");
  css(cnt, { left: 262, top: 100, fontSize: 32, zIndex: 30 });
  const gr = el("div", "tag", $scene, "");
  css(gr, { left: 262, top: 160, fontSize: 30, zIndex: 30 });
  const show = () => {
    cnt.textContent = "Workers: " + n;
    gr.textContent =
      ground === "dry" ? "Ground: dry sand" : "Ground: wet sand 💧";
    band.style.background =
      ground === "dry" ? "rgba(214,170,90,.5)" : "rgba(92,58,24,.62)";
  };
  const reset = () => {
    busy = false;
    build();
    show();
  };
  const bt = (t, cls, x, fn) =>
    button(t, { cls: "small " + cls, left: x, top: 800 }, fn);
  bt("➕ Worker", "green", 260, () => {
    if (!busy && n < CFG.chapter8.statue.maxWorkers) {
      n++;
      reset();
      sfx.good();
    }
  });
  bt("➖ Worker", "white", 440, () => {
    if (!busy && n > 1) {
      n--;
      reset();
    }
  });
  bt("💧 Sprinkle water", "yellow", 610, () => {
    if (!busy) {
      ground = "wet";
      show();
      sfx.good();
    }
  });
  bt("🏜️ Dry sand", "white", 850, () => {
    if (!busy) {
      ground = "dry";
      show();
    }
  });
  const go2 = bt("🚀 Go!", "blue", 1030, async () => {
    if (busy) return;
    busy = true;
    if (n >= NEED[ground]) {
      sfx.win();
      await slide(C.g, 560, 3000);
      const best = n === NEED[ground];
      confetti();
      modal(
        `<p class="say">Mission accomplished! 🏛️</p><p class="med">The statue reached the temple with <b>${n}</b> workers on <b>${ground === "dry" ? "dry" : "wet"} sand</b>.</p><p class="med">${best ? "⭐ That is the <b>fewest workers</b> possible on this ground!" : "Can you do it with fewer workers?"}</p><p class="med">${ground === "wet" ? "Water makes the sand slippery, so less force is needed." : "Try sprinkling water on the sand!"}</p><p class="med" style="color:#a46a12">(Example numbers: dry sand needs 5 workers, wet sand needs 3)</p>`,
        [
          [
            "Try again",
            () => {
              reset();
            },
            "white",
          ],
          [
            "Done ✔",
            () => {
              complete8(L8B, "c8b4");
              reset();
            },
            "green",
          ],
        ],
        1150,
      );
      return;
    } else {
      await shake(C.g);
      toast("Not enough force! Add workers or sprinkle water.", false);
    }
    busy = false;
  });
  reset();
});
