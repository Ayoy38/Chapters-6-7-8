/* ===== APPLY questions. Add or edit questions here only. =====
   type 'complete': pick the missing word.   type 'open': answer, then "Show Answer".
   type 'choice' (MCQ or True/False): add options:['True','False'], answer:'True'.
   Any question can have a picture: img:'file_name.webp'                         */
const WORD_BANK = [
  "direction of motion",
  "greater",
  "large",
  "longer",
  "shorter",
  "small",
];
const QUESTIONS = [
  {
    part: "Q1) Complete the following sentences",
    type: "complete",
    q: "Force is an effect that causes an object at rest to move, stops a moving object, or changes its ______.",
    answer: ["direction of motion"],
  },
  {
    part: "Q1) Complete the following sentences",
    type: "complete",
    q: "When the force is greater, its effect on an object is ______.",
    answer: ["greater"],
  },
  {
    part: "Q1) Complete the following sentences",
    type: "complete",
    q: "The pushing force exerted by strong winds on an object is ______.",
    answer: ["large", "greater"],
  },
  {
    part: "Q1) Complete the following sentences",
    type: "complete",
    q: "When a strong wind blows on a wind-powered car, the car travels a ______ distance than with a weak wind.",
    answer: ["longer"],
  },
  {
    part: "Q2) Give reasons for",
    type: "open",
    q: "Wind strength affects how objects move.",
    answer:
      "Because the stronger the wind, the greater the pushing force it exerts on objects.",
  },
  {
    part: "Q2) Give reasons for",
    type: "open",
    q: "Strong winds move objects faster than weak winds.",
    answer:
      "Because strong winds exert a greater pushing force on objects than weak winds.",
  },
  {
    part: "Q2) Give reasons for",
    type: "open",
    q: "A wind-powered car travels farther distances when the wind is strong.",
    answer: "Because the strong wind exerts a large pushing force on the car.",
  },
  {
    part: "Q3) What happens when...?",
    type: "open",
    q: "An appropriate force is applied to an object at rest?",
    answer: "The object starts to move.",
  },
  {
    part: "Q3) What happens when...?",
    type: "open",
    q: "The force used to kick a ball at rest is increased?",
    answer: "The ball moves faster and travels a longer distance.",
  },
];

/* ===== GENERAL EXERCISE (whole chapter). Edit here only. Same types as above, plus multi:true for 2+ blanks. ===== */
const TF = ["✓ True", "× False"];
const GENERAL_QUESTIONS = [
  {
    part: "Q1) Choose the correct answer",
    type: "choice",
    q: "Which of the following can be caused by a force?",
    options: [
      "Moving an object at rest.",
      "Stopping a moving object.",
      "Changing the direction of a moving object.",
      "All of the above.",
    ],
    answer: "All of the above.",
  },
  {
    part: "Q1) Choose the correct answer",
    type: "choice",
    q: "The pushing force of a strong wind on an object is ______ the pushing force of a weak wind on it.",
    options: ["equal to", "greater than", "less than", "less than or equal to"],
    answer: "greater than",
  },
  {
    part: "Q1) Choose the correct answer",
    type: "choice",
    q: "Which of the following is true about the effect of strong winds on a sailboat?",
    options: [
      "Their pushing force on it is small.",
      "They move it a long distance.",
      "They move it a short distance.",
      "They do not affect its movement.",
    ],
    answer: "They move it a long distance.",
  },
  {
    part: "Q1) Choose the correct answer",
    type: "choice",
    q: "The distance traveled by an object affected by a weak wind is ______ the distance it travels when affected by a strong wind.",
    options: [
      "equal to",
      "longer than",
      "shorter than",
      "longer than or equal to",
    ],
    answer: "shorter than",
  },
  {
    part: "Q1) Choose the correct answer",
    type: "choice",
    q: "If the surface area of a boat's sail increases, the pushing force exerted on it by the wind ______.",
    options: ["increases.", "decreases.", "remains the same.", "becomes zero."],
    answer: "increases.",
  },
  {
    part: "Q1) Choose the correct answer",
    type: "choice",
    q: "A sailboat travels the shortest distance when it has ______.",
    options: [
      "a small sail and is affected by a strong wind.",
      "a large sail and is affected by a strong wind.",
      "a small sail and is affected by a weak wind.",
      "a large sail and is affected by a weak wind.",
    ],
    answer: "a small sail and is affected by a weak wind.",
  },
  {
    part: "Q1) Choose the correct answer",
    type: "choice",
    q: "A car with a sail travels 120 cm when a fan is directed at it at a certain speed. If the fan speed increases, the car ______.",
    options: [
      "travels more than 120 cm.",
      "travels less than 120 cm.",
      "travels the same distance.",
      "does not move.",
    ],
    answer: "travels more than 120 cm.",
  },
  {
    part: "Q2) Choose the correct answers",
    type: "choice",
    q: "Strong winds cause objects to move ______.",
    options: [
      "with a large pushing force over a long distance.",
      "with a small pushing force over a long distance.",
      "at a high speed over a short distance.",
      "at a high speed over a long distance.",
    ],
    answer: "with a large pushing force over a long distance.",
  },
  {
    part: "Q3) Put (✓) or (×)",
    type: "choice",
    q: "Strong wind exerts a small pushing force on an object.",
    options: TF,
    answer: "× False",
  },
  {
    part: "Q3) Put (✓) or (×)",
    type: "choice",
    q: "Objects travel a farther distance as wind strength decreases.",
    options: TF,
    answer: "× False",
  },
  {
    part: "Q3) Put (✓) or (×)",
    type: "choice",
    q: "As the surface area of an object exposed to wind increases, the wind's pushing force on it increases.",
    options: TF,
    answer: "✓ True",
  },
  {
    part: "Q3) Put (✓) or (×)",
    type: "choice",
    q: "A boat with a small sail travels a shorter distance than a boat with a large sail when both are affected by the same wind strength.",
    options: TF,
    answer: "✓ True",
  },
  {
    part: "Q3) Put (✓) or (×)",
    type: "choice",
    q: "The large sail catches more wind than the small sail.",
    options: TF,
    answer: "✓ True",
  },
  {
    part: "Q4) Correct the underlined word",
    type: "open",
    q: "When the force acting on an object is <u>small</u>, its effect is large.",
    answer: "large",
  },
  {
    part: "Q4) Correct the underlined word",
    type: "open",
    q: "The distance traveled by a wind-powered car is <u>constant and does not change</u> when wind strength changes.",
    answer: "changes",
  },
  {
    part: "Q4) Correct the underlined word",
    type: "open",
    q: "When the surface area of a sail decreases, the force exerted by the wind on the sail <u>increases</u>.",
    answer: "decreases",
  },
  {
    part: "Q5) Complete the following",
    type: "complete",
    multi: true,
    bank: ["strong", "weak", "shorter", "longer"],
    q: "The ______ wind pushes the car with a sail a long distance, while the ______ wind pushes the car with a sail a ______ distance.",
    answer: [["strong"], ["weak"], ["shorter"]],
  },
  {
    part: "Q6) Choose the correct answer",
    type: "choice",
    q: "Strong winds have a ______ ability to move objects.",
    options: ["large", "small"],
    answer: "large",
  },
  {
    part: "Q6) Choose the correct answer",
    type: "choice",
    q: "The large sail catches a ______ amount of wind.",
    options: ["large", "small"],
    answer: "large",
  },
  {
    part: "Q6) Choose the correct answer",
    type: "choice",
    q: "When wind strength is constant, using a small sail makes the car travel a ______ distance.",
    options: ["longer", "shorter"],
    answer: "shorter",
  },
  {
    part: "Q7) Write the scientific term",
    type: "open",
    q: "An effect that causes an object at rest to move, stops a moving object, or changes its direction of motion.",
    answer: "Force",
  },
  {
    part: "Q8) Complete the following sentences",
    type: "complete",
    bank: ["movement", "weight", "color", "size"],
    q: "The force is an effect that causes the ______ of objects, stops them, or changes their direction of motion.",
    answer: ["movement"],
  },
  {
    part: "Q8) Complete the following sentences",
    type: "complete",
    bank: ["longer", "shorter", "equal", "smaller"],
    q: "As the force of wind increases, it pushes the objects to a ______ distance compared with weak wind.",
    answer: ["longer"],
  },
  {
    part: "Q8) Complete the following sentences",
    type: "complete",
    bank: ["wind strength", "car color", "car weight", "sail color"],
    q: "The pushing force of wind on an object depends on the object's surface area and the ______.",
    answer: ["wind strength"],
  },
  {
    part: "Q8) Complete the following sentences",
    type: "complete",
    multi: true,
    bank: ["sail", "wind", "car", "fan stand"],
    q: "The distance traveled by a car with a sail changes with the surface area of the ______ and the strength of the ______.",
    answer: [["sail"], ["wind"]],
  },
  {
    part: "Q8) Complete the following sentences",
    type: "complete",
    bank: ["small", "large", "strong", "weak"],
    q: "In sailboats, the smaller the surface area of the sail exposed to the wind, the sail is affected by a ______ pushing force.",
    answer: ["small"],
  },
  {
    part: "Q8) Complete the following sentences",
    type: "complete",
    bank: ["greater", "smaller", "equal", "zero"],
    q: "The larger the surface area of the sail that catches the wind, the ______ force exerted on it by the wind when wind strength is constant.",
    answer: ["greater"],
  },
  {
    part: "Q8) Complete the following sentences",
    type: "complete",
    multi: true,
    bank: ["strong", "weak", "large", "small"],
    q: "For an object to travel as far as possible, the wind acting on it must be ______ and the sail area must be ______.",
    answer: [["strong"], ["large"]],
  },
  {
    part: "Q9) Give reason for",
    type: "open",
    q: "Strong winds move the object faster than weak winds.",
    answer:
      "Because strong winds exert a greater pushing force on the object than weak winds.",
  },
  {
    part: "Q9) Give reason for",
    type: "open",
    q: "Weak winds push the object a shorter distance than strong winds.",
    answer:
      "Because weak winds exert a smaller pushing force on the object than strong winds.",
  },
  {
    part: "Q9) Give reason for",
    type: "open",
    q: "The small sail makes the sailboat travel a shorter distance than the large sail.",
    answer:
      "Because the small sail catches a smaller amount of wind and is affected by a small pushing force.",
  },
  {
    part: "Q9) Give reason for",
    type: "open",
    q: "Changing the surface area of the sail changes the movement of the sailboat.",
    answer:
      "Because the larger the surface area exposed to the wind, the greater the pushing force on the sail, and the smaller the area, the smaller the force.",
  },
  {
    part: "Q9) Give reason for",
    type: "open",
    q: "Wind strength is not the only factor which controls the sailboat's speed.",
    answer:
      "Because the surface area of the sail exposed to the wind also affects the pushing force of the wind.",
  },
  {
    part: "Q9) Give reason for",
    type: "open",
    q: "Some boats use large sails.",
    answer:
      "Because large sails catch a greater amount of wind and are affected by a greater pushing force, so the boat travels a longer distance.",
  },
  {
    part: "Q10) What happens if...?",
    type: "open",
    q: "Small pieces of paper are placed in front of an electric fan when the fan speed is increased?",
    answer:
      "The wind strength increases, so the pushing force increases and the paper pieces move faster and farther.",
  },
  {
    part: "Q10) What happens if...?",
    type: "open",
    q: "The wind strength acting on a car with a sail increases?",
    answer:
      "The distance traveled by the car increases (the car travels a longer distance).",
  },
  {
    part: "Q10) What happens if...?",
    type: "open",
    q: "The surface area of a boat's sail increases?",
    answer: "The wind's pushing force on the boat increases.",
  },
  {
    part: "Q11) What is meant by:",
    type: "open",
    q: "Force",
    answer:
      "An effect that causes an object at rest to move, stops a moving object, or changes its direction of motion.",
  },
];
