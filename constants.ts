export interface PuzzleQuestion {
  id: number;
  text: string;
  options: string[];
  correct: number;
  explanation: string;
  translation: string;
}

export interface TheoryItem {
  title: string;
  description: string;
  subrules?: string[];
}

export const THEORY_POR_PARA: TheoryItem[] = [
  {
    title: "POR",
    description: "Օգտագործվում է պատճառի, ժամանակահատվածի կամ միջոցի համար.",
    subrules: [
      "Duration: Vivo allí por un tiempo (Այնտեղ ապրում եմ որոշ ժամանակ):",
      "Means: Hablamos por teléfono (Մենք խոսում ենք հեռախոսով):",
      "Exchange: Te doy 5 euros por el libro (5 եվրո եմ տալիս գրքի դիմաց):",
      "Through: Camino por el parque (Քայլում եմ այգով):"
    ]
  },
  {
    title: "PARA",
    description: "Օգտագործվում է նպատակի, ուղղության կամ վերջնաժամկետի համար.",
    subrules: [
      "Purpose: Estudio para aprender (Սովորում եմ սովորելու համար):",
      "Destination: Salgo para España (Մեկնում եմ Իսպանիա):",
      "Deadline: Es para mañana (Վաղվա համար է):",
      "Recipient: Este regalo es para ti (Այս նվերը քեզ համար է):",
      "Employment: Trabajo para una empresa (Աշխատում եմ ընկերության համար):"
    ]
  }
];

export const QUESTIONS_POR_PARA: PuzzleQuestion[] = [
  {
    id: 1,
    text: "Gracias _______ la comida.",
    options: ["por", "para"],
    correct: 0,
    translation: "Շնորհակալություն ուտելիքի համար:",
    explanation: "Շնորհակալության դեպքում օգտագործվում է 'por':"
  },
  {
    id: 2,
    text: "Este regalo es _______ mi madre.",
    options: ["por", "para"],
    correct: 1,
    translation: "Այս նվերը մորս համար է:",
    explanation: "Ստացողին (recipient) նշելու համար՝ 'para':"
  },
  {
    id: 3,
    text: "Estudio _______ ser médico.",
    options: ["por", "para"],
    correct: 1,
    translation: "Սովորում եմ բժիշկ դառնալու համար:",
    explanation: "Նպատակի (purpose) համար՝ 'para':"
  },
  {
    id: 4,
    text: "Caminamos _______ la playa.",
    options: ["por", "para"],
    correct: 0,
    translation: "Քայլում ենք լողափով:",
    explanation: "Տեղանքով անցնելու (through/along) համար՝ 'por':"
  },
  {
    id: 5,
    text: "La tarea es _______ el lunes.",
    options: ["por", "para"],
    correct: 1,
    translation: "Տնային աշխատանքը երկուշաբթի օրվա համար է:",
    explanation: "Վերջնաժամկետի (deadline) համար՝ 'para':"
  },
  {
    id: 6,
    text: "Hablo con ella _______ teléfono.",
    options: ["por", "para"],
    correct: 0,
    translation: "Խոսում եմ նրա հետ հեռախոսով:",
    explanation: "Հաղորդակցման միջոցի համար՝ 'por':"
  },
  {
    id: 7,
    text: "Te cambio mi manzana _______ tu naranja.",
    options: ["por", "para"],
    correct: 0,
    translation: "Խնձորս փոխում եմ քո նարնջի հետ:",
    explanation: "Փոխանակման (exchange) համար՝ 'por':"
  },
  {
    id: 8,
    text: "Trabajo _______ una gran empresa.",
    options: ["por", "para"],
    correct: 1,
    translation: "Աշխատում եմ մի մեծ ընկերության համար:",
    explanation: "Գործատուին նշելու համար՝ 'para':"
  },
  {
    id: 9,
    text: "El tren _______ Madrid sale ahora.",
    options: ["por", "para"],
    correct: 1,
    translation: "Մադրիդ գնացող գնացքը հիմա է մեկնում:",
    explanation: "Ուղղության (destination) համար՝ 'para':"
  },
  {
    id: 10,
    text: "Estoy en casa _______ tres días.",
    options: ["por", "para"],
    correct: 0,
    translation: "Ես տանն եմ երեք օր շարունակ:",
    explanation: "Տևողության (duration) համար՝ 'por':"
  },
  {
    id: 11,
    text: "_______ mí, la paella es deliciosa.",
    options: ["Por", "Para"],
    correct: 1,
    translation: "Ինձ համար (իմ կարծիքով) պաելյան համեղ է:",
    explanation: "Կարծիք արտահայտելու համար՝ 'para':"
  },
  {
    id: 12,
    text: "Entro _______ la puerta trasera.",
    options: ["por", "para"],
    correct: 0,
    translation: "Մտնում եմ հետևի դռնով:",
    explanation: "Անցնելու տեղը նշելու համար՝ 'por':"
  },
  {
    id: 13,
    text: "Compro este regalo _______ 10 euros.",
    options: ["por", "para"],
    correct: 0,
    translation: "Գնում եմ այս նվերը 10 եվրոյով:",
    explanation: "Գնի կամ փոխանակման համար՝ 'por':"
  },
  {
    id: 14,
    text: "Voy a la tienda _______ pan.",
    options: ["por", "para"],
    correct: 0,
    translation: "Գնում եմ խանութ հացի հետևից (հանուն հացի):",
    explanation: "Օբյեկտի կամ շահառուի համար՝ 'por':"
  }
];

export const CAT_IMAGE = "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=1000&auto=format&fit=crop";
