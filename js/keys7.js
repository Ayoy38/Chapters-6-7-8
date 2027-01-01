"use strict";
/* ================= KEYS · Chapter 7 · Rubber Power =================
   Edit the cards here. type 'flip': cards:[[front, back],...]  'tricks': [[wrong, right],...]  'glance': custom table */
const KEYS7 = [
  {
    id: "words",
    icon: "🔤",
    title: "If you see…",
    sub: "exam words",
    color: "#1682e8",
    type: "flip",
    head: "If you see this word… think of this!",
    cards: [
      [
        "Stretch distance / Pull-back distance / Stretch power",
        "How far the rubber band is stretched",
      ],
      [
        "Flight distance / Distance traveled",
        "How far the object or car moves after it is released",
      ],
      [
        "Projectile",
        "An object launched by the rubber band (e.g. a ball or a cotton ball)",
      ],
      ["Slack / Loose / Not stretched", "No stretch = NO force from the band"],
      ["Released / Contracts", "The band returns to its original shape"],
      ["Exerts a force", "Pushes (moves) the object"],
      [
        "Stretch power kept constant",
        "The band is stretched the SAME distance each time",
      ],
      [
        "Forces are combined",
        "The forces of all the bands add up: a larger force",
      ],
      ["Thick, strong band", "Produces a bigger force"],
      ["Weak, thin band", "Produces a smaller force"],
      ["Starting speed", "How fast the object begins to move"],
      [
        "Rubber band launcher",
        "A toy that uses a stretched band to shoot an object",
      ],
    ],
  },
  {
    id: "rules",
    icon: "🔗",
    title: "If… then…",
    sub: "cause → effect",
    color: "#7a3fb5",
    type: "flip",
    head: "Tap a rule to see the result",
    cards: [
      [
        "The band is stretched MORE",
        "The force increases → higher speed → LONGER distance",
      ],
      [
        "The band is stretched LESS",
        "The force decreases → lower speed → SHORTER distance",
      ],
      [
        "MORE bands (same stretch)",
        "The forces are combined → a larger force → LONGER distance",
      ],
      ["FEWER bands (same stretch)", "A smaller force → SHORTER distance"],
      [
        "A stretched band is released",
        "It returns to its original shape and pushes the object",
      ],
      [
        "Stretch distance is doubled?",
        "The car goes farther (the book says: farther, not an exact number)",
      ],
    ],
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
      ["Testing 5 cm vs 10 cm. What changes?", "ONLY the stretching distance."],
      [
        "Testing 5 cm vs 10 cm. What stays the SAME?",
        "The car, the rubber band, the starting point (0 cm), the launching pad and the way of measuring.",
      ],
      [
        "Testing 1 band vs 2 bands. What changes?",
        "ONLY the number of rubber bands.",
      ],
      [
        "Testing 1 band vs 2 bands. What stays the SAME?",
        "The car, the stretching distance (e.g. 10 cm), the starting point and the pad.",
      ],
      [
        "How do we measure the distance?",
        "With a measuring tape, from the starting point (0 cm) to where the car stops.",
      ],
      [
        "How many trials do we do?",
        "Three trials for each test. Then we record every distance.",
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
    head: "Because + the band returns to its shape / the force is greater + the effect",
    cards: [
      [
        "The car moves forward when the stretched band is released.",
        "Because the stretched band returns to its original shape and produces a force that pushes the car.",
      ],
      [
        "The car travels a long distance when the band is stretched a lot.",
        "Because the farther the band is stretched, the greater the force it produces, so the car moves faster and farther.",
      ],
      [
        "The car starts at a high speed when the band is stretched a long way.",
        "Because the farther the band is stretched, the greater the force it produces.",
      ],
      [
        "The force increases when the number of bands increases (same stretch).",
        "Because the forces produced as each band returns to its original shape are combined.",
      ],
      [
        "The car travels farther with 2 bands than with 1 (same stretch).",
        "Because the forces of the two bands are combined, producing a larger force.",
      ],
      [
        "Using 4 bands makes the car faster than 1 band.",
        "Because the forces of the four bands are combined, producing a much larger force.",
      ],
    ],
  },
  {
    id: "happens",
    icon: "❓",
    title: "What Happens?",
    sub: "answer bank",
    color: "#00897b",
    type: "flip",
    head: '"What happens when…?" Tap to see the answer',
    cards: [
      [
        "Increasing the rubber band stretch.",
        "The force increases; the object moves faster and travels a longer distance.",
      ],
      [
        "Releasing the stretched band.",
        "It returns to its original shape and produces a force that moves the object.",
      ],
      [
        "Removing the stretching force from a stretched band.",
        "The band returns to its original shape.",
      ],
      [
        "Pulling a ball back a long distance, then releasing it suddenly.",
        "The band returns quickly with a large force, so the ball is launched fast and travels a long distance.",
      ],
      [
        "A very weak, thin band instead of a thick, strong band.",
        "The force is smaller, so the object travels a shorter distance.",
      ],
      [
        "The number of bands on the car is reduced.",
        "The force decreases; the car travels a shorter distance.",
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
        "To make a car travel longer, use FEWER bands.",
        "Use MORE rubber bands.",
      ],
      [
        "As the stretch increases, the force DECREASES.",
        "The force INCREASES.",
      ],
      [
        "The flight distance increases as the pull-back distance DECREASES.",
        "It increases as the pull-back distance INCREASES.",
      ],
      [
        "A band on the table, not stretched, makes a LARGE force.",
        "A band that is not stretched makes NO force.",
      ],
      [
        "The force of a band increases when it is SLACK.",
        "The force increases when it is stretched farther.",
      ],
      [
        "When the stretch increases, the object moves a SHORTER distance.",
        "It moves a LONGER distance.",
      ],
      [
        "When more bands are used, it needs LESS force to stretch them.",
        "It needs MORE force to stretch them.",
      ],
      [
        "The force of rubber is used to HOLD objects.",
        "It is used to MOVE objects.",
      ],
      [
        "The car starts moving SLOWLY when the stretch is increased.",
        "It starts moving at a HIGHER speed.",
      ],
      [
        "With 3 bands the force is LESS than with 1 band.",
        "The force is GREATER.",
      ],
      [
        "The color of the band changes its force.",
        "Only the stretch and the number of bands matter.",
      ],
    ],
  },
  {
    id: "glance",
    icon: "🔄",
    title: "Tests",
    sub: "at a glance",
    color: "#546e7a",
    type: "glance",
  },
];

SCENES.keys7 = () => {
  $scene.classList.add("kpaper");
  el("div", "title", $scene, "🔑 Science Keys · Chapter 7");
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
  KEYS7.forEach((k, i) => {
    const b = el("button", "ktile", $scene);
    css(b, { left: 75 + (i % 4) * 370, top: 180 + Math.floor(i / 4) * 290 });
    b.style.background = k.color;
    b.innerHTML = `<b>${k.icon}</b><span>${k.title}</span><i>${k.sub}</i>`;
    b.onclick = () => {
      sfx.click();
      go("keysec7", k.id);
    };
  });
  button("⬅ Lessons", { cls: "small blue", left: 30, top: 24 }, () =>
    go("lessons7"),
  );
};
SCENES.keysec7 = (id) => {
  const K = KEYS7.find((k) => k.id === id);
  $scene.classList.add("kpaper");
  const t = el("div", "title", $scene, K.icon + " " + K.title);
  t.style.background = K.color;
  button("⬅ Keys", { cls: "small blue", left: 30, top: 24 }, () => go("keys7"));
  if (K.type === "glance") {
    const c = el("div", "", $scene);
    css(c, {
      position: "absolute",
      left: 90,
      right: 90,
      top: 110,
      bottom: 40,
      textAlign: "center",
    });
    c.innerHTML = `<table style="width:100%;font-size:30px"><tr><th></th><th style="background:#1682e8;color:#fff">Lesson 1 · Stretch distance</th><th style="background:#35b52d;color:#fff">Lesson 2 · Number of bands</th></tr>
     <tr><th>What changes?</th><td>How far the band is stretched (5, 10, 15 cm)</td><td>The number of rubber bands (1, 2…)</td></tr>
     <tr><th>What stays the same?</th><td>Car, band, start point, pad</td><td>Stretch distance, car, start point, pad</td></tr>
     <tr><th>What do we measure?</th><td>Distance traveled (cm)</td><td>Distance traveled (cm)</td></tr>
     <tr><th>Greater distance</th><td><b style="color:#1682e8">More stretch</b></td><td><b style="color:#35b52d">More bands</b></td></tr></table>
     <p class="med" style="margin-top:26px;background:#fff;border:5px solid #35b52d;border-radius:24px;padding:12px">In class: Trial 1 = 5 cm, Trial 2 = 10 cm, Trial 3 = 15 cm. The farther the stretch, the longer the distance. Record each distance in cm.</p>`;
    return;
  }
  return flipPage(K);
};
