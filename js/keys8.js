"use strict";
/* ================= KEYS · Chapter 8 · Secrets Beneath Our Feet =================
   Edit the cards here. type 'flip': cards:[[front, back],...]  'tricks': [[wrong, right],...]  'glance': custom table */
const KEYS8 = [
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
        "Infiltrate / Infiltration / Soak",
        "Water moves down into the soil through the spaces between its particles",
      ],
      [
        "Rate of infiltration",
        "How fast (or slowly) water moves through the soil",
      ],
      [
        "Retain / Hold water",
        "The soil keeps the water in it. Clay and Nile River silt retain water for a long time",
      ],
      [
        "Particles size",
        "How big (or small) the pieces that make up the soil are",
      ],
      [
        "Spaces between particles",
        "The gaps between the soil pieces. Water moves through these spaces",
      ],
      ["Texture", "How the soil feels: clay is smooth, sand is rough"],
      [
        "Nile River silt / Clay",
        "Small and fine particles, narrow spaces, water moves slowly",
      ],
      [
        "Desert sand / Sandy soil",
        "Large particles, wide spaces, water moves quickly",
      ],
      [
        "Nutrients dissolved in water",
        "Food for plants that comes in the water. Silt retains it",
      ],
      [
        "Special farming methods",
        "Used in the desert to conserve (save) water, because it passes quickly through sand",
      ],
      [
        "Combining forces",
        "Many people pull in the SAME direction. Small forces add up to a large force",
      ],
      ["More slippery surface", "Less force is needed to move the statue"],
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
        "The particles are SMALL",
        "The spaces between them are narrow → water infiltrates slowly → the soil retains water for a long time → it dries slowly",
      ],
      [
        "The particles are LARGE",
        "The spaces between them are wide → water infiltrates quickly → the soil retains little water → it dries quickly",
      ],
      [
        "The soil is clay or Nile River silt",
        "Small particles, narrow spaces. It retains water and nutrients, so it is suitable for farming",
      ],
      [
        "The soil is desert sand",
        "Large particles, wide spaces. Water passes quickly, so special farming methods are needed",
      ],
      [
        "Many people pull in the SAME direction",
        "Their small forces are combined into a large force",
      ],
      [
        "Water is sprinkled on the sand",
        "The surface becomes more slippery → LESS force is needed to move the statue",
      ],
      [
        "ONE person pulls a giant statue",
        "The statue does not move. One force is too small",
      ],
    ],
  },
  {
    id: "compare",
    icon: "⚖️",
    title: "Compare",
    sub: "clay vs sandy",
    color: "#d9721a",
    type: "flip",
    head: "Compare clay soil and sandy soil. Tap each card!",
    cards: [
      ["Particles size", "Clay: small (fine)<br>Sandy: large"],
      [
        "Spaces between particles",
        "Clay: small and narrow<br>Sandy: large and wide",
      ],
      ["Texture", "Clay: smooth<br>Sandy: rough"],
      ["Water movement", "Clay: with difficulty<br>Sandy: easily"],
      ["Rate of infiltration", "Clay: slowly<br>Sandy: quickly"],
      ["Ability to retain water and nutrients", "Clay: high<br>Sandy: low"],
      ["Examples", "Clay: Nile River silt and clay<br>Sandy: desert sand"],
      ["Dries after rain", "Clay: slowly<br>Sandy: quickly"],
    ],
  },
  {
    id: "fair",
    icon: "🧪",
    title: "Water Race",
    sub: "the experiment",
    color: "#2f9e44",
    type: "flip",
    head: "The experiment: clay cup vs sandy cup",
    cards: [
      [
        "What do we test?",
        "How the soil type affects the speed of water infiltration",
      ],
      ["What CHANGES?", "ONLY the type of soil (clay or sand)"],
      [
        "What stays the SAME?",
        "The cups, the amount of soil, the amount of water and the time we pour it (at the same time)",
      ],
      [
        "What do we measure?",
        "The time the water takes to pass through the soil (with a timer)",
      ],
      [
        "Result for the sandy cup",
        "About 20 seconds. Water moves through it quickly",
      ],
      [
        "Result for the clay cup",
        "About 2 minutes. Water moves through it slowly",
      ],
      [
        "Conclusion",
        "Different soils, different speeds! Particles size and the spaces between them control how quickly water moves through soil",
      ],
    ],
  },
  {
    id: "reason",
    icon: "💡",
    title: "Give a Reason",
    sub: "because…",
    color: "#e2543b",
    type: "flip",
    head: "Tap a question to see the model answer",
    cards: [
      [
        "Water infiltrates sandy soil quickly. Why?",
        "Because it has large particles with wide spaces between them.",
      ],
      [
        "Water infiltrates clay / silt slowly. Why?",
        "Because it has small particles with narrow spaces between them.",
      ],
      [
        "Nile River silt is suitable for farming. Why?",
        "Because it retains water and nutrients for a long time.",
      ],
      [
        "Farming in the desert needs special methods. Why?",
        "Because water passes quickly through desert sand, so we must conserve water.",
      ],
      [
        "Sandy ground dries quickly after rain. Why?",
        "Because water passes through its wide spaces quickly.",
      ],
      [
        "Many people pull the sled in the same direction. Why?",
        "To combine their small forces into a large force.",
      ],
      [
        "Water is sprinkled on the sand in front of the sled. Why?",
        "To make it more slippery, so less force is needed.",
      ],
      [
        "Desert sand differs from Nile River silt. Why?",
        "Different particles size and different spaces between the particles.",
      ],
    ],
  },
  {
    id: "happens",
    icon: "❓",
    title: "What happens?",
    sub: "if… ",
    color: "#0f9aa8",
    type: "flip",
    head: "Tap to see what happens",
    cards: [
      [
        "Water is poured on soil with LARGE particles",
        "It infiltrates quickly through the wide spaces.",
      ],
      [
        "Water is poured on fine-grained clay",
        "It infiltrates slowly through the narrow spaces and stays for a long time.",
      ],
      [
        "Heavy rain falls on very fine soil with very small spaces",
        "Water infiltrates slowly and the soil dries slowly.",
      ],
      ["Rain falls in desert areas", "Water infiltrates the sand quickly."],
      [
        "We farm in the desert with no special methods",
        "Water passes quickly through the sand and is lost, so plants do not get enough water.",
      ],
      [
        "Equal water is poured into a sand cup and a clay cup",
        "Sand: about 20 seconds. Clay: about 2 minutes.",
      ],
      [
        "Water is NOT sprinkled on the sand before pulling the sled",
        "The surface stays rough, so more force is needed.",
      ],
      [
        "One person pulls a giant statue",
        "It does not move. We need many people pulling in the same direction.",
      ],
    ],
  },
  {
    id: "tricks",
    icon: "⚠️",
    title: "Don't get tricked",
    sub: "common mistakes",
    color: "#c2263f",
    type: "tricks",
    head: "Tap the wrong sentence to see the right one!",
    cards: [
      [
        "Clay has large particles.",
        "Clay has SMALL particles, with narrow spaces.",
      ],
      [
        "Desert sand retains water for a long time.",
        "Desert sand does NOT retain water. It passes quickly.",
      ],
      [
        "Water infiltrates clay faster than sand.",
        "Water infiltrates sand faster. It moves slowly through clay.",
      ],
      [
        "When particles are small, the spaces are wide.",
        "Small particles → NARROW spaces.",
      ],
      [
        "The infiltration rate depends on the color of the soil.",
        "It depends on the particles size.",
      ],
      [
        "Sprinkling water on sand makes it rougher.",
        "It makes it more SLIPPERY.",
      ],
      [
        "Wet sand is harder to pull over than dry sand.",
        "Wet sand is EASIER (less force).",
      ],
      [
        "People pull the statue in different directions.",
        "They pull in the SAME direction.",
      ],
      [
        "Nile River silt is not suitable for farming.",
        "It IS suitable: it retains water and nutrients.",
      ],
    ],
  },
  {
    id: "glance",
    icon: "📋",
    title: "Chapter at a glance",
    sub: "one page",
    color: "#35b52d",
    type: "glance",
    html: `
  <table style="width:100%;font-size:28px"><tr><th></th><th style="background:#d9721a;color:#fff">Clay soil</th><th style="background:#e3a21b;color:#fff">Sandy soil</th></tr>
   <tr><th>Particles</th><td>Small and fine</td><td>Large</td></tr>
   <tr><th>Spaces between particles</th><td>Small and narrow</td><td>Large and wide</td></tr>
   <tr><th>Texture</th><td>Smooth</td><td>Rough</td></tr>
   <tr><th>Water movement</th><td>With difficulty</td><td>Easily</td></tr>
   <tr><th>Rate of infiltration</th><td>Slowly (about 2 min)</td><td>Quickly (about 20 s)</td></tr>
   <tr><th>Retains water and nutrients</th><td>High</td><td>Low</td></tr>
   <tr><th>Example</th><td>Nile River silt and clay</td><td>Desert sand</td></tr></table>
  <p class="med" style="margin-top:20px;background:#fff;border:5px solid #1682e8;border-radius:24px;padding:12px;font-size:28px"><b>Moving giant statues:</b> 1) combine forces (many people, same direction). 2) make the surface more slippery (sprinkle water on the sand) so less force is needed.</p>`,
  },
];
SCENES.c8keys = () => {
  $scene.classList.add("kpaper");
  el("div", "title", $scene, "🔑 Science Keys · Chapter 8");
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
  KEYS8.forEach((k, i) => {
    const b = el("button", "ktile", $scene);
    css(b, { left: 75 + (i % 4) * 370, top: 180 + Math.floor(i / 4) * 290 });
    b.style.background = k.color;
    b.innerHTML = `<b>${k.icon}</b><span>${k.title}</span><i>${k.sub}</i>`;
    b.onclick = () => {
      sfx.click();
      go("c8keysec", k.id);
    };
  });
  button("⬅ Lessons", { cls: "small blue", left: 30, top: 24 }, () =>
    go("c8menu"),
  );
};
SCENES.c8keysec = (id) => {
  const K = KEYS8.find((k) => k.id === id);
  $scene.classList.add("kpaper");
  const t = el("div", "title", $scene, K.icon + " " + K.title);
  t.style.background = K.color;
  button("⬅ Keys", { cls: "small blue", left: 30, top: 24 }, () =>
    go("c8keys"),
  );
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
    c.innerHTML = K.html;
    return;
  }
  return flipPage(K);
};
