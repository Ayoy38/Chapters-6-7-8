"use strict";
/* ============ 1. NO HANDS CHALLENGE ============ */
SCENES.s1 = () => {
  bg("bg_maze_table");
  const A = { x0: 372, y0: 166, x1: 1462, y1: 778 },
    R = 30;
  const walls = [
    [650, 420, 40, 358],
    [880, 166, 40, 350],
    [1130, 420, 40, 358],
  ];
  walls.forEach(([x, y, w, h]) => {
    const d = div(x, y, w, h);
    css(d, {
      background: "linear-gradient(90deg,#f0b96a,#c9863a)",
      borderRadius: 12,
      boxShadow: "0 8px 10px #0005",
    });
  });
  img("cone_top", 765, 620, 60);
  img("block_top", 1010, 230, 60);
  const goal = { x: 1390, y: 245 };
  img("goal_top", 1318, 185, 145);
  const ball = img("ball", 0, 0, 2 * R, $scene, 2 * R);
  ball.style.zIndex = 6;
  const FANS = [
    {
      id: "right",
      x: 232,
      y: 420,
      dx: 1,
      dy: 0,
      lines: [300, 300, 180, 360, 260, 0],
    },
    {
      id: "left",
      x: 1490,
      y: 520,
      dx: -1,
      dy: 0,
      lines: [1190, 360, 180, 360, 260, 180],
    },
    {
      id: "down",
      x: 760,
      y: 70,
      dx: 0,
      dy: 1,
      lines: [600, 200, 360, 180, 260, 90],
    },
    {
      id: "up",
      x: 900,
      y: 834,
      dx: 0,
      dy: -1,
      lines: [720, 570, 360, 180, 260, -90],
    },
  ];
  const arrows = { right: "➡", left: "⬅", down: "⬇", up: "⬆" };
  FANS.forEach((f) => {
    const [x, y, w, h, d, rot] = f.lines;
    f.air = airLines($scene, x, y, w, h, 6, 0.8, d, 110);
    f.air.style.rotate = rot + "deg";
    f.air.style.display = "none";
    const b = el("button", "choose", $scene);
    css(b, {
      left: f.x - 65,
      top: f.y - 65,
      width: 130,
      height: 130,
      zIndex: 8,
    });
    img("fan_top", 5, 5, 120, b);
    const a = el("div", "abs", b, arrows[f.id]);
    css(a, {
      left: 35,
      top: 36,
      width: 60,
      height: 60,
      borderRadius: 30,
      background: "#fff",
      fontSize: 36,
      lineHeight: "60px",
    });
    f.btn = b;
    f.on = false;
    b.onclick = () => {
      if (mode !== "play") return;
      f.on = !f.on;
      b.classList.toggle("glow", f.on);
      a.style.background = f.on ? "#ffd21f" : "#fff";
      f.air.style.display = f.on ? "" : "none";
      if (f.on) sfx.wind(1.2, 0.15);
    };
  });
  let p,
    v,
    mode = "intro",
    time = CFG.chapter6.lesson1.mazeTimeSec,
    path = [];
  const timer = el(
    "div",
    "tag y",
    $scene,
    "⏱ " + CFG.chapter6.lesson1.mazeTimeSec,
  );
  css(timer, { left: 400, top: 20, fontSize: 40 });
  const draw = () => css(ball, { left: p.x - R, top: p.y - R });
  const reset = () => {
    p = { x: 460, y: 700 };
    v = { x: 0, y: 0 };
    time = CFG.chapter6.lesson1.mazeTimeSec;
    path = [];
    draw();
    timer.textContent = "⏱ " + CFG.chapter6.lesson1.mazeTimeSec;
    FANS.forEach((f) => {
      if (f.on) {
        mode = "play";
        f.btn.onclick();
      }
    });
  };
  function step(dt) {
    let ax = 0,
      ay = 0;
    FANS.forEach((f) => {
      if (f.on) {
        ax += f.dx * 520;
        ay += f.dy * 520;
      }
    });
    v.x = (v.x + ax * dt) * Math.pow(0.2, dt);
    v.y = (v.y + ay * dt) * Math.pow(0.2, dt);
    p.x += v.x * dt;
    p.y += v.y * dt;
    if (p.x < A.x0 + R) {
      p.x = A.x0 + R;
      v.x *= -0.3;
    }
    if (p.x > A.x1 - R) {
      p.x = A.x1 - R;
      v.x *= -0.3;
    }
    if (p.y < A.y0 + R) {
      p.y = A.y0 + R;
      v.y *= -0.3;
    }
    if (p.y > A.y1 - R) {
      p.y = A.y1 - R;
      v.y *= -0.3;
    }
    for (const [x, y, w, h] of walls) {
      const cx = Math.max(x, Math.min(p.x, x + w)),
        cy = Math.max(y, Math.min(p.y, y + h)),
        dx = p.x - cx,
        dy = p.y - cy,
        d = Math.hypot(dx, dy);
      if (d < R) {
        const nx = d ? dx / d : -1,
          ny = d ? dy / d : 0;
        p.x = cx + nx * R;
        p.y = cy + ny * R;
        const dot = v.x * nx + v.y * ny;
        if (dot < 0) {
          v.x -= 1.3 * dot * nx;
          v.y -= 1.3 * dot * ny;
        }
      }
    }
    return [ax, ay];
  }
  function start() {
    reset();
    mode = "play";
    loop((dt) => {
      if (mode !== "play") return false;
      const [ax, ay] = step(dt);
      path.push({ x: p.x, y: p.y, ax, ay, dt });
      draw();
      time -= dt;
      timer.textContent = "⏱ " + Math.max(0, Math.ceil(time));
      ball.style.rotate = p.x + p.y + "deg";
      if (Math.hypot(p.x - goal.x, p.y - goal.y) < 62) {
        win();
        return false;
      }
      if (time <= 0) {
        fail();
        return false;
      }
    });
  }
  const allOff = () =>
    FANS.forEach((f) => {
      f.on = false;
      f.btn.classList.remove("glow");
      f.btn.querySelector("div").style.background = "#fff";
      f.air.style.display = "none";
    });
  function win() {
    mode = "done";
    allOff();
    sfx.win();
    confetti();
    toast("GOAL! 🎉");
    wait(1700).then(discuss);
  }
  function fail() {
    mode = "done";
    allOff();
    sfx.bad();
    modal(
      '<p class="say">Nice try! Give it another go!</p>',
      [
        ["🔁 Retry", start, ""],
        ["Teacher: continue ➜", discuss, "white"],
      ],
      850,
    );
  }
  function discuss() {
    const qs = [
      "Did you touch the ball?",
      "What made the ball move?",
      "Could you see the air?",
      "How did something invisible move the ball?",
    ];
    const d = el("div", "dim");
    const c = el("div", "card", d, '<p class="say">🤔 Let\'s think!</p>');
    css(c, { left: 330, width: 1060, top: 120, height: 640 });
    let i = 0;
    const add = () => {
      const q = el("p", "med pop", c, qs[i++]);
      css(q, { margin: "22px 0", fontSize: 36 });
      if (i === qs.length) {
        more.remove();
        button(
          "👻 WHO WAS PUSHING THE BALL?",
          { cls: "center blue", bottom: 30 },
          () => {
            d.remove();
            replay();
          },
          c,
        );
      }
    };
    const more = button(
      "Next question ➜",
      { cls: "center", bottom: 30 },
      add,
      c,
    );
    add();
  }
  function replay() {
    mode = "replay";
    const rec =
      path.length > 20 && Math.hypot(p.x - goal.x, p.y - goal.y) < 80
        ? path
        : demoPath();
    const wind = img("wind_push", 0, 0, 170);
    wind.style.zIndex = 7;
    let show = true,
      k = 0,
      acc = 0,
      ang = 0;
    const say = el(
      "div",
      "card pop",
      $scene,
      '<p class="say">Surprise! It was me! 😎</p>',
    );
    css(say, { left: 520, top: 15, padding: "8px 30px" });
    timer.style.display = "none";
    const t = button(
      "🙈 Hide the wind",
      { cls: "small blue", left: 150, top: 110 },
      (b) => {
        show = !show;
        wind.style.display = show ? "" : "none";
        b.innerHTML = show ? "🙈 Hide the wind" : "👻 Show the wind";
      },
    );
    let end = false;
    const go_ = () => {
      k = 0;
      end = false;
      loop((dt) => {
        acc += dt;
        while (k < rec.length - 1 && acc >= rec[k].dt) {
          acc -= rec[k].dt;
          k++;
        }
        const s = rec[k];
        p = { x: s.x, y: s.y };
        draw();
        if (s.ax || s.ay) ang = Math.atan2(s.ay, s.ax);
        const cx = p.x - Math.cos(ang) * 105,
          cy = p.y - Math.sin(ang) * 105,
          flip = Math.cos(ang) < -0.1;
        css(wind, { left: cx - 85, top: cy - 70 });
        wind.style.transform = flip
          ? `scaleX(-1) rotate(${Math.PI - ang}rad)`
          : `rotate(${ang}rad)`;
        if (k >= rec.length - 1) {
          end = true;
          return false;
        }
      });
    };
    sfx.wind(3);
    go_();
    button(
      "🔁 Watch again",
      { cls: "small white", left: 150, top: 180 },
      () => {
        if (end) go_();
      },
    );
    button("What did we learn? ➜", { cls: "center green", bottom: 20 }, () =>
      conclude(
        "s1",
        "The ball moved even though we did not touch it.",
        "Wind can move objects even though we cannot see it.",
      ),
    );
  }
  /* used for the replay if the class did not reach the goal */
  function demoPath() {
    const pts = [
        [460, 700],
        [470, 270],
        [780, 260],
        [800, 690],
        [1040, 690],
        [1050, 260],
        [1390, 245],
      ],
      out = [];
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1],
        [x1, y1] = pts[i],
        n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 6);
      for (let j = 1; j <= n; j++)
        out.push({
          x: x0 + ((x1 - x0) * j) / n,
          y: y0 + ((y1 - y0) * j) / n,
          ax: x1 - x0,
          ay: y1 - y0,
          dt: 1 / 60,
        });
    }
    return out;
  }
  reset();
  modal(
    '<p class="say">Can you get the ball into the goal without touching it?</p><p class="med" style="margin-top:14px">Tap the fans to turn them ON and OFF. You have ' +
      CFG.chapter6.lesson1.mazeTimeSec +
      " seconds!</p>",
    [["▶ START CHALLENGE", start, ""]],
    1000,
  );
};

/* ============ 2. THE INVISIBLE POWER ============ */
SCENES.s2 = () => {
  bg("bg_room");
  const win = img("window_closed", 434, 22, 888, $scene, 602);
  const tree = img("tree_outside", 900, 230, 300);
  tree.style.transformOrigin = "bottom center";
  tree.style.clipPath = "inset(0 0 3% 0)";
  tree.style.display = "none";
  const cl = img("curtain_left", 360, 40, 290, $scene, 560),
    cr = img("curtain_right", 1110, 40, 290, $scene, 560);
  const bl = img("curtain_blown", 350, 40, 520, $scene, 470),
    br = img("curtain_blown", 940, 40, 470, $scene, 430);
  bl.style.display = br.style.display = "none";
  const papers = [
    [560, 690],
    [720, 720],
    [960, 695],
    [1120, 725],
  ].map(([x, y], i) => {
    const e = img("paper", x, y, 120, $scene, 62);
    e.home = [x, y];
    e.style.zIndex = 5;
    return e;
  });
  let open = false,
    shown = false,
    lines = null,
    windEl = null,
    h = null,
    opened = false;
  const view = () => {
    if (windEl) {
      windEl.remove();
      windEl = null;
    }
    if (lines) {
      lines.remove();
      lines = null;
    }
    if (shown && open) {
      windEl = img("wind_blow", 640, 200, 330);
      windEl.classList.add("float");
      windEl.style.zIndex = 8;
      lines = airLines($scene, 820, 260, 200, 520, 8, 0.9, 420, 160);
    }
  };
  const toggle = () => {
    open = !open;
    win.src = asset(open ? "window_open" : "window_closed");
    cl.style.display = cr.style.display = open ? "none" : "";
    bl.style.display = br.style.display = open ? "" : "none";
    tree.style.display = open ? "" : "none";
    if (open) {
      bl.classList.add("wave");
      br.classList.add("wave");
      br.style.animationDelay = ".3s";
      tree.classList.add("sway");
      sfx.wind(3, 0.35);
      opened = true;
      let t = 0;
      h = loop((dt) => {
        t += dt;
        if (!open) return false;
        papers.forEach((e, i) => {
          const k = Math.min(1, t / 1.5);
          css(e, {
            left: e.home[0] + k * (90 + i * 45) + Math.sin(t * 3 + i) * 30,
            top: e.home[1] - k * (120 + i * 50) + Math.sin(t * 4 + i * 2) * 35,
          });
          e.style.rotate = Math.sin(t * 3 + i) * 35 + "deg";
        });
      });
      reveal.disabled = false;
      wait(3500).then(() => {
        if (open) learn.style.display = "";
      });
    } else {
      if (h) h.on = false;
      papers.forEach((e) => {
        move(e, { left: e.home[0], top: e.home[1] }, 600);
        e.style.rotate = "0deg";
      });
    }
    ob.innerHTML = open ? "🪟 CLOSE THE WINDOW" : "🪟 OPEN THE WINDOW";
    view();
  };
  const ob = button("🪟 OPEN THE WINDOW", { left: 230, bottom: 30 }, toggle);
  const reveal = button(
    "👻 REVEAL THE INVISIBLE",
    { cls: "blue", left: 690, bottom: 30 },
    (b) => {
      shown = !shown;
      b.innerHTML = shown ? "🙈 Hide the wind" : "👻 REVEAL THE INVISIBLE";
      view();
    },
  );
  reveal.disabled = true;
  const learn = button(
    "What did we learn? ➜",
    { cls: "green small", right: 30, top: 120 },
    () => {
      modal(
        `<p class="say" style="font-size:96px;color:#1682e8">🌬️ WIND FORCE</p><div style="position:relative;height:230px"><img src="${asset("wind_push")}" style="left:200px;top:10px;width:260px" class="float"><img src="${asset("box")}" style="left:490px;top:40px;width:190px;transition:left 2.5s" id="kb"></div>`,
        [
          [
            "Next ➜",
            () =>
              conclude(
                "s2",
                "We cannot see wind, but we can see and feel its effects.",
                "Wind pushes objects with an unseen force called <u>wind force</u>.",
              ),
            "green",
          ],
        ],
        1000,
      );
      wait(300).then(() => {
        const b = document.getElementById("kb");
        if (b) b.style.left = "700px";
        sfx.wind(2);
      });
    },
  );
  learn.style.display = "none";
  el("div", "title", $scene, "The Invisible Power").style.top = "8px";
  $scene.querySelector(".title").style.zIndex = 4;
};

/* ============ 3. PUSH OR PULL ============ */
function arrow(parent, x, y, w, dir, label) {
  const a = div(x, y, w, 70, parent);
  a.innerHTML = `<svg width="${w}" height="70" viewBox="0 0 ${w} 70" style="${dir < 0 ? "transform:scaleX(-1)" : ""}"><path d="M0 22H${w - 50}V2L${w} 35L${w - 50} 68V48H0Z" fill="#ffd21f" stroke="#12355b" stroke-width="5"/></svg>`;
  if (label) {
    const t = el("div", "abs", a, label);
    css(t, {
      left: 0,
      width: w - 30,
      top: 16,
      textAlign: "center",
      font: '700 30px "Trebuchet MS",Verdana,sans-serif',
    });
  }
  a.classList.add("pop");
  a.style.zIndex = 10;
  return a;
}
/* each situation draws itself in layer L and returns play() */
const SITUATIONS = {
  boxPush: {
    text: "A boy pushing a box",
    a: "push",
    draw(L) {
      const boy = img("boy_push", 330, 420, 390, L),
        box = img("box", 700, 540, 260, L);
      return async () => {
        move(boy, { left: 630 }, 1600);
        await move(box, { left: 1000 }, 1600);
        arrow(L, 1000, 450, 240, 1);
      };
    },
  },
  toyPull: {
    text: "A girl pulling a toy with a rope",
    a: "pull",
    draw(L) {
      const girl = img("girl_pull", 550, 430, 420, L),
        r = img("rope", 920, 590, 230, L, 24),
        toy = img("toy_wheels", 1130, 640, 300, L);
      toy.style.transform = "scaleX(-1)";
      return async () => {
        move(girl, { left: 250 }, 1700);
        move(r, { left: 620 }, 1700);
        await move(toy, { left: 830 }, 1700);
        arrow(L, 850, 500, 240, -1);
      };
    },
  },
  door: {
    text: "A boy pushing a door closed",
    a: "push",
    draw(L) {
      const door = img("door_open", 880, 230, 520, L),
        boy = img("boy_push", 420, 420, 400, L);
      boy.style.zIndex = 3;
      return async () => {
        await move(boy, { left: 660 }, 900);
        door.src = asset("door_closed");
        sfx.hit();
        arrow(L, 560, 330, 260, 1);
      };
    },
  },
  drawer: {
    text: "A girl pulling a drawer open",
    a: "pull",
    draw(L) {
      const d = img("drawer_closed", 860, 490, 440, L),
        girl = img("girl_pull", 520, 420, 430, L);
      girl.style.zIndex = 3;
      return async () => {
        await wait(300);
        d.src = asset("drawer_open");
        await move(girl, { left: 400 }, 900);
        arrow(L, 880, 400, 260, -1);
      };
    },
  },
  rope: {
    text: "A child pulling a rope",
    a: "pull",
    draw(L) {
      const boy = img("boy_pull_rope", 560, 420, 400, L),
        r = img("rope", 900, 578, 560, L, 30);
      return async () => {
        move(boy, { left: 360 }, 1500);
        await move(r, { left: 700 }, 1500);
        arrow(L, 880, 460, 260, -1);
      };
    },
  },
  windBall: {
    text: "Wind pushing a ball",
    a: "push",
    draw(L) {
      const w = img("wind_push", 330, 500, 310, L),
        b = img("football", 690, 640, 140, L);
      return async () => {
        sfx.wind(1.6);
        airLines(L, 420, 540, 200, 180, 5, 0.8, 500);
        move(w, { left: 830 }, 1600, "ease-in");
        move(b, { left: 1200 }, 1600, "ease-in");
        await wait(1600);
        b.style.rotate = "360deg";
        arrow(L, 960, 500, 260, 1);
      };
    },
  },
};
SCENES.s3 = () => {
  bg("bg_playroom");
  el("div", "title", $scene, "Push or Pull?");
  let L;
  const fresh = () => {
    L && L.remove();
    L = layer();
    return L;
  };
  let tried = new Set();
  function partA(which) {
    const l = fresh();
    const push = which !== "pull";
    const toy = img("toy_wheels", push ? 800 : 950, 650, 320, l);
    if (!push) toy.style.transform = "scaleX(-1)";
    const kid = img(
      push ? "boy_push" : "boy_pull_rope",
      push ? 440 : 480,
      430,
      390,
      l,
    );
    const r = push ? null : img("rope", 810, 590, 170, l, 24);
    const q = el(
      "div",
      "card",
      l,
      '<p class="med">Try it yourself! Choose:</p>',
    );
    css(q, { left: 560, top: 120, width: 600 });
    const cont = () => {
      if (tried.size === 2)
        button(
          "Challenge time ➜",
          { cls: "green", right: 30, top: 330 },
          () => partB(0),
          l,
        );
    };
    const act = async () => {
      l.querySelectorAll("button").forEach((b) => (b.disabled = true));
      if (push) {
        move(kid, { left: 760 }, 1500);
        await move(toy, { left: 1130 }, 1500);
        arrow(l, 1100, 520, 300, 1, "PUSH");
        q.innerHTML =
          '<p class="say">PUSH → moves the object <b style="color:#e2543b">away from</b> the person.</p>';
      } else {
        move(kid, { left: 260 }, 1500);
        move(r, { left: 590 }, 1500);
        await move(toy, { left: 730 }, 1500);
        arrow(l, 720, 520, 300, -1, "PULL");
        q.innerHTML =
          '<p class="say">PULL → moves the object <b style="color:#e2543b">toward</b> the person.</p>';
      }
      css(q, { left: 420, width: 900 });
      tried.add(which);
      l.querySelectorAll("button").forEach((b) => (b.disabled = false));
      cont();
    };
    button(
      "👉 PUSH",
      { left: 520, top: 330 },
      () => {
        partA("push");
        L.act();
      },
      l,
    );
    button(
      "🤏 PULL",
      { cls: "blue", left: 920, top: 330 },
      () => {
        partA("pull");
        L.act();
      },
      l,
    );
    l.act = act;
    cont();
  }
  function partB(i) {
    const order = ["boxPush", "toyPull", "door", "drawer", "rope", "windBall"];
    if (i >= order.length) return link();
    const s = SITUATIONS[order[i]],
      l = fresh(),
      scene = el("div", "layer", l);
    let play = s.draw(scene);
    const q = el(
      "div",
      "card",
      l,
      `<p class="med">${i + 1} of ${order.length}</p><p class="say">${s.text}</p>`,
    );
    css(q, { left: 420, top: 110, width: 900 });
    const run = async () => {
      scene.innerHTML = "";
      play = s.draw(scene);
      await wait(250);
      play();
    };
    let answered = false;
    const answer = (a, b) => {
      if (answered) return;
      if (a === s.a) {
        answered = true;
        toast("Correct! ✔");
        b.classList.add("green");
        run();
        wait(2300).then(() =>
          button(
            i < 5 ? "Next ➜" : "Finish ➜",
            { cls: "green", right: 30, top: 330 },
            () => partB(i + 1),
            l,
          ),
        );
      } else {
        toast("Try Again", false);
        scene.querySelectorAll("*").forEach((e) => e.remove());
        run()
          .then(() => wait(2200))
          .then(() => {
            if (!answered) {
              scene.innerHTML = "";
              play = s.draw(scene);
            }
          });
      }
    };
    button("PUSH", { left: 560, top: 320 }, (b) => answer("push", b), l);
    button(
      "PULL",
      { cls: "blue", left: 940, top: 320 },
      (b) => answer("pull", b),
      l,
    );
    run();
    wait(2500).then(() => {
      if (!answered) {
        scene.innerHTML = "";
        play = s.draw(scene);
      }
    });
  }
  function link() {
    const l = fresh();
    const w = img("wind_push", 330, 430, 380, l),
      b = img("football", 760, 610, 170, l);
    const q = el(
      "div",
      "card pop",
      l,
      '<p class="say">Wind exerts a <b style="color:#e2543b">pushing force</b> on objects.</p>',
    );
    css(q, { left: 430, top: 120, width: 880 });
    wait(700).then(() => {
      sfx.wind(2);
      arrow(l, 850, 420, 320, 1, "PUSH");
      airLines(l, 420, 500, 200, 200, 5, 0.8, 500);
      move(w, { left: 750 }, 2000);
      move(b, { left: 1180 }, 2000);
    });
    button(
      "What did we learn? ➜",
      { cls: "green", right: 30, top: 320 },
      () =>
        conclude(
          "s3",
          "We can move objects by pushing or pulling them.",
          "A force is a push or a pull.",
        ),
      l,
    );
  }
  partA("push");
};

/* ============ 4. FORCE ARCADE ============ */
SCENES.s4 = () => {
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
  const header = (l, t) => el("div", "title", l, t);
  const learned = (l, before, after, obs, con, next) => {
    const d = el(
      "div",
      "card pop",
      l,
      `<p class="med">Before: <b>${before}</b> &nbsp;➜&nbsp; After: <b>${after}</b></p><p class="med" style="margin-top:12px">👀 ${obs}</p><p class="say" style="color:#0f6b14;margin:12px 0 90px">💡 ${con}</p>`,
    );
    css(d, { left: 330, top: 150, width: 1060 });
    button(
      "🔁 Play again",
      { cls: "white small", left: 230, bottom: 24 },
      () => next[0](),
      d,
    );
    button(
      next[2] + " ➜",
      { cls: "green small", right: 230, bottom: 24 },
      () => next[1](),
      d,
    );
  };
  function goalGame() {
    const l = fresh("bg_football");
    header(l, "Game 1 · Score a Goal");
    const goal = img("goal_side", 1130, 440, 380, l),
      kid = img("player_ready", 470, 450, 240, l, 385),
      ball = img("football", 720, 730, 100, l);
    const tag = el("div", "tag y", l, "Before: an object at rest");
    css(tag, { left: 640, top: 640 });
    button(
      "🦵 KICK",
      { cls: "center", bottom: 20 },
      async (b) => {
        b.disabled = true;
        tag.remove();
        kid.src = asset("player_kick");
        css(kid, { width: 360, left: 440 });
        sfx.hit();
        ball.style.rotate = "0deg";
        move(ball, { left: 1280, top: 640 }, 1100, "ease-out");
        ball.style.rotate = "720deg";
        await wait(1100);
        toast("GOAL! ⚽");
        await wait(1400);
        learned(
          l,
          "An object at rest",
          "A moving object",
          "The ball was at rest. It moved when the player kicked it.",
          "Force can move an object at rest.",
          [goalGame, keeperGame, "Game 2"],
        );
      },
      l,
    );
  }
  function keeperGame() {
    const l = fresh("bg_football");
    header(l, "Game 2 · Super Goalkeeper");
    img("goal_side", 950, 230, 600, l, 520);
    const kid = img("keeper_ready", 1030, 400, 330, l, 400),
      ball = img("football", 200, 600, 90, l);
    const hint = el(
      "div",
      "tag",
      l,
      "Press CATCH when the ball reaches the goalkeeper!",
    );
    css(hint, { left: 420, top: 120 });
    let x = 200,
      flying = false,
      h;
    const throwBall = () => {
      x = 200;
      flying = true;
      kid.src = asset("keeper_ready");
      ball.style.display = "";
      h = loop((dt) => {
        x += 520 * dt;
        css(ball, { left: x });
        ball.style.rotate = x + "deg";
        if (x > 1420) {
          flying = false;
          toast("Missed! Try again", false);
          wait(1500).then(throwBall);
          return false;
        }
      });
    };
    button(
      "🧤 CATCH",
      { cls: "center", bottom: 20 },
      async (b) => {
        if (!flying) return;
        if (x > 840 && x < 1200) {
          flying = false;
          h.on = false;
          b.disabled = true;
          kid.src = asset("keeper_catch");
          ball.style.display = "none";
          sfx.hit();
          toast("Great save! 🧤");
          await wait(1600);
          learned(
            l,
            "A moving object",
            "A stopped object",
            "The ball was moving. It stopped when the goalkeeper caught it.",
            "Force can stop a moving object.",
            [keeperGame, tennisGame, "Game 3"],
          );
        } else toast(x <= 840 ? "Too early!" : "Too late!", false);
      },
      l,
    );
    wait(900).then(throwBall);
  }
  function tennisGame() {
    const l = fresh("bg_tennis");
    header(l, "Game 3 · Tennis Master");
    const girl = img("tennis_ready", 260, 430, 380, l, 410),
      ball = img("tennis_ball", 1500, 600, 70, l);
    const hint = el(
      "div",
      "tag",
      l,
      "Press HIT when the ball reaches the racket!",
    );
    css(hint, { left: 500, top: 120 });
    let x = 1500,
      flying = false,
      h;
    const serve = () => {
      x = 1500;
      flying = true;
      girl.src = asset("tennis_ready");
      css(girl, { width: 380 });
      css(ball, { left: x, top: 620 });
      h = loop((dt) => {
        x -= 500 * dt;
        css(ball, { left: x });
        ball.style.rotate = -x + "deg";
        if (x < 180) {
          flying = false;
          toast("Missed! Try again", false);
          wait(1500).then(serve);
          return false;
        }
      });
    };
    button(
      "🎾 HIT",
      { cls: "center", bottom: 20 },
      async (b) => {
        if (!flying) return;
        if (x > 500 && x < 780) {
          flying = false;
          h.on = false;
          b.disabled = true;
          girl.src = asset("tennis_hit");
          css(girl, { width: 500 });
          sfx.hit();
          const hx = x;
          arrow(l, hx + 150, 690, 330, -1, "before");
          await move(ball, { left: 1330, top: 200 }, 1000, "ease-out");
          const a = arrow(l, hx + 60, 420, 400, 1, "after");
          a.style.rotate = "-24deg";
          await wait(2000);
          learned(
            l,
            "Moving one way",
            "Moving another way",
            "The ball changed its direction when the racket hit it.",
            "Force can change the direction of an object’s motion.",
            [tennisGame, summary, "Summary"],
          );
        } else toast(x >= 780 ? "Too early!" : "Too late!", false);
      },
      l,
    );
    wait(900).then(serve);
  }
  function summary() {
    const l = fresh("bg_apply");
    header(l, "FORCE");
    [
      ["player_kick", "Moving an object at rest"],
      ["keeper_catch", "Stopping a moving object"],
      ["tennis_hit", "Changing the direction of an object’s motion"],
    ].forEach(([p, t], i) => {
      const c = el(
        "div",
        "card pop",
        l,
        `<img src="${asset(p)}" class="float" style="position:static!important;height:230px;max-width:100%;object-fit:contain"><p class="med" style="margin-top:10px">${t}</p>`,
      );
      css(c, { left: 180 + i * 460, top: 120, width: 420, height: 390 });
      c.style.animationDelay = i * 0.4 + "s";
      c.style.animationFillMode = "backwards";
    });
    const d = el(
      "div",
      "card",
      l,
      '<p class="med">📘 An effect that causes an object at rest to move, stops a moving object, or changes its direction of motion.</p><p class="say" style="margin-top:12px;color:#e2543b">A force is a push or a pull.</p>',
    );
    css(d, { left: 180, top: 540, width: 1340 });
    button(
      "Collect your part 🎁",
      { cls: "green center", bottom: 105 },
      () => {
        complete("s4");
        sfx.win();
        confetti();
        modal(
          `<p class="say">You got: Four wheels!</p><img src="${asset("wheel")}" style="position:static;height:220px;margin-top:20px">`,
          [
            ["Stay here", null, "white"],
            ["Next stage ➜", () => go("s5"), "green"],
          ],
          760,
        );
      },
      l,
    );
  }
  goalGame();
};
