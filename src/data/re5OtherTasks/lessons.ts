/**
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

export const re5OtherTaskLessons: Lesson[] = [
  {
    "id": "RE5-Task1(QC1)",
    "order": 100,
    "title": "Task 1 QC1 — Describe the FAIS Act and subordinate legislation.",
    "qcDescription": "Describe the FAIS Act and subordinate legislation.",
    "statutoryRefs": [
      "FAIS Act preamble and s1; General Code of Conduct",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act preamble and s1; General Code of Conduct",
    "plainLanguageRule": "The FAIS Act 37 of 2002 is the primary statute. Subordinate instruments include the General Code of Conduct (BN 80 of 2003), Board Notice 194 of 2017, and FSCA FAIS Notices.",
    "clockStarts": "Apply the duty at the time the financial service is rendered, not after a complaint arises.",
    "scenario": "A representative quoting only a product brochure, and ignoring the Code, has not applied the regulatory framework.",
    "moonstoneTrap": "A representative quoting only a product brochure, and ignoring the Code, has not applied the regulatory framework.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act preamble and s1; General Code of Conduct.",
      "The FAIS Act 37 of 2002 is the primary statute. Subordinate instruments include the General Code of Conduct (BN 80 of 2003), Board Notice 194 of 2017, and FSCA FAIS Notices.",
      "Moonstone trap: A representative quoting only a product brochure, and ignoring the Code, has not applied the regulatory framework."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t1-qc1-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Describe the FAIS Act and subordinate legislation.",
          "options": [
            {
              "letter": "A",
              "text": "The FAIS Act 37 of 2002 is the primary statute. Subordinate instruments include the General Code of Conduct (BN 80 of 2003), Board Notice 194 of 2017, and FSCA FAIS Notices."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act preamble and s1; General Code of Conduct. The FAIS Act 37 of 2002 is the primary statute. Subordinate instruments include the General Code of Conduct (BN 80 of 2003), Board Notice 194 of 2017, and FSCA FAIS Notices.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t1-qc1-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Describe the FAIS Act and subordinate legislation.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act preamble and s1; General Code of Conduct to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act preamble and s1; General Code of Conduct, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t1-qc1-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Describe the FAIS Act and subordinate legislation.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "A representative quoting only a product brochure, and ignoring the Code, has not applied the regulatory framework."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act preamble and s1; General Code of Conduct: The FAIS Act 37 of 2002 is the primary statute. Subordinate instruments include the General Code of Conduct (BN 80 of 2003), Board Notice 194 of 2017, and FSCA FAIS Notices."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "The FAIS Act 37 of 2002 is the primary statute. Subordinate instruments include the General Code of Conduct (BN 80 of 2003), Board Notice 194 of 2017, and FSCA FAIS Notices. Statutory anchor: FAIS Act preamble and s1; General Code of Conduct.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t1-qc1-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Describe the FAIS Act and subordinate legislation.",
          "options": [
            {
              "letter": "A",
              "text": "The FAIS Act 37 of 2002 is the primary statute. Subordinate instruments include the General Code of Conduct (BN 80 of 2003), Board Notice 194 of 2017, and FSCA FAIS Notices."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act preamble and s1; General Code of Conduct."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t1-qc1-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. The FAIS Act 37 of 2002 is the primary statute. Subordinate instruments include the General Code of Conduct (BN 80 of 2003), Board Notice 194 of 2017, and FSCA FAIS Notices. ii. A client waiver cancels the duty. iii. A representative quoting only a product brochure, and ignoring the Code, has not applied the regulatory framework. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act preamble and s1; General Code of Conduct.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task1(QC2)",
    "order": 101,
    "title": "Task 1 QC2 — Provide an overview of the financial services and different types of financial products a Representative can deal with.",
    "qcDescription": "Provide an overview of the financial services and different types of financial products a Representative can deal with.",
    "statutoryRefs": [
      "FAIS Act s1 definitions of financial product, advice and intermediary service",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act s1 definitions of financial product, advice and intermediary service",
    "plainLanguageRule": "A representative may deal only in the categories and subcategories for which the FSP and the representative are authorised.",
    "clockStarts": "Apply the duty at the time the financial service is rendered, not after a complaint arises.",
    "scenario": "Moonstone trap: a deposit, a long-term policy and a CIS interest are different products; authorisation is product-specific.",
    "moonstoneTrap": "Moonstone trap: a deposit, a long-term policy and a CIS interest are different products; authorisation is product-specific.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act s1 definitions of financial product, advice and intermediary service.",
      "A representative may deal only in the categories and subcategories for which the FSP and the representative are authorised.",
      "Moonstone trap: Moonstone trap: a deposit, a long-term policy and a CIS interest are different products; authorisation is product-specific."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t1-qc2-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Provide an overview of the financial services and different types of financial products a Representative can deal with.",
          "options": [
            {
              "letter": "A",
              "text": "A representative may deal only in the categories and subcategories for which the FSP and the representative are authorised."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act s1 definitions of financial product, advice and intermediary service. A representative may deal only in the categories and subcategories for which the FSP and the representative are authorised.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t1-qc2-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Provide an overview of the financial services and different types of financial products a Representative can deal with.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act s1 definitions of financial product, advice and intermediary service to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act s1 definitions of financial product, advice and intermediary service, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t1-qc2-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Provide an overview of the financial services and different types of financial products a Representative can deal with.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Moonstone trap: a deposit, a long-term policy and a CIS interest are different products; authorisation is product-specific."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act s1 definitions of financial product, advice and intermediary service: A representative may deal only in the categories and subcategories for which the FSP and the representative are authorised."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "A representative may deal only in the categories and subcategories for which the FSP and the representative are authorised. Statutory anchor: FAIS Act s1 definitions of financial product, advice and intermediary service.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t1-qc2-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Provide an overview of the financial services and different types of financial products a Representative can deal with.",
          "options": [
            {
              "letter": "A",
              "text": "A representative may deal only in the categories and subcategories for which the FSP and the representative are authorised."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act s1 definitions of financial product, advice and intermediary service."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t1-qc2-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. A representative may deal only in the categories and subcategories for which the FSP and the representative are authorised. ii. A client waiver cancels the duty. iii. Moonstone trap: a deposit, a long-term policy and a CIS interest are different products; authorisation is product-specific. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act s1 definitions of financial product, advice and intermediary service.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task1(QC3)",
    "order": 102,
    "title": "Task 1 QC3 — Apply knowledge of the financial products within the financial services environment.",
    "qcDescription": "Apply knowledge of the financial products within the financial services environment.",
    "statutoryRefs": [
      "FAIS Act s1 and s7(3); GCOC s8(1)",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act s1 and s7(3); GCOC s8(1)",
    "plainLanguageRule": "Product knowledge must be applied to the client's circumstances. Advice without a needs analysis fails GCOC section 8.",
    "clockStarts": "Apply the duty at the time the financial service is rendered, not after a complaint arises.",
    "scenario": "Scenario: recommending a retirement annuity without checking existing cover and liquidity needs.",
    "moonstoneTrap": "Scenario: recommending a retirement annuity without checking existing cover and liquidity needs.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act s1 and s7(3); GCOC s8(1).",
      "Product knowledge must be applied to the client's circumstances. Advice without a needs analysis fails GCOC section 8.",
      "Moonstone trap: Scenario: recommending a retirement annuity without checking existing cover and liquidity needs."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t1-qc3-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Apply knowledge of the financial products within the financial services environment.",
          "options": [
            {
              "letter": "A",
              "text": "Product knowledge must be applied to the client's circumstances. Advice without a needs analysis fails GCOC section 8."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act s1 and s7(3); GCOC s8(1). Product knowledge must be applied to the client's circumstances. Advice without a needs analysis fails GCOC section 8.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t1-qc3-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Apply knowledge of the financial products within the financial services environment.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act s1 and s7(3); GCOC s8(1) to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act s1 and s7(3); GCOC s8(1), not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t1-qc3-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Apply knowledge of the financial products within the financial services environment.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Scenario: recommending a retirement annuity without checking existing cover and liquidity needs."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act s1 and s7(3); GCOC s8(1): Product knowledge must be applied to the client's circumstances. Advice without a needs analysis fails GCOC section 8."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "Product knowledge must be applied to the client's circumstances. Advice without a needs analysis fails GCOC section 8. Statutory anchor: FAIS Act s1 and s7(3); GCOC s8(1).",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t1-qc3-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Apply knowledge of the financial products within the financial services environment.",
          "options": [
            {
              "letter": "A",
              "text": "Product knowledge must be applied to the client's circumstances. Advice without a needs analysis fails GCOC section 8."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act s1 and s7(3); GCOC s8(1)."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t1-qc3-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. Product knowledge must be applied to the client's circumstances. Advice without a needs analysis fails GCOC section 8. ii. A client waiver cancels the duty. iii. Scenario: recommending a retirement annuity without checking existing cover and liquidity needs. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act s1 and s7(3); GCOC s8(1).",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task1(QC4)",
    "order": 103,
    "title": "Task 1 QC4 — Describe the role and function of a Compliance Officer.",
    "qcDescription": "Describe the role and function of a Compliance Officer.",
    "statutoryRefs": [
      "FAIS Act s17; FAIS Regulations reg 5",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act s17; FAIS Regulations reg 5",
    "plainLanguageRule": "From a representative's perspective, the Compliance Officer monitors compliance and reports non-compliance. The representative remains personally responsible for the service rendered. This QC does not require the representative to manage the compliance function — that is an RE1 duty.",
    "clockStarts": "Apply the duty at the time the financial service is rendered, not after a complaint arises.",
    "scenario": "Trap: the Compliance Officer does not replace the representative's own duty to follow the Code.",
    "moonstoneTrap": "Trap: the Compliance Officer does not replace the representative's own duty to follow the Code.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act s17; FAIS Regulations reg 5.",
      "From a representative's perspective, the Compliance Officer monitors compliance and reports non-compliance. The representative remains personally responsible for the service rendered. This QC does not require the representative to manage the compliance function — that is an RE1 duty.",
      "Moonstone trap: Trap: the Compliance Officer does not replace the representative's own duty to follow the Code."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t1-qc4-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Describe the role and function of a Compliance Officer.",
          "options": [
            {
              "letter": "A",
              "text": "From a representative's perspective, the Compliance Officer monitors compliance and reports non-compliance. The representative remains personally responsible for the service rendered. This QC does not require the representative to manage the compliance function — that is an RE1 duty."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act s17; FAIS Regulations reg 5. From a representative's perspective, the Compliance Officer monitors compliance and reports non-compliance. The representative remains personally responsible for the service rendered. This QC does not require the representative to manage the compliance function — that is an RE1 duty.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t1-qc4-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Describe the role and function of a Compliance Officer.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act s17; FAIS Regulations reg 5 to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act s17; FAIS Regulations reg 5, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t1-qc4-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Describe the role and function of a Compliance Officer.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Trap: the Compliance Officer does not replace the representative's own duty to follow the Code."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act s17; FAIS Regulations reg 5: From a representative's perspective, the Compliance Officer monitors compliance and reports non-compliance. The representative remains personally responsible for the service rendered. This QC does not require the representative to manage the compliance function — that is an RE1 duty."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "From a representative's perspective, the Compliance Officer monitors compliance and reports non-compliance. The representative remains personally responsible for the service rendered. This QC does not require the representative to manage the compliance function — that is an RE1 duty. Statutory anchor: FAIS Act s17; FAIS Regulations reg 5.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t1-qc4-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Describe the role and function of a Compliance Officer.",
          "options": [
            {
              "letter": "A",
              "text": "From a representative's perspective, the Compliance Officer monitors compliance and reports non-compliance. The representative remains personally responsible for the service rendered. This QC does not require the representative to manage the compliance function — that is an RE1 duty."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act s17; FAIS Regulations reg 5."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t1-qc4-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. From a representative's perspective, the Compliance Officer monitors compliance and reports non-compliance. The representative remains personally responsible for the service rendered. This QC does not require the representative to manage the compliance function — that is an RE1 duty. ii. A client waiver cancels the duty. iii. Trap: the Compliance Officer does not replace the representative's own duty to follow the Code. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act s17; FAIS Regulations reg 5.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task2(QC1)",
    "order": 104,
    "title": "Task 2 QC1 — Explain the requirements a FSP must meet to maintain a FSP licence.",
    "qcDescription": "Explain the requirements a FSP must meet to maintain a FSP licence.",
    "statutoryRefs": [
      "FAIS Act ss 8, 9, 11, 13 and 19",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act ss 8, 9, 11, 13 and 19",
    "plainLanguageRule": "The FSP must remain fit and proper, keep an approved key individual, pay levies, and comply with licence conditions.",
    "clockStarts": "Apply the duty at the time the financial service is rendered, not after a complaint arises.",
    "scenario": "A representative who continues selling after the FSP licence is suspended is rendering unlicensed services.",
    "moonstoneTrap": "A representative who continues selling after the FSP licence is suspended is rendering unlicensed services.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act ss 8, 9, 11, 13 and 19.",
      "The FSP must remain fit and proper, keep an approved key individual, pay levies, and comply with licence conditions.",
      "Moonstone trap: A representative who continues selling after the FSP licence is suspended is rendering unlicensed services."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t2-qc1-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Explain the requirements a FSP must meet to maintain a FSP licence.",
          "options": [
            {
              "letter": "A",
              "text": "The FSP must remain fit and proper, keep an approved key individual, pay levies, and comply with licence conditions."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act ss 8, 9, 11, 13 and 19. The FSP must remain fit and proper, keep an approved key individual, pay levies, and comply with licence conditions.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t2-qc1-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Explain the requirements a FSP must meet to maintain a FSP licence.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act ss 8, 9, 11, 13 and 19 to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act ss 8, 9, 11, 13 and 19, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t2-qc1-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Explain the requirements a FSP must meet to maintain a FSP licence.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "A representative who continues selling after the FSP licence is suspended is rendering unlicensed services."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act ss 8, 9, 11, 13 and 19: The FSP must remain fit and proper, keep an approved key individual, pay levies, and comply with licence conditions."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "The FSP must remain fit and proper, keep an approved key individual, pay levies, and comply with licence conditions. Statutory anchor: FAIS Act ss 8, 9, 11, 13 and 19.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t2-qc1-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Explain the requirements a FSP must meet to maintain a FSP licence.",
          "options": [
            {
              "letter": "A",
              "text": "The FSP must remain fit and proper, keep an approved key individual, pay levies, and comply with licence conditions."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act ss 8, 9, 11, 13 and 19."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t2-qc1-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. The FSP must remain fit and proper, keep an approved key individual, pay levies, and comply with licence conditions. ii. A client waiver cancels the duty. iii. A representative who continues selling after the FSP licence is suspended is rendering unlicensed services. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act ss 8, 9, 11, 13 and 19.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task2(QC2)",
    "order": 105,
    "title": "Task 2 QC2 — Assist in maintaining a FSP licence by executing the required actions as a Representative, in terms of the Act.",
    "qcDescription": "Assist in maintaining a FSP licence by executing the required actions as a Representative, in terms of the Act.",
    "statutoryRefs": [
      "FAIS Act ss 8 and 13; GCOC s2",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act ss 8 and 13; GCOC s2",
    "plainLanguageRule": "The representative maintains the licence by staying within mandate, remaining fit and proper, and not causing the FSP to breach the Act.",
    "clockStarts": "Apply the duty at the time the financial service is rendered, not after a complaint arises.",
    "scenario": "Trap: client consent cannot cure an unauthorised product sale.",
    "moonstoneTrap": "Trap: client consent cannot cure an unauthorised product sale.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act ss 8 and 13; GCOC s2.",
      "The representative maintains the licence by staying within mandate, remaining fit and proper, and not causing the FSP to breach the Act.",
      "Moonstone trap: Trap: client consent cannot cure an unauthorised product sale."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t2-qc2-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Assist in maintaining a FSP licence by executing the required actions as a Representative, in terms of the Act.",
          "options": [
            {
              "letter": "A",
              "text": "The representative maintains the licence by staying within mandate, remaining fit and proper, and not causing the FSP to breach the Act."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act ss 8 and 13; GCOC s2. The representative maintains the licence by staying within mandate, remaining fit and proper, and not causing the FSP to breach the Act.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t2-qc2-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Assist in maintaining a FSP licence by executing the required actions as a Representative, in terms of the Act.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act ss 8 and 13; GCOC s2 to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act ss 8 and 13; GCOC s2, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t2-qc2-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Assist in maintaining a FSP licence by executing the required actions as a Representative, in terms of the Act.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Trap: client consent cannot cure an unauthorised product sale."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act ss 8 and 13; GCOC s2: The representative maintains the licence by staying within mandate, remaining fit and proper, and not causing the FSP to breach the Act."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "The representative maintains the licence by staying within mandate, remaining fit and proper, and not causing the FSP to breach the Act. Statutory anchor: FAIS Act ss 8 and 13; GCOC s2.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t2-qc2-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Assist in maintaining a FSP licence by executing the required actions as a Representative, in terms of the Act.",
          "options": [
            {
              "letter": "A",
              "text": "The representative maintains the licence by staying within mandate, remaining fit and proper, and not causing the FSP to breach the Act."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act ss 8 and 13; GCOC s2."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t2-qc2-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. The representative maintains the licence by staying within mandate, remaining fit and proper, and not causing the FSP to breach the Act. ii. A client waiver cancels the duty. iii. Trap: client consent cannot cure an unauthorised product sale. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act ss 8 and 13; GCOC s2.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task2(QC3)",
    "order": 106,
    "title": "Task 2 QC3 — Discuss the requirements around the display of licences.",
    "qcDescription": "Discuss the requirements around the display of licences.",
    "statutoryRefs": [
      "FAIS Act s8(8)",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act s8(8)",
    "plainLanguageRule": "The FSP must display a certified copy of the licence in a prominent place at the business premises, and representatives must be able to produce proof of authorisation.",
    "clockStarts": "Apply the duty at the time the financial service is rendered, not after a complaint arises.",
    "scenario": "Trap: a website badge is not a substitute for the statutory display duty at premises.",
    "moonstoneTrap": "Trap: a website badge is not a substitute for the statutory display duty at premises.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act s8(8).",
      "The FSP must display a certified copy of the licence in a prominent place at the business premises, and representatives must be able to produce proof of authorisation.",
      "Moonstone trap: Trap: a website badge is not a substitute for the statutory display duty at premises."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t2-qc3-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Discuss the requirements around the display of licences.",
          "options": [
            {
              "letter": "A",
              "text": "The FSP must display a certified copy of the licence in a prominent place at the business premises, and representatives must be able to produce proof of authorisation."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act s8(8). The FSP must display a certified copy of the licence in a prominent place at the business premises, and representatives must be able to produce proof of authorisation.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t2-qc3-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Discuss the requirements around the display of licences.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act s8(8) to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act s8(8), not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t2-qc3-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Discuss the requirements around the display of licences.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Trap: a website badge is not a substitute for the statutory display duty at premises."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act s8(8): The FSP must display a certified copy of the licence in a prominent place at the business premises, and representatives must be able to produce proof of authorisation."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "The FSP must display a certified copy of the licence in a prominent place at the business premises, and representatives must be able to produce proof of authorisation. Statutory anchor: FAIS Act s8(8).",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t2-qc3-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Discuss the requirements around the display of licences.",
          "options": [
            {
              "letter": "A",
              "text": "The FSP must display a certified copy of the licence in a prominent place at the business premises, and representatives must be able to produce proof of authorisation."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act s8(8)."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t2-qc3-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. The FSP must display a certified copy of the licence in a prominent place at the business premises, and representatives must be able to produce proof of authorisation. ii. A client waiver cancels the duty. iii. Trap: a website badge is not a substitute for the statutory display duty at premises. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act s8(8).",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task2(QC4)",
    "order": 107,
    "title": "Task 2 QC4 — Explain the implications for a Representative if an accreditation is suspended or withdrawn or lapsed in terms of the Medical Schemes Act, 1998, or any other enabling legislation.",
    "qcDescription": "Explain the implications for a Representative if an accreditation is suspended or withdrawn or lapsed in terms of the Medical Schemes Act, 1998, or any other enabling legislation.",
    "statutoryRefs": [
      "FAIS Act ss 8(7), 9 and 11",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act ss 8(7), 9 and 11",
    "plainLanguageRule": "If the enabling accreditation lapses, the representative may no longer render services in that product. The FAIS authorisation does not survive the loss of the underlying accreditation.",
    "clockStarts": "Apply the duty at the time the financial service is rendered, not after a complaint arises.",
    "scenario": "Scenario: a medical-scheme accreditation is withdrawn; health-product advice must stop immediately.",
    "moonstoneTrap": "Scenario: a medical-scheme accreditation is withdrawn; health-product advice must stop immediately.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act ss 8(7), 9 and 11.",
      "If the enabling accreditation lapses, the representative may no longer render services in that product. The FAIS authorisation does not survive the loss of the underlying accreditation.",
      "Moonstone trap: Scenario: a medical-scheme accreditation is withdrawn; health-product advice must stop immediately."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t2-qc4-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Explain the implications for a Representative if an accreditation is suspended or withdrawn or lapsed in terms of the Medical Schemes Act, 1998, or any other enabling legislation.",
          "options": [
            {
              "letter": "A",
              "text": "If the enabling accreditation lapses, the representative may no longer render services in that product. The FAIS authorisation does not survive the loss of the underlying accreditation."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act ss 8(7), 9 and 11. If the enabling accreditation lapses, the representative may no longer render services in that product. The FAIS authorisation does not survive the loss of the underlying accreditation.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t2-qc4-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Explain the implications for a Representative if an accreditation is suspended or withdrawn or lapsed in terms of the Medical Schemes Act, 1998, or any other enabling legislation.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act ss 8(7), 9 and 11 to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act ss 8(7), 9 and 11, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t2-qc4-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Explain the implications for a Representative if an accreditation is suspended or withdrawn or lapsed in terms of the Medical Schemes Act, 1998, or any other enabling legislation.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Scenario: a medical-scheme accreditation is withdrawn; health-product advice must stop immediately."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act ss 8(7), 9 and 11: If the enabling accreditation lapses, the representative may no longer render services in that product. The FAIS authorisation does not survive the loss of the underlying accreditation."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "If the enabling accreditation lapses, the representative may no longer render services in that product. The FAIS authorisation does not survive the loss of the underlying accreditation. Statutory anchor: FAIS Act ss 8(7), 9 and 11.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t2-qc4-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Explain the implications for a Representative if an accreditation is suspended or withdrawn or lapsed in terms of the Medical Schemes Act, 1998, or any other enabling legislation.",
          "options": [
            {
              "letter": "A",
              "text": "If the enabling accreditation lapses, the representative may no longer render services in that product. The FAIS authorisation does not survive the loss of the underlying accreditation."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act ss 8(7), 9 and 11."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t2-qc4-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. If the enabling accreditation lapses, the representative may no longer render services in that product. The FAIS authorisation does not survive the loss of the underlying accreditation. ii. A client waiver cancels the duty. iii. Scenario: a medical-scheme accreditation is withdrawn; health-product advice must stop immediately. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act ss 8(7), 9 and 11.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task2(QC5)",
    "order": 108,
    "title": "Task 2 QC5 — Explain what is meant by undesirable practices.",
    "qcDescription": "Explain what is meant by undesirable practices.",
    "statutoryRefs": [
      "FAIS Act s34",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act s34",
    "plainLanguageRule": "An undesirable practice is a business practice declared as such by the Authority because it harms clients or the integrity of the industry.",
    "clockStarts": "Apply the duty at the time the financial service is rendered, not after a complaint arises.",
    "scenario": "Trap: an undesirable practice is a regulatory declaration, not merely poor service.",
    "moonstoneTrap": "Trap: an undesirable practice is a regulatory declaration, not merely poor service.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act s34.",
      "An undesirable practice is a business practice declared as such by the Authority because it harms clients or the integrity of the industry.",
      "Moonstone trap: Trap: an undesirable practice is a regulatory declaration, not merely poor service."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t2-qc5-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Explain what is meant by undesirable practices.",
          "options": [
            {
              "letter": "A",
              "text": "An undesirable practice is a business practice declared as such by the Authority because it harms clients or the integrity of the industry."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act s34. An undesirable practice is a business practice declared as such by the Authority because it harms clients or the integrity of the industry.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t2-qc5-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Explain what is meant by undesirable practices.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act s34 to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act s34, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t2-qc5-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Explain what is meant by undesirable practices.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Trap: an undesirable practice is a regulatory declaration, not merely poor service."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act s34: An undesirable practice is a business practice declared as such by the Authority because it harms clients or the integrity of the industry."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "An undesirable practice is a business practice declared as such by the Authority because it harms clients or the integrity of the industry. Statutory anchor: FAIS Act s34.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t2-qc5-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Explain what is meant by undesirable practices.",
          "options": [
            {
              "letter": "A",
              "text": "An undesirable practice is a business practice declared as such by the Authority because it harms clients or the integrity of the industry."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act s34."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t2-qc5-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. An undesirable practice is a business practice declared as such by the Authority because it harms clients or the integrity of the industry. ii. A client waiver cancels the duty. iii. Trap: an undesirable practice is a regulatory declaration, not merely poor service. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act s34.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task2(QC6)",
    "order": 109,
    "title": "Task 2 QC6 — Check that the execution of duties and actions as a Representative does not constitute undesirable business practices.",
    "qcDescription": "Check that the execution of duties and actions as a Representative does not constitute undesirable business practices.",
    "statutoryRefs": [
      "FAIS Act s34",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act s34",
    "plainLanguageRule": "The representative must check FSCA notices and stop any practice the Authority has declared undesirable.",
    "clockStarts": "Apply the duty at the time the financial service is rendered, not after a complaint arises.",
    "scenario": "Scenario: continuing a declared undesirable incentive scheme after the notice is published.",
    "moonstoneTrap": "Scenario: continuing a declared undesirable incentive scheme after the notice is published.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act s34.",
      "The representative must check FSCA notices and stop any practice the Authority has declared undesirable.",
      "Moonstone trap: Scenario: continuing a declared undesirable incentive scheme after the notice is published."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t2-qc6-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Check that the execution of duties and actions as a Representative does not constitute undesirable business practices.",
          "options": [
            {
              "letter": "A",
              "text": "The representative must check FSCA notices and stop any practice the Authority has declared undesirable."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act s34. The representative must check FSCA notices and stop any practice the Authority has declared undesirable.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t2-qc6-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Check that the execution of duties and actions as a Representative does not constitute undesirable business practices.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act s34 to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act s34, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t2-qc6-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Check that the execution of duties and actions as a Representative does not constitute undesirable business practices.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Scenario: continuing a declared undesirable incentive scheme after the notice is published."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act s34: The representative must check FSCA notices and stop any practice the Authority has declared undesirable."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "The representative must check FSCA notices and stop any practice the Authority has declared undesirable. Statutory anchor: FAIS Act s34.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t2-qc6-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Check that the execution of duties and actions as a Representative does not constitute undesirable business practices.",
          "options": [
            {
              "letter": "A",
              "text": "The representative must check FSCA notices and stop any practice the Authority has declared undesirable."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act s34."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t2-qc6-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. The representative must check FSCA notices and stop any practice the Authority has declared undesirable. ii. A client waiver cancels the duty. iii. Scenario: continuing a declared undesirable incentive scheme after the notice is published. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act s34.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task2(QC7)",
    "order": 110,
    "title": "Task 2 QC7 — Describe the implications for a Representative if the Authority declares a business practice to be undesirable.",
    "qcDescription": "Describe the implications for a Representative if the Authority declares a business practice to be undesirable.",
    "statutoryRefs": [
      "FAIS Act ss 14 and 34",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act ss 14 and 34",
    "plainLanguageRule": "The representative must cease the practice. Continuing can support debarment and enforcement.",
    "clockStarts": "Apply the duty at the time the financial service is rendered, not after a complaint arises.",
    "scenario": "Trap: ignorance of the Gazette or FSCA notice is not a defence.",
    "moonstoneTrap": "Trap: ignorance of the Gazette or FSCA notice is not a defence.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act ss 14 and 34.",
      "The representative must cease the practice. Continuing can support debarment and enforcement.",
      "Moonstone trap: Trap: ignorance of the Gazette or FSCA notice is not a defence."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t2-qc7-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Describe the implications for a Representative if the Authority declares a business practice to be undesirable.",
          "options": [
            {
              "letter": "A",
              "text": "The representative must cease the practice. Continuing can support debarment and enforcement."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act ss 14 and 34. The representative must cease the practice. Continuing can support debarment and enforcement.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t2-qc7-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Describe the implications for a Representative if the Authority declares a business practice to be undesirable.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act ss 14 and 34 to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act ss 14 and 34, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t2-qc7-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Describe the implications for a Representative if the Authority declares a business practice to be undesirable.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Trap: ignorance of the Gazette or FSCA notice is not a defence."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act ss 14 and 34: The representative must cease the practice. Continuing can support debarment and enforcement."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "The representative must cease the practice. Continuing can support debarment and enforcement. Statutory anchor: FAIS Act ss 14 and 34.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t2-qc7-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Describe the implications for a Representative if the Authority declares a business practice to be undesirable.",
          "options": [
            {
              "letter": "A",
              "text": "The representative must cease the practice. Continuing can support debarment and enforcement."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act ss 14 and 34."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t2-qc7-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. The representative must cease the practice. Continuing can support debarment and enforcement. ii. A client waiver cancels the duty. iii. Trap: ignorance of the Gazette or FSCA notice is not a defence. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act ss 14 and 34.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task2(QC8)",
    "order": 111,
    "title": "Task 2 QC8 — Explain the reparation measures available to the Authority if a Representative continues with undesirable business practices.",
    "qcDescription": "Explain the reparation measures available to the Authority if a Representative continues with undesirable business practices.",
    "statutoryRefs": [
      "FAIS Act ss 34 and 36",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act ss 34 and 36",
    "plainLanguageRule": "The Authority may direct the person to cease, rectify or repay, and may pursue offences under section 36.",
    "clockStarts": "Apply the duty at the time the financial service is rendered, not after a complaint arises.",
    "scenario": "Trap: a warning letter is not the only remedy; reparation and prosecution are available.",
    "moonstoneTrap": "Trap: a warning letter is not the only remedy; reparation and prosecution are available.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act ss 34 and 36.",
      "The Authority may direct the person to cease, rectify or repay, and may pursue offences under section 36.",
      "Moonstone trap: Trap: a warning letter is not the only remedy; reparation and prosecution are available."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t2-qc8-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Explain the reparation measures available to the Authority if a Representative continues with undesirable business practices.",
          "options": [
            {
              "letter": "A",
              "text": "The Authority may direct the person to cease, rectify or repay, and may pursue offences under section 36."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act ss 34 and 36. The Authority may direct the person to cease, rectify or repay, and may pursue offences under section 36.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t2-qc8-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Explain the reparation measures available to the Authority if a Representative continues with undesirable business practices.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act ss 34 and 36 to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act ss 34 and 36, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t2-qc8-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Explain the reparation measures available to the Authority if a Representative continues with undesirable business practices.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Trap: a warning letter is not the only remedy; reparation and prosecution are available."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act ss 34 and 36: The Authority may direct the person to cease, rectify or repay, and may pursue offences under section 36."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "The Authority may direct the person to cease, rectify or repay, and may pursue offences under section 36. Statutory anchor: FAIS Act ss 34 and 36.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t2-qc8-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Explain the reparation measures available to the Authority if a Representative continues with undesirable business practices.",
          "options": [
            {
              "letter": "A",
              "text": "The Authority may direct the person to cease, rectify or repay, and may pursue offences under section 36."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act ss 34 and 36."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t2-qc8-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. The Authority may direct the person to cease, rectify or repay, and may pursue offences under section 36. ii. A client waiver cancels the duty. iii. Trap: a warning letter is not the only remedy; reparation and prosecution are available. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act ss 34 and 36.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task2(QC9)",
    "order": 112,
    "title": "Task 2 QC9 — Describe the offenses prescribed by the FAIS Act.",
    "qcDescription": "Describe the offenses prescribed by the FAIS Act.",
    "statutoryRefs": [
      "FAIS Act s36",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act s36",
    "plainLanguageRule": "Section 36 creates offences, including rendering services without authorisation and failing to comply with certain duties. Penalties can include a fine or imprisonment.",
    "clockStarts": "Apply the duty at the time the financial service is rendered, not after a complaint arises.",
    "scenario": "Trap: an internal HR sanction does not replace the statutory offence.",
    "moonstoneTrap": "Trap: an internal HR sanction does not replace the statutory offence.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act s36.",
      "Section 36 creates offences, including rendering services without authorisation and failing to comply with certain duties. Penalties can include a fine or imprisonment.",
      "Moonstone trap: Trap: an internal HR sanction does not replace the statutory offence."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t2-qc9-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Describe the offenses prescribed by the FAIS Act.",
          "options": [
            {
              "letter": "A",
              "text": "Section 36 creates offences, including rendering services without authorisation and failing to comply with certain duties. Penalties can include a fine or imprisonment."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act s36. Section 36 creates offences, including rendering services without authorisation and failing to comply with certain duties. Penalties can include a fine or imprisonment.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t2-qc9-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Describe the offenses prescribed by the FAIS Act.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act s36 to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act s36, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t2-qc9-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Describe the offenses prescribed by the FAIS Act.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Trap: an internal HR sanction does not replace the statutory offence."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act s36: Section 36 creates offences, including rendering services without authorisation and failing to comply with certain duties. Penalties can include a fine or imprisonment."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "Section 36 creates offences, including rendering services without authorisation and failing to comply with certain duties. Penalties can include a fine or imprisonment. Statutory anchor: FAIS Act s36.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t2-qc9-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Describe the offenses prescribed by the FAIS Act.",
          "options": [
            {
              "letter": "A",
              "text": "Section 36 creates offences, including rendering services without authorisation and failing to comply with certain duties. Penalties can include a fine or imprisonment."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act s36."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t2-qc9-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. Section 36 creates offences, including rendering services without authorisation and failing to comply with certain duties. Penalties can include a fine or imprisonment. ii. A client waiver cancels the duty. iii. Trap: an internal HR sanction does not replace the statutory offence. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act s36.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task3(QC1)",
    "order": 113,
    "title": "Task 3 QC1 — Describe the roles and responsibilities of key individuals as defined in the FAIS Act.",
    "qcDescription": "Describe the roles and responsibilities of key individuals as defined in the FAIS Act.",
    "statutoryRefs": [
      "FAIS Act s1 definition of key individual",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act s1 definition of key individual",
    "plainLanguageRule": "A key individual is a natural person responsible for managing or overseeing the rendering of financial services. The representative works under that oversight.",
    "clockStarts": "Apply the duty at the time the financial service is rendered, not after a complaint arises.",
    "scenario": "Trap: the most experienced salesperson is not automatically the key individual.",
    "moonstoneTrap": "Trap: the most experienced salesperson is not automatically the key individual.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act s1 definition of key individual.",
      "A key individual is a natural person responsible for managing or overseeing the rendering of financial services. The representative works under that oversight.",
      "Moonstone trap: Trap: the most experienced salesperson is not automatically the key individual."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t3-qc1-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Describe the roles and responsibilities of key individuals as defined in the FAIS Act.",
          "options": [
            {
              "letter": "A",
              "text": "A key individual is a natural person responsible for managing or overseeing the rendering of financial services. The representative works under that oversight."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act s1 definition of key individual. A key individual is a natural person responsible for managing or overseeing the rendering of financial services. The representative works under that oversight.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t3-qc1-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Describe the roles and responsibilities of key individuals as defined in the FAIS Act.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act s1 definition of key individual to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act s1 definition of key individual, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t3-qc1-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Describe the roles and responsibilities of key individuals as defined in the FAIS Act.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Trap: the most experienced salesperson is not automatically the key individual."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act s1 definition of key individual: A key individual is a natural person responsible for managing or overseeing the rendering of financial services. The representative works under that oversight."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "A key individual is a natural person responsible for managing or overseeing the rendering of financial services. The representative works under that oversight. Statutory anchor: FAIS Act s1 definition of key individual.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t3-qc1-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Describe the roles and responsibilities of key individuals as defined in the FAIS Act.",
          "options": [
            {
              "letter": "A",
              "text": "A key individual is a natural person responsible for managing or overseeing the rendering of financial services. The representative works under that oversight."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act s1 definition of key individual."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t3-qc1-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. A key individual is a natural person responsible for managing or overseeing the rendering of financial services. The representative works under that oversight. ii. A client waiver cancels the duty. iii. Trap: the most experienced salesperson is not automatically the key individual. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act s1 definition of key individual.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task3(QC2)",
    "order": 114,
    "title": "Task 3 QC2 — Describe the regulated management and oversight responsibilities of a key individual.",
    "qcDescription": "Describe the regulated management and oversight responsibilities of a key individual.",
    "statutoryRefs": [
      "FAIS Act ss 1 and 18; BN 194; Notice 86 condition 4(1)(f)",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act ss 1 and 18; BN 194; Notice 86 condition 4(1)(f)",
    "plainLanguageRule": "The key individual must oversee representatives, including those under supervision, and ensure the FSP complies with the Act.",
    "clockStarts": "Apply the duty at the time the financial service is rendered, not after a complaint arises.",
    "scenario": "Scenario: a KI who never reviews supervised files is failing the oversight duty.",
    "moonstoneTrap": "Scenario: a KI who never reviews supervised files is failing the oversight duty.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act ss 1 and 18; BN 194; Notice 86 condition 4(1)(f).",
      "The key individual must oversee representatives, including those under supervision, and ensure the FSP complies with the Act.",
      "Moonstone trap: Scenario: a KI who never reviews supervised files is failing the oversight duty."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t3-qc2-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Describe the regulated management and oversight responsibilities of a key individual.",
          "options": [
            {
              "letter": "A",
              "text": "The key individual must oversee representatives, including those under supervision, and ensure the FSP complies with the Act."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act ss 1 and 18; BN 194; Notice 86 condition 4(1)(f). The key individual must oversee representatives, including those under supervision, and ensure the FSP complies with the Act.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t3-qc2-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Describe the regulated management and oversight responsibilities of a key individual.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act ss 1 and 18; BN 194; Notice 86 condition 4(1)(f) to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act ss 1 and 18; BN 194; Notice 86 condition 4(1)(f), not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t3-qc2-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Describe the regulated management and oversight responsibilities of a key individual.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Scenario: a KI who never reviews supervised files is failing the oversight duty."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act ss 1 and 18; BN 194; Notice 86 condition 4(1)(f): The key individual must oversee representatives, including those under supervision, and ensure the FSP complies with the Act."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "The key individual must oversee representatives, including those under supervision, and ensure the FSP complies with the Act. Statutory anchor: FAIS Act ss 1 and 18; BN 194; Notice 86 condition 4(1)(f).",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t3-qc2-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Describe the regulated management and oversight responsibilities of a key individual.",
          "options": [
            {
              "letter": "A",
              "text": "The key individual must oversee representatives, including those under supervision, and ensure the FSP complies with the Act."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act ss 1 and 18; BN 194; Notice 86 condition 4(1)(f)."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t3-qc2-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. The key individual must oversee representatives, including those under supervision, and ensure the FSP complies with the Act. ii. A client waiver cancels the duty. iii. Scenario: a KI who never reviews supervised files is failing the oversight duty. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act ss 1 and 18; BN 194; Notice 86 condition 4(1)(f).",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task3(QC3)",
    "order": 115,
    "title": "Task 3 QC3 — Explain the implications for a Representative should a key individual no longer meet the honesty, integrity and good standing requirements.",
    "qcDescription": "Explain the implications for a Representative should a key individual no longer meet the honesty, integrity and good standing requirements.",
    "statutoryRefs": [
      "FAIS Act ss 8(4), 9 and 13; BN 194 chapter 2",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act ss 8(4), 9 and 13; BN 194 chapter 2",
    "plainLanguageRule": "If the KI no longer meets honesty and integrity, the FSP's licence is at risk and the representative may have to stop rendering services until oversight is restored.",
    "clockStarts": "Apply the duty at the time the financial service is rendered, not after a complaint arises.",
    "scenario": "Trap: the representative cannot simply continue unsupervised because the KI's failure is 'management's problem'.",
    "moonstoneTrap": "Trap: the representative cannot simply continue unsupervised because the KI's failure is 'management's problem'.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act ss 8(4), 9 and 13; BN 194 chapter 2.",
      "If the KI no longer meets honesty and integrity, the FSP's licence is at risk and the representative may have to stop rendering services until oversight is restored.",
      "Moonstone trap: Trap: the representative cannot simply continue unsupervised because the KI's failure is 'management's problem'."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t3-qc3-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Explain the implications for a Representative should a key individual no longer meet the honesty, integrity and good standing requirements.",
          "options": [
            {
              "letter": "A",
              "text": "If the KI no longer meets honesty and integrity, the FSP's licence is at risk and the representative may have to stop rendering services until oversight is restored."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act ss 8(4), 9 and 13; BN 194 chapter 2. If the KI no longer meets honesty and integrity, the FSP's licence is at risk and the representative may have to stop rendering services until oversight is restored.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t3-qc3-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Explain the implications for a Representative should a key individual no longer meet the honesty, integrity and good standing requirements.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act ss 8(4), 9 and 13; BN 194 chapter 2 to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act ss 8(4), 9 and 13; BN 194 chapter 2, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t3-qc3-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Explain the implications for a Representative should a key individual no longer meet the honesty, integrity and good standing requirements.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Trap: the representative cannot simply continue unsupervised because the KI's failure is 'management's problem'."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act ss 8(4), 9 and 13; BN 194 chapter 2: If the KI no longer meets honesty and integrity, the FSP's licence is at risk and the representative may have to stop rendering services until oversight is restored."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "If the KI no longer meets honesty and integrity, the FSP's licence is at risk and the representative may have to stop rendering services until oversight is restored. Statutory anchor: FAIS Act ss 8(4), 9 and 13; BN 194 chapter 2.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t3-qc3-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Explain the implications for a Representative should a key individual no longer meet the honesty, integrity and good standing requirements.",
          "options": [
            {
              "letter": "A",
              "text": "If the KI no longer meets honesty and integrity, the FSP's licence is at risk and the representative may have to stop rendering services until oversight is restored."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act ss 8(4), 9 and 13; BN 194 chapter 2."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t3-qc3-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. If the KI no longer meets honesty and integrity, the FSP's licence is at risk and the representative may have to stop rendering services until oversight is restored. ii. A client waiver cancels the duty. iii. Trap: the representative cannot simply continue unsupervised because the KI's failure is 'management's problem'. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act ss 8(4), 9 and 13; BN 194 chapter 2.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task5(QC1)",
    "order": 116,
    "title": "Task 5 QC1 — Explain the record keeping obligations by a Representative as prescribed by the FAIS and FIC Acts.",
    "qcDescription": "Explain the record keeping obligations by a Representative as prescribed by the FAIS and FIC Acts.",
    "statutoryRefs": [
      "FAIS Act s18; GCOC ss 3 and 9; FICA ss 22–24",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act s18; GCOC ss 3 and 9; FICA ss 22–24",
    "plainLanguageRule": "FAIS records of advice are kept for at least 5 years. FICA section 23 keeps CDD and transaction records for 5 years from the end of the business relationship or the date the transaction is concluded.",
    "clockStarts": "FICA section 23: five years from the end of the business relationship or the date the single transaction is concluded. CTR: 3 business days. STR: 15 business days. TPR: 5 business days.",
    "scenario": "Trap: the FICA clock does not start on the date the file was opened if the relationship is still live.",
    "moonstoneTrap": "Trap: the FICA clock does not start on the date the file was opened if the relationship is still live.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act s18; GCOC ss 3 and 9; FICA ss 22–24.",
      "FAIS records of advice are kept for at least 5 years. FICA section 23 keeps CDD and transaction records for 5 years from the end of the business relationship or the date the transaction is concluded.",
      "Moonstone trap: Trap: the FICA clock does not start on the date the file was opened if the relationship is still live."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t5-qc1-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Explain the record keeping obligations by a Representative as prescribed by the FAIS and FIC Acts.",
          "options": [
            {
              "letter": "A",
              "text": "FAIS records of advice are kept for at least 5 years. FICA section 23 keeps CDD and transaction records for 5 years from the end of the business relationship or the date the transaction is concluded."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act s18; GCOC ss 3 and 9; FICA ss 22–24. FAIS records of advice are kept for at least 5 years. FICA section 23 keeps CDD and transaction records for 5 years from the end of the business relationship or the date the transaction is concluded.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t5-qc1-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Explain the record keeping obligations by a Representative as prescribed by the FAIS and FIC Acts.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act s18; GCOC ss 3 and 9; FICA ss 22–24 to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act s18; GCOC ss 3 and 9; FICA ss 22–24, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t5-qc1-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Explain the record keeping obligations by a Representative as prescribed by the FAIS and FIC Acts.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Trap: the FICA clock does not start on the date the file was opened if the relationship is still live."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act s18; GCOC ss 3 and 9; FICA ss 22–24: FAIS records of advice are kept for at least 5 years. FICA section 23 keeps CDD and transaction records for 5 years from the end of the business relationship or the date the transaction is concluded."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "FAIS records of advice are kept for at least 5 years. FICA section 23 keeps CDD and transaction records for 5 years from the end of the business relationship or the date the transaction is concluded. Statutory anchor: FAIS Act s18; GCOC ss 3 and 9; FICA ss 22–24.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t5-qc1-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Explain the record keeping obligations by a Representative as prescribed by the FAIS and FIC Acts.",
          "options": [
            {
              "letter": "A",
              "text": "FAIS records of advice are kept for at least 5 years. FICA section 23 keeps CDD and transaction records for 5 years from the end of the business relationship or the date the transaction is concluded."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act s18; GCOC ss 3 and 9; FICA ss 22–24."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t5-qc1-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. FAIS records of advice are kept for at least 5 years. FICA section 23 keeps CDD and transaction records for 5 years from the end of the business relationship or the date the transaction is concluded. ii. A client waiver cancels the duty. iii. Trap: the FICA clock does not start on the date the file was opened if the relationship is still live. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act s18; GCOC ss 3 and 9; FICA ss 22–24.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task5(QC2)",
    "order": 117,
    "title": "Task 5 QC2 — Carry out the record keeping and retrieval of records functionality correctly.",
    "qcDescription": "Carry out the record keeping and retrieval of records functionality correctly.",
    "statutoryRefs": [
      "FAIS Act s18; GCOC s3(2)",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act s18; GCOC s3(2)",
    "plainLanguageRule": "Records must be stored safely and be capable of retrieval within a reasonable time when the Authority or a client lawfully asks.",
    "clockStarts": "FICA section 23: five years from the end of the business relationship or the date the single transaction is concluded. CTR: 3 business days. STR: 15 business days. TPR: 5 business days.",
    "scenario": "Scenario: advice notes exist only in a representative's personal WhatsApp and cannot be produced.",
    "moonstoneTrap": "Scenario: advice notes exist only in a representative's personal WhatsApp and cannot be produced.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act s18; GCOC s3(2).",
      "Records must be stored safely and be capable of retrieval within a reasonable time when the Authority or a client lawfully asks.",
      "Moonstone trap: Scenario: advice notes exist only in a representative's personal WhatsApp and cannot be produced."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t5-qc2-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Carry out the record keeping and retrieval of records functionality correctly.",
          "options": [
            {
              "letter": "A",
              "text": "Records must be stored safely and be capable of retrieval within a reasonable time when the Authority or a client lawfully asks."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act s18; GCOC s3(2). Records must be stored safely and be capable of retrieval within a reasonable time when the Authority or a client lawfully asks.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t5-qc2-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Carry out the record keeping and retrieval of records functionality correctly.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act s18; GCOC s3(2) to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act s18; GCOC s3(2), not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t5-qc2-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Carry out the record keeping and retrieval of records functionality correctly.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Scenario: advice notes exist only in a representative's personal WhatsApp and cannot be produced."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act s18; GCOC s3(2): Records must be stored safely and be capable of retrieval within a reasonable time when the Authority or a client lawfully asks."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "Records must be stored safely and be capable of retrieval within a reasonable time when the Authority or a client lawfully asks. Statutory anchor: FAIS Act s18; GCOC s3(2).",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t5-qc2-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Carry out the record keeping and retrieval of records functionality correctly.",
          "options": [
            {
              "letter": "A",
              "text": "Records must be stored safely and be capable of retrieval within a reasonable time when the Authority or a client lawfully asks."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act s18; GCOC s3(2)."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t5-qc2-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. Records must be stored safely and be capable of retrieval within a reasonable time when the Authority or a client lawfully asks. ii. A client waiver cancels the duty. iii. Scenario: advice notes exist only in a representative's personal WhatsApp and cannot be produced. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act s18; GCOC s3(2).",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task6(QC1)",
    "order": 118,
    "title": "Task 6 QC1 — Explain the requirements specific to a FSP prescribed by the FIC Act.",
    "qcDescription": "Explain the requirements specific to a FSP prescribed by the FIC Act.",
    "statutoryRefs": [
      "FICA ss 21, 22, 23, 28, 28A, 29 and 42",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FICA ss 21, 22, 23, 28, 28A, 29 and 42",
    "plainLanguageRule": "The FSP is an accountable institution. It must identify and verify clients, keep records, file CTRs for cash of R50,000 or more within 3 business days, STRs within 15 business days, and TPRs within 5 business days.",
    "clockStarts": "FICA section 23: five years from the end of the business relationship or the date the single transaction is concluded. CTR: 3 business days. STR: 15 business days. TPR: 5 business days.",
    "scenario": "Trap: tipping off under section 29B is a criminal offence.",
    "moonstoneTrap": "Trap: tipping off under section 29B is a criminal offence.",
    "coreConcepts": [
      "Statutory anchor: FICA ss 21, 22, 23, 28, 28A, 29 and 42.",
      "The FSP is an accountable institution. It must identify and verify clients, keep records, file CTRs for cash of R50,000 or more within 3 business days, STRs within 15 business days, and TPRs within 5 business days.",
      "Moonstone trap: Trap: tipping off under section 29B is a criminal offence."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t6-qc1-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Explain the requirements specific to a FSP prescribed by the FIC Act.",
          "options": [
            {
              "letter": "A",
              "text": "The FSP is an accountable institution. It must identify and verify clients, keep records, file CTRs for cash of R50,000 or more within 3 business days, STRs within 15 business days, and TPRs within 5 business days."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FICA ss 21, 22, 23, 28, 28A, 29 and 42. The FSP is an accountable institution. It must identify and verify clients, keep records, file CTRs for cash of R50,000 or more within 3 business days, STRs within 15 business days, and TPRs within 5 business days.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t6-qc1-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Explain the requirements specific to a FSP prescribed by the FIC Act.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FICA ss 21, 22, 23, 28, 28A, 29 and 42 to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FICA ss 21, 22, 23, 28, 28A, 29 and 42, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t6-qc1-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Explain the requirements specific to a FSP prescribed by the FIC Act.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Trap: tipping off under section 29B is a criminal offence."
            },
            {
              "letter": "C",
              "text": "Follow FICA ss 21, 22, 23, 28, 28A, 29 and 42: The FSP is an accountable institution. It must identify and verify clients, keep records, file CTRs for cash of R50,000 or more within 3 business days, STRs within 15 business days, and TPRs within 5 business days."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "The FSP is an accountable institution. It must identify and verify clients, keep records, file CTRs for cash of R50,000 or more within 3 business days, STRs within 15 business days, and TPRs within 5 business days. Statutory anchor: FICA ss 21, 22, 23, 28, 28A, 29 and 42.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t6-qc1-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Explain the requirements specific to a FSP prescribed by the FIC Act.",
          "options": [
            {
              "letter": "A",
              "text": "The FSP is an accountable institution. It must identify and verify clients, keep records, file CTRs for cash of R50,000 or more within 3 business days, STRs within 15 business days, and TPRs within 5 business days."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FICA ss 21, 22, 23, 28, 28A, 29 and 42."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t6-qc1-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. The FSP is an accountable institution. It must identify and verify clients, keep records, file CTRs for cash of R50,000 or more within 3 business days, STRs within 15 business days, and TPRs within 5 business days. ii. A client waiver cancels the duty. iii. Trap: tipping off under section 29B is a criminal offence. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FICA ss 21, 22, 23, 28, 28A, 29 and 42.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task6(QC2)",
    "order": 119,
    "title": "Task 6 QC2 — Describe how the FIC Act impacts a Representatives' interaction with a client.",
    "qcDescription": "Describe how the FIC Act impacts a Representatives' interaction with a client.",
    "statutoryRefs": [
      "FICA ss 21, 21A, 22 and 29",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FICA ss 21, 21A, 22 and 29",
    "plainLanguageRule": "The representative must collect CDD information, escalate suspicion, and must not tip off the client that a report has been or will be filed.",
    "clockStarts": "FICA section 23: five years from the end of the business relationship or the date the single transaction is concluded. CTR: 3 business days. STR: 15 business days. TPR: 5 business days.",
    "scenario": "Scenario: a client asks why extra source-of-funds documents are required; the representative explains CDD without disclosing a suspicion report.",
    "moonstoneTrap": "Scenario: a client asks why extra source-of-funds documents are required; the representative explains CDD without disclosing a suspicion report.",
    "coreConcepts": [
      "Statutory anchor: FICA ss 21, 21A, 22 and 29.",
      "The representative must collect CDD information, escalate suspicion, and must not tip off the client that a report has been or will be filed.",
      "Moonstone trap: Scenario: a client asks why extra source-of-funds documents are required; the representative explains CDD without disclosing a suspicion report."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t6-qc2-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Describe how the FIC Act impacts a Representatives' interaction with a client.",
          "options": [
            {
              "letter": "A",
              "text": "The representative must collect CDD information, escalate suspicion, and must not tip off the client that a report has been or will be filed."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FICA ss 21, 21A, 22 and 29. The representative must collect CDD information, escalate suspicion, and must not tip off the client that a report has been or will be filed.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t6-qc2-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Describe how the FIC Act impacts a Representatives' interaction with a client.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FICA ss 21, 21A, 22 and 29 to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FICA ss 21, 21A, 22 and 29, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t6-qc2-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Describe how the FIC Act impacts a Representatives' interaction with a client.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Scenario: a client asks why extra source-of-funds documents are required; the representative explains CDD without disclosing a suspicion report."
            },
            {
              "letter": "C",
              "text": "Follow FICA ss 21, 21A, 22 and 29: The representative must collect CDD information, escalate suspicion, and must not tip off the client that a report has been or will be filed."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "The representative must collect CDD information, escalate suspicion, and must not tip off the client that a report has been or will be filed. Statutory anchor: FICA ss 21, 21A, 22 and 29.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t6-qc2-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Describe how the FIC Act impacts a Representatives' interaction with a client.",
          "options": [
            {
              "letter": "A",
              "text": "The representative must collect CDD information, escalate suspicion, and must not tip off the client that a report has been or will be filed."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FICA ss 21, 21A, 22 and 29."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t6-qc2-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. The representative must collect CDD information, escalate suspicion, and must not tip off the client that a report has been or will be filed. ii. A client waiver cancels the duty. iii. Scenario: a client asks why extra source-of-funds documents are required; the representative explains CDD without disclosing a suspicion report. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FICA ss 21, 21A, 22 and 29.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task7(QC1)",
    "order": 120,
    "title": "Task 7 QC1 — Explain the role and authority of the Ombud for FSPs.",
    "qcDescription": "Explain the role and authority of the Ombud for FSPs.",
    "statutoryRefs": [
      "FAIS Act ss 20, 27 and 28; Ombud Council Rules 2024",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act ss 20, 27 and 28; Ombud Council Rules 2024",
    "plainLanguageRule": "The Ombud resolves FAIS complaints independently after the FSP has had six weeks to address the complaint. For complaints received on or after 1 July 2024 the monetary cap is R3,500,000. Written abandonment of the excess is required under Rule 4(1)(e) if the claim exceeds that cap.",
    "clockStarts": "The FSP has six weeks to address the complaint. The complainant then has six months after the final response to approach the Ombud. The R3,500,000 cap applies to complaints received on or after 1 July 2024.",
    "scenario": "Trap: R800,000 is the historical pre-1 July 2024 cap, not the current figure.",
    "moonstoneTrap": "Trap: R800,000 is the historical pre-1 July 2024 cap, not the current figure.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act ss 20, 27 and 28; Ombud Council Rules 2024.",
      "The Ombud resolves FAIS complaints independently after the FSP has had six weeks to address the complaint. For complaints received on or after 1 July 2024 the monetary cap is R3,500,000. Written abandonment of the excess is required under Rule 4(1)(e) if the claim exceeds that cap.",
      "Moonstone trap: Trap: R800,000 is the historical pre-1 July 2024 cap, not the current figure."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t7-qc1-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Explain the role and authority of the Ombud for FSPs.",
          "options": [
            {
              "letter": "A",
              "text": "The Ombud resolves FAIS complaints independently after the FSP has had six weeks to address the complaint. For complaints received on or after 1 July 2024 the monetary cap is R3,500,000. Written abandonment of the excess is required under Rule 4(1)(e) if the claim exceeds that cap."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act ss 20, 27 and 28; Ombud Council Rules 2024. The Ombud resolves FAIS complaints independently after the FSP has had six weeks to address the complaint. For complaints received on or after 1 July 2024 the monetary cap is R3,500,000. Written abandonment of the excess is required under Rule 4(1)(e) if the claim exceeds that cap.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t7-qc1-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Explain the role and authority of the Ombud for FSPs.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act ss 20, 27 and 28; Ombud Council Rules 2024 to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act ss 20, 27 and 28; Ombud Council Rules 2024, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t7-qc1-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Explain the role and authority of the Ombud for FSPs.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Trap: R800,000 is the historical pre-1 July 2024 cap, not the current figure."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act ss 20, 27 and 28; Ombud Council Rules 2024: The Ombud resolves FAIS complaints independently after the FSP has had six weeks to address the complaint. For complaints received on or after 1 July 2024 the monetary cap is R3,500,000. Written abandonment of the excess is required under Rule 4(1)(e) if the claim exceeds that cap."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "The Ombud resolves FAIS complaints independently after the FSP has had six weeks to address the complaint. For complaints received on or after 1 July 2024 the monetary cap is R3,500,000. Written abandonment of the excess is required under Rule 4(1)(e) if the claim exceeds that cap. Statutory anchor: FAIS Act ss 20, 27 and 28; Ombud Council Rules 2024.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t7-qc1-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Explain the role and authority of the Ombud for FSPs.",
          "options": [
            {
              "letter": "A",
              "text": "The Ombud resolves FAIS complaints independently after the FSP has had six weeks to address the complaint. For complaints received on or after 1 July 2024 the monetary cap is R3,500,000. Written abandonment of the excess is required under Rule 4(1)(e) if the claim exceeds that cap."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act ss 20, 27 and 28; Ombud Council Rules 2024."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t7-qc1-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. The Ombud resolves FAIS complaints independently after the FSP has had six weeks to address the complaint. For complaints received on or after 1 July 2024 the monetary cap is R3,500,000. Written abandonment of the excess is required under Rule 4(1)(e) if the claim exceeds that cap. ii. A client waiver cancels the duty. iii. Trap: R800,000 is the historical pre-1 July 2024 cap, not the current figure. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act ss 20, 27 and 28; Ombud Council Rules 2024.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task8(QC1)",
    "order": 121,
    "title": "Task 8 QC1 — Describe the roles and responsibilities of Representatives as defined in the FAIS Act.",
    "qcDescription": "Describe the roles and responsibilities of Representatives as defined in the FAIS Act.",
    "statutoryRefs": [
      "FAIS Act s1 and s13",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act s1 and s13",
    "plainLanguageRule": "A representative renders financial services for or on behalf of an authorised FSP, other than in a clerical capacity.",
    "clockStarts": "Apply the duty at the time the financial service is rendered, not after a complaint arises.",
    "scenario": "Trap: a salaried employee who gives advice is still a representative.",
    "moonstoneTrap": "Trap: a salaried employee who gives advice is still a representative.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act s1 and s13.",
      "A representative renders financial services for or on behalf of an authorised FSP, other than in a clerical capacity.",
      "Moonstone trap: Trap: a salaried employee who gives advice is still a representative."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t8-qc1-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Describe the roles and responsibilities of Representatives as defined in the FAIS Act.",
          "options": [
            {
              "letter": "A",
              "text": "A representative renders financial services for or on behalf of an authorised FSP, other than in a clerical capacity."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act s1 and s13. A representative renders financial services for or on behalf of an authorised FSP, other than in a clerical capacity.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t8-qc1-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Describe the roles and responsibilities of Representatives as defined in the FAIS Act.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act s1 and s13 to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act s1 and s13, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t8-qc1-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Describe the roles and responsibilities of Representatives as defined in the FAIS Act.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Trap: a salaried employee who gives advice is still a representative."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act s1 and s13: A representative renders financial services for or on behalf of an authorised FSP, other than in a clerical capacity."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "A representative renders financial services for or on behalf of an authorised FSP, other than in a clerical capacity. Statutory anchor: FAIS Act s1 and s13.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t8-qc1-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Describe the roles and responsibilities of Representatives as defined in the FAIS Act.",
          "options": [
            {
              "letter": "A",
              "text": "A representative renders financial services for or on behalf of an authorised FSP, other than in a clerical capacity."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act s1 and s13."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t8-qc1-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. A representative renders financial services for or on behalf of an authorised FSP, other than in a clerical capacity. ii. A client waiver cancels the duty. iii. Trap: a salaried employee who gives advice is still a representative. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act s1 and s13.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task8(QC2)",
    "order": 122,
    "title": "Task 8 QC2 — Apply knowledge of the role of the Representative in terms of the FAIS Act.",
    "qcDescription": "Apply knowledge of the role of the Representative in terms of the FAIS Act.",
    "statutoryRefs": [
      "FAIS Act s1 and s13",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act s1 and s13",
    "plainLanguageRule": "The representative may act only within the FSP mandate and the categories on the register.",
    "clockStarts": "Apply the duty at the time the financial service is rendered, not after a complaint arises.",
    "scenario": "Scenario: a short-term representative advising on a life policy outside authorisation.",
    "moonstoneTrap": "Scenario: a short-term representative advising on a life policy outside authorisation.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act s1 and s13.",
      "The representative may act only within the FSP mandate and the categories on the register.",
      "Moonstone trap: Scenario: a short-term representative advising on a life policy outside authorisation."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t8-qc2-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Apply knowledge of the role of the Representative in terms of the FAIS Act.",
          "options": [
            {
              "letter": "A",
              "text": "The representative may act only within the FSP mandate and the categories on the register."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act s1 and s13. The representative may act only within the FSP mandate and the categories on the register.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t8-qc2-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Apply knowledge of the role of the Representative in terms of the FAIS Act.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act s1 and s13 to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act s1 and s13, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t8-qc2-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Apply knowledge of the role of the Representative in terms of the FAIS Act.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Scenario: a short-term representative advising on a life policy outside authorisation."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act s1 and s13: The representative may act only within the FSP mandate and the categories on the register."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "The representative may act only within the FSP mandate and the categories on the register. Statutory anchor: FAIS Act s1 and s13.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t8-qc2-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Apply knowledge of the role of the Representative in terms of the FAIS Act.",
          "options": [
            {
              "letter": "A",
              "text": "The representative may act only within the FSP mandate and the categories on the register."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act s1 and s13."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t8-qc2-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. The representative may act only within the FSP mandate and the categories on the register. ii. A client waiver cancels the duty. iii. Scenario: a short-term representative advising on a life policy outside authorisation. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act s1 and s13.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task8(QC3)",
    "order": 123,
    "title": "Task 8 QC3 — Explain the fit and proper requirements that apply to a Representative.",
    "qcDescription": "Explain the fit and proper requirements that apply to a Representative.",
    "statutoryRefs": [
      "BN 194 of 2017; Notice 86 of 2018",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "BN 194 of 2017; Notice 86 of 2018",
    "plainLanguageRule": "Fit and proper covers honesty and integrity, competence (qualification, RE, class of business, product-specific training), and CPD of 6, 12 or 18 hours in the 1 June–31 May cycle.",
    "clockStarts": "Apply the duty at the time the financial service is rendered, not after a complaint arises.",
    "scenario": "Trap: 6 hours is only the single-subclass CPD base.",
    "moonstoneTrap": "Trap: 6 hours is only the single-subclass CPD base.",
    "coreConcepts": [
      "Statutory anchor: BN 194 of 2017; Notice 86 of 2018.",
      "Fit and proper covers honesty and integrity, competence (qualification, RE, class of business, product-specific training), and CPD of 6, 12 or 18 hours in the 1 June–31 May cycle.",
      "Moonstone trap: Trap: 6 hours is only the single-subclass CPD base."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t8-qc3-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Explain the fit and proper requirements that apply to a Representative.",
          "options": [
            {
              "letter": "A",
              "text": "Fit and proper covers honesty and integrity, competence (qualification, RE, class of business, product-specific training), and CPD of 6, 12 or 18 hours in the 1 June–31 May cycle."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "BN 194 of 2017; Notice 86 of 2018. Fit and proper covers honesty and integrity, competence (qualification, RE, class of business, product-specific training), and CPD of 6, 12 or 18 hours in the 1 June–31 May cycle.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t8-qc3-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Explain the fit and proper requirements that apply to a Representative.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in BN 194 of 2017; Notice 86 of 2018 to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply BN 194 of 2017; Notice 86 of 2018, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t8-qc3-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Explain the fit and proper requirements that apply to a Representative.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Trap: 6 hours is only the single-subclass CPD base."
            },
            {
              "letter": "C",
              "text": "Follow BN 194 of 2017; Notice 86 of 2018: Fit and proper covers honesty and integrity, competence (qualification, RE, class of business, product-specific training), and CPD of 6, 12 or 18 hours in the 1 June–31 May cycle."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "Fit and proper covers honesty and integrity, competence (qualification, RE, class of business, product-specific training), and CPD of 6, 12 or 18 hours in the 1 June–31 May cycle. Statutory anchor: BN 194 of 2017; Notice 86 of 2018.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t8-qc3-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Explain the fit and proper requirements that apply to a Representative.",
          "options": [
            {
              "letter": "A",
              "text": "Fit and proper covers honesty and integrity, competence (qualification, RE, class of business, product-specific training), and CPD of 6, 12 or 18 hours in the 1 June–31 May cycle."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is BN 194 of 2017; Notice 86 of 2018."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t8-qc3-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. Fit and proper covers honesty and integrity, competence (qualification, RE, class of business, product-specific training), and CPD of 6, 12 or 18 hours in the 1 June–31 May cycle. ii. A client waiver cancels the duty. iii. Trap: 6 hours is only the single-subclass CPD base. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: BN 194 of 2017; Notice 86 of 2018.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task8(QC4)",
    "order": 124,
    "title": "Task 8 QC4 — Distinguish between advice and intermediary services in terms of the FAIS Act.",
    "qcDescription": "Distinguish between advice and intermediary services in terms of the FAIS Act.",
    "statutoryRefs": [
      "FAIS Act s1",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act s1",
    "plainLanguageRule": "Advice is a recommendation, guidance or proposal of a financial nature. An intermediary service is an act that results in a client entering into, maintaining or dealing in a financial product.",
    "clockStarts": "Apply the duty at the time the financial service is rendered, not after a complaint arises.",
    "scenario": "Trap: handing over a factual brochure is not advice; recommending the product is.",
    "moonstoneTrap": "Trap: handing over a factual brochure is not advice; recommending the product is.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act s1.",
      "Advice is a recommendation, guidance or proposal of a financial nature. An intermediary service is an act that results in a client entering into, maintaining or dealing in a financial product.",
      "Moonstone trap: Trap: handing over a factual brochure is not advice; recommending the product is."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t8-qc4-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Distinguish between advice and intermediary services in terms of the FAIS Act.",
          "options": [
            {
              "letter": "A",
              "text": "Advice is a recommendation, guidance or proposal of a financial nature. An intermediary service is an act that results in a client entering into, maintaining or dealing in a financial product."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act s1. Advice is a recommendation, guidance or proposal of a financial nature. An intermediary service is an act that results in a client entering into, maintaining or dealing in a financial product.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t8-qc4-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Distinguish between advice and intermediary services in terms of the FAIS Act.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act s1 to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act s1, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t8-qc4-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Distinguish between advice and intermediary services in terms of the FAIS Act.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Trap: handing over a factual brochure is not advice; recommending the product is."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act s1: Advice is a recommendation, guidance or proposal of a financial nature. An intermediary service is an act that results in a client entering into, maintaining or dealing in a financial product."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "Advice is a recommendation, guidance or proposal of a financial nature. An intermediary service is an act that results in a client entering into, maintaining or dealing in a financial product. Statutory anchor: FAIS Act s1.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t8-qc4-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Distinguish between advice and intermediary services in terms of the FAIS Act.",
          "options": [
            {
              "letter": "A",
              "text": "Advice is a recommendation, guidance or proposal of a financial nature. An intermediary service is an act that results in a client entering into, maintaining or dealing in a financial product."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act s1."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t8-qc4-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. Advice is a recommendation, guidance or proposal of a financial nature. An intermediary service is an act that results in a client entering into, maintaining or dealing in a financial product. ii. A client waiver cancels the duty. iii. Trap: handing over a factual brochure is not advice; recommending the product is. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act s1.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task8(QC5)",
    "order": 125,
    "title": "Task 8 QC5 — Describe the purpose and requirements of the register of Representatives.",
    "qcDescription": "Describe the purpose and requirements of the register of Representatives.",
    "statutoryRefs": [
      "FAIS Act s13(3)–(5)",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act s13(3)–(5)",
    "plainLanguageRule": "The FSP must keep a register of representatives, the services they may render, and the categories. The Authority must be able to rely on it.",
    "clockStarts": "Apply the duty at the time the financial service is rendered, not after a complaint arises.",
    "scenario": "Trap: a representative not on the register may not render services.",
    "moonstoneTrap": "Trap: a representative not on the register may not render services.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act s13(3)–(5).",
      "The FSP must keep a register of representatives, the services they may render, and the categories. The Authority must be able to rely on it.",
      "Moonstone trap: Trap: a representative not on the register may not render services."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t8-qc5-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Describe the purpose and requirements of the register of Representatives.",
          "options": [
            {
              "letter": "A",
              "text": "The FSP must keep a register of representatives, the services they may render, and the categories. The Authority must be able to rely on it."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act s13(3)–(5). The FSP must keep a register of representatives, the services they may render, and the categories. The Authority must be able to rely on it.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t8-qc5-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Describe the purpose and requirements of the register of Representatives.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act s13(3)–(5) to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act s13(3)–(5), not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t8-qc5-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Describe the purpose and requirements of the register of Representatives.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Trap: a representative not on the register may not render services."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act s13(3)–(5): The FSP must keep a register of representatives, the services they may render, and the categories. The Authority must be able to rely on it."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "The FSP must keep a register of representatives, the services they may render, and the categories. The Authority must be able to rely on it. Statutory anchor: FAIS Act s13(3)–(5).",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t8-qc5-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Describe the purpose and requirements of the register of Representatives.",
          "options": [
            {
              "letter": "A",
              "text": "The FSP must keep a register of representatives, the services they may render, and the categories. The Authority must be able to rely on it."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act s13(3)–(5)."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t8-qc5-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. The FSP must keep a register of representatives, the services they may render, and the categories. The Authority must be able to rely on it. ii. A client waiver cancels the duty. iii. Trap: a representative not on the register may not render services. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act s13(3)–(5).",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task8(QC6)",
    "order": 126,
    "title": "Task 8 QC6 — Explain when a Representative should be under supervision.",
    "qcDescription": "Explain when a Representative should be under supervision.",
    "statutoryRefs": [
      "FSCA FAIS Notice 86 of 2018; BN 194 s12",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FSCA FAIS Notice 86 of 2018; BN 194 s12",
    "plainLanguageRule": "Supervision applies when the representative does not yet meet competence requirements. Clocks: class of business 12 months, RE5 24 months, qualification 6 years. Honesty and integrity cannot be gained under supervision.",
    "clockStarts": "Notice 86 clocks run from DOFA: class of business 12 months, RE5 24 months, qualification 6 years. Debarment form: 5 days. Debarment grounds: 15 days. Former-representative window: 6 months.",
    "scenario": "Trap: supervision is not available to cure a dishonesty finding.",
    "moonstoneTrap": "Trap: supervision is not available to cure a dishonesty finding.",
    "coreConcepts": [
      "Statutory anchor: FSCA FAIS Notice 86 of 2018; BN 194 s12.",
      "Supervision applies when the representative does not yet meet competence requirements. Clocks: class of business 12 months, RE5 24 months, qualification 6 years. Honesty and integrity cannot be gained under supervision.",
      "Moonstone trap: Trap: supervision is not available to cure a dishonesty finding."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t8-qc6-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Explain when a Representative should be under supervision.",
          "options": [
            {
              "letter": "A",
              "text": "Supervision applies when the representative does not yet meet competence requirements. Clocks: class of business 12 months, RE5 24 months, qualification 6 years. Honesty and integrity cannot be gained under supervision."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FSCA FAIS Notice 86 of 2018; BN 194 s12. Supervision applies when the representative does not yet meet competence requirements. Clocks: class of business 12 months, RE5 24 months, qualification 6 years. Honesty and integrity cannot be gained under supervision.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t8-qc6-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Explain when a Representative should be under supervision.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FSCA FAIS Notice 86 of 2018; BN 194 s12 to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FSCA FAIS Notice 86 of 2018; BN 194 s12, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t8-qc6-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Explain when a Representative should be under supervision.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Trap: supervision is not available to cure a dishonesty finding."
            },
            {
              "letter": "C",
              "text": "Follow FSCA FAIS Notice 86 of 2018; BN 194 s12: Supervision applies when the representative does not yet meet competence requirements. Clocks: class of business 12 months, RE5 24 months, qualification 6 years. Honesty and integrity cannot be gained under supervision."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "Supervision applies when the representative does not yet meet competence requirements. Clocks: class of business 12 months, RE5 24 months, qualification 6 years. Honesty and integrity cannot be gained under supervision. Statutory anchor: FSCA FAIS Notice 86 of 2018; BN 194 s12.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t8-qc6-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Explain when a Representative should be under supervision.",
          "options": [
            {
              "letter": "A",
              "text": "Supervision applies when the representative does not yet meet competence requirements. Clocks: class of business 12 months, RE5 24 months, qualification 6 years. Honesty and integrity cannot be gained under supervision."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FSCA FAIS Notice 86 of 2018; BN 194 s12."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t8-qc6-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. Supervision applies when the representative does not yet meet competence requirements. Clocks: class of business 12 months, RE5 24 months, qualification 6 years. Honesty and integrity cannot be gained under supervision. ii. A client waiver cancels the duty. iii. Trap: supervision is not available to cure a dishonesty finding. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FSCA FAIS Notice 86 of 2018; BN 194 s12.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task8(QC7)",
    "order": 127,
    "title": "Task 8 QC7 — Explain the disclosure requirements for a Representative under supervision.",
    "qcDescription": "Explain the disclosure requirements for a Representative under supervision.",
    "statutoryRefs": [
      "Notice 86; FAIS Act s13(1)(b); GCOC s5",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "Notice 86; FAIS Act s13(1)(b); GCOC s5",
    "plainLanguageRule": "The representative must disclose that services are rendered under supervision, at the earliest reasonable opportunity.",
    "clockStarts": "Notice 86 clocks run from DOFA: class of business 12 months, RE5 24 months, qualification 6 years. Debarment form: 5 days. Debarment grounds: 15 days. Former-representative window: 6 months.",
    "scenario": "Scenario: a supervised representative omits the supervision disclosure on the first client call.",
    "moonstoneTrap": "Scenario: a supervised representative omits the supervision disclosure on the first client call.",
    "coreConcepts": [
      "Statutory anchor: Notice 86; FAIS Act s13(1)(b); GCOC s5.",
      "The representative must disclose that services are rendered under supervision, at the earliest reasonable opportunity.",
      "Moonstone trap: Scenario: a supervised representative omits the supervision disclosure on the first client call."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t8-qc7-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Explain the disclosure requirements for a Representative under supervision.",
          "options": [
            {
              "letter": "A",
              "text": "The representative must disclose that services are rendered under supervision, at the earliest reasonable opportunity."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "Notice 86; FAIS Act s13(1)(b); GCOC s5. The representative must disclose that services are rendered under supervision, at the earliest reasonable opportunity.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t8-qc7-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Explain the disclosure requirements for a Representative under supervision.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in Notice 86; FAIS Act s13(1)(b); GCOC s5 to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply Notice 86; FAIS Act s13(1)(b); GCOC s5, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t8-qc7-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Explain the disclosure requirements for a Representative under supervision.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Scenario: a supervised representative omits the supervision disclosure on the first client call."
            },
            {
              "letter": "C",
              "text": "Follow Notice 86; FAIS Act s13(1)(b); GCOC s5: The representative must disclose that services are rendered under supervision, at the earliest reasonable opportunity."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "The representative must disclose that services are rendered under supervision, at the earliest reasonable opportunity. Statutory anchor: Notice 86; FAIS Act s13(1)(b); GCOC s5.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t8-qc7-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Explain the disclosure requirements for a Representative under supervision.",
          "options": [
            {
              "letter": "A",
              "text": "The representative must disclose that services are rendered under supervision, at the earliest reasonable opportunity."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is Notice 86; FAIS Act s13(1)(b); GCOC s5."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t8-qc7-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. The representative must disclose that services are rendered under supervision, at the earliest reasonable opportunity. ii. A client waiver cancels the duty. iii. Scenario: a supervised representative omits the supervision disclosure on the first client call. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: Notice 86; FAIS Act s13(1)(b); GCOC s5.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task8(QC8)",
    "order": 128,
    "title": "Task 8 QC8 — Describe the implications if a Representative no longer meets the Fit and Proper requirements.",
    "qcDescription": "Describe the implications if a Representative no longer meets the Fit and Proper requirements.",
    "statutoryRefs": [
      "FAIS Act s14; BN 194 ss 23 and 52",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act s14; BN 194 ss 23 and 52",
    "plainLanguageRule": "The representative may no longer render services. The FSP must act, which can include supervision where competence is the gap, or debarment where fit and proper cannot be restored.",
    "clockStarts": "Notice 86 clocks run from DOFA: class of business 12 months, RE5 24 months, qualification 6 years. Debarment form: 5 days. Debarment grounds: 15 days. Former-representative window: 6 months.",
    "scenario": "Trap: missing CPD is a competence failure, not a paperwork issue.",
    "moonstoneTrap": "Trap: missing CPD is a competence failure, not a paperwork issue.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act s14; BN 194 ss 23 and 52.",
      "The representative may no longer render services. The FSP must act, which can include supervision where competence is the gap, or debarment where fit and proper cannot be restored.",
      "Moonstone trap: Trap: missing CPD is a competence failure, not a paperwork issue."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t8-qc8-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Describe the implications if a Representative no longer meets the Fit and Proper requirements.",
          "options": [
            {
              "letter": "A",
              "text": "The representative may no longer render services. The FSP must act, which can include supervision where competence is the gap, or debarment where fit and proper cannot be restored."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act s14; BN 194 ss 23 and 52. The representative may no longer render services. The FSP must act, which can include supervision where competence is the gap, or debarment where fit and proper cannot be restored.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t8-qc8-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Describe the implications if a Representative no longer meets the Fit and Proper requirements.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act s14; BN 194 ss 23 and 52 to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act s14; BN 194 ss 23 and 52, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t8-qc8-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Describe the implications if a Representative no longer meets the Fit and Proper requirements.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Trap: missing CPD is a competence failure, not a paperwork issue."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act s14; BN 194 ss 23 and 52: The representative may no longer render services. The FSP must act, which can include supervision where competence is the gap, or debarment where fit and proper cannot be restored."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "The representative may no longer render services. The FSP must act, which can include supervision where competence is the gap, or debarment where fit and proper cannot be restored. Statutory anchor: FAIS Act s14; BN 194 ss 23 and 52.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t8-qc8-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Describe the implications if a Representative no longer meets the Fit and Proper requirements.",
          "options": [
            {
              "letter": "A",
              "text": "The representative may no longer render services. The FSP must act, which can include supervision where competence is the gap, or debarment where fit and proper cannot be restored."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act s14; BN 194 ss 23 and 52."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t8-qc8-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. The representative may no longer render services. The FSP must act, which can include supervision where competence is the gap, or debarment where fit and proper cannot be restored. ii. A client waiver cancels the duty. iii. Trap: missing CPD is a competence failure, not a paperwork issue. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act s14; BN 194 ss 23 and 52.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task8(QC9)",
    "order": 129,
    "title": "Task 8 QC9 — Define the purpose of debarment.",
    "qcDescription": "Define the purpose of debarment.",
    "statutoryRefs": [
      "FAIS Act s14; FSR Act s153",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act s14; FSR Act s153",
    "plainLanguageRule": "Debarment protects the public by preventing a person who is not fit and proper from rendering financial services.",
    "clockStarts": "Notice 86 clocks run from DOFA: class of business 12 months, RE5 24 months, qualification 6 years. Debarment form: 5 days. Debarment grounds: 15 days. Former-representative window: 6 months.",
    "scenario": "Trap: debarment is not a salary-dispute or performance tool.",
    "moonstoneTrap": "Trap: debarment is not a salary-dispute or performance tool.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act s14; FSR Act s153.",
      "Debarment protects the public by preventing a person who is not fit and proper from rendering financial services.",
      "Moonstone trap: Trap: debarment is not a salary-dispute or performance tool."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t8-qc9-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Define the purpose of debarment.",
          "options": [
            {
              "letter": "A",
              "text": "Debarment protects the public by preventing a person who is not fit and proper from rendering financial services."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act s14; FSR Act s153. Debarment protects the public by preventing a person who is not fit and proper from rendering financial services.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t8-qc9-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Define the purpose of debarment.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act s14; FSR Act s153 to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act s14; FSR Act s153, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t8-qc9-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Define the purpose of debarment.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Trap: debarment is not a salary-dispute or performance tool."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act s14; FSR Act s153: Debarment protects the public by preventing a person who is not fit and proper from rendering financial services."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "Debarment protects the public by preventing a person who is not fit and proper from rendering financial services. Statutory anchor: FAIS Act s14; FSR Act s153.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t8-qc9-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Define the purpose of debarment.",
          "options": [
            {
              "letter": "A",
              "text": "Debarment protects the public by preventing a person who is not fit and proper from rendering financial services."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act s14; FSR Act s153."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t8-qc9-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. Debarment protects the public by preventing a person who is not fit and proper from rendering financial services. ii. A client waiver cancels the duty. iii. Trap: debarment is not a salary-dispute or performance tool. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act s14; FSR Act s153.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task8(QC10)",
    "order": 130,
    "title": "Task 8 QC10 — Describe when debarment should be considered.",
    "qcDescription": "Describe when debarment should be considered.",
    "statutoryRefs": [
      "FAIS Act ss 13(2) and 14",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act ss 13(2) and 14",
    "plainLanguageRule": "Debarment should be considered when the representative materially contravenes the Act or no longer meets fit and proper requirements.",
    "clockStarts": "Notice 86 clocks run from DOFA: class of business 12 months, RE5 24 months, qualification 6 years. Debarment form: 5 days. Debarment grounds: 15 days. Former-representative window: 6 months.",
    "scenario": "Scenario: proven fraud on a client file.",
    "moonstoneTrap": "Scenario: proven fraud on a client file.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act ss 13(2) and 14.",
      "Debarment should be considered when the representative materially contravenes the Act or no longer meets fit and proper requirements.",
      "Moonstone trap: Scenario: proven fraud on a client file."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t8-qc10-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Describe when debarment should be considered.",
          "options": [
            {
              "letter": "A",
              "text": "Debarment should be considered when the representative materially contravenes the Act or no longer meets fit and proper requirements."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act ss 13(2) and 14. Debarment should be considered when the representative materially contravenes the Act or no longer meets fit and proper requirements.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t8-qc10-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Describe when debarment should be considered.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act ss 13(2) and 14 to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act ss 13(2) and 14, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t8-qc10-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Describe when debarment should be considered.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Scenario: proven fraud on a client file."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act ss 13(2) and 14: Debarment should be considered when the representative materially contravenes the Act or no longer meets fit and proper requirements."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "Debarment should be considered when the representative materially contravenes the Act or no longer meets fit and proper requirements. Statutory anchor: FAIS Act ss 13(2) and 14.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t8-qc10-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Describe when debarment should be considered.",
          "options": [
            {
              "letter": "A",
              "text": "Debarment should be considered when the representative materially contravenes the Act or no longer meets fit and proper requirements."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act ss 13(2) and 14."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t8-qc10-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. Debarment should be considered when the representative materially contravenes the Act or no longer meets fit and proper requirements. ii. A client waiver cancels the duty. iii. Scenario: proven fraud on a client file. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act ss 13(2) and 14.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task8(QC11)",
    "order": 131,
    "title": "Task 8 QC11 — Explain the debarment process that should be followed in the event of a possible contravention of the FAIS Act.",
    "qcDescription": "Explain the debarment process that should be followed in the event of a possible contravention of the FAIS Act.",
    "statutoryRefs": [
      "FAIS Act s14(3)(a), s14(4) and s14(5); Notice 17 of 2018",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act s14(3)(a), s14(4) and s14(5); Notice 17 of 2018",
    "plainLanguageRule": "Section 14(3)(a) requires adequate notice, a reasonable opportunity to respond, and consideration of submissions. After debarment the form goes to the FSCA within 5 days and detailed grounds within 15 days. A former representative may be debarred if the process starts within 6 months of leaving.",
    "clockStarts": "Notice 86 clocks run from DOFA: class of business 12 months, RE5 24 months, qualification 6 years. Debarment form: 5 days. Debarment grounds: 15 days. Former-representative window: 6 months.",
    "scenario": "Trap: notifying the FSCA is not a substitute for the three pre-debarment steps.",
    "moonstoneTrap": "Trap: notifying the FSCA is not a substitute for the three pre-debarment steps.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act s14(3)(a), s14(4) and s14(5); Notice 17 of 2018.",
      "Section 14(3)(a) requires adequate notice, a reasonable opportunity to respond, and consideration of submissions. After debarment the form goes to the FSCA within 5 days and detailed grounds within 15 days. A former representative may be debarred if the process starts within 6 months of leaving.",
      "Moonstone trap: Trap: notifying the FSCA is not a substitute for the three pre-debarment steps."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t8-qc11-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Explain the debarment process that should be followed in the event of a possible contravention of the FAIS Act.",
          "options": [
            {
              "letter": "A",
              "text": "Section 14(3)(a) requires adequate notice, a reasonable opportunity to respond, and consideration of submissions. After debarment the form goes to the FSCA within 5 days and detailed grounds within 15 days. A former representative may be debarred if the process starts within 6 months of leaving."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act s14(3)(a), s14(4) and s14(5); Notice 17 of 2018. Section 14(3)(a) requires adequate notice, a reasonable opportunity to respond, and consideration of submissions. After debarment the form goes to the FSCA within 5 days and detailed grounds within 15 days. A former representative may be debarred if the process starts within 6 months of leaving.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t8-qc11-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Explain the debarment process that should be followed in the event of a possible contravention of the FAIS Act.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act s14(3)(a), s14(4) and s14(5); Notice 17 of 2018 to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act s14(3)(a), s14(4) and s14(5); Notice 17 of 2018, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t8-qc11-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Explain the debarment process that should be followed in the event of a possible contravention of the FAIS Act.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Trap: notifying the FSCA is not a substitute for the three pre-debarment steps."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act s14(3)(a), s14(4) and s14(5); Notice 17 of 2018: Section 14(3)(a) requires adequate notice, a reasonable opportunity to respond, and consideration of submissions. After debarment the form goes to the FSCA within 5 days and detailed grounds within 15 days. A former representative may be debarred if the process starts within 6 months of leaving."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "Section 14(3)(a) requires adequate notice, a reasonable opportunity to respond, and consideration of submissions. After debarment the form goes to the FSCA within 5 days and detailed grounds within 15 days. A former representative may be debarred if the process starts within 6 months of leaving. Statutory anchor: FAIS Act s14(3)(a), s14(4) and s14(5); Notice 17 of 2018.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t8-qc11-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Explain the debarment process that should be followed in the event of a possible contravention of the FAIS Act.",
          "options": [
            {
              "letter": "A",
              "text": "Section 14(3)(a) requires adequate notice, a reasonable opportunity to respond, and consideration of submissions. After debarment the form goes to the FSCA within 5 days and detailed grounds within 15 days. A former representative may be debarred if the process starts within 6 months of leaving."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act s14(3)(a), s14(4) and s14(5); Notice 17 of 2018."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t8-qc11-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. Section 14(3)(a) requires adequate notice, a reasonable opportunity to respond, and consideration of submissions. After debarment the form goes to the FSCA within 5 days and detailed grounds within 15 days. A former representative may be debarred if the process starts within 6 months of leaving. ii. A client waiver cancels the duty. iii. Trap: notifying the FSCA is not a substitute for the three pre-debarment steps. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act s14(3)(a), s14(4) and s14(5); Notice 17 of 2018.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  },
  {
    "id": "RE5-Task8(QC12)",
    "order": 132,
    "title": "Task 8 QC12 — Explain what recourse a debarred Representative may have.",
    "qcDescription": "Explain what recourse a debarred Representative may have.",
    "statutoryRefs": [
      "FAIS Act s39; FSR Act ss 230 and 231; BN 82 of 2003",
      "Moonstone RE5 preparation guide, January 2026, Appendix A"
    ],
    "youtubeId": null,
    "statutoryAnchor": "FAIS Act s39; FSR Act ss 230 and 231; BN 82 of 2003",
    "plainLanguageRule": "The debarred person may apply to the Financial Services Tribunal for reconsideration. An application under section 230 does not suspend the debarment unless the Tribunal grants a stay under section 231. Reappointment after an honesty debarment is subject to BN 82 waiting periods.",
    "clockStarts": "Notice 86 clocks run from DOFA: class of business 12 months, RE5 24 months, qualification 6 years. Debarment form: 5 days. Debarment grounds: 15 days. Former-representative window: 6 months.",
    "scenario": "Trap: lodging a Tribunal application does not automatically lift the debarment.",
    "moonstoneTrap": "Trap: lodging a Tribunal application does not automatically lift the debarment.",
    "coreConcepts": [
      "Statutory anchor: FAIS Act s39; FSR Act ss 230 and 231; BN 82 of 2003.",
      "The debarred person may apply to the Financial Services Tribunal for reconsideration. An application under section 230 does not suspend the debarment unless the Tribunal grants a stay under section 231. Reappointment after an honesty debarment is subject to BN 82 waiting periods.",
      "Moonstone trap: Trap: lodging a Tribunal application does not automatically lift the debarment."
    ],
    "quiz": {
      "questions": [
        {
          "id": "re5-t8-qc12-q1",
          "level": 1,
          "format": "Knowledge",
          "prompt": "Which statement correctly describes this qualifying criterion: Explain what recourse a debarred Representative may have.",
          "options": [
            {
              "letter": "A",
              "text": "The debarred person may apply to the Financial Services Tribunal for reconsideration. An application under section 230 does not suspend the debarment unless the Tribunal grants a stay under section 231. Reappointment after an honesty debarment is subject to BN 82 waiting periods."
            },
            {
              "letter": "B",
              "text": "The representative may ignore the rule if the client signs a waiver."
            },
            {
              "letter": "C",
              "text": "Only the Key Individual is bound; the representative has no duty."
            },
            {
              "letter": "D",
              "text": "The rule applies only after a complaint has been lodged."
            }
          ],
          "correct": "A",
          "justification": "FAIS Act s39; FSR Act ss 230 and 231; BN 82 of 2003. The debarred person may apply to the Financial Services Tribunal for reconsideration. An application under section 230 does not suspend the debarment unless the Tribunal grants a stay under section 231. Reappointment after an honesty debarment is subject to BN 82 waiting periods.",
          "distractorAnalysis": {
            "B": "A client waiver cannot displace a FAIS or FICA duty.",
            "C": "Representatives are personally bound by the duties that apply to the services they render.",
            "D": "The duty applies when the service is rendered, not only after a complaint."
          }
        },
        {
          "id": "re5-t8-qc12-q2",
          "level": 2,
          "format": "Comprehension",
          "prompt": "In plain language, what must a representative be able to do for: Explain what recourse a debarred Representative may have.",
          "options": [
            {
              "letter": "A",
              "text": "Memorise marketing slogans without applying the statute."
            },
            {
              "letter": "B",
              "text": "Apply the rule in FAIS Act s39; FSR Act ss 230 and 231; BN 82 of 2003 to the representative's own conduct."
            },
            {
              "letter": "C",
              "text": "Delegate the entire duty to the product supplier."
            },
            {
              "letter": "D",
              "text": "Wait for the FSCA to approve each client conversation."
            }
          ],
          "correct": "B",
          "justification": "The qualifying criterion requires the representative to apply FAIS Act s39; FSR Act ss 230 and 231; BN 82 of 2003, not merely recognise a slogan.",
          "distractorAnalysis": {
            "A": "The exam tests application of the legislation, not slogans.",
            "C": "A product supplier does not take over the representative's FAIS duties.",
            "D": "The FSCA does not pre-approve ordinary client conversations."
          }
        },
        {
          "id": "re5-t8-qc12-q3",
          "level": 3,
          "format": "Scenario",
          "prompt": "A South African representative is dealing with a retail client. Which action best satisfies: Explain what recourse a debarred Representative may have.",
          "options": [
            {
              "letter": "A",
              "text": "Proceed because the client is in a hurry and will complain later if needed."
            },
            {
              "letter": "B",
              "text": "Trap: lodging a Tribunal application does not automatically lift the debarment."
            },
            {
              "letter": "C",
              "text": "Follow FAIS Act s39; FSR Act ss 230 and 231; BN 82 of 2003: The debarred person may apply to the Financial Services Tribunal for reconsideration. An application under section 230 does not suspend the debarment unless the Tribunal grants a stay under section 231. Reappointment after an honesty debarment is subject to BN 82 waiting periods."
            },
            {
              "letter": "D",
              "text": "Ask the client to sign that no advice was given, then recommend the product anyway."
            }
          ],
          "correct": "C",
          "justification": "The debarred person may apply to the Financial Services Tribunal for reconsideration. An application under section 230 does not suspend the debarment unless the Tribunal grants a stay under section 231. Reappointment after an honesty debarment is subject to BN 82 waiting periods. Statutory anchor: FAIS Act s39; FSR Act ss 230 and 231; BN 82 of 2003.",
          "distractorAnalysis": {
            "A": "Urgency does not suspend the statutory duty.",
            "B": "That option describes the trap the criterion is designed to catch.",
            "D": "A disclaimer cannot convert advice into a non-regulated conversation."
          }
        },
        {
          "id": "re5-t8-qc12-q4",
          "level": 3,
          "format": "Negative",
          "prompt": "Which statement is NOT correct for: Explain what recourse a debarred Representative may have.",
          "options": [
            {
              "letter": "A",
              "text": "The debarred person may apply to the Financial Services Tribunal for reconsideration. An application under section 230 does not suspend the debarment unless the Tribunal grants a stay under section 231. Reappointment after an honesty debarment is subject to BN 82 waiting periods."
            },
            {
              "letter": "B",
              "text": "The statutory anchor is FAIS Act s39; FSR Act ss 230 and 231; BN 82 of 2003."
            },
            {
              "letter": "C",
              "text": "The representative may disregard the duty if commission would otherwise be lost."
            },
            {
              "letter": "D",
              "text": "The duty is tested as part of the RE5 qualifying criteria."
            }
          ],
          "correct": "C",
          "justification": "Commission pressure never authorises a breach of the FAIS framework.",
          "distractorAnalysis": {
            "A": "This is the correct rule, so it is not the false statement.",
            "B": "The statutory anchor is correctly identified.",
            "D": "This qualifying criterion is part of the RE5 syllabus."
          }
        },
        {
          "id": "re5-t8-qc12-q5",
          "level": 4,
          "format": "Analysis",
          "prompt": "Consider: i. The debarred person may apply to the Financial Services Tribunal for reconsideration. An application under section 230 does not suspend the debarment unless the Tribunal grants a stay under section 231. Reappointment after an honesty debarment is subject to BN 82 waiting periods. ii. A client waiver cancels the duty. iii. Trap: lodging a Tribunal application does not automatically lift the debarment. iv. The representative remains responsible for the service rendered. Which combination is correct?",
          "options": [
            {
              "letter": "A",
              "text": "i and iv only"
            },
            {
              "letter": "B",
              "text": "i, ii and iv only"
            },
            {
              "letter": "C",
              "text": "ii and iii only"
            },
            {
              "letter": "D",
              "text": "i, ii, iii and iv"
            }
          ],
          "correct": "A",
          "justification": "Statements i and iv are correct. A waiver does not cancel the duty, and the trap statement describes non-compliant conduct. Anchor: FAIS Act s39; FSR Act ss 230 and 231; BN 82 of 2003.",
          "distractorAnalysis": {
            "B": "Statement ii is false: a waiver cannot cancel the duty.",
            "C": "Statements ii and iii describe non-compliant positions.",
            "D": "Statements ii and iii are not correct."
          }
        }
      ]
    }
  }
];
