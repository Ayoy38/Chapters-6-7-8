"use strict";
/* ============ 5. PUSH POWER ============ */
SCENES.s5 = () => {
  bg("bg_track");
  el("div", "title", $scene, "Push Power Challenge");
  const START = 670,
    FLOOR = 810,
    DIST = { 1: 200, 2: 500 };
  const line = div(START - 4, 680, 8, 150);
  line.style.background = "#fff";
  const st = el("div", "tag", $scene, "START");
  css(st, { left: START - 60, top: 835, fontSize: 24 });
  for (let i = 1; i <= 5; i++) {
    const m = div(START + i * 100, 815, 5, 20);
    m.style.background = "#12355b";
    const n = el("div", "abs", $scene, i + " m");
    css(n, {
      left: START + i * 100 - 18,
      top: 836,
      font: '700 26px "Trebuchet MS",Verdana,sans-serif',
    });
  }
  const BW = 180,
    box = img("box", START - BW, FLOOR - 165, BW, $scene, 165);
  const k1 = img("boy_push", START - BW - 240, FLOOR - 245, 270),
    k2 = img("friend_push", START - BW - 355, FLOOR - 255, 260);
  k1.style.zIndex = 3;
  k2.style.display = "none";
  const timer = el("div", "tag y", $scene, "⏱ 3");
  css(timer, { left: 1360, top: 130, fontSize: 40 });
  const info = el(
    "div",
    "card",
    $scene,
    '<p class="med">Same box, same ground, same time (3 seconds).<br>Who will push?</p>',
  );
  css(info, { left: 470, top: 110, width: 800 });
  const done = {};
  let busy = false;
  const b1 = button("🧒 ONE PLAYER", { left: 480, top: 270 }, () => run(1)),
    b2 = button("🧒👧 TWO PLAYERS", { cls: "blue", left: 900, top: 270 }, () =>
      run(2),
    );
  async function run(n) {
    if (busy) return;
    busy = true;
    b1.disabled = b2.disabled = true;
    css(box, { left: START - BW });
    css(k1, { left: START - BW - 240 });
    css(k2, { left: START - BW - 355, display: n === 2 ? "" : "none" });
    k2.style.zIndex = 2;
    info.innerHTML = `<p class="say">${n === 1 ? "Small force" : "Large force"}... PUSH!</p>`;
    await wait(500);
    for (let s = 3; s > 0; s--)
      wait((3 - s) * 1000).then(() => {
        timer.textContent = "⏱ " + s;
        tone(600, 0.1);
      });
    const d = DIST[n];
    move(box, { left: START - BW + d }, 3000, "linear");
    move(k1, { left: START - BW - 240 + d }, 3000, "linear");
    move(k2, { left: START - BW - 355 + d }, 3000, "linear");
    await wait(3000);
    timer.textContent = "⏱ 0";
    if (!done[n]) {
      const f = div(START + d - 4, 560, 8, 260);
      f.style.background = n === 1 ? "#ff8a1f" : "#1682e8";
      const t = el(
        "div",
        "tag",
        $scene,
        n === 1 ? "🧒 Small force" : "🧒👧 Large force",
      );
      css(t, {
        left: START + d - 90,
        top: n === 1 ? 520 : 470,
        background: n === 1 ? "#ff8a1f" : "#1682e8",
      });
    }
    done[n] = true;
    busy = false;
    b1.disabled = b2.disabled = false;
    info.innerHTML = `<p class="say">${n === 1 ? "Small Force → Short Distance" : "Large Force → Long Distance"}</p>`;
    sfx.good();
    if (done[1] && done[2]) {
      info.innerHTML =
        '<p class="med">Small Force → Short Distance<br>Large Force → Long Distance</p>';
      button("Compare ➜", { cls: "green", right: 30, top: 230 }, () => {
        conclude5();
      });
    }
  }
  function conclude5() {
    modal(
      '<p class="say">👀 OBSERVATION</p><p class="med">When a greater force is applied to the same object, it travels a longer distance under the same conditions.</p><p class="say" style="margin-top:24px;color:#0f6b14">💡 CONCLUSION</p><p class="say">The greater the force, the greater its effect on the object.</p>',
      [
        ["🔁 Again", () => go("s5"), "white"],
        ["Can wind do the same job? 🤔", wind, "blue"],
      ],
      1150,
    );
  }
  async function wind() {
    $scene.querySelectorAll(".btn,.tag").forEach((e) => e.remove());
    k1.style.display = k2.style.display = "none";
    css(box, { left: START - BW });
    info.innerHTML = '<p class="say">Can wind do the same job?</p>';
    const w = img("wind_push", START - BW - 330, FLOOR - 300, 360);
    await wait(1200);
    sfx.wind(3, 0.35);
    airLines($scene, START - BW - 300, FLOOR - 230, 200, 200, 6, 0.8, 480);
    move(box, { left: START - BW + 520 }, 2800);
    await move(w, { left: START - BW - 330 + 520 }, 2800);
    info.innerHTML = '<p class="say">YES! Wind pushes too! 🌬️</p>';
    button("Collect your part 🎁", { cls: "green center", top: 260 }, () => {
      complete("s5");
      sfx.win();
      confetti();
      modal(
        `<p class="say">You got: the Sail!</p><img src="${asset("sail_flat")}" style="position:static;height:240px;margin-top:20px">`,
        [
          ["Stay here", null, "white"],
          ["Next stage ➜", () => go("s6"), "green"],
        ],
        760,
      );
    });
  }
};

/* ============ 6. WIND GARAGE ============ */
SCENES.s6 = () => {
  bg("bg_garage");
  el("div", "title", $scene, "Wind Garage · Build your car");
  const W = 290,
    X = 650,
    Y = 545 - W * 1.29;
  const built = {
    body: false,
    axles: 0,
    wheels: 0,
    mast: false,
    tape: false,
    sail: null,
  };
  let C;
  const draw = () => {
    C && C.remove();
    C = car($scene, X, Y, W, built);
  };
  draw();
  const steps = [
    {
      title: "Step 1 · Make the Body",
      text: "Use cardboard or a lightweight food container to make the car body.",
      need: { body: 1 },
    },
    {
      title: "Step 2 · Make the Wheels",
      text: "Use two wooden rods as axles and four plastic bottle caps (with holes) as wheels.",
      need: { rod: 2, wheel: 4 },
    },
    {
      title: "Step 3 · Make the Sail",
      text: "Use thick paper to make the sail and attach it to the car body with adhesive tape.",
      need: { mast: 1, sail: 1, tape: 1 },
    },
  ];
  const ITEMS = {
    body: ["car_body_green", "Cardboard body"],
    rod: ["axle_rod", "Wooden rod"],
    wheel: ["wheel", "Bottle cap"],
    mast: ["mast", "Sail holder"],
    sail: ["sail_flat", "Thick paper"],
    tape: ["tape_roll", "Tape"],
  };
  const count = { body: 0, rod: 0, wheel: 0, mast: 0, sail: 0, tape: 0 };
  const info = el("div", "card", $scene);
  css(info, { left: 160, top: 110, width: 430, textAlign: "left" });
  const tray = div(150, 710, 1090, 130);
  css(tray, {
    display: "flex",
    gap: 14,
    justifyContent: "center",
    zIndex: 20,
    pointerEvents: "auto",
  });
  let s = 0;
  const render = () => {
    const st = steps[s];
    info.innerHTML = `<p class="med" style="color:#e2543b">${st.title}</p><p class="med" style="font-size:27px;margin-top:8px">${st.text}</p><p style="font-size:22px;margin-top:10px">👆 Tap a part, or drag it to the car.</p>`;
    tray.innerHTML = "";
    Object.entries(ITEMS).forEach(([k, [pic, label]]) => {
      const total = { body: 1, rod: 2, wheel: 4, mast: 1, sail: 1, tape: 1 }[k],
        left = total - count[k];
      if (!left) return;
      const b = el("button", "btn white", tray);
      css(b, {
        position: "static",
        width: 168,
        height: 130,
        padding: 6,
        fontSize: 21,
        touchAction: "none",
        borderRadius: 26,
      });
      b.innerHTML = `<img src="${asset(k === "body" ? "car_body_" + state.color : pic)}" draggable="false" style="position:static!important;height:75px;max-width:150px;object-fit:contain"><br>${label}${total > 1 ? " ×" + left : ""}`;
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
          k_ = +$stage.dataset.k;
        if (!ghost) ghost = img(pic, 0, 0, 110);
        ghost.style.zIndex = 50;
        css(ghost, {
          left: (e.clientX - r.left) / k_ - 55,
          top: (e.clientY - r.top) / k_ - 55,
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
  };
  function place(k) {
    const st = steps[s];
    if (!(k in st.need) || count[k] >= st.need[k])
      return toast("Not yet! Follow " + st.title.split(" · ")[0], false);
    if (k === "wheel" && count.rod < 2)
      return toast("Add the 2 axles first!", false);
    if (k === "sail" && !count.mast)
      return toast("Add the sail holder first!", false);
    if (k === "tape" && !count.sail)
      return toast("Add the paper sail first!", false);
    count[k]++;
    sfx.good();
    if (k === "body") built.body = true;
    if (k === "rod") built.axles++;
    if (k === "wheel") built.wheels++;
    if (k === "mast") built.mast = true;
    if (k === "sail") built.sail = "flat";
    if (k === "tape") built.tape = true;
    draw();
    if (Object.entries(st.need).every(([n, v]) => count[n] >= v)) s++;
    if (s < 3) render();
    else finish();
  }
  function finish() {
    tray.remove();
    info.remove();
    sfx.win();
    confetti();
    complete("s6");
    const t = el(
      "div",
      "card pop",
      $scene,
      '<p class="say" style="font-size:60px;color:#35b52d">YOUR CAR IS READY!</p><p class="med">Choose a colour (the size, weight and sail stay the same)</p>',
    );
    css(t, { left: 150, top: 105, width: 440 });
    t.querySelector(".say").style.fontSize = "44px";
    Object.keys(CFG.app.carColors).forEach((c, i) => {
      const b = button(
        "",
        { left: 1380, top: 350 + i * 100, width: 90, height: 80 },
        () => {
          state.color = c;
          save();
          draw();
        },
      );
      b.style.background = CFG.app.carColors[c];
      b.setAttribute("aria-label", c);
    });
    const f = fan($scene, 230, 520, 270);
    img("measuring_tape", 1150, 640, 200);
    const tg = el("div", "tag", $scene, "Fan and measuring tape: ready!");
    css(tg, { left: 560, top: 680 });
    button(
      "ENTER THE WIND RACING LAB ➜",
      { cls: "center green", bottom: 30 },
      () => go("s7"),
    );
  }
  render();
};

/* ============ 7. WIND RACING LAB ============ */
SCENES.s7 = () => {
  let L;
  const fresh = (back) => {
    timers.forEach(clearTimeout);
    timers = [];
    loops.forEach((x) => (x.on = false));
    L && L.remove();
    bg(back);
    L = layer();
    return L;
  };

  function fairTest() {
    const l = fresh("bg_race_lanes");
    el("div", "title", l, "Make it a Fair Test");
    const rows = [
      "The cars",
      "The sail size",
      "The observation time",
      "The starting position",
      "Distance between fan and car",
      "The track surface",
      "Wind strength",
    ];
    const c = el(
      "div",
      "card",
      l,
      '<p class="med">Tap each one: should it be the SAME or DIFFERENT?</p>',
    );
    css(c, { left: 330, top: 105, width: 1060, height: 700 });
    const pick = [];
    rows.forEach((r, i) => {
      const n = el("div", "abs", c, r);
      css(n, {
        left: 40,
        top: 90 + i * 72,
        font: '600 32px "Trebuchet MS",Verdana,sans-serif',
      });
      const mk = (t, x) =>
        button(
          t,
          {
            cls: "small white",
            left: x,
            top: 80 + i * 72,
            padding: "6px 26px",
          },
          (b) => {
            pick[i] = t;
            same.classList.add("white");
            diff.classList.add("white");
            same.classList.remove("green", "sel");
            diff.classList.remove("green", "sel");
            b.classList.remove("white");
            b.classList.add("sel");
          },
          c,
        );
      const same = mk("Same", 590),
        diff = mk("Different", 780);
    });
    button(
      "Check ✔",
      { cls: "center", bottom: 20 },
      (b) => {
        if (
          rows.every((_, i) => pick[i] === (i === 6 ? "Different" : "Same"))
        ) {
          toast("Fair test! ✔");
          b.remove();
          modal(
            '<p class="say">🔑 When comparing weak and strong winds:</p><p class="med" style="margin-top:20px">✔ The two objects must be identical.<br>✔ The observation time must be the same.</p>',
            [["Set the fans ➜", lab, "green"]],
            1000,
          );
        } else toast("Check again: change only ONE thing!", false);
      },
      c,
    );
  }

  const X0 = 590,
    PX = 3.55,
    CW = 150,
    LANE = [640, 838];
  const BOOK = CFG.chapter6.lesson1.bookResults;
  const results = [];
  function lab() {
    const l = fresh("bg_race_lanes");
    const info = el("div", "card", l);
    css(info, { left: 300, top: 100, width: 1000, minHeight: 130 });
    const fans = [],
      cars = [],
      air = [],
      speed = [0, 0];
    LANE.forEach((y, i) => {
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
      fans[i] = fan(l, 150, y - 205, 200);
      cars[i] = car(l, X0 - CW, y - CW * 1.29 + 4, CW, { sail: "flat" });
      const t = el("div", "tag y", l, "Car " + (i + 1));
      css(t, { left: 305, top: y - 60, fontSize: 26 });
    });
    img("measuring_tape", 1490, 690, 90, l);
    const timer = el("div", "tag y", l, "⏱ 0 s");
    css(timer, { left: 1360, top: 120, fontSize: 38 });

    if (!results.length) setFans();
    else predictDone();
    function setFans() {
      info.innerHTML =
        '<p class="say">Set the fans!</p><p class="med">Fan 1 → LOW speed &nbsp; Fan 2 → HIGH speed</p>';
      const make = (i, label, v, x) =>
        button(
          label,
          { cls: "small white", left: x, top: LANE[i] - 175, zIndex: 25 },
          (b) => {
            if (v !== (i ? 2 : 1))
              return toast(
                i ? "Fan 2 must be HIGH" : "Fan 1 must be LOW",
                false,
              );
            speed[i] = v;
            fans[i].speed(v === 1 ? 1 : 3.2);
            b.classList.remove("white");
            b.classList.add("green");
            sfx.wind(1, v * 0.12);
            const t = el(
              "div",
              "tag",
              l,
              i ? "HIGH → Strong Wind 💨" : "LOW → Weak Wind",
            );
            css(t, { left: 1240, top: LANE[i] - 150 });
            if (speed[0] && speed[1])
              wait(1200).then(() => {
                l.querySelectorAll(".btn").forEach((b) => b.remove());
                predict();
              });
          },
          l,
        );
      [0, 1].forEach((i) => {
        make(i, "LOW", 1, 330);
        make(i, "HIGH", 2, 450);
      });
    }
    function predict() {
      info.innerHTML =
        '<p class="say">Which car will travel a longer distance?</p><div style="height:80px"></div>';
      ["Car 1", "Car 2", "Both the same"].forEach((t, i) =>
        button(
          t,
          { cls: "small blue", left: [180, 420, 660][i], bottom: 22 },
          () => {
            info.innerHTML = `<p class="med">Your prediction: <b>${t}</b></p><div style="height:80px"></div>`;
            startBtn(0);
          },
          info,
        ),
      );
    }
    function predictDone() {
      fans[0].speed(1);
      fans[1].speed(3.2);
      info.innerHTML = `<p class="med">Trial ${results.length + 1}: both cars go back to the start line.</p><div style="height:80px"></div>`;
      startBtn(results.length);
    }
    function startBtn(trial) {
      const b = button(
        "🏁 START THE RACE" + (trial ? " · Trial " + (trial + 1) : ""),
        { cls: "center", bottom: 18 },
        () => {
          b.remove();
          race(trial);
        },
        info,
      );
    }
    async function race(trial) {
      info.querySelectorAll(".btn").forEach((b) => b.remove());
      for (const t of ["3", "2", "1", "GO!"]) {
        info.innerHTML = `<p class="say" style="font-size:80px">${t}</p>`;
        tone(t === "GO!" ? 900 : 500, 0.25);
        await wait(700);
      }
      fans[0].speed(1);
      fans[1].speed(3.2);
      sfx.wind(5, 0.3);
      [0, 1].forEach((i) => {
        air[i] = airLines(
          l,
          260,
          LANE[i] - 180,
          100,
          130,
          i ? 8 : 3,
          i ? 0.5 : 1.4,
          i ? 420 : 220,
          i ? 150 : 80,
        );
        cars[i].setSail("full");
      });
      const d = BOOK[trial];
      let t = 0;
      info.innerHTML = `<p class="say">${trial ? "Trial " + (trial + 1) : "Watch!"}</p>`;
      loop((dt) => {
        t = Math.min(5, t + dt);
        timer.textContent = "⏱ " + t.toFixed(0) + " s";
        [0, 1].forEach((i) => {
          const px = d[i] * PX * (t / 5);
          css(cars[i], { left: X0 - CW + px });
          cars[i].wheelsEl.forEach((w) => (w.style.rotate = px * 4 + "deg"));
        });
        if (t >= 5) {
          finish();
          return false;
        }
      });
      function finish() {
        fans.forEach((f) => f.speed(0));
        air.forEach((a) => a.remove());
        cars.forEach((c) => c.setSail("flat"));
        [0, 1].forEach((i) => {
          const m = div(X0 + d[i] * PX - 3, LANE[i] - 70, 6, 100, l);
          m.style.background = "#e2543b";
        });
        read(0);
      }
      function read(i) {
        const v = d[i],
          opts = [v - 20, v, v + 20];
        if (trial % 2) opts.reverse();
        info.innerHTML = `<p class="med">${trial ? '<span style="color:#7a3fb5">Simulated result</span> · ' : ""}Read the tape: how far did <b>Car ${i + 1}</b> (${i ? "strong" : "weak"} wind) travel?</p><div style="height:80px"></div>`;
        opts.forEach((o, k) =>
          button(
            o + " cm",
            { cls: "small blue", left: [230, 440, 650][k], bottom: 22 },
            () => {
              if (o !== v) return toast("Look at the red line again", false);
              const tg = el("div", "tag", l, v + " cm");
              css(tg, {
                left: X0 + v * PX + 14,
                top: LANE[i] - 80,
                background: "#e2543b",
              });
              sfx.good();
              if (!i) read(1);
              else {
                results.push(d);
                wait(700).then(table);
              }
            },
            info,
          ),
        );
      }
    }
  }
  function tableHTML() {
    const cell = (r, i) =>
      results[r] ? results[r][i] + " cm" + (r ? " *" : "") : "";
    return (
      `<table><tr><th>Wind Strength</th><th>Trial 1</th><th>Trial 2</th><th>Trial 3</th></tr>` +
      ["Weak Wind", "Strong Wind"]
        .map(
          (n, i) =>
            `<tr><th>${n}</th>${[0, 1, 2].map((r) => `<td style="min-width:150px">${cell(r, i)}</td>`).join("")}</tr>`,
        )
        .join("") +
      `</table><p style="font-size:22px;margin-top:10px">Trial 1 = results in your book. * Trials 2 and 3 are <b>Simulated Results</b>, not real experiment data.</p>`
    );
  }
  function table() {
    if (results.length < 3)
      return void modal(
        '<p class="say">📋 Record your results</p><br>' +
          tableHTML() +
          '<p class="med">📘 In your book: one car and one fan. Test low speed, then high speed, 3 trials each.</p>',
        [["Run Trial " + (results.length + 1) + " ➜", lab, "green"]],
        1150,
      );
    const bars = results
      .map(
        (r, t) =>
          `<div style="display:flex;align-items:flex-end;gap:8px;height:220px">${r.map((v, i) => `<div style="width:80px;height:${v * 1.1}px;background:${i ? "#1682e8" : "#ff8a1f"};border-radius:10px 10px 0 0;font:700 22px sans-serif;color:#fff;padding-top:6px">${v}</div>`).join("")}</div>`,
      )
      .map(
        (h, t) => `<div>${h}<p style="font-size:24px">Trial ${t + 1}</p></div>`,
      )
      .join("");
    modal(
      tableHTML() +
        `<div style="display:flex;justify-content:center;gap:90px;margin-top:10px">${bars}</div><p style="font-size:24px"><b style="color:#ff8a1f">■ Weak wind</b> &nbsp; <b style="color:#1682e8">■ Strong wind</b> (cm)</p>`,
      [["Observation ➜", observe, "green"]],
      1150,
    );
  }
  function observe() {
    modal(
      '<p class="say">👀 OBSERVATION</p><p class="say" style="margin-top:20px">When a strong wind blows, the car moves faster and travels a longer distance than when a weak wind blows.</p>',
      [["Conclusion ➜", conclusion, "green"]],
      1100,
    );
  }
  function conclusion() {
    const l = fresh("bg_apply");
    el("div", "title", l, "💡 CONCLUSION");
    const cols = [
      [
        "WEAK WIND",
        "#ff8a1f",
        [
          "Low fan speed",
          "Small pushing force",
          "Lower object speed",
          "Shorter distance",
        ],
        1,
        130,
        150,
      ],
      [
        "STRONG WIND",
        "#1682e8",
        [
          "High fan speed",
          "Large pushing force",
          "Greater object speed",
          "Longer distance",
        ],
        3,
        430,
        870,
      ],
    ];
    const parts = cols.map(([t, color, steps, s, dist, x]) => {
      const c = el(
        "div",
        "card",
        l,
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
        k = car(c, 160, 484, 90, { sail: "flat" });
      return { c, steps, f, k, s, dist };
    });
    let i = 0;
    const nx = button(
      "Show next step ➜",
      { cls: "center", bottom: 20 },
      () => {
        parts.forEach((p) => {
          const e = el("p", "med pop", p.c, (i ? "⬇<br>" : "") + p.steps[i]);
          css(e, { marginTop: 4, fontSize: 32 });
        });
        if (i === 0) parts.forEach((p) => p.f.speed(p.s));
        if (i === 1) parts.forEach((p) => p.k.setSail("full"));
        if (i === 2)
          parts.forEach((p) =>
            move(p.k, { left: 160 + p.dist }, p.s > 1 ? 1000 : 2600, "linear"),
          );
        if (i === 3) {
          nx.remove();
          const d = el(
            "div",
            "card pop",
            l,
            '<p class="med" style="font-size:34px"><b>Strong winds exert a greater pushing force on objects than weak winds.</b></p>',
          );
          css(d, { left: 200, bottom: 14, width: 1000, padding: "12px 20px" });
          button(
            "Sailboats ➜",
            { cls: "green", right: 30, bottom: 110 },
            boats,
            l,
          );
        }
        i++;
      },
      l,
    );
  }
  function boats() {
    const l = fresh("bg_sea");
    el("div", "title", l, "Sailboats Comparison");
    const b = [
      img("sailboat", 520, 455, 190, l),
      img("sailboat", 520, 655, 190, l),
    ];
    ["Boat 1 · Weak Wind", "Boat 2 · Strong Wind"].forEach((t, i) => {
      const e = el("div", "tag y", l, t);
      css(e, { left: 150, top: i ? 745 : 545 });
      b[i].classList.add("sway");
    });
    const q = el(
      "div",
      "card",
      l,
      '<p class="med">Which boat will travel a longer distance in the same time?</p><div style="height:70px"></div>',
    );
    css(q, { left: 620, top: 100, width: 760 });
    ["Boat 1", "Boat 2"].forEach((t, i) =>
      button(
        t,
        { cls: "small blue", left: i ? 430 : 180, bottom: 18 },
        async () => {
          q.innerHTML = `<p class="med">Your prediction: <b>${t}</b></p>`;
          sfx.wind(4, 0.3);
          airLines(l, 300, 490, 200, 110, 3, 1.4, 200, 80);
          airLines(l, 300, 690, 200, 110, 8, 0.5, 420, 160);
          move(b[0], { left: 750 }, 4000, "linear");
          await move(b[1], { left: 1250 }, 4000, "linear");
          q.innerHTML = `<p class="say">${i ? "Correct! Boat 2 ✔" : "Look: Boat 2 went farther!"}</p>`;
          i ? sfx.win() : sfx.bad();
          button(
            "Compare ➜",
            { cls: "green", right: 40, top: 240 },
            () =>
              modal(
                "<table><tr><th>Weak Wind</th><th>Strong Wind</th></tr><tr><td>Small pushing force</td><td>Large pushing force</td></tr><tr><td>Lower speed</td><td>Greater speed</td></tr><tr><td>Shorter distance</td><td>Longer distance</td></tr></table>",
                [["Next ➜", factors, "green"]],
                900,
              ),
            l,
          );
        },
        q,
      ),
    );
  }
  function factors() {
    modal(
      `<p class="say">The pushing force of wind depends on:</p><div style="display:flex;gap:30px;justify-content:center;margin-top:30px">
      <div class="card" style="position:static;width:430px;border-color:#35b52d"><p class="say">1. Wind strength 💨</p><p class="med">✔ Lesson 1 (today)</p></div>
      <div class="card" style="position:static;width:430px;border-color:#999"><p class="med"><b>2. The surface area of the object exposed to the wind</b></p><p class="med">⏭ Lesson 2</p></div></div>`,
      [
        [
          "Finish the lab ✔",
          () => {
            complete("s7");
            sfx.win();
            confetti();
            modal(
              '<p class="say">Lab complete! 🏆</p>',
              [["Apply ➜", () => go("s8"), "green"]],
              700,
            );
          },
          "green",
        ],
      ],
      1100,
    );
  }
  fairTest();
};

/* ============ 8. APPLY ============ */
SCENES.s8 = () =>
  applyScene(QUESTIONS, WORD_BANK, () => {
    complete("s8");
    go("ending");
  });

/* ============ ENDING ============ */
SCENES.ending = () => {
  bg("bg_podium");
  sfx.win();
  confetti();
  const c = el(
    "div",
    "title",
    $scene,
    "🎉 CONGRATULATIONS! You are a Wind Champion! 🎉",
  );
  c.style.fontSize = "46px";
  car($scene, 650, 290, 300, { sail: "full" });
  img("trophy", 1130, 330, 240).classList.add("float");
  img("wind_celebrate", 160, 330, 330).classList.add("float");
  button("🏠 Home", { cls: "small white", left: 30, bottom: 30 }, () =>
    go("opening"),
  );
  button("One more thing... 🤔", { cls: "center yellow", bottom: 30 }, () => {
    $scene.innerHTML = "";
    bg("bg_opening");
    const q = el(
      "div",
      "card pop",
      $scene,
      '<p class="say">What if we change the size of the sail instead of the strength of the wind?</p>',
    );
    css(q, { left: 250, top: 40, width: 1100 });
    car($scene, 330, 285, 280, { sail: "flat" });
    car($scene, 950, 285, 280, { sail: "large" });
    wait(3000).then(() => {
      const t = el(
        "div",
        "card pop",
        $scene,
        '<p class="say" style="font-size:56px;color:#e2543b">Lesson 2 — Sail Size</p>',
      );
      css(t, { left: 420, bottom: 20, width: 760 });
      sfx.win();
      button("Start Lesson 2 ➜", { cls: "center yellow", bottom: 150 }, () =>
        go("s21"),
      );
    });
    button("🏠 Home", { cls: "small white", left: 30, bottom: 30 }, () =>
      go("opening"),
    );
  });
};
