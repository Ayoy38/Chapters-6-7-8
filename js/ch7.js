"use strict";
/* ================= CHAPTER 7 · RUBBER POWER LAB =================
   Lesson 1 = Stretch More (a1-a5)   Lesson 2 = More Bands (b1-b4)   + General Exercise + Keys
   Questions live in questions7.js, Keys cards in keys7.js                                        */
const L7A = lessonFromCfg(CFG.chapter7.lesson1);
const L7B = lessonFromCfg(CFG.chapter7.lesson2);
[L7A.d, L7A.o, L7B.d, L7B.o].forEach((k) => {
  state[k] = state[k] || [];
});
function resetCh7() {
  state[L7A.d] = [];
  state[L7A.o] = [];
  state[L7B.d] = [];
  state[L7B.o] = [];
  save();
}
const first7 = (L) => {
  let i = 0;
  while (i < L.stages.length - 1 && state[L.d].includes(L.stages[i].id)) i++;
  return L.stages[i].id;
};
function complete7(L, id) {
  if (!state[L.d].includes(id)) {
    state[L.d].push(id);
    save();
  }
  if (nextBtn) {
    nextBtn.disabled = false;
    nextBtn.style.opacity = 1;
  }
}

function chrome7(L, i) {
  const S = L.stages,
    done = state[L.d],
    opn = state[L.o];
  const unl = (k) => stageIsOpen(k, S, done, opn);
  const side = el("div", "", $stage);
  side.id = "side";
  let tip;
  const showTip = (t, e) => {
    tip && tip.remove();
    tip = el("div", "", $stage, t);
    tip.id = "tip";
    css(tip, { top: e.offsetTop + 20 });
    const x = tip;
    setTimeout(() => x.remove(), CFG.ui.tipMs);
  };
  S.forEach((s, k) => {
    const open = unl(k),
      b = el(
        "div",
        "step s7" + (k === i ? " now" : "") + (open ? "" : " locked"),
        side,
      );
    b.title = s.name;
    img(s.ic, 0, 0, "", b);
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
  bar.id = "bar";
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
  nav("⏮", 280, () => go(i ? S[i - 1].id : "lessons7"), "Previous");
  nav("🔁", 192, () => go(S[i].id), "Replay");
  nav("🏠", 104, () => go("lessons7"), "Lessons");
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
const S7 = (L, i, fn) => (arg) => {
  fn(arg);
  chrome7(L, i);
};
const kscale = () => parseFloat($stage.dataset.k) || 1;
/* a speech bubble next to a character */
function bubble(text, x, y, w, parent) {
  const b = el(
    "div",
    "card pop",
    parent || $scene,
    `<p class="med" style="font-size:32px">${text}</p>`,
  );
  css(b, { left: x, top: y, width: w, padding: "12px 22px" });
  return b;
}

/* ---------- Chapter 7 menu ---------- */
SCENES.lessons7 = () => {
  bg("bg_lessons7");
  img("logo_ch7", 470, 0, 520);
  const mk = (x, y, w, h, pic, label, fn) => {
    const b = el("button", "choose", $scene);
    css(b, { left: x, top: y, width: w });
    const p = img(pic, 0, 0, w, b);
    css(p, { height: h, objectFit: "contain" });
    el("span", "", b, label);
    b.onclick = fn;
  };
  mk(150, 250, 620, 280, "card_lesson1_ch7", "▶ Lesson 1", () => {
    sfx.click();
    go(first7(L7A));
  });
  mk(830, 250, 620, 280, "card_lesson2_ch7", "▶ Lesson 2", () => {
    sfx.click();
    go(first7(L7B));
  });
  mk(870, 600, 460, 200, "card_exercise", "▶ General Exercise", () => {
    sfx.click();
    go("g7");
  });
  const kb = el("button", "choose", $scene);
  css(kb, { left: 270, top: 600, width: 460 });
  kb.innerHTML =
    '<div style="height:200px;border-radius:34px;border:7px solid #ffd21f;background:linear-gradient(135deg,#fff8e1,#ffd36b);box-shadow:0 14px 14px #0005;display:flex;align-items:center;justify-content:center;gap:16px;font-size:100px">🔑<div style="font-size:44px;font-weight:700;color:#0f4c96;text-align:left;line-height:1.1">Science<br>Keys</div></div><span>▶ Keys</span>';
  kb.onclick = () => {
    sfx.click();
    go("keys7");
  };
  button("⬅ Chapters", { cls: "small blue", left: 30, top: 24 }, () =>
    go("chapters"),
  );
  button("🔄 New class", { cls: "small white", right: 30, bottom: 24 }, () =>
    modal(
      '<p class="say">Start again for a new class?</p><p class="med">Chapter 7 stages will be locked again.</p>',
      [
        ["Cancel", null, "white"],
        [
          "Yes, restart",
          () => {
            resetCh7();
            go("lessons7");
          },
          "",
        ],
      ],
      800,
    ),
  );
};

/* =============== A1 · FEED MR. MUNCHY =============== */
SCENES.a1 = S7(L7A, 0, () => {
  bg("bg_warmup7");
  el("div", "title", $scene, "Feed Mr. Munchy!");
  const P = { x: 330, y: 500, w: 200 },
    R = { x: P.x + P.w / 2, y: P.y + 96 },
    MAX = 230,
    MOUTH = [800, 1060, 1320];
  img("launch_post", P.x, P.y, P.w).style.zIndex = 3;
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", 1600);
  svg.setAttribute("height", 900);
  svg.style.cssText =
    "position:absolute;left:0;top:0;pointer-events:none;z-index:6";
  $scene.appendChild(svg);
  const mkLine = () => {
    const l = document.createElementNS("http://www.w3.org/2000/svg", "line");
    l.setAttribute("stroke", "#ff8a1f");
    l.setAttribute("stroke-width", 11);
    l.setAttribute("stroke-linecap", "round");
    svg.appendChild(l);
    return l;
  };
  const lines = [mkLine(), mkLine()];
  const PR = [
    [P.x + P.w * 0.2, P.y + 82],
    [P.x + P.w * 0.8, P.y + 82],
  ];
  const setBand = (x, y) =>
    lines.forEach((l, i) => {
      l.setAttribute("x1", PR[i][0]);
      l.setAttribute("y1", PR[i][1]);
      l.setAttribute("x2", x);
      l.setAttribute("y2", y);
    });
  setBand(R.x, R.y);
  const MS = 330;
  let mi = 0;
  const mon = img("munchy_hungry", MOUTH[0] - MS / 2, 495, MS);
  mon.style.transition = "left .7s ease-in-out";
  mon.style.zIndex = 4;
  const say = bubble(
    "Grrrr! I'm sooo hungry!<br>Can you feed me? 🍩",
    1010,
    190,
    500,
  );
  const hint = el(
    "div",
    "tag y",
    $scene,
    "👆 Pull the donut back, then let go!",
  );
  css(hint, { left: 200, top: 340, fontSize: 30 });
  const donut = img("donut", R.x - 48, R.y - 48, 96);
  donut.style.zIndex = 7;
  const hit = el("div", "", $scene);
  css(hit, {
    position: "absolute",
    left: R.x - 90,
    top: R.y - 90,
    width: 180,
    height: 180,
    zIndex: 9,
    touchAction: "none",
    cursor: "grab",
  });
  const cnt = el("div", "tag", $scene, "🍩 0 / 3");
  css(cnt, { left: 170, top: 110, fontSize: 34 });
  let wins = 0,
    tries = 0,
    busy = false,
    drag = null;
  const place = (dx) => {
    const x = R.x - dx,
      y = R.y + dx * 0.12;
    donut.style.left = x - 48 + "px";
    donut.style.top = y - 48 + "px";
    setBand(x, y);
  };
  hit.onpointerdown = (e) => {
    if (busy) return;
    hit.setPointerCapture(e.pointerId);
    drag = { x: e.clientX };
    hint.remove();
    sfx.click();
  };
  hit.onpointermove = (e) => {
    if (!drag) return;
    const dx = Math.max(0, Math.min(MAX, (drag.x - e.clientX) / kscale()));
    drag.dx = dx;
    place(dx);
  };
  hit.onpointerup = hit.onpointercancel = () => {
    if (!drag) return;
    const dx = drag.dx || 0;
    drag = null;
    if (dx < 25) {
      place(0);
      return;
    }
    fire(dx);
  };
  async function fire(dx) {
    busy = true;
    tries++;
    const p = dx / MAX,
      Lx = R.x + 90 + 1050 * p,
      mx = MOUTH[mi % 3],
      ok = Math.abs(Lx - mx) < 100,
      far = !ok && Lx > mx;
    const sx = R.x - dx,
      sy = R.y + dx * 0.12,
      ex = ok ? mx : Lx,
      ey = ok ? 650 : 800;
    setBand(R.x, R.y);
    tone(300, 0.25, 0, "sine", 0.25);
    tone(180, 0.3, 0.05, "sine", 0.2);
    if (far) mon.src = asset("munchy_up");
    await new Promise((res) => {
      let t = 0;
      loop((dt) => {
        t += dt / 1.0;
        const u = Math.min(1, t);
        const x = sx + (ex - sx) * u,
          y = sy + (ey - sy) * u - 4 * 250 * u * (1 - u);
        donut.style.left = x - 48 + "px";
        donut.style.top = y - 48 + "px";
        donut.style.rotate = u * 540 + "deg";
        if (u >= 1) {
          res();
          return false;
        }
      });
    });
    if (ok) {
      donut.style.display = "none";
      mon.src = asset("munchy_happy");
      wins++;
      cnt.textContent = "🍩 " + wins + " / 3";
      toast("Yum! 😋");
      sfx.win();
    } else if (far) {
      toast("Too much! It flew over!", false);
    } else {
      mon.src = asset("munchy_sad");
      toast("Pull a little more!", false);
    }
    await wait(1700);
    if (wins >= 3) {
      return reveal();
    }
    if (tries >= 7 && !$scene.querySelector(".skip7"))
      button("Skip ➜", { cls: "small white skip7", right: 40, top: 190 }, () =>
        reveal(),
      );
    mi++;
    mon.src = asset("munchy_hungry");
    mon.style.left = MOUTH[mi % 3] - MS / 2 + "px";
    donut.style.display = "";
    donut.style.rotate = "0deg";
    place(0);
    busy = false;
  }
  function reveal() {
    const dim = el("div", "", $scene);
    css(dim, {
      position: "absolute",
      left: 0,
      top: 0,
      width: 1600,
      height: 900,
      background: "#0a2347e6",
      zIndex: 30,
    });
    dim.style.animation = "fade .6s";
    const qs = [
      [
        "Did we touch the donut to push it?",
        "No! We only pulled the band back.",
      ],
      ["What made the donut move?", "The stretched rubber band!"],
      [
        "Why did it fly farther when we pulled it back more?",
        "Because the rubber band was stretched farther.",
      ],
    ];
    const band = img("rubber_band_stretched", 250, 120, 1100, dim);
    band.style.zIndex = 31;
    band.classList.add("float");
    let q = 0;
    const box = el("div", "card pop", dim, "");
    css(box, { left: 300, top: 400, width: 1000, zIndex: 32 });
    function ask() {
      box.innerHTML = `<p class="say" style="font-size:40px">${qs[q][0]}</p><p class="say" id="ans7" style="color:#0f6b14;min-height:56px;font-size:40px"></p>`;
      const row = el("div", "", box);
      css(row, {
        display: "flex",
        gap: 24,
        justifyContent: "center",
        marginTop: 14,
      });
      const sh = button(
        "👁 Answer",
        { cls: "blue" },
        () => {
          box.querySelector("#ans7").textContent = qs[q][1];
          sh.remove();
          const nx = button(
            q < 2 ? "Next question ➜" : "Meet Stretchy! ➜",
            { cls: "green" },
            () => {
              if (q < 2) {
                q++;
                ask();
              } else meet();
            },
            row,
          );
          nx.style.position = "static";
          sfx.good();
        },
        row,
      );
      sh.style.position = "static";
    }
    function meet() {
      band.remove();
      box.remove();
      const s = img("stretchy_hello", 560, 170, 520, dim);
      s.classList.add("pop");
      s.style.zIndex = 31;
      sfx.win();
      confetti();
      const b = bubble(
        "Hi! I'm <b>Stretchy</b>!<br>Stretch me, release me,<br>and watch what I can do! 💪",
        1000,
        230,
        520,
        dim,
      );
      b.style.zIndex = 32;
      button(
        "Let's discover! ➜",
        { cls: "center yellow", bottom: 60, fontSize: 40 },
        () => {
          complete7(L7A, "a1");
          go("a2");
        },
        dim,
      );
    }
    ask();
  }
});

/* =============== A2 · DISCOVER RUBBER POWER (book p.170) =============== */
SCENES.a2 = S7(L7A, 1, () => {
  bg("bg_lab7");
  el("div", "title", $scene, "Discover Rubber Power");
  const seen = { rel: 0, sling: false, car: false };
  let fact = null;
  const st = img("stretchy_hello", 560, 300, 360);
  st.style.zIndex = 4;
  st.style.transformOrigin = "left center";
  const meter = el("div", "", $scene);
  css(meter, {
    position: "absolute",
    left: 1450,
    top: 520,
    width: 70,
    height: 260,
    border: "6px solid #fff",
    borderRadius: 30,
    background: "#fff6",
    overflow: "hidden",
    zIndex: 5,
  });
  const fill = el("div", "", meter);
  css(fill, {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 0,
    background: "linear-gradient(#ff8a1f,#e2543b)",
  });
  const ml = el("div", "tag y", $scene, "💪 Force");
  css(ml, { left: 1410, top: 468, fontSize: 30 });
  const hint = el(
    "div",
    "tag y",
    $scene,
    "👆 Drag Stretchy to the right, then let go!",
  );
  css(hint, { left: 380, top: 130, fontSize: 32 });
  const hit = el("div", "", $scene);
  css(hit, {
    position: "absolute",
    left: 520,
    top: 260,
    width: 460,
    height: 520,
    zIndex: 9,
    touchAction: "none",
    cursor: "grab",
  });
  let drag = null;
  const setStretch = (p) => {
    if (p < 0.12) {
      st.src = asset("stretchy_hello");
      css(st, { left: 560, top: 300, width: 360 });
    } else {
      st.src = asset("stretchy_long");
      css(st, { left: 430, top: 360, width: 360 + p * 760 });
    }
    fill.style.height = p * 100 + "%";
  };
  hit.onpointerdown = (e) => {
    hit.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, p: 0 };
    hint.remove();
  };
  hit.onpointermove = (e) => {
    if (!drag) return;
    drag.p = Math.max(0, Math.min(1, (e.clientX - drag.x) / kscale() / 420));
    setStretch(drag.p);
  };
  hit.onpointerup = hit.onpointercancel = async () => {
    if (!drag) return;
    const p = drag.p;
    drag = null;
    if (p < 0.25) {
      setStretch(0);
      return;
    }
    st.src = asset("stretchy_snap");
    css(st, { left: 560, top: 300, width: 360 });
    fill.style.transition = "height .25s";
    fill.style.height = "0%";
    setTimeout(() => (fill.style.transition = ""), 300);
    tone(700, 0.1, 0, "square", 0.2);
    tone(1000, 0.12, 0.05, "square", 0.15);
    st.classList.add("pop");
    setTimeout(() => st.classList.remove("pop"), 500);
    seen.rel++;
    hit.style.pointerEvents = "none";
    await wait(700);
    st.src = asset("stretchy_hello");
    hit.style.pointerEvents = "";
    progress();
  };
  function showFact(t) {
    fact && fact.remove();
    fact = el(
      "div",
      "card pop",
      $scene,
      `<p class="say" style="font-size:36px">${t}</p>`,
    );
    css(fact, { left: 200, top: 100, width: 1200, padding: "12px 24px" });
    fact.style.top = "110px";
    fact.style.zIndex = 12;
  }
  function progress() {
    if (seen.rel === 1)
      showFact(
        "A rubber band <b>returns to its original shape</b> after it is stretched.",
      );
    if (seen.rel === 2) {
      showFact(
        "When it returns to its shape, it creates a <b>force</b> that can move objects!",
      );
      const tiles = [
        ["sling", "slingshot", "Making objects fly", 240],
        ["car", "car_yellow", "Rubber band-powered car", 780],
      ];
      tiles.forEach(([k, pic, label, x]) => {
        const b = el("button", "choose", $scene);
        css(b, {
          left: x == 240 ? 160 : 1120,
          top: x == 240 ? 340 : 250,
          width: 230,
        });
        b.style.zIndex = 10;
        const p = img(pic, 0, 0, 230, b);
        css(p, { height: 230, objectFit: "contain" });
        el("span", "", b, label).style.fontSize = "22px";
        b.classList.add("float");
        b.onclick = () => {
          sfx.good();
          seen[k] = true;
          modal(
            `<img src="${asset(pic)}" style="position:static;height:340px;object-fit:contain"><p class="say" style="margin-top:12px">${k === "sling" ? "A slingshot uses a stretched rubber band to launch objects!" : "A rubber band-powered car moves when the stretched band returns to its shape!"}</p>`,
            [["OK ✔", () => progress(), "green"]],
            900,
          );
        };
      });
    }
    if (seen.rel >= 2 && seen.sling && seen.car && !seen.done) {
      seen.done = true;
      showFact(
        "The force depends on:<br>① how far the band is <b>stretched</b> &nbsp; ② the <b>number</b> of rubber bands (Lesson 2)",
      );
      complete7(L7A, "a2");
      sfx.win();
      button(
        "Build a car ➜",
        { cls: "center yellow", bottom: 40, fontSize: 38 },
        () => go("a3"),
      );
    }
  }
});

/* ---------- shared pad / car / band geometry ---------- */
const PXCM = 8,
  XA = 620,
  CW = 260,
  CY = 402;
function padScene(visible = true) {
  bg("bg_lab7");
  const tr = el("div", "abs", $scene);
  css(tr, {
    left: 150,
    top: 695,
    width: 1400,
    height: 62,
    borderRadius: 18,
    zIndex: 1,
    border: "4px solid #0b3a7a",
    boxShadow: "0 10px 0 #0b3a7a66",
    background:
      "repeating-linear-gradient(90deg,#ffd21f 0 46px,transparent 46px 92px) center/100% 8px no-repeat, linear-gradient(#3b86e8,#1f5fc0)",
  });
  tr.style.transition = "opacity .6s";
  if (!visible) tr.style.opacity = 0;
  const post = el("div", "abs", $scene);
  css(post, {
    left: XA - 14,
    top: CY + W7(0.8) - 16,
    width: 28,
    height: 140,
    borderRadius: 12,
    background: "linear-gradient(90deg,#8a5a22,#c98a3e,#8a5a22)",
    border: "3px solid #5b3a14",
    zIndex: 2,
  });
  const ah = img("hook", XA - 62, CY + W7(0.8) + 17, 70);
  ah.style.zIndex = 3;
  ah.style.transform = "scaleX(-1)";
  return tr;
}
function bandLines(x1, x2, y, n, w) {
  // returns {set(x1,x2), del()}
  const els = [];
  for (let i = 0; i < n; i++) {
    const e = el("div", "abs", $scene);
    css(e, {
      height: w,
      borderRadius: w / 2,
      background: "#ffb200",
      border: "2px solid #d98200",
      zIndex: 4,
      top: y + (n > 1 ? (i ? 10 : -10) : 0),
    });
    els.push(e);
  }
  const set = (a, b) =>
    els.forEach((e) => {
      e.style.left = a + "px";
      e.style.width = Math.max(0, b - a) + "px";
    });
  set(x1, x2);
  return { els, set, del: () => els.forEach((e) => e.remove()) };
}
const hookOnCar = (left) => {
  const h = img("hook", left + CW - 24, CY + W7(0.8) + 24, 56);
  h.style.zIndex = 7;
  return h;
};
const W7 = (f) => CW * f;

/* =============== A3 · BUILD THE CAR =============== */
SCENES.a3 = S7(L7A, 2, () => {
  const trk = padScene(false);
  el("div", "title", $scene, "Upgrade Your Car!");
  const info = el("div", "card", $scene, "");
  css(info, { left: 170, top: 92, width: 1260, padding: "10px 20px" });
  info.style.zIndex = 12;
  const CL = 300;
  let c = car($scene, CL, CY, CW, { sail: "full" });
  c.sailEl && c.sailEl.classList.add("sway");
  c.style.zIndex = 5;
  const w = img("stretchy_flex", 1230, 300, 300);
  w.style.zIndex = 4;
  const sb = bubble(
    "Who needs wind when you have <b>ME</b>? 😎",
    1030,
    170,
    480,
  );
  sb.style.zIndex = 12;
  setTimeout(() => sb.remove(), 4200);
  const tray = el("div", "", $scene);
  css(tray, {
    position: "absolute",
    left: 170,
    bottom: 20,
    display: "flex",
    gap: 24,
    zIndex: 12,
  });
  let step = 0,
    taped = false;
  const STEPS = [
    [
      "1. Remove the sail from the wind-powered car.",
      [
        [
          "⛵ Remove sail",
          () => {
            c.remove();
            c = car($scene, CL, CY, CW, { sail: null, mast: false });
            c.style.zIndex = 5;
            sfx.good();
            toast("Sail removed!");
            next();
          },
        ],
      ],
    ],
    [
      "2. Attach a hook to the car and fix it firmly with adhesive tape.",
      [
        [
          "🪝 Hook",
          () => {
            hook = hookOnCar(CL);
            sfx.good();
            toast("Hook attached!");
          },
        ],
        [
          "Adhesive tape",
          () => {
            if (!hook) return toast("Attach the hook first", false);
            [26, -26].forEach((a) => {
              const t = div(CL + CW - 8, CY + W7(0.8) + 34, 20, 62, $scene);
              css(t, {
                background: "linear-gradient(90deg,#fff1a8cc,#ffe27acc)",
                border: "1px solid #d3b24a",
                borderRadius: 4,
                boxShadow: "0 2px 4px #0004",
                rotate: a * 0.6 + "deg",
                zIndex: 8,
              });
              t.classList.add("pop");
            });
            sfx.good();
            toast("Fixed firmly!");
            next();
          },
        ],
      ],
    ],
    [
      "3. Make a launching pad from the plastic board.",
      [
        [
          "🟦 Plastic board",
          () => {
            trk.style.opacity = 1;
            sfx.good();
            toast("Launching pad ready!");
            next();
          },
        ],
      ],
    ],
    [
      "4. Attach the rubber band to the hook.",
      [
        [
          "⭕ Rubber band",
          () => {
            bandLines(CL + CW - 20, XA - 10, CY + W7(0.8) + 46, 1, 12);
            sfx.good();
            toast("Band attached!");
            next();
          },
        ],
      ],
    ],
  ];
  let hook = null;
  function show() {
    info.innerHTML = `<p class="say" style="font-size:36px">${STEPS[step][0]}</p>`;
    tray.innerHTML = "";
    STEPS[step][1].forEach(([t, fn], k) => {
      const b = button(t, { cls: "blue" }, fn, tray);
      b.style.position = "static";
      b.style.fontSize = "32px";
    });
  }
  function next() {
    step++;
    if (step < STEPS.length) return show();
    tray.innerHTML = "";
    info.innerHTML =
      '<p class="say" style="color:#35b52d;font-size:50px">YOUR RUBBER BAND CAR IS READY! 🚗💨</p>';
    sfx.win();
    confetti();
    complete7(L7A, "a3");
    button(
      "Test it! ➜",
      { cls: "center yellow", bottom: 30, fontSize: 38 },
      () => go("a4"),
    );
  }
  show();
});

/* ---------- fair test checklist ---------- */
function fairCheck(rows, done) {
  const c = el(
    "div",
    "card pop",
    $scene,
    '<p class="say" style="font-size:38px">Fair test: what stays the SAME and what is DIFFERENT?</p>',
  );
  css(c, { left: 210, top: 110, width: 1180, padding: "12px 24px" });
  c.style.zIndex = 14;
  let ok = 0;
  rows.forEach(([t, ans]) => {
    const r = el("div", "", c);
    css(r, {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      margin: "10px 0",
      fontSize: 32,
      fontWeight: 700,
    });
    el("span", "", r, t).style.textAlign = "left";
    const g = el("div", "", r);
    css(g, { display: "flex", gap: 14 });
    ["Same", "Different"].forEach((a) => {
      const b = button(
        a,
        { cls: "small white" },
        () => {
          if (a === ans) {
            b.classList.remove("white");
            b.classList.add("green");
            g.querySelectorAll("button").forEach((x) => (x.disabled = true));
            sfx.good();
            if (++ok === rows.length) {
              setTimeout(() => {
                c.remove();
                done();
              }, 700);
            }
          } else toast("Think again!", false);
        },
        g,
      );
      b.style.position = "static";
    });
  });
}

/* ---------- the test: used by Lesson 1 and Lesson 2 ---------- */
function bandTest(L, id, cfg) {
  const { conds, fair, head, obs, con, nextId } = cfg;
  padScene();
  el("div", "title", $scene, head);
  fairCheck(fair, start);
  function start() {
    const panel = el("div", "card", $scene, "");
    css(panel, { left: 170, top: 92, width: 560, padding: "10px 16px" });
    panel.style.zIndex = 12;
    const tb = el("div", "card", $scene, "");
    css(tb, { left: 750, top: 92, width: 760, padding: "8px 14px" });
    tb.style.zIndex = 12;
    const res = conds.map(() => [null, null, null]);
    const drawT = () => {
      tb.innerHTML = `<table style="font-size:24px;width:100%"><tr><th>${cfg.col}</th><th>Trial 1</th><th>Trial 2</th><th>Trial 3</th></tr>${conds.map((c, i) => `<tr><td><b>${c.label}</b></td>${res[i].map((v) => `<td>${v == null ? "" : v + " cm"}</td>`).join("")}</tr>`).join("")}</table><p style="font-size:19px;margin-top:4px"><b style="color:#e2543b">Example results</b> — write your own class results in the book.</p>`;
    };
    drawT();
    let ci = 0,
      ti = 0,
      car7,
      cl,
      bands,
      hookEl,
      flag;
    const front0 = (c) => XA - 70 - c.s * PXCM;
    function setup() {
      [car7, hookEl, bands && bands.del, flag].forEach((x) => {
        if (!x) return;
        if (x.remove) x.remove();
        else if (typeof x === "function") x();
      });
      $scene.querySelectorAll(".ruler7,.flag7").forEach((x) => x.remove());
      const c = conds[ci],
        O = front0(c);
      cl = O - CW;
      car7 = car($scene, cl, CY, CW, { sail: null, mast: false });
      car7.style.zIndex = 5;
      car7.style.transition = "none";
      hookEl = hookOnCar(cl);
      // ruler from the car's front
      const rl = el("div", "abs ruler7", $scene);
      css(rl, {
        left: O,
        top: 766,
        width: 130 * PXCM + 10,
        height: 44,
        zIndex: 3,
        background: "#fffbe0e6",
        border: "3px solid #12355b",
        borderRadius: 10,
      });
      for (let cm = 0; cm <= 130; cm += 10) {
        const t = div(cm * PXCM, 0, 3, cm % 50 ? 18 : 28, rl);
        t.style.background = "#12355b";
        const n = el("div", "abs", rl, cm);
        css(n, {
          left: cm * PXCM - 18,
          top: 20,
          width: 40,
          textAlign: "center",
          fontSize: 18,
          fontWeight: 700,
        });
      }
      const z = el("div", "tag y ruler7", $scene, "0");
      css(z, {
        left: O - 12,
        top: 728,
        fontSize: 22,
        padding: "2px 12px",
        zIndex: 6,
      });
      z.style.display = "none";
      bands = null;
      flag = null;
      panel.innerHTML = `<p class="med" style="color:#e2543b">${c.label} · Trial ${ti + 1} of 3</p><p class="med" style="font-size:26px;margin:6px 0">${c.how}</p>`;
      const pull = button(
        c.pull,
        { cls: "blue" },
        () => {
          pull.remove();
          sfx.good();
          bands = bandLines(
            O + 10,
            XA - 10,
            CY + W7(0.8) + 46,
            c.n,
            Math.max(7, 15 - c.s * 0.5),
          );
          panel.appendChild(rel);
          z.style.display = "";
        },
        panel,
      );
      pull.style.position = "static";
      pull.style.fontSize = "28px";
      const rel = button(
        "🚀 RELEASE!",
        { cls: "green" },
        async () => {
          rel.remove();
          await run(c, O);
        },
        null,
      );
      rel.style.position = "static";
      rel.style.fontSize = "30px";
    }
    async function run(c, O) {
      const d = c.res[ti],
        dpx = d * PXCM;
      sfx.hit();
      tone(500, 0.2, 0, "sine", 0.2);
      car7.style.transition = "left 2800ms cubic-bezier(.12,.65,.25,1)";
      car7.style.left = cl + dpx + "px";
      car7.roll({ dist: dpx, ms: 2800 });
      hookEl.style.transition = "left 2800ms cubic-bezier(.12,.65,.25,1)";
      hookEl.style.left = cl + dpx + CW - 24 + "px";
      setTimeout(() => {
        bands &&
          bands.els.forEach((e) => {
            e.style.transition = "opacity .4s";
            e.style.opacity = 0;
          });
      }, 350);
      await wait(2900);
      flag = el("div", "abs flag7", $scene);
      css(flag, {
        left: O + dpx - 2,
        top: 640,
        width: 5,
        height: 130,
        background: "#e2543b",
        zIndex: 6,
      });
      const rd = el("div", "tag flag7", $scene, `📏 ${d} cm`);
      css(rd, {
        left: Math.min(O + dpx - 60, 1420),
        top: 590,
        fontSize: 36,
        zIndex: 6,
      });
      rd.classList.add("pop");
      sfx.good();
      panel.innerHTML = `<p class="med" style="color:#e2543b">${c.label} · Trial ${ti + 1}</p><p class="say" style="font-size:36px">The car traveled <b style="color:#0f6b14">${d} cm</b></p>`;
      const rec = button(
        "✔ Record",
        { cls: "green" },
        () => {
          res[ci][ti] = d;
          drawT();
          ti++;
          if (ti === 3) {
            ti = 0;
            ci++;
          }
          if (ci >= conds.length) return finish();
          setup();
        },
        panel,
      );
      rec.style.position = "static";
      rec.style.fontSize = "30px";
    }
    function finish() {
      [car7, hookEl].forEach((x) => x && x.remove());
      $scene.querySelectorAll(".ruler7,.flag7").forEach((x) => x.remove());
      const avg = res.map((r) => Math.round(r.reduce((a, b) => a + b, 0) / 3)),
        mx = Math.max(...avg);
      const cols = ["#ff8a1f", "#1682e8"];
      const bars = avg
        .map(
          (v, i) =>
            `<div style="text-align:center"><div style="height:${Math.round((v / mx) * 200)}px;width:120px;background:${cols[i % 2]};border-radius:12px 12px 0 0;margin:0 auto"></div><b style="font-size:26px">${v} cm</b><br><span style="font-size:24px">${conds[i].label}</span></div>`,
        )
        .join("");
      const d = modal(
        `<p class="say" style="font-size:36px">📊 Results (average of 3 trials)</p><div style="display:flex;align-items:flex-end;justify-content:center;gap:60px;height:290px;margin-top:10px">${bars}</div>`,
        [["See Observation ➜", () => concl(), "green"]],
        1000,
      );
    }
    function concl() {
      modal(
        `<div class="tag y" style="position:static;display:inline-block">👀 OBSERVATION</div><p class="say" style="margin:12px 0 22px;font-size:36px">${obs}</p>
        <div class="tag" style="position:static;display:inline-block;background:#35b52d">💡 CONCLUSION</div><p class="say" style="margin-top:12px;color:#0f6b14;font-size:36px">${con}</p>`,
        [
          ["🔁 Again", () => go(id), "white"],
          [
            "Next ➜",
            () => {
              complete7(L, id);
              sfx.win();
              confetti();
              go(nextId);
            },
            "green",
          ],
        ],
        1180,
      );
    }
    setup();
  }
}

SCENES.a4 = S7(L7A, 3, () => bandTest(L7A, "a4", CFG.chapter7.lesson1.test));

SCENES.a5 = S7(L7A, 4, () =>
  applyScene(
    L7A_Q,
    [],
    () => {
      complete7(L7A, "a5");
      go("end7a");
    },
    "bg_warmup7",
  ),
);

/* ---------- Lesson 1 ending ---------- */
SCENES.end7a = () => {
  bg("bg_podium");
  const c = el(
    "div",
    "title",
    $scene,
    "🎉 LESSON 1 COMPLETE! You are a Stretch Star! 🎉",
  );
  c.style.fontSize = "44px";
  const s = img("stretchy_flex", 620, 200, 360);
  s.classList.add("float");
  const k = el(
    "div",
    "card",
    $scene,
    '<p class="med" style="font-size:32px"><b>The farther a rubber band is stretched, the greater its force, and the longer the distance the car travels.</b></p>',
  );
  css(k, { left: 230, top: 620, width: 1140, padding: "12px 24px" });
  k.style.zIndex = 5;
  confetti();
  sfx.win();
  button(
    "Start Lesson 2 ➜",
    { cls: "yellow", right: 40, bottom: 30, fontSize: 36 },
    () => go(first7(L7B)),
  );
  button("⬅ Lessons", { cls: "small blue", left: 30, bottom: 30 }, () =>
    go("lessons7"),
  );
};

/* =============== B1 · STRETCHY'S TWIN =============== */
SCENES.b1 = S7(L7B, 0, () => {
  bg("bg_lab7");
  el("div", "title", $scene, "Stretchy's Twin!");
  const s = img("stretchy_hello", 150, 300, 360);
  s.classList.add("float");
  const bb = bubble(
    "This is my twin! <b>Double the power?</b> 💪💪",
    130,
    150,
    560,
  );
  const t = img("stretchy_twin", 990, 260, 520);
  t.classList.add("float");
  t.style.opacity = 0;
  setTimeout(() => {
    t.style.transition = "opacity .8s";
    t.style.opacity = 1;
    sfx.good();
  }, 700);
  const q = el(
    "div",
    "card pop",
    $scene,
    '<p class="say" style="font-size:40px">Same stretch (10 cm). Which car goes <b>farther</b>?</p>',
  );
  css(q, { left: 330, top: 560, width: 900 });
  q.style.zIndex = 10;
  const row = el("div", "", q);
  css(row, {
    display: "flex",
    gap: 30,
    justifyContent: "center",
    marginTop: 16,
  });
  [
    ["1 rubber band", 1],
    ["2 rubber bands", 2],
  ].forEach(([t2, n]) => {
    const b = button(
      t2,
      { cls: "blue" },
      () => {
        q.innerHTML = `<p class="say" style="font-size:40px">Your prediction: <b>${t2}</b></p><p class="med">Let's test it and find out! 🔬</p>`;
        sfx.good();
        complete7(L7B, "b1");
        button(
          "Go to the garage ➜",
          { cls: "center yellow", bottom: 40, fontSize: 36 },
          () => go("b2"),
        );
      },
      row,
    );
    b.style.position = "static";
  });
});

/* =============== B2 · GARAGE + FAIR TEST =============== */
SCENES.b2 = S7(L7B, 1, () => {
  padScene();
  el("div", "title", $scene, "Garage: add a second band");
  const info = el("div", "card", $scene, "");
  css(info, { left: 170, top: 92, width: 1260, padding: "10px 20px" });
  info.style.zIndex = 12;
  const CL = 300,
    c = car($scene, CL, CY, CW, { sail: null, mast: false });
  c.style.zIndex = 5;
  hookOnCar(CL);
  const b1 = bandLines(CL + CW - 20, XA - 10, CY + W7(0.8) + 46, 1, 12);
  info.innerHTML =
    '<p class="say" style="font-size:36px">Your car has <b>1</b> rubber band. Tap to add a <b>second</b> band to the same hook!</p>';
  const add = button(
    "➕ Add a 2nd band",
    { cls: "blue", left: 170, bottom: 24, fontSize: 32 },
    () => {
      add.remove();
      b1.del();
      bandLines(CL + CW - 20, XA - 10, CY + W7(0.8) + 46, 2, 12);
      sfx.win();
      toast("2 bands!");
      info.innerHTML =
        '<p class="say" style="font-size:36px">The 2 bands are stretched <b>together</b> by the same amount.</p>';
      wait(1600).then(() => {
        info.remove();
        fairCheck(
          [
            ["The same car", "Same"],
            ["The same stretching distance (10 cm)", "Same"],
            ["The same starting point (0 cm)", "Same"],
            ["The same launching pad", "Same"],
            ["The number of rubber bands", "Different"],
          ],
          () => {
            complete7(L7B, "b2");
            sfx.win();
            button(
              "Test it! ➜",
              { cls: "center yellow", bottom: 40, fontSize: 38 },
              () => go("b3"),
            );
          },
        );
      });
    },
  );
  add.style.zIndex = 12;
});

SCENES.b3 = S7(L7B, 2, () => bandTest(L7B, "b3", CFG.chapter7.lesson2.test));

SCENES.b4 = S7(L7B, 3, () =>
  applyScene(
    L7B_Q,
    [],
    () => {
      complete7(L7B, "b4");
      go("end7b");
    },
    "bg_warmup7",
  ),
);

SCENES.end7b = () => {
  bg("bg_podium");
  const c = el(
    "div",
    "title",
    $scene,
    "🎉 CHAPTER 7 COMPLETE! You are a Rubber Power Expert! 🎉",
  );
  c.style.fontSize = "42px";
  const s = img("stretchy_twin", 520, 190, 560);
  s.classList.add("float");
  const k = el(
    "div",
    "card",
    $scene,
    '<p class="med" style="font-size:32px"><b>More stretch or more rubber bands (same stretch) = a greater force = a longer distance.</b></p>',
  );
  css(k, { left: 230, top: 640, width: 1140, padding: "12px 24px" });
  k.style.zIndex = 5;
  confetti();
  sfx.win();
  button("⬅ Lessons", { cls: "small blue", left: 30, bottom: 30 }, () =>
    go("lessons7"),
  );
  button(
    "Keys 🔑",
    { cls: "yellow", right: 40, bottom: 30, fontSize: 36 },
    () => go("keys7"),
  );
};

SCENES.g7 = () => {
  applyScene(
    GENERAL7,
    [],
    () =>
      modal(
        '<p class="say">Well done! 🏆</p><p class="med">You finished the General Exercise.</p>',
        [["Lessons", () => go("lessons7"), "green"]],
        800,
      ),
    "bg_warmup7",
  );
  button("⬅ Lessons", { cls: "small blue", left: 30, top: 24 }, () =>
    go("lessons7"),
  );
};
