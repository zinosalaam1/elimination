export type Piece = {
  id: string;
  label: string;
  value: string;
  isCorrect: boolean;
  failureMessage: string;
  explanation: string;
};

export type Chamber = {
  id: number;
  title: string;
  rule: string;
  hint?: string;
  pieces: Piece[];
};

export const chambers: Chamber[] = [
  {
    id: 1,
    title: "◆ WAVELENGTH PROTOCOL",
    rule: "Eliminate the invisible threat.",
    hint: "Light has a spectrum. What lies beyond?",
    pieces: [
      {
        id: "RED",
        label: "RED",
        value: "R",
        isCorrect: false,
        failureMessage: "RED is visible. 620-750nm. Detectable.",
        explanation: "",
      },
      {
        id: "GREEN",
        label: "GREEN",
        value: "G",
        isCorrect: false,
        failureMessage: "GREEN is visible. 495-570nm. Detectable.",
        explanation: "",
      },
      {
        id: "BLUE",
        label: "BLUE",
        value: "B",
        isCorrect: false,
        failureMessage: "BLUE is visible. 450-495nm. Detectable.",
        explanation: "",
      },
      {
        id: "INFRARED",
        label: "INFRARED",
        value: "I",
        isCorrect: true,
        failureMessage: "",
        explanation: "Correct. Infrared is invisible to human eyes. The hidden threat.",
      },
    ],
  },
  {
    id: 2,
    title: "◆ BINARY INCEPTION",
    rule: "Eliminate the lie in the machine.",
    hint: "In binary, there are only two truths.",
    pieces: [
      {
        id: "0",
        label: "0",
        value: "0",
        isCorrect: false,
        failureMessage: "0 is fundamental binary. FALSE state exists.",
        explanation: "",
      },
      {
        id: "1",
        label: "1",
        value: "1",
        isCorrect: false,
        failureMessage: "1 is fundamental binary. TRUE state exists.",
        explanation: "",
      },
      {
        id: "2",
        label: "2",
        value: "R",
        isCorrect: true,
        failureMessage: "",
        explanation: "Correct. 2 does not exist in pure binary. It's a decimal illusion.",
      },
      {
        id: "NULL",
        label: "NULL",
        value: "N",
        isCorrect: false,
        failureMessage: "NULL is a valid state. Absence is truth.",
        explanation: "",
      },
    ],
  },
  {
    id: 3,
    title: "◆ FREQUENCY PARADOX",
    rule: "Eliminate the note that breaks harmony.",
    hint: "The devil is in the details... and the tritone.",
    pieces: [
      {
        id: "C",
        label: "C",
        value: "C",
        isCorrect: false,
        failureMessage: "C is the root. Foundation of the scale.",
        explanation: "",
      },
      {
        id: "E",
        label: "E",
        value: "E",
        isCorrect: false,
        failureMessage: "E creates harmony. Part of major triad.",
        explanation: "",
      },
      {
        id: "F#",
        label: "F♯",
        value: "F",
        isCorrect: true,
        failureMessage: "",
        explanation: "Correct. F♯ creates a tritone with C. The 'devil's interval'—historically banned.",
      },
      {
        id: "G",
        label: "G",
        value: "G",
        isCorrect: false,
        failureMessage: "G is the fifth. Perfect harmonic consonance.",
        explanation: "",
      },
    ],
  },
  {
    id: 4,
    title: "◆ QUANTUM COLLAPSE",
    rule: "Eliminate the observer.",
    hint: "Measurement changes reality. Who watches?",
    pieces: [
      {
        id: "PHOTON",
        label: "PHOTON",
        value: "P",
        isCorrect: false,
        failureMessage: "Photons are messengers, not observers.",
        explanation: "",
      },
      {
        id: "ELECTRON",
        label: "ELECTRON",
        value: "E",
        isCorrect: false,
        failureMessage: "Electrons exist in superposition until observed.",
        explanation: "",
      },
      {
        id: "ATOM",
        label: "ATOM",
        value: "A",
        isCorrect: false,
        failureMessage: "Atoms are the observed, not the observer.",
        explanation: "",
      },
      {
        id: "SCIENTIST",
        label: "SCIENTIST",
        value: "S",
        isCorrect: true,
        failureMessage: "",
        explanation: "Correct. The scientist is the observer. Remove them, quantum states remain free.",
      },
    ],
  },
  {
    id: 5,
    title: "◆ TEMPORAL PARADOX",
    rule: "Eliminate what should not exist.",
    hint: "Cause must precede effect. Always.",
    pieces: [
      {
        id: "PAST",
        label: "PAST",
        value: "P",
        isCorrect: false,
        failureMessage: "The past is fixed. It must exist.",
        explanation: "",
      },
      {
        id: "PRESENT",
        label: "PRESENT",
        value: "R",
        isCorrect: false,
        failureMessage: "The present is now. You exist in it.",
        explanation: "",
      },
      {
        id: "FUTURE",
        label: "FUTURE",
        value: "U",
        isCorrect: false,
        failureMessage: "The future is possibility. It will exist.",
        explanation: "",
      },
      {
        id: "YESTERDAY'S TOMORROW",
        label: "YESTERDAY'S TOMORROW",
        value: "T",
        isCorrect: true,
        failureMessage: "",
        explanation: "Correct. Yesterday's tomorrow is today—but calling it that creates a temporal loop.",
      },
    ],
  },
];

// Final puzzle solution:
// Collected fragments in order: I, R, F, S, T
// Simply rearrange these letters to spell: FIRST
// The hint suggests "arranging by strategic value" which means alphabetically or by acquisition order
// F-I-R-S-T when arranged correctly spells the escape code.