"use strict";
/* ================= LESSON 2 · SAIL SIZE ================= */
const L2STAGES = CFG.chapter6.lesson2.stages;
const L2 = { res: { small: null, large: null } };
const BOOK2 = CFG.chapter6.lesson2.bookResults;
state.done2 = state.done2 || [];
state.open2 = state.open2 || [];
const unlocked2 = (i) => stageIsOpen(i, L2STAGES, state.done2, state.open2);
function firstOpen2() {
  let i = 0;
  while (i < L2STAGES.length - 1 && state.done2.includes(L2STAGES[i].id)) i++;
  return L2STAGES[i].id;
}
function resetL2() {
  state.done2 = [];
  state.open2 = [];
  L2.res.small = L2.res.large = null;
}

function chrome2(i) {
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
  L2STAGES.forEach((s, k) => {
    const open = unlocked2(k),
      b = el(
        "div",
        "step" + (k === i ? " now" : "") + (open ? "" : " locked"),
        side,
      );
    b.title = s.name;
    img("icon_" + s.icon, 0, 0, "", b);
    el("b", "", b, state.done2.includes(s.id) ? "✅" : open ? "" : "🔒");
    let hold;
    b.onpointerdown = () => {
      if (!open)
        hold = setTimeout(() => {
          state.open2.push(s.id);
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
  el("i", "", bar).style.width =
    (state.done2.length / L2STAGES.length) * 100 + "%";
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
  nav("⏮", 280, () => go(i ? L2STAGES[i - 1].id : "lessons"), "Previous");
  nav("🔁", 192, () => go(L2STAGES[i].id), "Replay");
  nav("🏠", 104, () => go("lessons"), "Lessons");
  nextBtn = nav(
    "⏭",
    16,
    () => go(i < L2STAGES.length - 1 ? L2STAGES[i + 1].id : "ending2"),
    "Next",
  );
  const can = canAdvance(L2STAGES[i].id, state.done2);
  nextBtn.disabled = !can;
  nextBtn.style.opacity = can ? 1 : 0.4;
}
function complete2(id) {
  if (!state.done2.includes(id)) {
    state.done2.push(id);
    save();
  }
  if (nextBtn) {
    nextBtn.disabled = false;
    nextBtn.style.opacity = 1;
  }
}
const S2 = (i, fn) => (arg) => {
  fn(arg);
  chrome2(i);
};
const swaySail = (c) => {
  if (c.sailEl) {
    c.sailEl.classList.add("sway");
    c.sailEl.style.scale = "-1 1";
    c.sailEl.style.transform = "";
  }
};

/* ============ 1. WHICH SAIL WILL WIN? ============ */
SCENES.s21 = S2(0, () => {
  bg("bg_race_lanes");
  el("div", "title", $scene, "Which Sail Will Win?");
  const X0 = 590,
    CW = 170,
    Y = [640, 838],
    fans = [],
    cars = [];
  Y.forEach((y, i) => {
    const sl = div(X0 - 4, y - 70, 8, 100);
    sl.style.background = "#fff";
    fans[i] = fan($scene, 150, y - 185, 180);
    cars[i] = car($scene, X0 - CW, y - CW * 1.29 + 4, CW, {
      sail: i ? "large" : "flat",
    });
    const t = el(
      "div",
      "tag y",
      $scene,
      i ? "Car B · Large sail" : "Car A · Small sail",
    );
    css(t, { left: 150, top: y - 235, fontSize: 26 });
  });
  const info = el(
    "div",
    "card",
    $scene,
    '<p class="med">Same car · same wheels · same fan speed · same start line.<br><b style="color:#e2543b">Only the sail is different.</b></p><p class="say" style="margin-top:10px">Which car will travel farther?</p>',
  );
  css(info, { left: 300, top: 100, width: 1000 });
  const zone = el("div", "", info);
  css(zone, {
    display: "flex",
    gap: 22,
    justifyContent: "center",
    marginTop: 18,
    marginBottom: 6,
  });
  ["Small Sail Car", "Large Sail Car", "Both the same"].forEach((t) => {
    const b = button(
      t,
      { cls: "small blue" },
      async () => {
        zone.querySelectorAll(".btn").forEach((x) => (x.disabled = true));
        info.innerHTML = `<p class="med">Your prediction: <b>${t}</b></p>`;
        fans.forEach((f) => f.speed(1.5));
        sfx.wind(2.2, 0.25);
        cars.forEach(swaySail);
        await wait(2300);
        fans.forEach((f) => f.speed(0));
        info.innerHTML = '<p class="say">Let\'s test it!</p>';
        const w = img("wind_peek", 1180, 330, 330);
        w.classList.add("float");
        button("Next ➜", { cls: "green", right: 30, bottom: 110 }, () => {
          complete2("s21");
          go("s22");
        });
      },
      zone,
    );
    b.style.position = "static";
  });
});

/* ============ 2. FAIR TEST CHECK ============ */
SCENES.s22 = S2(1, () => {
  bg("bg_race_lanes");
  el("div", "title", $scene, "Make It a Fair Test");
  const rows = [
    "The car body",
    "The wheels",
    "The fan speed",
    "The starting place",
    "The distance between the fan and the car",
    "The observation time",
    "The sail size",
  ];
  const c = el(
    "div",
    "card",
    $scene,
    '<p class="med">Tap each one: should it be the SAME or DIFFERENT?</p>',
  );
  css(c, { left: 300, top: 105, width: 1100, height: 700 });
  const pick = [];
  rows.forEach((r, i) => {
    const n = el("div", "abs", c, r);
    css(n, {
      left: 40,
      top: 90 + i * 72,
      font: '600 31px "Trebuchet MS",Verdana,sans-serif',
    });
    const mk = (t, x) =>
      button(
        t,
        { cls: "small white", left: x, top: 80 + i * 72, padding: "6px 26px" },
        (b) => {
          pick[i] = t;
          same.classList.add("white");
          diff.classList.add("white");
          same.classList.remove("sel");
          diff.classList.remove("sel");
          b.classList.remove("white");
          b.classList.add("sel");
        },
        c,
      );
    const same = mk("Same", 700),
      diff = mk("Different", 880);
  });
  button(
    "Check ✔",
    { cls: "center", bottom: 20 },
    (b) => {
      if (rows.every((_, i) => pick[i] === (i === 6 ? "Different" : "Same"))) {
        toast("Fair test! ✔");
        b.remove();
        complete2("s22");
        modal(
          '<p class="say">Only the sail size should change.</p><p class="med" style="margin-top:14px">Everything else stays the same.</p><p class="med" style="margin-top:24px">🔑 When comparing sail sizes, the <b>wind strength must stay constant</b>.</p>',
          [["To the garage ➜", () => go("s23"), "green"]],
          1000,
        );
      } else toast("Check again: change only ONE thing!", false);
    },
    c,
  );
});

/* ============ 3. WIND GARAGE: CHANGE THE SAIL ============ */
SCENES.s23 = S2(2, () => {
  bg("bg_garage");
  el("div", "title", $scene, "Wind Garage · Change the Sail");
  const large = !!L2.res.small;
  const W = 290,
    X = 650,
    Y = 545 - W * 1.29;
  let C;
  const draw = (s) => {
    C && C.remove();
    C = car($scene, X, Y, W, {
      body: true,
      axles: 2,
      wheels: 4,
      mast: true,
      tape: true,
      sail: s,
    });
  };
  draw(large ? "flat" : null);
  const info = el(
    "div",
    "card",
    $scene,
    large
      ? '<p class="med" style="color:#e2543b">Test 2</p><p class="med" style="font-size:27px;margin-top:8px">Replace the small sail with the <b>large</b> sail.<br>The car stays the same.</p><p style="font-size:22px;margin-top:8px">👆 Tap a sail, or drag it to the car.</p>'
      : '<p class="med" style="color:#e2543b">Test 1</p><p class="med" style="font-size:27px;margin-top:8px">Attach the <b>small</b> sail to the car.<br>The car stays the same.</p><p style="font-size:22px;margin-top:8px">👆 Tap a sail, or drag it to the car.</p>',
  );
  css(info, { left: 160, top: 110, width: 430, textAlign: "left" });
  const tray = div(430, 710, 700, 130);
  css(tray, {
    display: "flex",
    gap: 30,
    justifyContent: "center",
    zIndex: 20,
    pointerEvents: "auto",
  });
  let finished = false;
  const finish = () => {
    finished = true;
    tray.remove();
    sfx.win();
    confetti();
    complete2("s23");
    const t = el(
      "div",
      "card pop",
      $scene,
      '<p class="say" style="font-size:44px;color:#35b52d">Only the sail changed!</p>',
    );
    css(t, { left: 160, top: 350, width: 430 });
    button(
      large ? "Test 2 ➜" : "Test 1 ➜",
      { cls: "center green", bottom: 30 },
      () => go("s24"),
    );
  };
  const place = (k) => {
    if (finished) return;
    if (k !== (large ? "large" : "small"))
      return toast(
        large
          ? "That is the small sail. Use the large one!"
          : "Start with the small sail first!",
        false,
      );
    sfx.good();
    draw(k === "large" ? "large" : "full");
    finish();
  };
  [
    ["small", "sail_flat", "Small sail"],
    ["large", "sail_large", "Large sail"],
  ].forEach(([k, pic, label]) => {
    const b = el("button", "btn white", tray);
    css(b, {
      position: "static",
      width: 300,
      height: 130,
      padding: 6,
      fontSize: 24,
      touchAction: "none",
      borderRadius: 26,
    });
    b.innerHTML = `<img src="${asset(pic)}" draggable="false" style="position:static!important;height:${k === "large" ? 90 : 70}px;max-width:200px;object-fit:contain"><br>${label}`;
    let ghost,
      sx,
      sy,
      dragged = false;
    b.onpointerdown = (e) => {
      sx = e.clientX;
      sy = e.clientY;
      dragged = false;
      b.setPointerCapture(e.pointerId);
    };
    b.onpointermove = (e) => {
      if (!b.hasPointerCapture(e.pointerId)) return;
      if (Math.hypot(e.clientX - sx, e.clientY - sy) < 12 && !ghost) return;
      dragged = true;
      const r = $stage.getBoundingClientRect(),
        kk = +$stage.dataset.k;
      if (!ghost) ghost = img(pic, 0, 0, 120);
      ghost.style.zIndex = 50;
      css(ghost, {
        left: (e.clientX - r.left) / kk - 60,
        top: (e.clientY - r.top) / kk - 60,
      });
    };
    b.onpointerup = (e) => {
      if (ghost) {
        const y = parseFloat(ghost.style.top);
        ghost.remove();
        ghost = null;
        if (y < 600) place(k);
      }
    };
    b.onclick = () => {
      if (!dragged) place(k);
      dragged = false;
    };
  });
});

/* ============ 4. SAIL SIZE TEST ============ */
function tbl2() {
  const row = (n, k) => {
    const r = L2.res[k];
    return `<tr><th>${n}</th>${[0, 1, 2].map((i) => `<td style="min-width:140px">${r ? r[i] + " cm" + (i ? " *" : "") : ""}</td>`).join("")}</tr>`;
  };
  return (
    `<table><tr><th>Sail Size</th><th>Trial 1</th><th>Trial 2</th><th>Trial 3</th></tr>${row("Small", "small")}${row("Large", "large")}</table>` +
    `<p style="font-size:22px;margin-top:10px">Trial 1 = result in your book. * Trials 2 and 3 are <b>Simulated Results</b>, not real experiment data.</p>`
  );
}
SCENES.s24 = S2(3, () => {
  bg("bg_race_lanes");
  const X0 = 590,
    PX = 3.55,
    CW = 170,
    Y = [640, 838];
  const l = layer(),
    fans = [],
    cars = [];
  const key = !L2.res.small ? "small" : !L2.res.large ? "large" : null;
  const info = el("div", "card", l);
  css(info, { left: 300, top: 100, width: 1000, minHeight: 130 });
  el("div", "title", l, "Same Wind, Different Sail");
  const lanes = key === "small" ? [0] : [0, 1];
  lanes.forEach((i) => {
    const y = Y[i];
    const tape = div(X0, y + 2, 180 * PX + 30, 28, l);
    css(tape, {
      background: "#ffe14d",
      border: "3px solid #8a6d00",
      borderRadius: 5,
    });
    for (let cm = 0; cm <= 180; cm += 10) {
      const t = div(cm * PX, 0, 3, cm % 20 ? 8 : 12, tape);
      t.style.background = "#000";
      if (cm % 20 === 0) {
        const n = el("div", "abs", tape, cm);
        css(n, {
          left: cm * PX + 5,
          top: 2,
          font: '700 17px "Trebuchet MS",Verdana,sans-serif',
        });
      }
    }
    const sl = div(X0 - 4, y - 70, 8, 100, l);
    sl.style.background = "#fff";
    fans[i] = fan(l, 150, y - 185, 180);
    cars[i] = car(l, X0 - CW, y - CW * 1.29 + 4, CW, {
      sail: i ? "large" : "flat",
    });
    const t = el("div", "tag y", l, i ? "Large sail" : "Small sail");
    css(t, { left: 150, top: y - 230, fontSize: 26 });
  });
  const mark = (i, d, color = "#e2543b") => {
    const m = div(X0 + d * PX - 3, Y[i] - 70, 6, 100, l);
    m.style.background = color;
    const tg = el("div", "tag", l, d + " cm");
    css(tg, { left: X0 + d * PX + 14, top: Y[i] - 80, background: color });
  };
  const park = (i, d) => {
    css(cars[i], { left: X0 - CW + d * PX });
    mark(i, d);
  };
  if (!key) {
    park(0, L2.res.small[0]);
    park(1, L2.res.large[0]);
    info.innerHTML = '<p class="say">Both tests are done!</p>';
    wait(500).then(results);
    return;
  }
  const i = key === "small" ? 0 : 1,
    d = BOOK2[key];
  if (i) park(0, L2.res.small[0]);
  info.innerHTML = `<p class="say">Test ${i + 1} · ${i ? "Large" : "Small"} sail</p><p class="med">Same car · same fan speed · same start line</p><div style="height:80px"></div>`;
  button(
    "🌬 Turn on the fan",
    { cls: "center", bottom: 18 },
    function (b) {
      b.remove();
      run();
    },
    info,
  );
  const timer = el("div", "tag y", l, "⏱ 0 s");
  css(timer, { left: 1360, top: 120, fontSize: 38 });
  async function run() {
    fans[i].speed(2);
    sfx.wind(2, 0.2);
    const sw = el("div", "tag", l, "Same wind strength 💨");
    css(sw, { left: 1150, top: Y[i] - 150 });
    for (const t of ["3", "2", "1", "GO!"]) {
      info.innerHTML = `<p class="say" style="font-size:80px">${t}</p>`;
      tone(t === "GO!" ? 900 : 500, 0.25);
      await wait(700);
    }
    sfx.wind(5, 0.3);
    const air = airLines(l, 260, Y[i] - 180, 100, 130, 5, 0.7, 340, 120);
    cars[i].setSail(i ? "large" : "full");
    info.innerHTML = '<p class="say">Watch!</p>';
    let t = 0;
    loop((dt) => {
      t = Math.min(5, t + dt);
      timer.textContent = "⏱ " + t.toFixed(0) + " s";
      const px = d[0] * PX * (t / 5);
      css(cars[i], { left: X0 - CW + px });
      cars[i].wheelsEl.forEach((w) => (w.style.rotate = px * 4 + "deg"));
      if (t >= 5) {
        end();
        return false;
      }
    });
    function end() {
      fans[i].speed(0);
      air.remove();
      if (!i) cars[i].setSail("flat");
      mark(i, d[0]);
      read();
    }
    function read() {
      const v = d[0],
        opts = [v - 20, v, v + 20];
      if (i) opts.reverse();
      info.innerHTML = `<p class="med">Read the tape: how far did the <b>${i ? "large" : "small"}-sail</b> car travel?</p><div style="height:80px"></div>`;
      opts.forEach((o, k) =>
        button(
          o + " cm",
          { cls: "small blue", left: [230, 440, 650][k], bottom: 22 },
          () => {
            if (o !== v) return toast("Look at the red line again", false);
            sfx.good();
            L2.res[key] = d;
            save();
            wait(700).then(() =>
              modal(
                '<p class="say">📋 Record your result</p><br>' +
                  tbl2() +
                  `<p class="med">${i ? "" : "Now repeat with a large sail."}</p>`,
                [
                  [
                    i ? "Compare results ➜" : "Replace the sail ➜",
                    i ? results : () => go("s23"),
                    "green",
                  ],
                ],
                1150,
              ),
            );
          },
          info,
        ),
      );
    }
  }
  function results() {
    const bars = [0, 1, 2]
      .map(
        (t) =>
          `<div><div style="display:flex;align-items:flex-end;justify-content:center;gap:8px;height:200px">${["small", "large"].map((k, j) => `<div style="width:80px;height:${L2.res[k][t] * 1.1}px;background:${j ? "#1682e8" : "#ff8a1f"};border-radius:10px 10px 0 0;font:700 22px sans-serif;color:#fff;padding-top:6px">${L2.res[k][t]}</div>`).join("")}</div><p style="font-size:24px">Trial ${t + 1}</p></div>`,
      )
      .join("");
    modal(
      tbl2() +
        `<div style="display:flex;justify-content:center;gap:70px;margin-top:10px">${bars}</div><p style="font-size:24px"><b style="color:#ff8a1f">■ Small sail</b> &nbsp; <b style="color:#1682e8">■ Large sail</b> (cm)</p>`,
      [
        [
          "🔁 Test again",
          () => {
            L2.res.small = L2.res.large = null;
            go("s23");
          },
          "white",
        ],
        [
          "Observation ➜",
          () => {
            complete2("s24");
            go("s25");
          },
          "green",
        ],
      ],
      1150,
    );
  }
});

/* ============ 5. RESULTS & CONCLUSION ============ */
SCENES.s25 = S2(4, () => {
  bg("bg_apply");
  modal(
    '<p class="say">👀 OBSERVATION</p><p class="say" style="margin-top:20px">With the large sail, the car travels a longer distance than the distance traveled with the small sail.</p>',
    [["Conclusion ➜", conclusion, "green"]],
    1100,
  );
  function conclusion() {
    $scene.innerHTML = "";
    el("div", "title", $scene, "💡 CONCLUSION");
    const cols = [
      [
        "SMALL SAIL",
        "#ff8a1f",
        [
          "Smaller surface area exposed to wind",
          "Smaller amount of wind caught",
          "Smaller pushing force",
          "Shorter distance",
        ],
        "flat",
        140,
        150,
      ],
      [
        "LARGE SAIL",
        "#1682e8",
        [
          "Greater surface area exposed to wind",
          "Greater amount of wind caught",
          "Greater pushing force",
          "Longer distance",
        ],
        "large",
        380,
        870,
      ],
    ];
    const parts = cols.map(([t, color, steps, sail, dist, x]) => {
      const c = el(
        "div",
        "card",
        $scene,
        `<p class="say" style="color:${color}">${t}</p>`,
      );
      css(c, {
        left: x,
        top: 100,
        width: 700,
        height: 640,
        borderColor: color,
      });
      const f = fan(c, 30, 500, 110),
        k = car(c, 160, 484, 90, { sail });
      return { c, steps, f, k, dist, sail };
    });
    let i = 0;
    const nx = button("Show next step ➜", { cls: "center", bottom: 20 }, () => {
      parts.forEach((p) => {
        const e = el("p", "med pop", p.c, (i ? "⬇<br>" : "") + p.steps[i]);
        css(e, { marginTop: 4, fontSize: 30 });
      });
      if (i === 0) parts.forEach((p) => p.f.speed(2));
      if (i === 1)
        parts.forEach((p) => {
          if (p.sail === "flat") p.k.setSail("full");
        });
      if (i === 2)
        parts.forEach((p) => move(p.k, { left: 160 + p.dist }, 2200, "linear"));
      if (i === 3) {
        nx.remove();
        complete2("s25");
        const d = el(
          "div",
          "card pop",
          $scene,
          '<p class="med" style="font-size:30px"><b>The pushing force of wind on objects increases as the surface area exposed to wind increases.</b></p><p class="med" style="font-size:28px;margin-top:8px;color:#0f6b14">The larger the surface area exposed to wind, the longer the distance the object travels, if wind strength stays the same.</p>',
        );
        css(d, { left: 160, bottom: 14, width: 1060, padding: "10px 20px" });
        button("Apply ➜", { cls: "green", right: 30, bottom: 110 }, () =>
          go("s26"),
        );
      }
      i++;
    });
  }
});

/* ============ 6. APPLY (generic, used by Lesson 2) ============ */
const L2_QUESTIONS = [
  {
    part: "Q1) Choose the correct answer",
    type: "choice",
    q: "The sailboat travels farther distance when it has ________.",
    options: [
      "a small sail and affected by a weak wind.",
      "a small sail and affected by a strong wind.",
      "a large sail and affected by a strong wind.",
      "a large sail and affected by a weak wind.",
    ],
    answer: "a large sail and affected by a strong wind.",
  },
  {
    part: "Q2) Put (✓) or (×)",
    type: "choice",
    q: "As the surface area of the sail exposed to air increases, the distance traveled by the sailboat decreases.",
    options: ["✓ True", "× False"],
    answer: "× False",
  },
  {
    part: "Q2) Put (✓) or (×)",
    type: "choice",
    q: "The smaller the surface area of the sail that catches the wind, the greater the wind's pushing force on it.",
    options: ["✓ True", "× False"],
    answer: "× False",
  },
  {
    part: "Q3) Complete the following sentences",
    type: "complete",
    multi: true,
    bank: ["strength", "area", "greater", "smaller", "size", "speed"],
    q: "The force that the wind exerts on objects depends on the ______ and the ______ of the surface exposed to the wind.",
    answer: [["strength"], ["area"]],
  },
  {
    part: "Q3) Complete the following sentences",
    type: "complete",
    bank: ["greater", "smaller", "strength", "area", "size", "speed"],
    q: "The large sail catches an amount of air that is ______ than a small sail.",
    answer: ["greater"],
  },
  {
    part: "Q3) Complete the following sentences",
    type: "complete",
    bank: ["greater", "smaller", "strength", "area", "size", "speed"],
    q: "The distance traveled by a sailboat can be changed by changing the ______ of its sail.",
    answer: ["size"],
  },
  {
    part: "Q4) Give reason for",
    type: "open",
    q: "Fishing boats on the Nile River are fitted with large sails.",
    answer:
      "Because large sails catch a greater amount of wind, so the wind exerts a greater pushing force on the boat.",
  },
  {
    part: "Q4) Give reason for",
    type: "open",
    q: "The sailboat with a large sail travels a farther distance than the one with a small sail when both are exposed to the same wind.",
    answer:
      "Because the large sail catches a greater amount of wind, so the wind exerts a greater pushing force on it than on the small sail.",
  },
  {
    part: "Q5) What happens when...?",
    type: "open",
    q: "The surface area of an object that catches the wind is increased?",
    answer: "The pushing force of the wind on the object increases.",
  },
];
function applyScene(QS, bank, doneFn, bgName) {
  bg(bgName || "bg_apply");
  let L,
    n = 0;
  const counted = new Set();
  function show() {
    L && L.remove();
    L = layer();
    const Q = QS[n];
    el("div", "title", L, Q.part);
    const c = el(
      "div",
      "card",
      L,
      `<p class="med" style="color:#888">Question ${n + 1} of ${QS.length}</p>${Q.img ? `<img src="${asset(Q.img)}" style="position:static!important;max-height:170px">` : ""}<p class="say" id="qt" style="margin-top:18px">${Q.q}</p>`,
    );
    css(c, { left: 220, top: 115, width: 1260, height: 640 });
    const zone = el("div", "", c);
    css(zone, {
      position: "absolute",
      left: 30,
      right: 30,
      bottom: 30,
      display: "flex",
      flexWrap: "wrap",
      gap: 22,
      justifyContent: "center",
      alignItems: "center",
    });
    const add = (t, cls, fn) => {
      const b = button(t, { cls }, fn, zone);
      b.style.position = "static";
      return b;
    };
    if (Q.type === "open") {
      const t = el("textarea", "", zone);
      t.placeholder = "Write your answer here...";
      css(t, {
        width: 1050,
        height: 120,
        font: '500 30px "Trebuchet MS",Verdana,sans-serif',
        padding: 16,
        borderRadius: 20,
        border: "4px solid #9db8d0",
        userSelect: "text",
        webkitUserSelect: "text",
        resize: "none",
      });
      const a = el("p", "say", zone);
      css(a, { width: "100%", color: "#0f6b14", minHeight: 110, fontSize: 36 });
      add("👁 Show Answer", "blue", () => {
        a.textContent = Q.answer;
        sfx.good();
      });
    } else if (Q.type === "complete") {
      let txt = Q.q,
        bi = 0;
      const total = Q.multi ? Q.answer.length : 1;
      (Q.bank || bank).forEach((w) =>
        add(w, "white", (b) => {
          if (bi >= total) return;
          const ok = Q.multi ? Q.answer[bi] : Q.answer;
          if (Q.multi && b.dataset.used) return;
          if (ok.includes(w)) {
            b.dataset.used = 1;
            b.classList.remove("white");
            b.classList.add("green");
            toast("Correct! ✔");
            bi++;
            txt = txt.replace("______", `<u style="color:#0f6b14">${w}</u>`);
            document.getElementById("qt").innerHTML = txt;
          } else toast("Try Again", false);
        }),
      );
    } else if (Q.type === "multi") {
      const pick = new Set();
      const bs = [];
      Q.options.forEach((w) => {
        const b = add(w, "white", () => {
          if (pick.has(w)) {
            pick.delete(w);
            b.classList.remove("sel");
          } else {
            pick.add(w);
            b.classList.add("sel");
          }
        });
        b.style.fontSize = "26px";
        b.style.whiteSpace = "normal";
        b.style.width = "1000px";
        bs.push([w, b]);
      });
      add("✔ Check", "green", () => {
        const ok =
          Q.answer.length === pick.size && Q.answer.every((a) => pick.has(a));
        if (ok) {
          toast("Correct! ✔");
          bs.forEach(([w, b]) => {
            if (Q.answer.includes(w)) {
              b.classList.remove("white");
              b.classList.add("green");
            }
          });
        } else toast("Try Again — choose ALL correct answers", false);
      });
    } else {
      Q.options.forEach((w) =>
        add(w, "white", (b) => {
          if (w === Q.answer) {
            b.classList.remove("white");
            b.classList.add("green");
            toast("Correct! ✔");
          } else toast("Try Again", false);
        }),
      );
    }
    if (n)
      button(
        "⬅ Back",
        { cls: "small white", left: 240, top: 140 },
        () => {
          n--;
          show();
        },
        L,
      );
    button(
      n < QS.length - 1 ? "Next ➜" : "Finish 🏆",
      { cls: "small green", right: 140, top: 140 },
      () => {
        if (n < QS.length - 1) {
          n++;
          show();
        } else doneFn();
      },
      L,
    );
  }
  show();
}
SCENES.g1 = () => {
  applyScene(
    GENERAL_QUESTIONS,
    [],
    () =>
      modal(
        '<p class="say">Well done! 🏆</p><p class="med">You finished the General Exercise.</p>',
        [["Lessons", () => go("lessons"), "green"]],
        800,
      ),
    "bg_apply",
  );
  button("⬅ Lessons", { cls: "small blue", left: 30, top: 24 }, () =>
    go("lessons"),
  );
};
SCENES.s26 = S2(5, () =>
  applyScene(L2_QUESTIONS, [], () => {
    complete2("s26");
    go("s27");
  }),
);

/* ============ 7. EGYPT'S WISDOM (Enrichment) ============ */
SCENES.s27 = S2(6, () => {
  bg("bg_sea");
  el("div", "title", $scene, "Egypt's Wisdom and Future Energy");
  const seen = new Set();
  const info = el(
    "div",
    "card",
    $scene,
    '<p class="med">Tap each card to learn more.</p>',
  );
  css(info, { left: 480, top: 100, width: 760, padding: "10px 20px" });
  const CARDS = [
    {
      k: "f",
      x: 190,
      pic: "felucca_card_image",
      label: "⛵ The Felucca",
      h: 420,
      pts: [
        "The felucca is a traditional sailboat that travels on the Nile River and depends on wind power in its movement by 100%.",
        "Its sail catches moving air (wind), which pushes the boat forward.",
        "By changing the direction of the sail, the direction of the wind's push is controlled, so the boat moves in the needed direction.",
      ],
      energy: "Wind energy → Motion energy",
    },
    {
      k: "z",
      x: 860,
      pic: "zafarana_card_image",
      label: "🌬 Zafarana Wind Power Plant",
      h: 410,
      pts: [
        "It is located in the Zafarana area on Egypt's Red Sea coast.",
        "It is a modern application of wind power.",
        "It is one of the largest wind power plants in the world.",
        "Its turbines (giant fans) change wind energy into electrical energy.",
      ],
      energy: "Wind energy → Electrical energy",
    },
  ];
  CARDS.forEach((c) => {
    const b = el("button", "choose", $scene);
    css(b, { left: c.x, top: 200, width: 560 });
    const p = img(c.pic, 0, 0, 560, b);
    css(p, { height: c.h, objectFit: "contain" });
    el("span", "", b, c.label);
    b.onclick = () => {
      sfx.click();
      seen.add(c.k);
      modal(
        `<div style="display:flex;gap:30px;align-items:center;text-align:left"><img src="${asset(c.pic)}" style="position:static;width:420px;object-fit:contain"><div><p class="say" style="font-size:38px;color:#0f4c96">${c.label}</p>${c.pts.map((t) => `<p class="med" style="font-size:27px;margin-top:10px">• ${t}</p>`).join("")}<p class="say" style="font-size:32px;margin-top:20px;color:#e2543b">⚡ ${c.energy}</p></div></div>`,
        [
          [
            "OK ✔",
            () => {
              if (seen.size === 2) {
                complete2("s27");
                finishBtn();
              }
            },
            "green",
          ],
        ],
        1250,
      );
    };
  });
  let done = false;
  function finishBtn() {
    if (done) return;
    done = true;
    sfx.win();
    button(
      "Finish Lesson 2 🏆",
      { cls: "center yellow", bottom: 40, fontSize: 38 },
      () => go("ending2"),
    );
  }
  if (state.done2.includes("s27")) {
    seen.add("f");
    seen.add("z");
    finishBtn();
  }
});

/* ============ ENDING (Lesson 2) ============ */
SCENES.ending2 = () => {
  bg("bg_podium");
  sfx.win();
  confetti();
  const c = el(
    "div",
    "title",
    $scene,
    "🎉 LESSON 2 COMPLETE! You are a Sail Expert! 🎉",
  );
  c.style.fontSize = "44px";
  car($scene, 650, 290, 300, { sail: "large" });
  img("trophy", 1130, 330, 240).classList.add("float");
  img("wind_celebrate", 160, 330, 330).classList.add("float");
  const k = el(
    "div",
    "card",
    $scene,
    '<p class="med" style="font-size:30px"><b>The larger the surface area exposed to wind, the longer the distance the object travels.</b></p>',
  );
  css(k, { left: 300, bottom: 110, width: 1000, padding: "10px 20px" });
  button("🏠 Lessons", { cls: "small white", left: 30, bottom: 30 }, () =>
    go("lessons"),
  );
};
