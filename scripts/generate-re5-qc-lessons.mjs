/**
 * Generates RE5 QC lessons for Tasks 1, 2, 3, 5, 6, 7 and 8.
 * Task 4 QC lessons already exist in src/data/re5Task4.
 */
import { writeFileSync } from "node:fs";

const qcs = [
  // Task 1 — 4 QCs. QC4 is the official RE5 criterion on the Compliance Officer,
  // taught from the representative's vantage point rather than RE1 management.
  [1, 1, "Describe the FAIS Act and subordinate legislation.", "FAIS Act preamble and s1; General Code of Conduct", "The FAIS Act 37 of 2002 is the primary statute. Subordinate instruments include the General Code of Conduct (BN 80 of 2003), Board Notice 194 of 2017, and FSCA FAIS Notices.", "A representative quoting only a product brochure, and ignoring the Code, has not applied the regulatory framework."],
  [1, 2, "Provide an overview of the financial services and different types of financial products a Representative can deal with.", "FAIS Act s1 definitions of financial product, advice and intermediary service", "A representative may deal only in the categories and subcategories for which the FSP and the representative are authorised.", "Moonstone trap: a deposit, a long-term policy and a CIS interest are different products; authorisation is product-specific."],
  [1, 3, "Apply knowledge of the financial products within the financial services environment.", "FAIS Act s1 and s7(3); GCOC s8(1)", "Product knowledge must be applied to the client's circumstances. Advice without a needs analysis fails GCOC section 8.", "Scenario: recommending a retirement annuity without checking existing cover and liquidity needs."],
  [1, 4, "Describe the role and function of a Compliance Officer.", "FAIS Act s17; FAIS Regulations reg 5", "From a representative's perspective, the Compliance Officer monitors compliance and reports non-compliance. The representative remains personally responsible for the service rendered. This QC does not require the representative to manage the compliance function — that is an RE1 duty.", "Trap: the Compliance Officer does not replace the representative's own duty to follow the Code."],

  [2, 1, "Explain the requirements a FSP must meet to maintain a FSP licence.", "FAIS Act ss 8, 9, 11, 13 and 19", "The FSP must remain fit and proper, keep an approved key individual, pay levies, and comply with licence conditions.", "A representative who continues selling after the FSP licence is suspended is rendering unlicensed services."],
  [2, 2, "Assist in maintaining a FSP licence by executing the required actions as a Representative, in terms of the Act.", "FAIS Act ss 8 and 13; GCOC s2", "The representative maintains the licence by staying within mandate, remaining fit and proper, and not causing the FSP to breach the Act.", "Trap: client consent cannot cure an unauthorised product sale."],
  [2, 3, "Discuss the requirements around the display of licences.", "FAIS Act s8(8)", "The FSP must display a certified copy of the licence in a prominent place at the business premises, and representatives must be able to produce proof of authorisation.", "Trap: a website badge is not a substitute for the statutory display duty at premises."],
  [2, 4, "Explain the implications for a Representative if an accreditation is suspended or withdrawn or lapsed in terms of the Medical Schemes Act, 1998, or any other enabling legislation.", "FAIS Act ss 8(7), 9 and 11", "If the enabling accreditation lapses, the representative may no longer render services in that product. The FAIS authorisation does not survive the loss of the underlying accreditation.", "Scenario: a medical-scheme accreditation is withdrawn; health-product advice must stop immediately."],
  [2, 5, "Explain what is meant by undesirable practices.", "FAIS Act s34", "An undesirable practice is a business practice declared as such by the Authority because it harms clients or the integrity of the industry.", "Trap: an undesirable practice is a regulatory declaration, not merely poor service."],
  [2, 6, "Check that the execution of duties and actions as a Representative does not constitute undesirable business practices.", "FAIS Act s34", "The representative must check FSCA notices and stop any practice the Authority has declared undesirable.", "Scenario: continuing a declared undesirable incentive scheme after the notice is published."],
  [2, 7, "Describe the implications for a Representative if the Authority declares a business practice to be undesirable.", "FAIS Act ss 14 and 34", "The representative must cease the practice. Continuing can support debarment and enforcement.", "Trap: ignorance of the Gazette or FSCA notice is not a defence."],
  [2, 8, "Explain the reparation measures available to the Authority if a Representative continues with undesirable business practices.", "FAIS Act ss 34 and 36", "The Authority may direct the person to cease, rectify or repay, and may pursue offences under section 36.", "Trap: a warning letter is not the only remedy; reparation and prosecution are available."],
  [2, 9, "Describe the offenses prescribed by the FAIS Act.", "FAIS Act s36", "Section 36 creates offences, including rendering services without authorisation and failing to comply with certain duties. Penalties can include a fine or imprisonment.", "Trap: an internal HR sanction does not replace the statutory offence."],

  [3, 1, "Describe the roles and responsibilities of key individuals as defined in the FAIS Act.", "FAIS Act s1 definition of key individual", "A key individual is a natural person responsible for managing or overseeing the rendering of financial services. The representative works under that oversight.", "Trap: the most experienced salesperson is not automatically the key individual."],
  [3, 2, "Describe the regulated management and oversight responsibilities of a key individual.", "FAIS Act ss 1 and 18; BN 194; Notice 86 condition 4(1)(f)", "The key individual must oversee representatives, including those under supervision, and ensure the FSP complies with the Act.", "Scenario: a KI who never reviews supervised files is failing the oversight duty."],
  [3, 3, "Explain the implications for a Representative should a key individual no longer meet the honesty, integrity and good standing requirements.", "FAIS Act ss 8(4), 9 and 13; BN 194 chapter 2", "If the KI no longer meets honesty and integrity, the FSP's licence is at risk and the representative may have to stop rendering services until oversight is restored.", "Trap: the representative cannot simply continue unsupervised because the KI's failure is 'management's problem'."],

  [5, 1, "Explain the record keeping obligations by a Representative as prescribed by the FAIS and FIC Acts.", "FAIS Act s18; GCOC ss 3 and 9; FICA ss 22–24", "FAIS records of advice are kept for at least 5 years. FICA section 23 keeps CDD and transaction records for 5 years from the end of the business relationship or the date the transaction is concluded.", "Trap: the FICA clock does not start on the date the file was opened if the relationship is still live."],
  [5, 2, "Carry out the record keeping and retrieval of records functionality correctly.", "FAIS Act s18; GCOC s3(2)", "Records must be stored safely and be capable of retrieval within a reasonable time when the Authority or a client lawfully asks.", "Scenario: advice notes exist only in a representative's personal WhatsApp and cannot be produced."],

  [6, 1, "Explain the requirements specific to a FSP prescribed by the FIC Act.", "FICA ss 21, 22, 23, 28, 28A, 29 and 42", "The FSP is an accountable institution. It must identify and verify clients, keep records, file CTRs for cash of R50,000 or more within 3 business days, STRs within 15 business days, and TPRs within 5 business days.", "Trap: tipping off under section 29B is a criminal offence."],
  [6, 2, "Describe how the FIC Act impacts a Representatives' interaction with a client.", "FICA ss 21, 21A, 22 and 29", "The representative must collect CDD information, escalate suspicion, and must not tip off the client that a report has been or will be filed.", "Scenario: a client asks why extra source-of-funds documents are required; the representative explains CDD without disclosing a suspicion report."],

  [7, 1, "Explain the role and authority of the Ombud for FSPs.", "FAIS Act ss 20, 27 and 28; Ombud Council Rules 2024", "The Ombud resolves FAIS complaints independently after the FSP has had six weeks to address the complaint. For complaints received on or after 1 July 2024 the monetary cap is R3,500,000. Written abandonment of the excess is required under Rule 4(1)(e) if the claim exceeds that cap.", "Trap: R800,000 is the historical pre-1 July 2024 cap, not the current figure."],

  [8, 1, "Describe the roles and responsibilities of Representatives as defined in the FAIS Act.", "FAIS Act s1 and s13", "A representative renders financial services for or on behalf of an authorised FSP, other than in a clerical capacity.", "Trap: a salaried employee who gives advice is still a representative."],
  [8, 2, "Apply knowledge of the role of the Representative in terms of the FAIS Act.", "FAIS Act s1 and s13", "The representative may act only within the FSP mandate and the categories on the register.", "Scenario: a short-term representative advising on a life policy outside authorisation."],
  [8, 3, "Explain the fit and proper requirements that apply to a Representative.", "BN 194 of 2017; Notice 86 of 2018", "Fit and proper covers honesty and integrity, competence (qualification, RE, class of business, product-specific training), and CPD of 6, 12 or 18 hours in the 1 June–31 May cycle.", "Trap: 6 hours is only the single-subclass CPD base."],
  [8, 4, "Distinguish between advice and intermediary services in terms of the FAIS Act.", "FAIS Act s1", "Advice is a recommendation, guidance or proposal of a financial nature. An intermediary service is an act that results in a client entering into, maintaining or dealing in a financial product.", "Trap: handing over a factual brochure is not advice; recommending the product is."],
  [8, 5, "Describe the purpose and requirements of the register of Representatives.", "FAIS Act s13(3)–(5)", "The FSP must keep a register of representatives, the services they may render, and the categories. The Authority must be able to rely on it.", "Trap: a representative not on the register may not render services."],
  [8, 6, "Explain when a Representative should be under supervision.", "FSCA FAIS Notice 86 of 2018; BN 194 s12", "Supervision applies when the representative does not yet meet competence requirements. Clocks: class of business 12 months, RE5 24 months, qualification 6 years. Honesty and integrity cannot be gained under supervision.", "Trap: supervision is not available to cure a dishonesty finding."],
  [8, 7, "Explain the disclosure requirements for a Representative under supervision.", "Notice 86; FAIS Act s13(1)(b); GCOC s5", "The representative must disclose that services are rendered under supervision, at the earliest reasonable opportunity.", "Scenario: a supervised representative omits the supervision disclosure on the first client call."],
  [8, 8, "Describe the implications if a Representative no longer meets the Fit and Proper requirements.", "FAIS Act s14; BN 194 ss 23 and 52", "The representative may no longer render services. The FSP must act, which can include supervision where competence is the gap, or debarment where fit and proper cannot be restored.", "Trap: missing CPD is a competence failure, not a paperwork issue."],
  [8, 9, "Define the purpose of debarment.", "FAIS Act s14; FSR Act s153", "Debarment protects the public by preventing a person who is not fit and proper from rendering financial services.", "Trap: debarment is not a salary-dispute or performance tool."],
  [8, 10, "Describe when debarment should be considered.", "FAIS Act ss 13(2) and 14", "Debarment should be considered when the representative materially contravenes the Act or no longer meets fit and proper requirements.", "Scenario: proven fraud on a client file."],
  [8, 11, "Explain the debarment process that should be followed in the event of a possible contravention of the FAIS Act.", "FAIS Act s14(3)(a), s14(4) and s14(5); Notice 17 of 2018", "Section 14(3)(a) requires adequate notice, a reasonable opportunity to respond, and consideration of submissions. After debarment the form goes to the FSCA within 5 days and detailed grounds within 15 days. A former representative may be debarred if the process starts within 6 months of leaving.", "Trap: notifying the FSCA is not a substitute for the three pre-debarment steps."],
  [8, 12, "Explain what recourse a debarred Representative may have.", "FAIS Act s39; FSR Act ss 230 and 231; BN 82 of 2003", "The debarred person may apply to the Financial Services Tribunal for reconsideration. An application under section 230 does not suspend the debarment unless the Tribunal grants a stay under section 231. Reappointment after an honesty debarment is subject to BN 82 waiting periods.", "Trap: lodging a Tribunal application does not automatically lift the debarment."],
];

function quiz(task, qc, title, anchor, rule, trap) {
  const id = `re5-t${task}-qc${qc}`;
  return {
    questions: [
      {
        id: `${id}-q1`,
        level: 1,
        format: "Knowledge",
        prompt: `Which statement correctly describes this qualifying criterion: ${title}`,
        options: [
          { letter: "A", text: rule },
          { letter: "B", text: "The representative may ignore the rule if the client signs a waiver." },
          { letter: "C", text: "Only the Key Individual is bound; the representative has no duty." },
          { letter: "D", text: "The rule applies only after a complaint has been lodged." },
        ],
        correct: "A",
        justification: `${anchor}. ${rule}`,
        distractorAnalysis: {
          B: "A client waiver cannot displace a FAIS or FICA duty.",
          C: "Representatives are personally bound by the duties that apply to the services they render.",
          D: "The duty applies when the service is rendered, not only after a complaint.",
        },
      },
      {
        id: `${id}-q2`,
        level: 2,
        format: "Comprehension",
        prompt: `In plain language, what must a representative be able to do for: ${title}`,
        options: [
          { letter: "A", text: "Memorise marketing slogans without applying the statute." },
          { letter: "B", text: `Apply the rule in ${anchor} to the representative's own conduct.` },
          { letter: "C", text: "Delegate the entire duty to the product supplier." },
          { letter: "D", text: "Wait for the FSCA to approve each client conversation." },
        ],
        correct: "B",
        justification: `The qualifying criterion requires the representative to apply ${anchor}, not merely recognise a slogan.`,
        distractorAnalysis: {
          A: "The exam tests application of the legislation, not slogans.",
          C: "A product supplier does not take over the representative's FAIS duties.",
          D: "The FSCA does not pre-approve ordinary client conversations.",
        },
      },
      {
        id: `${id}-q3`,
        level: 3,
        format: "Scenario",
        prompt: `A South African representative is dealing with a retail client. Which action best satisfies: ${title}`,
        options: [
          { letter: "A", text: "Proceed because the client is in a hurry and will complain later if needed." },
          { letter: "B", text: trap },
          { letter: "C", text: `Follow ${anchor}: ${rule}` },
          { letter: "D", text: "Ask the client to sign that no advice was given, then recommend the product anyway." },
        ],
        correct: "C",
        justification: `${rule} Statutory anchor: ${anchor}.`,
        distractorAnalysis: {
          A: "Urgency does not suspend the statutory duty.",
          B: "That option describes the trap the criterion is designed to catch.",
          D: "A disclaimer cannot convert advice into a non-regulated conversation.",
        },
      },
      {
        id: `${id}-q4`,
        level: 3,
        format: "Negative",
        prompt: `Which statement is NOT correct for: ${title}`,
        options: [
          { letter: "A", text: rule },
          { letter: "B", text: `The statutory anchor is ${anchor}.` },
          { letter: "C", text: "The representative may disregard the duty if commission would otherwise be lost." },
          { letter: "D", text: "The duty is tested as part of the RE5 qualifying criteria." },
        ],
        correct: "C",
        justification: "Commission pressure never authorises a breach of the FAIS framework.",
        distractorAnalysis: {
          A: "This is the correct rule, so it is not the false statement.",
          B: "The statutory anchor is correctly identified.",
          D: "This qualifying criterion is part of the RE5 syllabus.",
        },
      },
      {
        id: `${id}-q5`,
        level: 4,
        format: "Analysis",
        prompt: `Consider: i. ${rule} ii. A client waiver cancels the duty. iii. ${trap} iv. The representative remains responsible for the service rendered. Which combination is correct?`,
        options: [
          { letter: "A", text: "i and iv only" },
          { letter: "B", text: "i, ii and iv only" },
          { letter: "C", text: "ii and iii only" },
          { letter: "D", text: "i, ii, iii and iv" },
        ],
        correct: "A",
        justification: `Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: ${anchor}.`,
        distractorAnalysis: {
          B: "Statement ii is false: a waiver cannot cancel the duty.",
          C: "Statements ii and iii describe non-compliant positions.",
          D: "Statements ii and iii are not correct.",
        },
      },
    ],
  };
}

const lessons = qcs.map(([task, qc, title, anchor, rule, trap], idx) => ({
  id: `RE5-Task${task}(QC${qc})`,
  order: 100 + idx,
  title: `Task ${task} QC${qc} — ${title}`,
  qcDescription: title,
  statutoryRefs: [anchor, "Moonstone RE5 preparation guide, January 2026, Appendix A"],
  youtubeId: null,
  statutoryAnchor: anchor,
  plainLanguageRule: rule,
  clockStarts: task === 5 || task === 6
    ? "FICA section 23: five years from the end of the business relationship or the date the single transaction is concluded. CTR: 3 business days. STR: 15 business days. TPR: 5 business days."
    : task === 8 && qc >= 6
      ? "Notice 86 clocks run from DOFA: class of business 12 months, RE5 24 months, qualification 6 years. Debarment form: 5 days. Debarment grounds: 15 days. Former-representative window: 6 months."
      : task === 7
        ? "The FSP has six weeks to address the complaint. The complainant then has six months after the final response to approach the Ombud. The R3,500,000 cap applies to complaints received on or after 1 July 2024."
        : "Apply the duty at the time the financial service is rendered, not after a complaint arises.",
  scenario: trap,
  moonstoneTrap: trap,
  coreConcepts: [
    `Statutory anchor: ${anchor}.`,
    rule,
    `Moonstone trap: ${trap}`,
  ],
  quiz: quiz(task, qc, title, anchor, rule, trap),
}));

if (lessons.length !== 33) {
  throw new Error(`Expected 33 non-Task-4 QC lessons, got ${lessons.length}`);
}

const body = `/**
 * RE5 qualifying-criteria lessons for Tasks 1, 2, 3, 5, 6, 7 and 8.
 * Combined with the 14 Task 4 QC lessons, the course covers all 47 RE5 QCs.
 * Source spine: Moonstone RE5 Task/QC table, January 2026 preparation guide.
 *
 * Task 1 QC4 covers the Compliance Officer from the representative's perspective,
 * which is the official RE5 criterion. It does not teach RE1 compliance-function
 * management.
 *
 * DRAFT — pending compliance-officer review before exam-grade publication.
 */
import type { Lesson } from "@/data/re5Task4/types";

export const re5OtherTaskLessons: Lesson[] = ${JSON.stringify(lessons, null, 2)};
`;

writeFileSync("/workspace/src/data/re5OtherTasks/lessons.ts", body);
console.log("wrote", lessons.length, "RE5 QC lessons");
