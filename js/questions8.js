/* ===== CHAPTER 8 questions (from the booklet worksheets). Edit here only.
   type: complete | open | choice | multi (choose ALL correct)  ===== */
const T8 = ["✓ True", "× False"];
const L8A_Q = [
  {
    part: "Q1) Complete the following sentences",
    type: "complete",
    bank: ["small", "large", "smooth", "rough"],
    q: "Nile River silt is an example of soil with ______ particles.",
    answer: ["small"],
  },
  {
    part: "Q1) Complete the following sentences",
    type: "complete",
    bank: ["clay", "sandy", "desert", "dry"],
    q: "Water infiltrates slowly through ______ soil because its particles are small and close together.",
    answer: ["clay"],
  },
  {
    part: "Q1) Complete the following sentences",
    type: "complete",
    bank: ["large", "small", "smooth", "narrow"],
    q: "Sandy soil has large spaces between its particles because the particles size is ______.",
    answer: ["large"],
  },
  {
    part: "Q1) Complete the following sentences",
    type: "complete",
    multi: true,
    bank: ["water", "nutrients", "sand", "air", "rocks"],
    q: "Nile River silt retains ______ and ______ for a long time.",
    answer: ["water", "nutrients"],
  },
  {
    part: "Q2) Put (✓) or (×)",
    type: "choice",
    q: "When farming in the desert, sand retains water for a long time.",
    options: T8,
    answer: "× False",
  },
  {
    part: "Q2) Put (✓) or (×)",
    type: "choice",
    q: "The speed at which water infiltrates soil depends on the size of the particles that make up the soil.",
    options: T8,
    answer: "✓ True",
  },
  {
    part: "Q2) Put (✓) or (×)",
    type: "choice",
    q: "Sandy soil dries faster than clay soil after rain falls on it.",
    options: T8,
    answer: "✓ True",
  },
  {
    part: "Q3) Give reason for",
    type: "open",
    q: "Water infiltrates sandy soil quickly.",
    answer:
      "Because sandy soil has large particles with large (wide) spaces between them, so water moves through it easily.",
  },
  {
    part: "Q3) Give reason for",
    type: "open",
    q: "Nile River silt is suitable for farming.",
    answer: "Because it retains water and nutrients for a long time.",
  },
  {
    part: "Q4) What happens if",
    type: "open",
    q: "Water is poured onto soil with large particles.",
    answer:
      "The water infiltrates (moves through the soil) quickly, because the spaces between the particles are wide.",
  },
  {
    part: "Q4) What happens if",
    type: "open",
    q: "Water is poured onto fine-grained clay soil.",
    answer:
      "The water infiltrates slowly (with difficulty), because the spaces between the particles are narrow.",
  },
  {
    part: "Q5) Compare between",
    type: "open",
    q: "Clay soil and Sandy soil (in terms of: spaces between particles – texture – examples).",
    answer:
      "<b>Clay soil:</b> small and narrow spaces between particles – smooth texture – example: Nile River silt and clay.<br><b>Sandy soil:</b> large and wide spaces between particles – rough texture – example: desert sand.",
  },
];
const GENERAL8 = [
  {
    part: "Q1) Choose the correct answer",
    type: "choice",
    q: "Sandy soil is characterized by ______.",
    options: [
      "small particles and narrow spaces between them.",
      "large particles and wide spaces between them.",
      "small particles and wide spaces between them.",
      "large particles and narrow spaces between them.",
    ],
    answer: "large particles and wide spaces between them.",
  },
  {
    part: "Q1) Choose the correct answer",
    type: "choice",
    q: "Which of the following is true about clay soil?",
    options: [
      "Water infiltrates (soaks) it quickly.",
      "The spaces between its particles are large.",
      "Its particles are large.",
      "It holds water and nutrients for a long time.",
    ],
    answer: "It holds water and nutrients for a long time.",
  },
  {
    part: "Q1) Choose the correct answer",
    type: "choice",
    q: "Which of the following allows water to infiltrate quickly?",
    options: [
      "Desert sand.",
      "Silt.",
      "Clay and silt.",
      "Silt and desert sand.",
    ],
    answer: "Desert sand.",
  },
  {
    part: "Q1) Choose the correct answer",
    type: "choice",
    q: "Water soaks slowly through ______.",
    options: [
      "desert sand only.",
      "silt only.",
      "clay and desert sand.",
      "silt and clay.",
    ],
    answer: "silt and clay.",
  },
  {
    part: "Q1) Choose the correct answer",
    type: "choice",
    q: "Land near the Nile River is suitable for farming because water ______.",
    options: [
      "evaporates from it quickly.",
      "remains in it for a long time.",
      "soaks it quickly.",
      "disappears from it immediately.",
    ],
    answer: "remains in it for a long time.",
  },
  {
    part: "Q2) Choose all the correct answers",
    type: "multi",
    q: "Which of the following were ideas used by ancient Egyptians to transport giant statues?",
    options: [
      "Combining the forces of many people.",
      "Pulling the statues in more than one direction.",
      "Making the surface rough.",
      "Making the surface more slippery.",
    ],
    answer: [
      "Combining the forces of many people.",
      "Making the surface more slippery.",
    ],
  },
  {
    part: "Q2) Choose all the correct answers",
    type: "multi",
    q: "Clay soil is characterized by ______.",
    options: [
      "small particles.",
      "water passing through it with difficulty.",
      "narrow spaces between its particles.",
      "water infiltrating it quickly.",
    ],
    answer: [
      "small particles.",
      "water passing through it with difficulty.",
      "narrow spaces between its particles.",
    ],
  },
  {
    part: "Q3) Put (✓) or (×)",
    type: "choice",
    q: "Clay has large particles with narrow spaces between them.",
    options: T8,
    answer: "× False",
  },
  {
    part: "Q3) Put (✓) or (×)",
    type: "choice",
    q: "Water infiltrates clay soil faster than sandy soil.",
    options: T8,
    answer: "× False",
  },
  {
    part: "Q3) Put (✓) or (×)",
    type: "choice",
    q: "Nile River silt is an example of soil with large particles.",
    options: T8,
    answer: "× False",
  },
  {
    part: "Q3) Put (✓) or (×)",
    type: "choice",
    q: "Farming in the desert requires special methods to prevent water loss.",
    options: T8,
    answer: "✓ True",
  },
  {
    part: "Q3) Put (✓) or (×)",
    type: "choice",
    q: "Nile River silt is not suitable for farming in Egypt.",
    options: T8,
    answer: "× False",
  },
  {
    part: "Q3) Put (✓) or (×)",
    type: "choice",
    q: "Water passes through sandy soil easily.",
    options: T8,
    answer: "✓ True",
  },
  {
    part: "Q3) Put (✓) or (×)",
    type: "choice",
    q: "Sprinkling water on sand reduces the force needed to move giant stone statues.",
    options: T8,
    answer: "✓ True",
  },
  {
    part: "Q3) Put (✓) or (×)",
    type: "choice",
    q: "One person can pull a giant stone statue.",
    options: T8,
    answer: "× False",
  },
  {
    part: "Q4) Correct the underlined words",
    type: "open",
    q: "When particles are small, the spaces between them are <u>wide</u>.",
    answer: "narrow",
  },
  {
    part: "Q4) Correct the underlined words",
    type: "open",
    q: "The clay soil dries <u>very quickly</u> after rain.",
    answer: "slowly",
  },
  {
    part: "Q4) Correct the underlined words",
    type: "open",
    q: "Sandy soil has spaces between its particles that are <u>very small</u>.",
    answer: "large (wide)",
  },
  {
    part: "Q4) Correct the underlined words",
    type: "open",
    q: "Water infiltrates Nile River silt <u>more quickly</u> than desert sand.",
    answer: "more slowly",
  },
  {
    part: "Q4) Correct the underlined words",
    type: "open",
    q: "Sprinkling water on sand makes it <u>rougher</u>.",
    answer: "more slippery",
  },
  {
    part: "Q4) Correct the underlined words",
    type: "open",
    q: "Pulling a heavy statue over wet sand is <u>more difficult</u> than pulling it over dry sand.",
    answer: "easier",
  },
  {
    part: "Q4) Correct the underlined words",
    type: "open",
    q: "To move a giant stone statue easily, a group of people pull it in <u>different directions</u>.",
    answer: "the same direction",
  },
  {
    part: "Q5) Choose from the words between brackets",
    type: "choice",
    q: "Water infiltrates clay soil ______.",
    options: ["quickly", "slowly"],
    answer: "slowly",
  },
  {
    part: "Q5) Choose from the words between brackets",
    type: "choice",
    q: "The narrow spaces between silt particles allow it to retain a ______ amount of water compared with sand.",
    options: ["small", "large"],
    answer: "large",
  },
  {
    part: "Q5) Choose from the words between brackets",
    type: "choice",
    q: "Water passes through sandy soil ______ compared with clay soil.",
    options: ["easily", "with difficulty"],
    answer: "easily",
  },
  {
    part: "Q5) Choose from the words between brackets",
    type: "choice",
    q: "When a surface becomes more slippery, the force needed to pull a statue over that surface ______.",
    options: ["increases", "decreases"],
    answer: "decreases",
  },
  {
    part: "Q6) Complete the following statements",
    type: "complete",
    multi: true,
    bank: ["rough", "smooth", "wet", "hard"],
    q: "Sandy soil has a ______ texture, while clay soil has a ______ texture.",
    answer: ["rough", "smooth"],
  },
  {
    part: "Q6) Complete the following statements",
    type: "complete",
    multi: true,
    bank: ["small", "large", "smooth", "rough"],
    q: "Nile River silt is an example of soil with ______ particles, while desert sand is an example of soil with ______ particles.",
    answer: ["small", "large"],
  },
  {
    part: "Q6) Complete the following statements",
    type: "complete",
    multi: true,
    bank: ["sandy", "clay", "silt"],
    q: "Water infiltration is fast in ______ soil and slow in ______ soil.",
    answer: ["sandy", "clay"],
  },
  {
    part: "Q6) Complete the following statements",
    type: "complete",
    bank: ["particles size", "color", "smell", "temperature"],
    q: "The rate at which water infiltrates soil depends on the ______ of the soil.",
    answer: ["particles size"],
  },
  {
    part: "Q6) Complete the following statements",
    type: "complete",
    bank: ["large", "small", "smooth"],
    q: "Soil with ______ particles dries quickly after rain.",
    answer: ["large"],
  },
  {
    part: "Q6) Complete the following statements",
    type: "complete",
    bank: ["long time", "short time", "few seconds"],
    q: "When farming in fields near the Nile River, water remains in the silt for a ______.",
    answer: ["long time"],
  },
  {
    part: "Q6) Complete the following statements",
    type: "complete",
    bank: ["combined", "separate", "weak"],
    q: "Ancient Egyptians depend on ______ forces to transport a giant statue.",
    answer: ["combined"],
  },
  {
    part: "Q6) Complete the following statements",
    type: "complete",
    multi: true,
    bank: ["slippery", "rough", "force", "speed"],
    q: "Sprinkling water on sand makes it more ______ and reduces the ______ needed to move the statue.",
    answer: ["slippery", "force"],
  },
  {
    part: "Q7) Give reasons for the following",
    type: "open",
    q: "Nile River silt retains (holds) water for a long time, and water infiltrates (soaks) it slowly.",
    answer:
      "Because Nile River silt has small particles with narrow spaces between them, so water moves through it with difficulty and stays in it for a long time.",
  },
  {
    part: "Q7) Give reasons for the following",
    type: "open",
    q: "The properties of desert sand differ from those of Nile River silt.",
    answer:
      "Because they have different particle sizes and different spaces between their particles: desert sand has large particles with wide spaces, while Nile River silt has small particles with narrow spaces.",
  },
  {
    part: "Q7) Give reasons for the following",
    type: "open",
    q: "Sandy ground dries very quickly after heavy rain.",
    answer:
      "Because sandy soil has large particles with wide spaces between them, so water passes through it quickly.",
  },
  {
    part: "Q7) Give reasons for the following",
    type: "open",
    q: "Nile River silt is good for farming in Egypt.",
    answer: "Because it retains water and nutrients for a long time.",
  },
  {
    part: "Q7) Give reasons for the following",
    type: "open",
    q: "Farming in the desert needs special methods.",
    answer:
      "Because water passes quickly through desert sand, so special methods are needed to conserve (save) water.",
  },
  {
    part: "Q7) Give reasons for the following",
    type: "open",
    q: "A large number of people pull the sled carrying the statue in the same direction.",
    answer:
      "Because pulling in the same direction combines (adds up) their small forces to create a large force that can move the statue.",
  },
  {
    part: "Q7) Give reasons for the following",
    type: "open",
    q: "Ancient Egyptians sprinkled water on the sand in front of the sled when transporting giant statues.",
    answer:
      "To make the surface more slippery, which reduces the force needed to move the statue.",
  },
  {
    part: "Q8) What happens when...?",
    type: "open",
    q: "Heavy rain falls on soil with very fine particles and very small spaces between them.",
    answer:
      "Water infiltrates the soil slowly (with difficulty) and stays in it for a long time.",
  },
  {
    part: "Q8) What happens when...?",
    type: "open",
    q: "Rain falls in desert areas.",
    answer:
      "Water infiltrates the sandy soil quickly, because the particles are large with wide spaces between them.",
  },
  {
    part: "Q8) What happens when...?",
    type: "open",
    q: "Equal amounts of water are poured at the same time into two cups, one containing sand and the other containing clay.",
    answer:
      "The water passes through the sand quickly (about 20 seconds), but through the clay slowly (about 2 minutes).",
  },
  {
    part: "Q8) What happens when...?",
    type: "open",
    q: "Water is not sprinkled on the sand in front of a sled carrying a giant stone block before pulling it.",
    answer:
      "The surface stays rough, so more force is needed to pull the sled and it is harder to move.",
  },
  {
    part: "Q8) What happens when...?",
    type: "open",
    q: "One person pulls a giant statue.",
    answer:
      "The statue does not move, because one person's force is too small. Many people must combine their forces.",
  },
  {
    part: "Q9) Compare clay soil and sandy soil",
    type: "open",
    q: "Particles size.",
    answer:
      "<b>Clay soil:</b> small (fine) particles.<br><b>Sandy soil:</b> large particles.",
  },
  {
    part: "Q9) Compare clay soil and sandy soil",
    type: "open",
    q: "Spaces between particles.",
    answer:
      "<b>Clay soil:</b> small and narrow spaces.<br><b>Sandy soil:</b> large and wide spaces.",
  },
  {
    part: "Q9) Compare clay soil and sandy soil",
    type: "open",
    q: "Ability to retain (hold) water.",
    answer:
      "<b>Clay soil:</b> high (water stays for a long time).<br><b>Sandy soil:</b> low (water passes quickly).",
  },
];
