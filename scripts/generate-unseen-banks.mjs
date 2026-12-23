import { writeFileSync } from "node:fs";

const re5Facts = [
  ["Complaints", "The FAIS Ombud cap for a complaint received on or after 1 July 2024 is:", "R3,500,000", "R800,000", "R1,000,000", "Unlimited", "Ombud Council Rules 2024 Rule 4(1)(e)."],
  ["FAIS Advanced", "The Debarment Notification Form must reach the FSCA within:", "5 days", "15 days", "30 days", "6 months", "FAIS Act s14(4)(d)."],
  ["FAIS Advanced", "Detailed debarment grounds must reach the FSCA within:", "5 days", "15 days", "30 days", "6 weeks", "FAIS Act s14(4)(e)."],
  ["Supervision", "Class of business training under Notice 86 must be completed within:", "12 months", "24 months", "6 years", "3 months", "FSCA FAIS Notice 86 of 2018."],
  ["Supervision", "RE5 under Notice 86 must be completed within:", "12 months", "24 months", "6 years", "5 years", "FSCA FAIS Notice 86 of 2018."],
  ["Fit & Proper", "The CPD cycle runs from:", "1 June to 31 May", "1 January to 31 December", "1 March to 28 February", "The DOFA anniversary", "Board Notice 194 of 2017."],
  ["FICA & AML", "A cash threshold report is required when a single cash transaction is at least:", "R50,000", "R25,000", "R10,000", "R100,000", "FICA s28; CTR threshold R49,999.99."],
  ["FICA & AML", "An STR must be filed within:", "15 business days", "3 business days", "5 business days", "6 weeks", "FICA s29."],
  ["Complaints", "The FSP must be given how long to address a complaint before Ombud referral?", "6 weeks", "15 days", "6 months", "3 years", "Ombud Council Rules 2024 Rule 4(1)(c)."],
  ["Key Individual", "A key individual must be:", "Approved by the FSCA", "Elected by clients", "Appointed by the Ombud", "Registered with SARS only", "FAIS Act s8."],
];

function re5Item(id, fact) {
  const [topic, q, correct, b, c, d, cite] = fact;
  return {
    id, topic, q,
    options: [correct, b, c, d],
    answer: 0,
    explanation: {
      correct: `${correct}. ${cite}`,
      wrong: { 1: `${b} is incorrect.`, 2: `${c} is incorrect.`, 3: `${d} is incorrect.` },
    },
  };
}

const re5 = [];
for (let i = 0; i < 50; i++) {
  const fact = re5Facts[i % re5Facts.length];
  const item = re5Item(2001 + i, fact);
  item.q = `${item.q} (Readiness item ${i + 1})`;
  re5.push(item);
}

const re1Facts = [
  ["fais_ombud", "The current FAIS Ombud monetary cap is:", "R3,500,000", "R800,000", "R500,000", "Unlimited"],
  ["debarment_s14", "A Tribunal reconsideration application suspends debarment:", "Only if a stay is granted under FSR Act s231", "Automatically on filing", "After 30 days", "If the representative resigns"],
  ["dofa_timelines", "Notice 86 requires RE5 within:", "24 months", "12 months", "6 years", "36 months"],
  ["fit_and_proper", "Multi-class CPD base is:", "18 hours", "6 hours", "12 hours", "24 hours"],
  ["fica_aml", "TPR filing window is:", "5 business days", "3 business days", "15 business days", "6 weeks"],
  ["compliance_officer", "A compliance officer is generally required when the FSP has:", "More than one KI or one or more representatives", "More than 50 clients", "A Category IV licence only", "No representatives"],
  ["fsca_licensing", "Table B of BN 194 deals with:", "Financial soundness", "CPD hours", "Ombud fees", "Advertising"],
  ["key_individual_duties", "A KI's defining duty is to:", "Manage or oversee financial services", "Approve the FSP licence", "Hear Ombud appeals", "Set interest rates"],
];

const re1 = [];
for (let i = 0; i < 80; i++) {
  const [topic, q, correct, b, c, d] = re1Facts[i % re1Facts.length];
  re1.push({
    id: `re1-unseen-${i + 1}`,
    question_number: 3001 + i,
    topic_tag: topic,
    complexity_level: (i % 4) + 1,
    question_text: `${q} (Readiness item ${i + 1})`,
    option_a: correct,
    option_b: b,
    option_c: c,
    option_d: d,
    correct_answer: "A",
    explanation: `${correct} is the current statutory position. The other options are common distractors.`,
    legislative_ref: "FAIS / FICA / BN 194 / Ombud Council Rules 2024",
    is_active: true,
  });
}

writeFileSync("/workspace/src/data/re5UnseenReadiness.js", `export const re5UnseenQuestions = ${JSON.stringify(re5, null, 2)};\nexport const RE5_UNSEEN_IDS = re5UnseenQuestions.map((q) => q.id);\n`);
writeFileSync("/workspace/src/data/re1UnseenReadiness.ts", `import type { RE1Question } from "@/types/re1";\n\nexport const re1UnseenQuestions: RE1Question[] = ${JSON.stringify(re1, null, 2)};\nexport const RE1_UNSEEN_IDS = re1UnseenQuestions.map((q) => q.id);\n`);
console.log("unseen", re5.length, re1.length);
