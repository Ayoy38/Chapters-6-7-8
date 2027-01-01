"use strict";
/* ================= KEYS · Science Keys (whole chapter) =================
   Edit the cards here. type 'flip': cards:[ [front, back], ... ] (6 per page).
   type 'tricks': cards:[ [wrong idea, right idea] ].  Other types are custom screens. */
const KEYS = [
  {
    id: "words",
    icon: "🔤",
    title: "If you see…",
    sub: "exam words",
    color: "#1682e8",
    type: "flip",
    head: "If you see this word… think of this!",
    cards: [
      ["At rest / Stationary", "Not moving"],
      ["Fan speed (high / low)", "Strong wind / Weak wind"],
      ["Sail size", "Surface area of the sail"],
      ["Amount of air captured", "How much wind the sail catches"],
      ["Farther / Longer distance", "A greater distance"],
      ["Less / Shorter distance", "A smaller distance"],
      ["Magnitude of force", "Size of the force"],
      ["Exerts a force", "Pushes"],
      ["Wind force", "The pushing force of wind on objects"],
      ["Constant", "Stays the same"],
      ["Wind force effect increases", "The pushing force increases"],
      ["Greater pushing force", "A larger force"],
    ],
  },
  {
    id: "force",
    icon: "💪",
    title: "Force",
    sub: "what it does",
    color: "#e2543b",
    type: "flip",
    head: "What does a force do?",
    cards: [
      [
        "What is a force?",
        "An effect that causes an object at rest to move, stops a moving object, or changes its direction of motion.",
      ],
      ["Kicking a ball at rest", "Moves an object at rest"],
      ["Catching a moving ball", "Stops a moving object"],
      ["Hitting a ball with a racket", "Changes its direction of motion"],
      [
        "The greater the force…",
        "…the greater its effect (higher speed, longer distance)",
      ],
      ["Small force → what effect?", "A small effect"],
    ],
  },
  {
    id: "chain",
    icon: "🔗",
    title: "Cause → Effect",
    sub: "the chains",
    color: "#7a3fb5",
    type: "chain",
  },
  {
    id: "fair",
    icon: "⚖️",
    title: "Fair Test",
    sub: "what stays the same",
    color: "#2f9e44",
    type: "flip",
    head: "Fair test: change only ONE thing!",
    cards: [
      [
        "Comparing weak and strong wind. What stays the SAME?",
        "Identical car and sail, same starting place, same observation time. Only the fan speed changes.",
      ],
      [
        "Comparing small and large sail. What stays the SAME?",
        "The wind strength (fan speed), the same car, the same starting place. Only the sail size changes.",
      ],
      ["How many things can change in a fair test?", "Only ONE."],
      [
        "How do we measure the distance?",
        "With a measuring tape, from the start line to where the car stops.",
      ],
      [
        "How many times do we repeat the test?",
        "Three times (3 trials), and record each distance.",
      ],
    ],
  },
  {
    id: "reason",
    icon: "📝",
    title: "Give a Reason",
    sub: "answer bank",
    color: "#e8850c",
    type: "flip",
    head: "Because + (greater / smaller) amount of wind + (large / small) pushing force",
    cards: [
      [
        "Wind strength affects how objects move.",
        "Because the stronger the wind, the greater the pushing force it exerts on objects.",
      ],
      [
        "Strong winds move objects faster / farther than weak winds.",
        "Because strong winds exert a greater pushing force on objects than weak winds.",
      ],
      [
        "A large sail makes the boat travel farther.",
        "Because the large sail catches a greater amount of wind and is affected by a greater pushing force.",
      ],
      [
        "A small sail makes the boat travel a shorter distance.",
        "Because the small sail catches a smaller amount of wind and is affected by a small pushing force.",
      ],
      [
        "Fishing boats on the Nile have large sails.",
        "Because large sails catch a greater amount of wind and are affected by a greater pushing force.",
      ],
      [
        "Changing the sail surface area changes the boat's movement.",
        "Because the surface area exposed to wind changes the amount of wind caught, so the pushing force changes.",
      ],
    ],
  },
  {
    id: "tricks",
    icon: "⚠️",
    title: "Don't Get Tricked",
    sub: "wrong → right",
    color: "#d62d4f",
    type: "tricks",
    head: "Tap the wrong idea to see the right one",
    cards: [
      [
        "A larger sail makes the wind stronger.",
        "Wind strength stays the same. A larger sail catches MORE wind.",
      ],
      [
        "Wind strength is the only factor.",
        "Sail size (surface area) also affects the pushing force.",
      ],
      [
        "We can see wind force with our eyes.",
        "We cannot see wind, but we can see its effects on objects.",
      ],
      [
        "Wind force moves objects but cannot change their direction.",
        "A force can move, stop, or change direction.",
      ],
      [
        "A larger sail means a shorter distance.",
        "Larger sail → LONGER distance (same wind).",
      ],
      [
        "When wind strength changes, the distance stays constant.",
        "The distance changes.",
      ],
      [
        "A small force has a large effect.",
        "A small force has a small effect.",
      ],
      [
        "Lesson 1 and Lesson 2 are the same experiment.",
        "Lesson 1 changes the fan speed (wind strength). Lesson 2 changes the sail size and keeps the fan speed the same.",
      ],
    ],
  },
  {
    id: "traps",
    icon: "🎯",
    title: "Exam Questions",
    sub: "how to answer",
    color: "#0f4c96",
    type: "flip",
    head: "Exam questions: the idea behind each one",
    cards: [
      [
        "A large sail moves 2 m 35 cm. A small sail is expected to move about…?",
        "LESS than 2 m 35 cm. Choose the shorter distance (1 m 35 cm).",
      ],
      [
        "Strong wind acts on a sail car. The force on it… (increases / decreases)",
        "Increases.",
      ],
      [
        "The factor that causes objects to move or stop: Distance / Size / Force?",
        "Force.",
      ],
      [
        "Small sail: it is exposed to a ___ amount of air, so it travels a ___ distance.",
        "Smaller amount of air, shorter distance.",
      ],
      [
        "As the sail area exposed to wind increases, as…",
        "…the pushing force of wind increases, so the boat travels a longer distance.",
      ],
      [
        "Two identical cars, same fan. Car A has a large sail, Car B a small sail. Which moves farther?",
        "Car A. Large surface area → greater amount of wind → greater pushing force.",
      ],
      [
        "Fan speed is set to HIGH / LOW on a wind-powered car. What happens?",
        "HIGH: strong wind, greater force, longer distance. LOW: weak wind, small force, shorter distance.",
      ],
      [
        "Fan speed is increased from low to high on a sail car. What happens and why?",
        "The car travels a longer distance, because the stronger wind exerts a greater pushing force.",
      ],
      [
        "Compare weak wind and strong wind (distance, force)",
        "Weak: shorter distance, small force. Strong: longer distance, large force.",
      ],
      [
        "Compare small-sail and large-sail boats (air caught, distance)",
        "Small: smaller amount of air, shorter distance. Large: greater amount, longer distance.",
      ],
      [
        "Explain one factor that makes a sailboat move farther.",
        "A larger sail: it catches a greater amount of wind, so the pushing force is greater.",
      ],
      [
        "Wind force can move a stationary object but cannot change its direction. ✓ or ×?",
        "× False. A force can also change direction.",
      ],
    ],
  },
  {
    id: "glance",
    icon: "🔄",
    title: "Experiments",
    sub: "+ energy",
    color: "#00897b",
    type: "glance",
  },
];

SCENES.keys = () => {
  $scene.classList.add("kpaper");
  el("div", "title", $scene, "🔑 Science Keys · Chapter 6");
  const hint = el(
    "p",
    "med",
    $scene,
    "Everything you need to answer any question!",
  );
  css(hint, {
    position: "absolute",
    left: 0,
    right: 0,
    top: 104,
    textAlign: "center",
    zIndex: 3,
  });
  KEYS.forEach((k, i) => {
    const b = el("button", "ktile", $scene);
    css(b, { left: 75 + (i % 4) * 370, top: 180 + Math.floor(i / 4) * 290 });
    b.style.background = k.color;
    b.innerHTML = `<b>${k.icon}</b><span>${k.title}</span><i>${k.sub}</i>`;
    b.onclick = () => {
      sfx.click();
      go("keysec", k.id);
    };
  });
  button("⬅ Lessons", { cls: "small blue", left: 30, top: 24 }, () =>
    go("lessons"),
  );
};

SCENES.keysec = (id) => {
  const K = KEYS.find((k) => k.id === id);
  $scene.classList.add("kpaper");
  const t = el("div", "title", $scene, K.icon + " " + K.title);
  t.style.background = K.color;
  button("⬅ Keys", { cls: "small blue", left: 30, top: 24 }, () => go("keys"));
  if (K.type === "flip" || K.type === "tricks") return flipPage(K);
  if (K.type === "chain") return chainPage(K);
  if (K.type === "glance") return glancePage(K);
};

function flipPage(K) {
  const per = 6,
    pages = Math.ceil(K.cards.length / per);
  let pg = 0,
    layerEl;
  const head = el("p", "med", $scene, K.head);
  css(head, {
    position: "absolute",
    left: 60,
    right: 60,
    top: 110,
    textAlign: "center",
    zIndex: 3,
    fontSize: 30,
  });
  function show() {
    layerEl && layerEl.remove();
    layerEl = layer();
    K.cards.slice(pg * per, pg * per + per).forEach((c, i) => {
      const f = el("div", "kflip", layerEl);
      css(f, { left: 80 + (i % 3) * 490, top: 190 + Math.floor(i / 3) * 300 });
      const wrong = K.type === "tricks";
      f.innerHTML = `<div><div class="kface kfront" style="border-color:${wrong ? "#d62d4f" : K.color}">${wrong ? "❌ " : ""}${c[0]}<small>👆 tap</small></div><div class="kface kback" style="border-color:#35b52d;background:#eafbe7;color:#0f6b14">${wrong ? "✅ " : ""}${c[1]}</div></div>`;
      f.onclick = () => {
        f.classList.toggle("on");
        sfx.click();
      };
    });
    if (pages > 1) {
      const lab = el("div", "tag y", layerEl, `Page ${pg + 1} / ${pages}`);
      css(lab, { left: "50%", translate: "-50% 0", bottom: 34 });
      if (pg)
        button(
          "⬅ Back",
          { cls: "small white", left: 430, bottom: 26 },
          () => {
            pg--;
            show();
          },
          layerEl,
        );
      if (pg < pages - 1)
        button(
          "More ➜",
          { cls: "small green", right: 430, bottom: 26 },
          () => {
            pg++;
            show();
          },
          layerEl,
        );
    }
  }
  show();
}

function chainPage(K) {
  let L,
    tab = 0;
  const box = (t, c) =>
      `<div class="kbox" style="border-color:${c}">${t}</div>`,
    arr = '<div class="karrow">➜</div>';
  const chain = (title, c, steps) =>
    `<p class="say" style="color:${c};margin:14px 0 8px;font-size:36px">${title}</p><div style="display:flex;gap:10px;align-items:stretch">${steps.map((s) => box(s, c)).join(arr)}</div>`;
  const TABS = [
    [
      "💨 Wind strength (Lesson 1)",
      [
        [
          "WEAK WIND  (low fan speed)",
          "#ff8a1f",
          ["Small pushing force", "Lower speed", "Shorter distance"],
        ],
        [
          "STRONG WIND  (high fan speed)",
          "#1682e8",
          ["Large pushing force", "Greater speed", "Longer distance"],
        ],
      ],
    ],
    [
      "⛵ Sail size (Lesson 2)",
      [
        [
          "SMALL SAIL  (small surface area)",
          "#ff8a1f",
          [
            "Smaller amount of wind caught",
            "Small pushing force",
            "Shorter distance",
          ],
        ],
        [
          "LARGE SAIL  (large surface area)",
          "#1682e8",
          [
            "Greater amount of wind caught",
            "Large pushing force",
            "Longer distance",
          ],
        ],
      ],
    ],
  ];
  function show() {
    L && L.remove();
    L = layer();
    TABS.forEach((t, i) => {
      const b = button(
        t[0],
        {
          cls: "small " + (i === tab ? "yellow" : "white"),
          left: 260 + i * 540,
          top: 110,
        },
        () => {
          tab = i;
          show();
        },
        L,
      );
    });
    const c = el("div", "", L);
    css(c, { position: "absolute", left: 80, right: 80, top: 190, bottom: 40 });
    c.innerHTML =
      TABS[tab][1].map((x) => chain(x[0], x[1], x[2])).join("") +
      `<p class="med" style="margin-top:26px;text-align:center;background:#fff;border:5px solid #35b52d;border-radius:24px;padding:12px">${tab ? "Wind strength stays the SAME. Only the sail size changes." : "Sail size stays the SAME. Only the fan speed changes."}</p>`;
  }
  show();
}

function glancePage(K) {
  const c = el("div", "", $scene);
  css(c, {
    position: "absolute",
    left: 90,
    right: 90,
    top: 110,
    bottom: 40,
    textAlign: "center",
  });
  c.innerHTML = `<table style="width:100%;font-size:30px"><tr><th></th><th style="background:#1682e8;color:#fff">Lesson 1 · Wind strength</th><th style="background:#35b52d;color:#fff">Lesson 2 · Sail size</th></tr>
   <tr><th>What changes?</th><td>Fan speed (wind strength)</td><td>Sail size (surface area)</td></tr>
   <tr><th>What stays the same?</th><td>Sail size</td><td>Wind strength (fan speed)</td></tr>
   <tr><th>What do we measure?</th><td>Distance traveled</td><td>Distance traveled</td></tr>
   <tr><th>Greater distance</th><td><b style="color:#1682e8">Strong wind</b></td><td><b style="color:#35b52d">Large sail</b></td></tr></table>
   <p class="say" style="margin:30px 0 14px;font-size:38px">⚡ Energy changes</p><div style="display:flex;gap:30px;justify-content:center"></div>`;
  const row = c.querySelector("div");
  [
    ["⛵ Felucca", "Wind energy → Motion energy", "#1682e8"],
    [
      "🌬 Wind turbines (Zafarana)",
      "Wind energy → Electrical energy",
      "#e8850c",
    ],
  ].forEach(([t, e, col]) => {
    const f = document.createElement("div");
    f.className = "kflip";
    f.style.position = "relative";
    f.style.width = "560px";
    f.style.height = "200px";
    f.innerHTML = `<div><div class="kface kfront" style="border-color:${col}">${t}<small>👆 tap</small></div><div class="kface kback" style="border-color:${col};background:#fff8e1;color:#12355b;font-size:32px">${e}</div></div>`;
    f.onclick = () => {
      f.classList.toggle("on");
      sfx.click();
    };
    row.appendChild(f);
  });
}
