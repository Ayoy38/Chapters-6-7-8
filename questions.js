/* ===== APPLY questions. Add or edit questions here only. =====
   type 'complete': pick the missing word.   type 'open': answer, then "Show Answer".
   type 'choice' (MCQ or True/False): add options:['True','False'], answer:'True'.
   Any question can have a picture: img:'file_name.webp'                         */
const WORD_BANK = ['direction of motion','greater','large','longer','shorter','small'];
const QUESTIONS = [
 {part:'Q1) Complete the following sentences', type:'complete', q:'Force is an effect that causes an object at rest to move, stops a moving object, or changes its ______.', answer:['direction of motion']},
 {part:'Q1) Complete the following sentences', type:'complete', q:'When the force is greater, its effect on an object is ______.', answer:['greater']},
 {part:'Q1) Complete the following sentences', type:'complete', q:'The pushing force exerted by strong winds on an object is ______.', answer:['large','greater']},
 {part:'Q1) Complete the following sentences', type:'complete', q:'When a strong wind blows on a wind-powered car, the car travels a ______ distance than with a weak wind.', answer:['longer']},
 {part:'Q2) Give reasons for', type:'open', q:'Wind strength affects how objects move.', answer:'Because the stronger the wind, the greater the pushing force it exerts on objects.'},
 {part:'Q2) Give reasons for', type:'open', q:'Strong winds move objects faster than weak winds.', answer:'Because strong winds exert a greater pushing force on objects than weak winds.'},
 {part:'Q2) Give reasons for', type:'open', q:'A wind-powered car travels farther distances when the wind is strong.', answer:'Because the strong wind exerts a large pushing force on the car.'},
 {part:'Q3) What happens when...?', type:'open', q:'An appropriate force is applied to an object at rest?', answer:'The object starts to move.'},
 {part:'Q3) What happens when...?', type:'open', q:'The force used to kick a ball at rest is increased?', answer:'The ball moves faster and travels a longer distance.'}
];
