// Piezas con las que se generan los ejercicios: marco (frase con pista temporal) × sujeto × verbo.

// p: "1" = I, "2" = you, "3" = he/she/it, "pl" = we/they
const SUJETOS = [
  { sub: "I", pro: "I", pos: "my", obj: "me", p: "1" },
  { sub: "you", pro: "you", pos: "your", obj: "you", p: "2" },
  { sub: "he", pro: "he", pos: "his", obj: "him", p: "3" },
  { sub: "she", pro: "she", pos: "her", obj: "her", p: "3" },
  { sub: "we", pro: "we", pos: "our", obj: "us", p: "pl" },
  { sub: "they", pro: "they", pos: "their", obj: "them", p: "pl" },
  { sub: "my sister", pro: "she", pos: "her", obj: "her", p: "3" },
  { sub: "Tom", pro: "he", pos: "his", obj: "him", p: "3" },
  { sub: "my parents", pro: "they", pos: "their", obj: "them", p: "pl" },
];

// [base, 3ª persona, pasado, participio, -ing, complemento]
const VERBOS = [
  ["cook", "cooks", "cooked", "cooked", "cooking", "dinner"],
  ["play", "plays", "played", "played", "playing", "football"],
  ["watch", "watches", "watched", "watched", "watching", "TV"],
  ["read", "reads", "read", "read", "reading", "a book"],
  ["clean", "cleans", "cleaned", "cleaned", "cleaning", "the kitchen"],
  ["study", "studies", "studied", "studied", "studying", "English"],
  ["walk", "walks", "walked", "walked", "walking", "the dog"],
  ["visit", "visits", "visited", "visited", "visiting", "{pos} grandparents"],
  ["write", "writes", "wrote", "written", "writing", "emails"],
  ["drink", "drinks", "drank", "drunk", "drinking", "coffee"],
  ["wash", "washes", "washed", "washed", "washing", "the car"],
  ["paint", "paints", "painted", "painted", "painting", "the fence"],
  ["practise", "practises", "practised", "practised", "practising", "the piano"],
  ["do", "does", "did", "done", "doing", "yoga"],
  ["ride", "rides", "rode", "ridden", "riding", "{pos} bike"],
  ["bake", "bakes", "baked", "baked", "baking", "a cake"],
  ["listen", "listens", "listened", "listened", "listening", "to music"],
  ["fix", "fixes", "fixed", "fixed", "fixing", "the computer"],
  ["water", "waters", "watered", "watered", "watering", "the plants"],
  ["learn", "learns", "learnt", "learnt", "learning", "Japanese"],
  ["make", "makes", "made", "made", "making", "pizza"],
  ["take", "takes", "took", "taken", "taking", "photos"],
  ["run", "runs", "ran", "run", "running", "in the park"],
  ["swim", "swims", "swam", "swum", "swimming", "in the pool"],
  ["dance", "dances", "danced", "danced", "dancing", "salsa"],
  ["sing", "sings", "sang", "sung", "singing", "songs"],
  ["work", "works", "worked", "worked", "working", "in the garden"],
  ["tidy", "tidies", "tidied", "tidied", "tidying", "{pos} room"],
  ["call", "calls", "called", "called", "calling", "{pos} friends"],
  ["build", "builds", "built", "built", "building", "a sandcastle"],
].map(([b, s3, past, pp, ing, c]) => ({ b, s3, past, pp, ing, c }));

// t: tiempo correcto · d: distractores (tiempos que aquí son incorrectos; "agr" = fallo de concordancia)
// excl: personas que no encajan en la frase · r: por qué
const MARCOS = [
  { t: "presentSimple", texto: "{S} usually ___ {C} on Saturdays.", d: ["presentContinuous", "presentPerfect", "agr"], r: "«usually» indica una costumbre → present simple." },
  { t: "presentSimple", texto: "{S} ___ {C} every week. It's part of {pos} routine.", d: ["presentContinuous", "pastContinuous", "agr"], r: "«every week» + rutina → present simple." },
  { t: "presentSimple", texto: "How often? {S} ___ {C} twice a week.", d: ["presentContinuous", "presentPerfect", "agr"], r: "«twice a week» expresa frecuencia → present simple." },

  { t: "presentContinuous", texto: "Look! {S} ___ {C} right now.", excl: ["1"], d: ["presentSimple", "pastSimple", "presentPerfect"], r: "«Look!» y «right now»: está pasando en este momento → present continuous." },
  { t: "presentContinuous", texto: "Don't call {obj} now: {pro} ___ {C} at the moment.", excl: ["2"], d: ["presentSimple", "pastContinuous", "futureWill"], r: "«at the moment»: acción en curso ahora → present continuous." },

  { t: "pastSimple", texto: "{S} ___ {C} yesterday.", d: ["presentPerfect", "presentSimple", "futureWill"], r: "«yesterday» es un momento terminado → past simple (nunca present perfect con yesterday)." },
  { t: "pastSimple", texto: "{S} ___ {C} two days ago.", d: ["presentPerfect", "presentContinuous", "presentSimple"], r: "«ago» siempre va con past simple." },
  { t: "pastSimple", texto: "Last Saturday, {sub} ___ {C}.", d: ["presentPerfect", "presentSimple", "goingTo"], r: "«Last Saturday» es un momento concreto del pasado → past simple." },

  { t: "pastContinuous", texto: "{S} ___ {C} when the phone rang.", d: ["presentContinuous", "presentPerfect", "presentSimple"], r: "Acción en progreso interrumpida por otra («when the phone rang») → past continuous." },
  { t: "pastContinuous", texto: "At nine o'clock last night, {sub} ___ {C}.", d: ["presentContinuous", "presentPerfect", "futureWill"], r: "En un momento concreto del pasado la acción estaba en progreso → past continuous." },
  { t: "pastContinuous", texto: "{S} ___ {C} when the lights went out.", d: ["presentContinuous", "presentPerfect", "goingTo"], r: "Acción en progreso cuando ocurrió otra («the lights went out») → past continuous." },

  { t: "presentPerfect", texto: "{S} ___ {C} three times this week.", d: ["presentSimple", "presentContinuous", "pastPerfect"], r: "«this week» aún no ha terminado y cuentas veces hasta ahora → present perfect." },
  { t: "presentPerfect", texto: "{S} ___ {C} many times since January.", d: ["pastSimple", "presentSimple", "presentContinuous"], r: "«since» + desde el pasado hasta ahora → present perfect." },
  { t: "presentPerfect", texto: "So far this month, {sub} ___ {C} twice.", d: ["pastSimple", "presentSimple", "pastContinuous"], r: "«so far» (hasta ahora) → present perfect." },

  { t: "presentPerfectContinuous", texto: "{S} ___ {C} for two hours and {pro} {hasnt} finished yet.", d: ["presentContinuous", "presentSimple", "pastSimple"], r: "Empezó hace dos horas y sigue → present perfect continuous (en español «lleva dos horas…», no «is …ing for»)." },
  { t: "presentPerfectContinuous", texto: "{S} ___ {C} since this morning, so {pro} {be} really tired.", d: ["presentContinuous", "pastContinuous", "presentSimple"], r: "«since this morning» + acción que continúa hasta ahora → present perfect continuous." },

  { t: "pastPerfect", texto: "By the time the others arrived, {sub} ___ {C}.", d: ["presentPerfect", "presentSimple", "futureWill"], r: "«By the time» + pasado: la acción ocurrió ANTES → past perfect." },
  { t: "pastPerfect", texto: "{S} ___ {C} before the guests arrived, so everything was ready.", d: ["presentPerfect", "presentContinuous", "presentSimple"], r: "Acción anterior a otra acción pasada («the guests arrived») → past perfect." },

  { t: "futureWill", texto: "I promise {sub} ___ {C} tomorrow.", d: ["presentSimple", "pastSimple", "presentPerfect"], r: "Promesa («I promise») → will." },
  { t: "futureWill", texto: "Maybe {sub} ___ {C} next year.", d: ["presentSimple", "presentPerfect", "pastContinuous"], r: "Predicción insegura («maybe») → will." },
  { t: "futureWill", texto: "Don't worry, {sub} ___ {C} later, I'm sure.", d: ["presentSimple", "pastSimple", "presentPerfect"], r: "Predicción u ofrecimiento sin plan previo → will." },

  { t: "goingTo", texto: "{S} {have} already decided: {pro} ___ {C} next weekend.", d: ["presentSimple", "pastSimple", "presentPerfect"], r: "Decisión tomada antes de hablar («already decided») → going to." },
  { t: "goingTo", texto: "It's all planned: {sub} ___ {C} tomorrow.", d: ["presentSimple", "presentPerfect", "pastContinuous"], r: "Plan ya organizado → going to." },
];
