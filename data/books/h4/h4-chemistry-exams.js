export default {
 "subject": "chemistry",
 "grade": "h4",
 "blueprint": {
  "reviewStatus": "draft",
  "source": {
   "kind": "sample",
   "ref": "نصف السنة 2024-2025، ورقة كاملة",
   "page": 1
  },
  "rule": "ستة أسئلة يجاب عن خمسة",
  "sections": [
   {
    "name": "س1",
    "marks": 20
   },
   {
    "name": "س2",
    "marks": 20
   },
   {
    "name": "س3",
    "marks": 20
   },
   {
    "name": "س4",
    "marks": 20
   },
   {
    "name": "س5",
    "marks": 20
   },
   {
    "name": "س6",
    "marks": 20
   }
  ]
 },
 "tests": [
  {
   "id": "t-k1-1",
   "topicId": "k1-1",
   "title": "نظرية دالتون وقانونا حفظ الكتلة والتراكيب الثابتة",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k1-1-q1",
     "no": 1,
     "marks": 8,
     "topicId": "k1-1",
     "level": "exam",
     "skill": "أجب",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أجب:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2024-2025، س3/أ",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "عدد فرضيات النظرية الذرية لدالتون.",
         "answer": "المادة ذرات غير قابلة للتجزئة؛ لا تفنى ولا تخلق؛ ذرات العنصر متشابهة؛ تتحد بنسب عددية بسيطة.",
         "why": "الكتاب ص6",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2023-2024، س2/ب",
        "page": 8
       },
       "choose": 1,
       "parts": [
        {
         "label": "عدد فرضيات النظرية الذرية لدالتون.",
         "answer": "ذرات صغيرة؛ لا تفنى ولا تخلق؛ متشابهة في العنصر الواحد؛ تتحد بنسب بسيطة.",
         "why": "الكتاب ص6",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "k1-1-q2",
     "no": 2,
     "marks": 4,
     "topicId": "k1-1",
     "level": "exam",
     "skill": "تعاريف",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "تعاريف الفصل",
        "page": 7
       },
       "choose": 1,
       "parts": [
        {
         "label": "قانون حفظ الكتلة",
         "answer": "كتلة المادة لا تفنى ولا تخلق أثناء التفاعل.",
         "why": "الكتاب ص7",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "تعاريف الفصل",
        "page": 8
       },
       "choose": 1,
       "parts": [
        {
         "label": "قانون التراكيب الثابتة",
         "answer": "عينات المركب الواحد لها النسب نفسها من العناصر.",
         "why": "الكتاب ص8",
         "marks": 4
        }
       ]
      }
     ]
    },
    {
     "id": "k1-1-q3",
     "no": 3,
     "marks": 8,
     "topicId": "k1-1",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "بيّن توافق النتائج:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س3",
        "page": 29
       },
       "choose": 1,
       "parts": [
        {
         "label": "عينتان NaCl: (4.65 g Na، 7.16 g Cl) و (7.45 g Na، 11.5 g Cl).",
         "answer": "1.54 و 1.54، تتوافق مع التراكيب الثابتة.",
         "why": "الكتاب ص29",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "بيّن توافق النتائج:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س5",
        "page": 29
       },
       "choose": 1,
       "parts": [
        {
         "label": "عينتان CCl₄: (32.4 g C، 373 g Cl) و (12.3 g C، 112 g Cl).",
         "answer": "11.5 و 9.1، لا تتوافق بحسب أرقام السؤال.",
         "why": "الكتاب ص29",
         "marks": 8
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k1-1-q1": "أ",
      "k1-1-q2": "أ",
      "k1-1-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k1-1-q1": "ب",
      "k1-1-q2": "ب",
      "k1-1-q3": "ب"
     }
    }
   ],
   "pages": [
    6,
    9
   ]
  },
  {
   "id": "t-k1-2",
   "topicId": "k1-2",
   "title": "قانون غي لوساك وفرضية أفوكادرو",
   "totalMarks": 16,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k1-2-q1",
     "no": 1,
     "marks": 8,
     "topicId": "k1-2",
     "level": "exam",
     "skill": "أجب",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أجب:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2024-2025، س5/أ",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "على ماذا ينص قانون غي لوساك للحجوم الغازية المتفاعلة؟ وضّح.",
         "answer": "حجوم الغازات تتناسب تناسباً عددياً بسيطاً في الظروف نفسها، مثل H₂:Cl₂:HCl = 1:1:2.",
         "why": "الكتاب ص10",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "غي لوساك",
        "page": 10
       },
       "choose": 1,
       "parts": [
        {
         "label": "وضّح القانون بمثال تكوين الماء.",
         "answer": "2H₂ + O₂ → 2H₂O بنسبة 2:1:2.",
         "why": "الكتاب ص10",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "k1-2-q2",
     "no": 2,
     "marks": 4,
     "topicId": "k1-2",
     "level": "exam",
     "skill": "تعاريف",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عرّف:",
       "source": {
        "kind": "sample",
        "ref": "نهاية السنة 2023-2024، س3/أ-2",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "فرضية أفوكادرو",
         "answer": "الحجوم المتساوية من الغازات في الظروف نفسها تحوي أعداداً متساوية من الجزيئات.",
         "why": "الكتاب ص11",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "تعاريف الفصل",
        "page": 11
       },
       "choose": 1,
       "parts": [
        {
         "label": "الجزيء",
         "answer": "أصغر جزء من المادة يوجد مستقلاً.",
         "why": "الكتاب ص11",
         "marks": 4
        }
       ]
      }
     ]
    },
    {
     "id": "k1-2-q3",
     "no": 3,
     "marks": 4,
     "topicId": "k1-2",
     "level": "exam",
     "skill": "فراغ",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "غي لوساك",
        "page": 10
       },
       "choose": 2,
       "parts": [
        {
         "label": "نسبة H₂:Cl₂:HCl",
         "answer": "...... = 1:1:2",
         "why": "الكتاب ص10",
         "marks": 2
        },
        {
         "label": "نسبة H₂:O₂:H₂O(g)",
         "answer": "...... = 2:1:2",
         "why": "الكتاب ص10",
         "marks": 2
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "أفوكادرو",
        "page": 11
       },
       "choose": 2,
       "parts": [
        {
         "label": "جزيء العنصر الغازي قد يكون ...... الذرة.",
         "answer": "ثنائي",
         "why": "الكتاب ص11",
         "marks": 2
        },
        {
         "label": "جزيء HCl فيه ...... من كل عنصر.",
         "answer": "ذرة واحدة",
         "why": "الكتاب ص11",
         "marks": 2
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k1-2-q1": "أ",
      "k1-2-q2": "أ",
      "k1-2-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k1-2-q1": "ب",
      "k1-2-q2": "ب",
      "k1-2-q3": "ب"
     }
    }
   ],
   "pages": [
    10,
    11
   ]
  },
  {
   "id": "t-k1-3",
   "topicId": "k1-3",
   "title": "التكافؤ والكتلة الذرية والكتلة المكافئة",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k1-3-q1",
     "no": 1,
     "marks": 9,
     "topicId": "k1-3",
     "level": "exam",
     "skill": "تعاريف",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عرّف:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2024-2025، س1/أ-4 ونهاية 2023-2024، س3/أ-4 (والباقي من أسئلة الفصل)",
        "page": 1
       },
       "choose": 3,
       "parts": [
        {
         "label": "الكتلة المكافئة",
         "answer": "كتلة العنصر التي تتحد مع 8 أجزاء من الأوكسجين أو تزيحها.",
         "why": "الكتاب ص14",
         "marks": 3
        },
        {
         "label": "التكافؤ",
         "answer": "عدد إلكترونات الغلاف الخارجي التي تفقد أو تكتسب أو يشارك بها.",
         "why": "الكتاب ص12",
         "marks": 3
        },
        {
         "label": "وحدة الكتلة الذرية",
         "answer": "1/12 من كتلة ذرة كاربون 12.",
         "why": "الكتاب ص13",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2023-2024، س1/أ-3 (والباقي من أسئلة الفصل)",
        "page": 8
       },
       "choose": 3,
       "parts": [
        {
         "label": "التكافؤ",
         "answer": "القدرة الاتحادية بدلالة إلكترونات الغلاف الخارجي.",
         "why": "الكتاب ص12",
         "marks": 3
        },
        {
         "label": "الكتلة الذرية",
         "answer": "كتلة ذرة العنصر نسبة إلى وحدة الكتلة الذرية.",
         "why": "الكتاب ص13",
         "marks": 3
        },
        {
         "label": "الكتلة المطلقة",
         "answer": "كتلة ذرة واحدة = الكتلة الغرامية ÷ عدد أفوكادرو.",
         "why": "الكتاب ص14",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "k1-3-q2",
     "no": 2,
     "marks": 11,
     "topicId": "k1-3",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س7",
        "page": 29
       },
       "choose": 1,
       "parts": [
        {
         "label": "1.55 g فضة كونت 2.05 g كلوريد الفضة (Eq للكلور 35.5). ما Eq للفضة؟",
         "answer": "1.55×35.5/0.5 ≈ 110",
         "why": "الكتاب ص29",
         "marks": 11
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "تمرين 1-2",
        "page": 15
       },
       "choose": 1,
       "parts": [
        {
         "label": "اختزال 1.64 g CuO أعطى 1.31 g Cu (Eq للأوكسجين 8). ما Eq للنحاس؟",
         "answer": "1.31×8/0.33 ≈ 31.8",
         "why": "الكتاب ص15",
         "marks": 11
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k1-3-q1": "أ",
      "k1-3-q2": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k1-3-q1": "ب",
      "k1-3-q2": "ب"
     }
    }
   ],
   "pages": [
    12,
    16
   ]
  },
  {
   "id": "t-k1-4",
   "topicId": "k1-4",
   "title": "كثافة الغاز والمول والكتلة المولية",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k1-4-q1",
     "no": 1,
     "marks": 10,
     "topicId": "k1-4",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "احسب الكتلة المولية:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2023-2024، س1/ب",
        "page": 8
       },
       "choose": 2,
       "parts": [
        {
         "label": "C₁₀H₆O₃ (C=12, H=1, O=16).",
         "answer": "174 g/mol",
         "why": "الكتاب ص20",
         "marks": 5
        },
        {
         "label": "Na₃PO₄ (Na=23, P=31).",
         "answer": "164 g/mol",
         "why": "الكتاب ص30",
         "marks": 5
        }
       ]
      },
      {
       "key": "ب",
       "text": "احسب الكتلة المولية:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س14",
        "page": 30
       },
       "choose": 2,
       "parts": [
        {
         "label": "NaClO₃.",
         "answer": "106.5 g/mol",
         "why": "الكتاب ص30",
         "marks": 5
        },
        {
         "label": "(NH₄)₃PO₄.",
         "answer": "149 g/mol",
         "why": "الكتاب ص30",
         "marks": 5
        }
       ]
      }
     ]
    },
    {
     "id": "k1-4-q2",
     "no": 2,
     "marks": 4,
     "topicId": "k1-4",
     "level": "exam",
     "skill": "تعاريف",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "تعاريف",
        "page": 17
       },
       "choose": 1,
       "parts": [
        {
         "label": "المول",
         "answer": "كمية فيها جسيمات بعدد ما في 12 g من ¹²C.",
         "why": "الكتاب ص17",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "تعاريف",
        "page": 16
       },
       "choose": 1,
       "parts": [
        {
         "label": "STP",
         "answer": "درجة 0°C وضغط 1 atm.",
         "why": "الكتاب ص16",
         "marks": 4
        }
       ]
      }
     ]
    },
    {
     "id": "k1-4-q3",
     "no": 3,
     "marks": 6,
     "topicId": "k1-4",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "مثال الكتاب",
        "page": 21
       },
       "choose": 1,
       "parts": [
        {
         "label": "احسب جزيئات 170 g من H₂S.",
         "answer": "5 mol، 3.01×10²⁴ جزيء",
         "why": "الكتاب ص21",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س12",
        "page": 29
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما عدد مولات وذرات 5 g فضة (Ag=108)؟",
         "answer": "0.046 mol، 2.79×10²² ذرة",
         "why": "الكتاب ص29",
         "marks": 6
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k1-4-q1": "أ",
      "k1-4-q2": "أ",
      "k1-4-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k1-4-q1": "ب",
      "k1-4-q2": "ب",
      "k1-4-q3": "ب"
     }
    }
   ],
   "pages": [
    17,
    21
   ]
  },
  {
   "id": "t-k1-5",
   "topicId": "k1-5",
   "title": "النسبة المئوية للعناصر وماء التبلور",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k1-5-q1",
     "no": 1,
     "marks": 12,
     "topicId": "k1-5",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حل:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2024-2025، س1/ب",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما النسب المئوية لعناصر H₂C₂O₄، وما نسبة ماء التبلور في H₂C₂O₄.2H₂O؟",
         "answer": "C 26.67%، H 2.22%، O 71.11%، الماء 28.57%",
         "why": "الكتاب ص23",
         "marks": 12
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "تمرين 1-7",
        "page": 23
       },
       "choose": 1,
       "parts": [
        {
         "label": "النسب المئوية لعناصر CH₃COOH.",
         "answer": "C 40%، H 6.67%، O 53.33%",
         "why": "الكتاب ص23",
         "marks": 12
        }
       ]
      }
     ]
    },
    {
     "id": "k1-5-q2",
     "no": 2,
     "marks": 8,
     "topicId": "k1-5",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "مثال الكتاب",
        "page": 23
       },
       "choose": 1,
       "parts": [
        {
         "label": "كتلة Ca في 20 g من Ca₃(PO₄)₂.",
         "answer": "7.74 g",
         "why": "الكتاب ص23",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س16",
        "page": 30
       },
       "choose": 1,
       "parts": [
        {
         "label": "% Mg وماء التميؤ في MgSO₄.7H₂O (Mg=24).",
         "answer": "Mg 9.76%، الماء 51.22%",
         "why": "الكتاب ص30",
         "marks": 8
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k1-5-q1": "أ",
      "k1-5-q2": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k1-5-q1": "ب",
      "k1-5-q2": "ب"
     }
    }
   ],
   "pages": [
    22,
    23
   ]
  },
  {
   "id": "t-k1-6",
   "topicId": "k1-6",
   "title": "الصيغة الوضعية والصيغة الجزيئية",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k1-6-q1",
     "no": 1,
     "marks": 12,
     "topicId": "k1-6",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أوجد الصيغة الوضعية:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2024-2025، س2/ب ونهاية 2023-2024، س3/ب",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "الكوليسترول: C 83.87%، H 11.99%، O 4.14%.",
         "answer": "C₂₇H₄₆O",
         "why": "الكتاب ص26",
         "marks": 12
        }
       ]
      },
      {
       "key": "ب",
       "text": "أوجد الصيغة الوضعية:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س20",
        "page": 30
       },
       "choose": 1,
       "parts": [
        {
         "label": "مسحوق: K 39.2%، O 31.9%، Cl 28.9%. ما صيغته (M=122.5)؟",
         "answer": "KClO₂ وضعية لا توافق M؛ وبأرقام KClO₃ (O 39.2%، K 31.9%) تكون M=122.5",
         "why": "الكتاب ص30",
         "marks": 12
        }
       ]
      }
     ]
    },
    {
     "id": "k1-6-q2",
     "no": 2,
     "marks": 8,
     "topicId": "k1-6",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أوجد الصيغة الجزيئية:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2023-2024، س6/أ",
        "page": 8
       },
       "choose": 1,
       "parts": [
        {
         "label": "مركب وضعيته C₂H₄O وكتلته المولية 88.",
         "answer": "C₄H₈O₂",
         "why": "الكتاب ص28",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "أوجد الصيغة الجزيئية:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س21",
        "page": 30
       },
       "choose": 1,
       "parts": [
        {
         "label": "C 52.2%، H 13.1%، الباقي O، M=46.",
         "answer": "C₂H₆O",
         "why": "الكتاب ص30",
         "marks": 8
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k1-6-q1": "أ",
      "k1-6-q2": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k1-6-q1": "ب",
      "k1-6-q2": "ب"
     }
    }
   ],
   "pages": [
    24,
    30
   ]
  },
  {
   "id": "t-k2-1",
   "topicId": "k2-1",
   "title": "الحالة الغازية: الحجم ودرجة الحرارة والضغط",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k2-1-q1",
     "no": 1,
     "marks": 6,
     "topicId": "k2-1",
     "level": "exam",
     "skill": "تعاريف",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عرّف:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2024-2025، س1/أ ونهاية 2023-2024، س1/أ-2",
        "page": 1
       },
       "choose": 2,
       "parts": [
        {
         "label": "الضغط",
         "answer": "القوة المسلطة على وحدة المساحة.",
         "why": "الكتاب ص34",
         "marks": 3
        },
        {
         "label": "الحجم",
         "answer": "الحيز الذي تشغله المادة.",
         "why": "الكتاب ص33",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف:",
       "source": {
        "kind": "sample",
        "ref": "اختبار التلفزيون التربوي 2022-2023، س11/أ",
        "page": 1
       },
       "choose": 2,
       "parts": [
        {
         "label": "الحجم",
         "answer": "مقدار الحيز الذي تشغله المادة، وحجم الغاز حجم إنائه.",
         "why": "الكتاب ص33",
         "marks": 3
        },
        {
         "label": "الضغط",
         "answer": "القوة على وحدة المساحة.",
         "why": "الكتاب ص34",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "k2-1-q2",
     "no": 2,
     "marks": 8,
     "topicId": "k2-1",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حوّل:",
       "source": {
        "kind": "sample",
        "ref": "اختبار التلفزيون التربوي، س13",
        "page": 1
       },
       "choose": 2,
       "parts": [
        {
         "label": "127°C و 1°C و −100°C إلى كلفن.",
         "answer": "400، 274، 173 K",
         "why": "الكتاب ص33",
         "marks": 4
        },
        {
         "label": "1.5 atm إلى Torr.",
         "answer": "1140 Torr",
         "why": "الكتاب ص34",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "حوّل:",
       "source": {
        "kind": "book",
        "ref": "تمارين الفصل",
        "page": 34
       },
       "choose": 2,
       "parts": [
        {
         "label": "688 Torr إلى atm.",
         "answer": "0.905 atm",
         "why": "الكتاب ص34",
         "marks": 4
        },
        {
         "label": "800 cm³ إلى L.",
         "answer": "0.8 L",
         "why": "الكتاب ص33",
         "marks": 4
        }
       ]
      }
     ]
    },
    {
     "id": "k2-1-q3",
     "no": 3,
     "marks": 6,
     "topicId": "k2-1",
     "level": "exam",
     "skill": "فراغ",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أكمل:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2023-2024، س5/أ-1",
        "page": 8
       },
       "choose": 2,
       "parts": [
        {
         "label": "يقاس الضغط الجوي بمقياس ......",
         "answer": "البارومتر",
         "why": "الكتاب ص34",
         "marks": 3
        },
        {
         "label": "وتقاس ضغوط الغازات بمقياس ......",
         "answer": "المانومتر",
         "why": "الكتاب ص34",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "sample",
        "ref": "اختبار التلفزيون التربوي، س12/أ",
        "page": 1
       },
       "choose": 2,
       "parts": [
        {
         "label": "أسفل طبقة من الغلاف الجوي تدعى ......",
         "answer": "تروبوسفير",
         "why": "الكتاب ص32",
         "marks": 3
        },
        {
         "label": "تقاس درجة الحرارة بالسيليزي و ......",
         "answer": "الكلفن",
         "why": "الكتاب ص33",
         "marks": 3
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k2-1-q1": "أ",
      "k2-1-q2": "أ",
      "k2-1-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k2-1-q1": "ب",
      "k2-1-q2": "ب",
      "k2-1-q3": "ب"
     }
    }
   ],
   "pages": [
    31,
    34
   ]
  },
  {
   "id": "t-k2-2",
   "topicId": "k2-2",
   "title": "قانون بويل",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k2-2-q1",
     "no": 1,
     "marks": 10,
     "topicId": "k2-2",
     "level": "exam",
     "skill": "أجب",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أجب:",
       "source": {
        "kind": "sample",
        "ref": "نهاية السنة 2023-2024، س6/أ",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "وضّح تجربة بويل لعلاقة الحجم والضغط وعلى ماذا ينص قانونه.",
         "answer": "أنبوب L فيه غاز محصور ويضاف الزئبق؛ بمضاعفة الضغط ينتصف الحجم. الحجم يتناسب عكسياً مع الضغط بثبوت الحرارة والكمية.",
         "why": "الكتاب ص35",
         "marks": 10
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2024-2025، س6/أ",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "وضّح تجربة بويل مع كتابة قانونه.",
         "answer": "الغاز في الساق القصيرة لأنبوب L، وكلما أضيف الزئبق قل حجمه. PV=k.",
         "why": "الكتاب ص35",
         "marks": 10
        }
       ]
      }
     ]
    },
    {
     "id": "k2-2-q2",
     "no": 2,
     "marks": 6,
     "topicId": "k2-2",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حل:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2024-2025، س6/ب",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "غاز في صفيحة معطر ضغطه 3 atm وحجمه نصف لتر. ما حجمه عند 4 atm؟",
         "answer": "0.375 L",
         "why": "الكتاب ص36",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل:",
       "source": {
        "kind": "sample",
        "ref": "اختبار التلفزيون التربوي، س14",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "غاز حجمه 1 L بضغط 1 atm تقلص إلى 0.5 L. احسب ضغطه.",
         "answer": "2 atm",
         "why": "الكتاب ص36",
         "marks": 6
        }
       ]
      }
     ]
    },
    {
     "id": "k2-2-q3",
     "no": 3,
     "marks": 4,
     "topicId": "k2-2",
     "level": "exam",
     "skill": "تعاريف",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عرّف:",
       "source": {
        "kind": "sample",
        "ref": "اختبار التلفزيون التربوي، س11/أ-2",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "قانون بويل",
         "answer": "الحجم يتناسب عكسياً مع الضغط عند ثبوت الحرارة وكمية الغاز.",
         "why": "الكتاب ص35",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "هل تعلم",
        "page": 36
       },
       "choose": 1,
       "parts": [
        {
         "label": "الزفير",
         "answer": "خروج الهواء بنقصان حجم الرئة وزيادة ضغطها.",
         "why": "الكتاب ص36",
         "marks": 4
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k2-2-q1": "أ",
      "k2-2-q2": "أ",
      "k2-2-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k2-2-q1": "ب",
      "k2-2-q2": "ب",
      "k2-2-q3": "ب"
     }
    }
   ],
   "pages": [
    35,
    36
   ]
  },
  {
   "id": "t-k2-3",
   "topicId": "k2-3",
   "title": "قانون شارل وقانون غي لوساك للضغط",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k2-3-q1",
     "no": 1,
     "marks": 6,
     "topicId": "k2-3",
     "level": "exam",
     "skill": "تعاريف",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عرّف:",
       "source": {
        "kind": "sample",
        "ref": "اختبار التلفزيون التربوي، س11/أ-3",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "قانون شارل",
         "answer": "الحجم يتناسب طردياً مع الحرارة بالكلفن بثبوت الضغط والكمية.",
         "why": "الكتاب ص37",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "تعاريف",
        "page": 39
       },
       "choose": 1,
       "parts": [
        {
         "label": "قانون غي لوساك",
         "answer": "الضغط يتناسب طردياً مع الحرارة بالكلفن بثبوت الحجم والكمية.",
         "why": "الكتاب ص39",
         "marks": 6
        }
       ]
      }
     ]
    },
    {
     "id": "k2-3-q2",
     "no": 2,
     "marks": 10,
     "topicId": "k2-3",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حل:",
       "source": {
        "kind": "sample",
        "ref": "اختبار التلفزيون التربوي، س15",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "CO₂ في بالون 1 L عند 27°C. ما حجمه عند −3°C؟",
         "answer": "0.9 L",
         "why": "الكتاب ص38",
         "marks": 10
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "مثال الكتاب",
        "page": 39
       },
       "choose": 1,
       "parts": [
        {
         "label": "علبة ضغطها 3 atm عند 17°C. ما ضغطها عند 187°C؟",
         "answer": "4.75 atm",
         "why": "الكتاب ص39",
         "marks": 10
        }
       ]
      }
     ]
    },
    {
     "id": "k2-3-q3",
     "no": 3,
     "marks": 4,
     "topicId": "k2-3",
     "level": "exam",
     "skill": "فراغ",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أكمل:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2024-2025، س2/أ-3",
        "page": 1
       },
       "choose": 2,
       "parts": [
        {
         "label": "يمكن تطبيق قانون شارل عند ......",
         "answer": "ثبوت الضغط وكمية الغاز",
         "why": "الكتاب ص37",
         "marks": 2
        },
        {
         "label": "ويطبق قانون غي لوساك للضغط عند ثبوت ......",
         "answer": "الحجم وكمية الغاز",
         "why": "الكتاب ص39",
         "marks": 2
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "العلاقات",
        "page": 38
       },
       "choose": 2,
       "parts": [
        {
         "label": "V/T",
         "answer": "...... = مقدار ثابت",
         "why": "الكتاب ص37",
         "marks": 2
        },
        {
         "label": "P/T",
         "answer": "...... = مقدار ثابت",
         "why": "الكتاب ص38",
         "marks": 2
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k2-3-q1": "أ",
      "k2-3-q2": "أ",
      "k2-3-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k2-3-q1": "ب",
      "k2-3-q2": "ب",
      "k2-3-q3": "ب"
     }
    }
   ],
   "pages": [
    37,
    39
   ]
  },
  {
   "id": "t-k2-4",
   "topicId": "k2-4",
   "title": "القانون الموحد وقانون أفوكادرو والحجم المولي",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k2-4-q1",
     "no": 1,
     "marks": 10,
     "topicId": "k2-4",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حل:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2023-2024، س4/أ",
        "page": 8
       },
       "choose": 1,
       "parts": [
        {
         "label": "فقاعة 2.1 mL من قاع بحيرة (6.4 atm، 8°C) إلى السطح (1 atm، 25°C). ما حجمها؟",
         "answer": "14.25 mL",
         "why": "الكتاب ص40",
         "marks": 10
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س2",
        "page": 61
       },
       "choose": 1,
       "parts": [
        {
         "label": "بالون 50 L عند 25°C و 1.08 atm ارتفع إلى 0.885 atm و 10°C. ما حجمه؟",
         "answer": "57.95 L",
         "why": "الكتاب ص61",
         "marks": 10
        }
       ]
      }
     ]
    },
    {
     "id": "k2-4-q2",
     "no": 2,
     "marks": 6,
     "topicId": "k2-4",
     "level": "exam",
     "skill": "تعاريف",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عرّف:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2024-2025، س1/أ-3 و 2023-2024، س1/أ-5",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "قانون أفوكادرو",
         "answer": "الحجوم المتساوية من الغازات تحوي عدداً متساوياً من المولات بثبوت الحرارة والضغط.",
         "why": "الكتاب ص41",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "تعاريف",
        "page": 42
       },
       "choose": 1,
       "parts": [
        {
         "label": "الحجم المولي",
         "answer": "حجم مول واحد من الغاز، 22.414 L عند STP.",
         "why": "الكتاب ص42",
         "marks": 6
        }
       ]
      }
     ]
    },
    {
     "id": "k2-4-q3",
     "no": 3,
     "marks": 4,
     "topicId": "k2-4",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "مثال الكتاب",
        "page": 42
       },
       "choose": 1,
       "parts": [
        {
         "label": "H₂ عند STP: 1 mol يشغل 22.4 L. ما حجم 3 mol؟",
         "answer": "67.2 L",
         "why": "الكتاب ص42",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "تمرين 2-9",
        "page": 42
       },
       "choose": 1,
       "parts": [
        {
         "label": "0.5 mol تشغل 11.2 L. كم مولاً في 16.8 L؟",
         "answer": "0.75 mol",
         "why": "الكتاب ص42",
         "marks": 4
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k2-4-q1": "أ",
      "k2-4-q2": "أ",
      "k2-4-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k2-4-q1": "ب",
      "k2-4-q2": "ب",
      "k2-4-q3": "ب"
     }
    }
   ],
   "pages": [
    40,
    41
   ]
  },
  {
   "id": "t-k2-5",
   "topicId": "k2-5",
   "title": "قانون الغاز المثالي وكثافة الغاز",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k2-5-q1",
     "no": 1,
     "marks": 8,
     "topicId": "k2-5",
     "level": "exam",
     "skill": "اشتقاق",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أجب:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2024-2025، س4/أ",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "مبتدئاً من PV",
         "answer": "k اشتق PV = nRT. = V∝1/P و V∝T و P∝T و V∝n ← V = R nT/P ← PV = nRT",
         "why": "الكتاب ص42",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "sample",
        "ref": "نهاية السنة 2023-2024، س5/ب",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "اشتق PV",
         "answer": "nRT من قوانين بويل وشارل وغي لوساك وأفوكادرو. = PV=k، V/T=k، P/T=k، V/n=k، بربطها V∝nT/P ثم PV=nRT",
         "why": "الكتاب ص42",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "k2-5-q2",
     "no": 2,
     "marks": 8,
     "topicId": "k2-5",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حل:",
       "source": {
        "kind": "sample",
        "ref": "نهاية السنة 2023-2024، س2/ب",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "غاز في وعاء 3 L عند 27°C ضغطه 5.46 atm و M=44. احسب كتلته ومولاته.",
         "answer": "m = 29.3 g، n = 0.67 mol",
         "why": "الكتاب ص46",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "مثال الكتاب",
        "page": 47
       },
       "choose": 1,
       "parts": [
        {
         "label": "0.6 g في 500 mL عند 227°C و 748 Torr. ما M؟",
         "answer": "50 g/mol",
         "why": "الكتاب ص47",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "k2-5-q3",
     "no": 3,
     "marks": 4,
     "topicId": "k2-5",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حل:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2023-2024، س2/أ",
        "page": 8
       },
       "choose": 1,
       "parts": [
        {
         "label": "احسب كثافة الهيدرازين N₂H₄ عند STP.",
         "answer": "ρ = PM/RT = 1.43 g/L",
         "why": "الكتاب ص45",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "تمرين 2-11",
        "page": 45
       },
       "choose": 1,
       "parts": [
        {
         "label": "كثافة O₂ عند 373 K و 1.5 atm.",
         "answer": "1.57 g/L",
         "why": "الكتاب ص45",
         "marks": 4
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k2-5-q1": "أ",
      "k2-5-q2": "أ",
      "k2-5-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k2-5-q1": "ب",
      "k2-5-q2": "ب",
      "k2-5-q3": "ب"
     }
    }
   ],
   "pages": [
    42,
    47
   ]
  },
  {
   "id": "t-k2-6",
   "topicId": "k2-6",
   "title": "قانون دالتون للضغوط الجزئية",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k2-6-q1",
     "no": 1,
     "marks": 4,
     "topicId": "k2-6",
     "level": "exam",
     "skill": "تعاريف",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "تعاريف",
        "page": 48
       },
       "choose": 1,
       "parts": [
        {
         "label": "قانون دالتون",
         "answer": "الضغط الكلي مجموع الضغوط الجزئية لغازات لا تتفاعل.",
         "why": "الكتاب ص48",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "تعاريف",
        "page": 49
       },
       "choose": 1,
       "parts": [
        {
         "label": "الكسر المولي",
         "answer": "مولات المكون ÷ المولات الكلية.",
         "why": "الكتاب ص49",
         "marks": 4
        }
       ]
      }
     ]
    },
    {
     "id": "k2-6-q2",
     "no": 2,
     "marks": 12,
     "topicId": "k2-6",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "مثال الكتاب",
        "page": 50
       },
       "choose": 1,
       "parts": [
        {
         "label": "خليط 4.46 Ne و 0.74 Ar و 2.15 Xe مول، الضغط 2 atm. ما الجزئية؟",
         "answer": "Ne 1.214، Ar 0.200، Xe 0.586 atm",
         "why": "الكتاب ص50",
         "marks": 12
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س7",
        "page": 61
       },
       "choose": 1,
       "parts": [
        {
         "label": "78% مول N₂ و 22% O₂ والضغط 1.12 atm. ما الكسور والضغوط؟",
         "answer": "x 0.78 و 0.22، P 0.874 و 0.246 atm",
         "why": "الكتاب ص61",
         "marks": 12
        }
       ]
      }
     ]
    },
    {
     "id": "k2-6-q3",
     "no": 3,
     "marks": 4,
     "topicId": "k2-6",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "تمرين 2-14",
        "page": 50
       },
       "choose": 1,
       "parts": [
        {
         "label": "6 mol ميثان و 4 إيثان و 2 بروبان، الكلي 6 atm. ضغط الميثان؟",
         "answer": "3 atm",
         "why": "الكتاب ص50",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "مثال الكتاب",
        "page": 53
       },
       "choose": 1,
       "parts": [
        {
         "label": "وعاءان 1 L بـ 720 Torr و 2 L بـ 540 Torr فتحا. الضغط الكلي؟",
         "answer": "600 Torr",
         "why": "الكتاب ص53",
         "marks": 4
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k2-6-q1": "أ",
      "k2-6-q2": "أ",
      "k2-6-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k2-6-q1": "ب",
      "k2-6-q2": "ب",
      "k2-6-q3": "ب"
     }
    }
   ],
   "pages": [
    48,
    53
   ]
  },
  {
   "id": "t-k2-7",
   "topicId": "k2-7",
   "title": "قانون كراهام للانتشار",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k2-7-q1",
     "no": 1,
     "marks": 12,
     "topicId": "k2-7",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حل:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2024-2025، س5/ب",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "ينتشر H₂ (2 g/mol) خلال ثقب في 5 s وغاز آخر في 20 s. احسب M للثاني.",
         "answer": "32 g/mol",
         "why": "الكتاب ص56",
         "marks": 12
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "تمرين 2-18",
        "page": 55
       },
       "choose": 1,
       "parts": [
        {
         "label": "سرعة O₂ 8 mL/s و H₂ 32 mL/s و M(O₂)=32. ما M(H₂)؟",
         "answer": "2 g/mol",
         "why": "الكتاب ص55",
         "marks": 12
        }
       ]
      }
     ]
    },
    {
     "id": "k2-7-q2",
     "no": 2,
     "marks": 4,
     "topicId": "k2-7",
     "level": "exam",
     "skill": "علل",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "علل:",
       "source": {
        "kind": "book",
        "ref": "تمرين 2-20",
        "page": 56
       },
       "choose": 1,
       "parts": [
        {
         "label": "انتشار الأمونيا أسرع من جزيئات العطور.",
         "answer": "لأن كتلتها المولية أصغر.",
         "why": "الكتاب ص56",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "علل:",
       "source": {
        "kind": "book",
        "ref": "قانون كراهام",
        "page": 54
       },
       "choose": 1,
       "parts": [
        {
         "label": "الأمونيا أسرع انتشاراً من HCl.",
         "answer": "لأن M لها 17 أصغر من 36.5.",
         "why": "الكتاب ص54",
         "marks": 4
        }
       ]
      }
     ]
    },
    {
     "id": "k2-7-q3",
     "no": 3,
     "marks": 4,
     "topicId": "k2-7",
     "level": "exam",
     "skill": "تعاريف",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "قانون كراهام",
        "page": 54
       },
       "choose": 1,
       "parts": [
        {
         "label": "قانون كراهام",
         "answer": "السرعة تتناسب عكسياً مع الجذر التربيعي للكتلة المولية.",
         "why": "الكتاب ص54",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "الانتشار",
        "page": 56
       },
       "choose": 1,
       "parts": [
        {
         "label": "زمن الانتشار",
         "answer": "الزمن الذي يستغرقه حجم معين من الغاز للنفاذ، ويتناسب عكسياً مع سرعته.",
         "why": "الكتاب ص56",
         "marks": 4
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k2-7-q1": "أ",
      "k2-7-q2": "أ",
      "k2-7-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k2-7-q1": "ب",
      "k2-7-q2": "ب",
      "k2-7-q3": "ب"
     }
    }
   ],
   "pages": [
    54,
    56
   ]
  },
  {
   "id": "t-k2-8",
   "topicId": "k2-8",
   "title": "النظرية الحركية والغازات الحقيقية وتسييلها",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k2-8-q1",
     "no": 1,
     "marks": 8,
     "topicId": "k2-8",
     "level": "exam",
     "skill": "أجب",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أجب:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2024-2025، س4/ب",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما الفرضيات التي تحيد عن السلوك الحقيقي للغازات؟",
         "answer": "أن حجم الجزيء معدوم، وأنه لا توجد قوى تجاذب.",
         "why": "الكتاب ص57",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "النظرية الحركية",
        "page": 57
       },
       "choose": 1,
       "parts": [
        {
         "label": "عدد فرضيات النظرية الحركية.",
         "answer": "جزيئات صغيرة الحجم، حركة عشوائية، لا تجاذب، الضغط من التصادم، السرعة تتناسب مع T.",
         "why": "الكتاب ص57",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "k2-8-q2",
     "no": 2,
     "marks": 8,
     "topicId": "k2-8",
     "level": "exam",
     "skill": "تعاريف",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عرّف اثنين:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2024-2025، س1/أ-1 و 2023-2024، س1/أ",
        "page": 1
       },
       "choose": 2,
       "parts": [
        {
         "label": "الغاز المثالي",
         "answer": "الغاز الذي يطيع قوانين الغازات تحت كل الظروف.",
         "why": "الكتاب ص57",
         "marks": 4
        },
        {
         "label": "درجة الحرارة الحرجة",
         "answer": "لا يسال غاز فوقها مهما زاد الضغط.",
         "why": "الكتاب ص58",
         "marks": 4
        },
        {
         "label": "درجة غليان السائل",
         "answer": "يتساوى عندها ضغط بخاره مع الضغط الجوي.",
         "why": "الكتاب ص60",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف اثنين:",
       "source": {
        "kind": "book",
        "ref": "تعاريف",
        "page": 59
       },
       "choose": 2,
       "parts": [
        {
         "label": "الضغط البخاري",
         "answer": "ضغط البخار المتوازن مع السائل بدرجة معينة.",
         "why": "الكتاب ص59",
         "marks": 4
        },
        {
         "label": "الضغط الحرج",
         "answer": "ضغط الإسالة عند الدرجة الحرجة.",
         "why": "الكتاب ص58",
         "marks": 4
        },
        {
         "label": "درجة الغليان",
         "answer": "ضغط البخار يساوي الضغط الجوي.",
         "why": "الكتاب ص60",
         "marks": 4
        }
       ]
      }
     ]
    },
    {
     "id": "k2-8-q3",
     "no": 3,
     "marks": 4,
     "topicId": "k2-8",
     "level": "exam",
     "skill": "فراغ",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أكمل:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2024-2025، س2/أ-2",
        "page": 1
       },
       "choose": 2,
       "parts": [
        {
         "label": "درجة الغليان يتساوى عندها ......",
         "answer": "ضغط بخار السائل",
         "why": "الكتاب ص60",
         "marks": 2
        },
        {
         "label": "مع ......",
         "answer": "الضغط الجوي",
         "why": "الكتاب ص60",
         "marks": 2
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2023-2024، س5/أ",
        "page": 8
       },
       "choose": 2,
       "parts": [
        {
         "label": "الضغط اللازم عند الدرجة الحرجة لتحويل الغاز سائلاً هو ......",
         "answer": "الضغط الحرج",
         "why": "الكتاب ص58",
         "marks": 2
        },
        {
         "label": "الغازات التي تحيد عن المثالية تسمى ......",
         "answer": "الحقيقية",
         "why": "الكتاب ص57",
         "marks": 2
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k2-8-q1": "أ",
      "k2-8-q2": "أ",
      "k2-8-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k2-8-q1": "ب",
      "k2-8-q2": "ب",
      "k2-8-q3": "ب"
     }
    }
   ],
   "pages": [
    57,
    63
   ]
  },
  {
   "id": "t-k3-1",
   "topicId": "k3-1",
   "title": "المعادلة الكيميائية ومعلوماتها",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k3-1-q1",
     "no": 1,
     "marks": 9,
     "topicId": "k3-1",
     "level": "exam",
     "skill": "فراغ",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أكمل:",
       "source": {
        "kind": "sample",
        "ref": "نهاية السنة 2023-2024، س1/أ",
        "page": 1
       },
       "choose": 3,
       "parts": [
        {
         "label": "المعادلة الكيميائية هي ......",
         "answer": "طريق مختصر للتعبير عن تفاعل بالرموز والصيغ",
         "why": "الكتاب ص65",
         "marks": 3
        },
        {
         "label": "يدل الرمز g على أن المادة بشكل ......",
         "answer": "غاز",
         "why": "الكتاب ص65",
         "marks": 3
        },
        {
         "label": "يدل الرمز aq على أنها ......",
         "answer": "محلول مائي",
         "why": "الكتاب ص65",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2023-2024، س5/أ و 2024-2025، س2/أ-4",
        "page": 8
       },
       "choose": 3,
       "parts": [
        {
         "label": "يدل الرمز s على أن المادة ......",
         "answer": "صلبة",
         "why": "الكتاب ص65",
         "marks": 3
        },
        {
         "label": "يدل الرمز aq على أنها ......",
         "answer": "محلول مائي",
         "why": "الكتاب ص65",
         "marks": 3
        },
        {
         "label": "طريق التعبير المختصر عن التفاعل هي ......",
         "answer": "المعادلة الكيميائية",
         "why": "الكتاب ص65",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "k3-1-q2",
     "no": 2,
     "marks": 5,
     "topicId": "k3-1",
     "level": "exam",
     "skill": "تعاريف",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عرّف:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2024-2025، س1/أ-5",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "المعادلة الكيميائية",
         "answer": "طريق مختصر للتعبير عن تفاعل كيميائي بدلالة الرموز والصيغ.",
         "why": "الكتاب ص65",
         "marks": 5
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "هل تعلم",
        "page": 66
       },
       "choose": 1,
       "parts": [
        {
         "label": "العامل المساعد",
         "answer": "مادة يشار إليها فوق السهم تساعد التفاعل.",
         "why": "الكتاب ص65",
         "marks": 5
        }
       ]
      }
     ]
    },
    {
     "id": "k3-1-q3",
     "no": 3,
     "marks": 6,
     "topicId": "k3-1",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "تمرين 3-1",
        "page": 68
       },
       "choose": 1,
       "parts": [
        {
         "label": "كتلة 1.75 mol ماء.",
         "answer": "31.5 g",
         "why": "الكتاب ص68",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "تمرين 3-2",
        "page": 69
       },
       "choose": 1,
       "parts": [
        {
         "label": "حجم 2.75 mol H₂S عند STP.",
         "answer": "61.6 L",
         "why": "الكتاب ص69",
         "marks": 6
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k3-1-q1": "أ",
      "k3-1-q2": "أ",
      "k3-1-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k3-1-q1": "ب",
      "k3-1-q2": "ب",
      "k3-1-q3": "ب"
     }
    }
   ],
   "pages": [
    64,
    69
   ]
  },
  {
   "id": "t-k3-2",
   "topicId": "k3-2",
   "title": "حساب المولات والكتل من المعادلة",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k3-2-q1",
     "no": 1,
     "marks": 10,
     "topicId": "k3-2",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حل:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2024-2025، س3/ب",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "كم مول Na₂O من 4.8 mol Na حسب 4Na + O₂ → 2Na₂O؟",
         "answer": "2.4 mol",
         "why": "الكتاب ص71",
         "marks": 10
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2023-2024، س3/أ",
        "page": 8
       },
       "choose": 1,
       "parts": [
        {
         "label": "2Na + Cl₂ → 2NaCl: كم مول NaCl من 3.4 mol Cl₂؟",
         "answer": "6.8 mol",
         "why": "الكتاب ص71",
         "marks": 10
        }
       ]
      }
     ]
    },
    {
     "id": "k3-2-q2",
     "no": 2,
     "marks": 10,
     "topicId": "k3-2",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "مثال الكتاب",
        "page": 73
       },
       "choose": 1,
       "parts": [
        {
         "label": "2C₈H₁₈+25O₂→16CO₂+18H₂O: غرامات CO₂ من 500 g أوكتان.",
         "answer": "≈1545 g",
         "why": "الكتاب ص73",
         "marks": 10
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "مثال الكتاب",
        "page": 74
       },
       "choose": 1,
       "parts": [
        {
         "label": "4NO₂+O₂+2H₂O→4HNO₃: كتلة HNO₃ من 1500 g NO₂.",
         "answer": "≈2054 g",
         "why": "الكتاب ص74",
         "marks": 10
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k3-2-q1": "أ",
      "k3-2-q2": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k3-2-q1": "ب",
      "k3-2-q2": "ب"
     }
    }
   ],
   "pages": [
    70,
    75
   ]
  },
  {
   "id": "t-k3-3",
   "topicId": "k3-3",
   "title": "المادة المتفاعلة المحددة للناتج",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k3-3-q1",
     "no": 1,
     "marks": 12,
     "topicId": "k3-3",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حل:",
       "source": {
        "kind": "sample",
        "ref": "نهاية السنة 2023-2024، س4/ب",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "Ti + 2Cl₂ → TiCl₄: مزج 1.8 mol Ti و 3.2 mol Cl₂. ما المحدد؟",
         "answer": "Cl₂ لأنه يعطي 1.6 mol فقط",
         "why": "الكتاب ص77",
         "marks": 12
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "مثال الكتاب",
        "page": 78
       },
       "choose": 1,
       "parts": [
        {
         "label": "2Na+Cl₂→2NaCl: 11.2 Na و 3.2 Cl₂. المحدد والناتج؟",
         "answer": "Cl₂، 6.4 mol NaCl",
         "why": "الكتاب ص78",
         "marks": 12
        }
       ]
      }
     ]
    },
    {
     "id": "k3-3-q2",
     "no": 2,
     "marks": 4,
     "topicId": "k3-3",
     "level": "exam",
     "skill": "تعاريف",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "تعاريف",
        "page": 76
       },
       "choose": 1,
       "parts": [
        {
         "label": "المادة المحددة للناتج",
         "answer": "تتفاعل بالكامل وتحدد كمية الناتج.",
         "why": "الكتاب ص76",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "خطوات التعيين",
        "page": 76
       },
       "choose": 1,
       "parts": [
        {
         "label": "المادة بكمية كبيرة",
         "answer": "التي لا تتفاعل بالكامل ويبقى منها.",
         "why": "الكتاب ص76",
         "marks": 4
        }
       ]
      }
     ]
    },
    {
     "id": "k3-3-q3",
     "no": 3,
     "marks": 4,
     "topicId": "k3-3",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س1",
        "page": 85
       },
       "choose": 1,
       "parts": [
        {
         "label": "2Cu+S→Cu₂S: 1.26 Cu و 0.8 S. المحدد والمتبقي؟",
         "answer": "Cu، يبقى 0.17 mol S",
         "why": "الكتاب ص85",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "تمرين 3-7",
        "page": 77
       },
       "choose": 1,
       "parts": [
        {
         "label": "3Mg+N₂: 6 mol Mg و 4 mol N₂. ما النتيجة؟",
         "answer": "2 mol Mg₃N₂ و 2 mol N₂ غير متفاعل",
         "why": "الكتاب ص77",
         "marks": 4
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k3-3-q1": "أ",
      "k3-3-q2": "أ",
      "k3-3-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k3-3-q1": "ب",
      "k3-3-q2": "ب",
      "k3-3-q3": "ب"
     }
    }
   ],
   "pages": [
    76,
    78
   ]
  },
  {
   "id": "t-k3-4",
   "topicId": "k3-4",
   "title": "حساب حجوم الغازات من المعادلة",
   "totalMarks": 24,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k3-4-q1",
     "no": 1,
     "marks": 10,
     "topicId": "k3-4",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "مثال الكتاب",
        "page": 81
       },
       "choose": 1,
       "parts": [
        {
         "label": "O₂ من تسخين 3.5 mol KNO₃ عند STP.",
         "answer": "39.2 L",
         "why": "الكتاب ص81",
         "marks": 10
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "مثال الكتاب",
        "page": 80
       },
       "choose": 1,
       "parts": [
        {
         "label": "NO₂ الناتج من 34 L O₂ مع NO كافٍ.",
         "answer": "68 L",
         "why": "الكتاب ص80",
         "marks": 10
        }
       ]
      }
     ]
    },
    {
     "id": "k3-4-q2",
     "no": 2,
     "marks": 10,
     "topicId": "k3-4",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "مثال الكتاب",
        "page": 82
       },
       "choose": 1,
       "parts": [
        {
         "label": "0.4 mol KClO₃ تفكك. حجم O₂ عند 27°C و 760 Torr؟",
         "answer": "14.76 L",
         "why": "الكتاب ص82",
         "marks": 10
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س7",
        "page": 85
       },
       "choose": 1,
       "parts": [
        {
         "label": "CO+2H₂→CH₃OH: 60 L CO مع 80 L H₂. حجم الناتج والمتبقي؟",
         "answer": "40 L كحول ويبقى 20 L CO",
         "why": "الكتاب ص85",
         "marks": 10
        }
       ]
      }
     ]
    },
    {
     "id": "k3-4-q3",
     "no": 3,
     "marks": 4,
     "topicId": "k3-4",
     "level": "exam",
     "skill": "تعاريف",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "الخطوات",
        "page": 79
       },
       "choose": 1,
       "parts": [
        {
         "label": "كيف تجد المولات من حجم غاز عند STP؟",
         "answer": "n = V/22.4",
         "why": "الكتاب ص79",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "الخطوات",
        "page": 79
       },
       "choose": 1,
       "parts": [
        {
         "label": "كيف تجد المولات من ظروف غير قياسية؟",
         "answer": "n = PV/RT",
         "why": "الكتاب ص79",
         "marks": 4
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k3-4-q1": "أ",
      "k3-4-q2": "أ",
      "k3-4-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k3-4-q1": "ب",
      "k3-4-q2": "ب",
      "k3-4-q3": "ب"
     }
    }
   ],
   "pages": [
    79,
    82
   ]
  },
  {
   "id": "t-k3-5",
   "topicId": "k3-5",
   "title": "النسبة المئوية للناتج",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k3-5-q1",
     "no": 1,
     "marks": 8,
     "topicId": "k3-5",
     "level": "exam",
     "skill": "علل",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "علل:",
       "source": {
        "kind": "book",
        "ref": "أسباب النقص",
        "page": 83
       },
       "choose": 1,
       "parts": [
        {
         "label": "الناتج الفعلي أقل من النظري.",
         "answer": "عدم اكتمال التفاعل، تفاعلات جانبية، فقدان المادة، عدم دقة القياس.",
         "why": "الكتاب ص83",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "علل:",
       "source": {
        "kind": "book",
        "ref": "أسباب النقص",
        "page": 83
       },
       "choose": 1,
       "parts": [
        {
         "label": "أثر استعمال مواد غير نقية في الناتج.",
         "answer": "تحصل تفاعلات جانبية تنتج مواد غير مرغوبة فيقل الناتج.",
         "why": "الكتاب ص83",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "k3-5-q2",
     "no": 2,
     "marks": 12,
     "topicId": "k3-5",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "مثال الكتاب",
        "page": 84
       },
       "choose": 1,
       "parts": [
        {
         "label": "تسخين 24.8 g CaCO₃ أعطى 13.1 g CaO. ما النسبة المئوية؟",
         "answer": "≈93.6%",
         "why": "الكتاب ص84",
         "marks": 12
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "مثال الكتاب",
        "page": 83
       },
       "choose": 1,
       "parts": [
        {
         "label": "2Al+3Cl₂→2AlCl₃: من 1.5 mol Al نتج 139 g. النسبة؟",
         "answer": "69.4%",
         "why": "الكتاب ص83",
         "marks": 12
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k3-5-q1": "أ",
      "k3-5-q2": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k3-5-q1": "ب",
      "k3-5-q2": "ب"
     }
    }
   ],
   "pages": [
    83,
    86
   ]
  },
  {
   "id": "t-k4-1",
   "topicId": "k4-1",
   "title": "المركبات العضوية وذرة الكاربون",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k4-1-q1",
     "no": 1,
     "marks": 8,
     "topicId": "k4-1",
     "level": "exam",
     "skill": "علل",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "علل:",
       "source": {
        "kind": "sample",
        "ref": "نهاية السنة 2023-2024، س2/أ-2",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "لا تستطيع ذرة الكاربون فقدان أو اكتساب الإلكترونات لإشباع غلافها.",
         "answer": "لأنها لا تميل لتكوين أيونات رباعية، إذ يتطلب ذلك طاقة كبيرة.",
         "why": "الكتاب ص89",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "علل:",
       "source": {
        "kind": "book",
        "ref": "الترتيب الإلكتروني",
        "page": 88
       },
       "choose": 1,
       "parts": [
        {
         "label": "يكوّن الكاربون عدداً هائلاً من المركبات.",
         "answer": "لتكوينه أربع أواصر تساهمية وسلاسل متنوعة.",
         "why": "الكتاب ص89",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "k4-1-q2",
     "no": 2,
     "marks": 8,
     "topicId": "k4-1",
     "level": "exam",
     "skill": "أجب",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س1",
        "page": 116
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما أهم صفات المركبات العضوية؟",
         "answer": "الكاربون أساسها، تساهمية، تحترق، بطيئة التفاعل، تذوب بالمذيبات العضوية، فيها جناس.",
         "why": "الكتاب ص88",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "أنواع السلاسل",
        "page": 89
       },
       "choose": 1,
       "parts": [
        {
         "label": "عدد أنواع السلاسل الكاربونية.",
         "answer": "مستمرة، متفرعة، حلقية، بآصرة مزدوجة، بآصرة ثلاثية.",
         "why": "الكتاب ص89",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "k4-1-q3",
     "no": 3,
     "marks": 4,
     "topicId": "k4-1",
     "level": "exam",
     "skill": "تعاريف",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "تعاريف",
        "page": 89
       },
       "choose": 1,
       "parts": [
        {
         "label": "الانشطار المتجانس",
         "answer": "يحتفظ كل جزء بإلكترون.",
         "why": "الكتاب ص89",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "تعاريف",
        "page": 89
       },
       "choose": 1,
       "parts": [
        {
         "label": "الانشطار غير المتجانس",
         "answer": "يحتفظ أحد الجزأين بزوج الإلكترونات.",
         "why": "الكتاب ص89",
         "marks": 4
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k4-1-q1": "أ",
      "k4-1-q2": "أ",
      "k4-1-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k4-1-q1": "ب",
      "k4-1-q2": "ب",
      "k4-1-q3": "ب"
     }
    }
   ],
   "pages": [
    87,
    89
   ]
  },
  {
   "id": "t-k4-2",
   "topicId": "k4-2",
   "title": "الصيغة التركيبية وتصنيف الهيدروكاربونات",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k4-2-q1",
     "no": 1,
     "marks": 8,
     "topicId": "k4-2",
     "level": "exam",
     "skill": "فراغ",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أكمل:",
       "source": {
        "kind": "sample",
        "ref": "نهاية السنة 2023-2024، س1/أ-3 و4",
        "page": 1
       },
       "choose": 2,
       "parts": [
        {
         "label": "الصيغة البنائية للإيثيلين هي ......",
         "answer": "CH₂=CH₂",
         "why": "الكتاب ص91",
         "marks": 4
        },
        {
         "label": "القانون العام للألكينات هو ......",
         "answer": "CnH2n",
         "why": "الكتاب ص91",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س11",
        "page": 116
       },
       "choose": 2,
       "parts": [
        {
         "label": "القانون العام للألكانات ......",
         "answer": "CnH2n+2",
         "why": "الكتاب ص90",
         "marks": 4
        },
        {
         "label": "وللألكاينات ......",
         "answer": "CnH2n−2",
         "why": "الكتاب ص91",
         "marks": 4
        }
       ]
      }
     ]
    },
    {
     "id": "k4-2-q2",
     "no": 2,
     "marks": 8,
     "topicId": "k4-2",
     "level": "exam",
     "skill": "تعاريف",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عرّف:",
       "source": {
        "kind": "sample",
        "ref": "نهاية السنة 2023-2024، س3/أ-3",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "الهيدروكاربونات",
         "answer": "مركبات من الكاربون والهيدروجين فقط، مشبعة أو غير مشبعة، مفتوحة أو حلقية.",
         "why": "الكتاب ص90",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "تعاريف",
        "page": 90
       },
       "choose": 1,
       "parts": [
        {
         "label": "الصيغة التركيبية",
         "answer": "تبين ترتيب الذرات وارتباطها.",
         "why": "الكتاب ص90",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "k4-2-q3",
     "no": 3,
     "marks": 4,
     "topicId": "k4-2",
     "level": "exam",
     "skill": "أجب",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س12",
        "page": 116
       },
       "choose": 1,
       "parts": [
        {
         "label": "لماذا نضطر أحياناً إلى كتابة الصيغة التركيبية؟",
         "answer": "لأن مركبات مختلفة قد تشترك بالصيغة الجزيئية.",
         "why": "الكتاب ص90",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س2",
        "page": 116
       },
       "choose": 1,
       "parts": [
        {
         "label": "كيف تصنف الهيدروكاربونات؟",
         "answer": "بحسب السلسلة (مفتوحة أو مغلقة) والإشباع.",
         "why": "الكتاب ص90",
         "marks": 4
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k4-2-q1": "أ",
      "k4-2-q2": "أ",
      "k4-2-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k4-2-q1": "ب",
      "k4-2-q2": "ب",
      "k4-2-q3": "ب"
     }
    }
   ],
   "pages": [
    90,
    91
   ]
  },
  {
   "id": "t-k4-3",
   "topicId": "k4-3",
   "title": "الألكانات ومجاميع الألكيل وأصناف الكاربون",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k4-3-q1",
     "no": 1,
     "marks": 6,
     "topicId": "k4-3",
     "level": "exam",
     "skill": "علل",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "علل:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س12",
        "page": 116
       },
       "choose": 1,
       "parts": [
        {
         "label": "لا توجد ذرة هيدروجين رابعية.",
         "answer": "لأن الكاربون الرابعي ليس له آصرة متبقية للهيدروجين.",
         "why": "الكتاب ص93",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "علل:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س12",
        "page": 116
       },
       "choose": 1,
       "parts": [
        {
         "label": "لا توجد ذرة كاربون خامسية.",
         "answer": "لأن تكافؤ الكاربون أربعة.",
         "why": "الكتاب ص93",
         "marks": 6
        }
       ]
      }
     ]
    },
    {
     "id": "k4-3-q2",
     "no": 2,
     "marks": 6,
     "topicId": "k4-3",
     "level": "exam",
     "skill": "تعاريف",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "تعاريف",
        "page": 92
       },
       "choose": 1,
       "parts": [
        {
         "label": "المتسلسلة المتشاكلة",
         "answer": "أفراد متشابهة يختلف كل منها عن سابقه بـ CH₂.",
         "why": "الكتاب ص92",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "تعاريف",
        "page": 94
       },
       "choose": 1,
       "parts": [
        {
         "label": "الألكيل",
         "answer": "ألكان منزوع منه ذرة H.",
         "why": "الكتاب ص94",
         "marks": 6
        }
       ]
      }
     ]
    },
    {
     "id": "k4-3-q3",
     "no": 3,
     "marks": 8,
     "topicId": "k4-3",
     "level": "exam",
     "skill": "أجب",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "تمرين 4-2",
        "page": 95
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما صيغة الألكان ذي 10 ذرات كاربون؟ وما اسمه؟",
         "answer": "C₁₀H₂₂، ديكان",
         "why": "الكتاب ص92",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "مثال الكتاب",
        "page": 95
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما صيغة ألكان من 4 ذرات كاربون؟ وما اسمه؟",
         "answer": "C₄H₁₀، بيوتان",
         "why": "الكتاب ص95",
         "marks": 8
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k4-3-q1": "أ",
      "k4-3-q2": "أ",
      "k4-3-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k4-3-q1": "ب",
      "k4-3-q2": "ب",
      "k4-3-q3": "ب"
     }
    }
   ],
   "pages": [
    92,
    95
   ]
  },
  {
   "id": "t-k4-4",
   "topicId": "k4-4",
   "title": "تسمية الألكانات والجناس",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k4-4-q1",
     "no": 1,
     "marks": 8,
     "topicId": "k4-4",
     "level": "exam",
     "skill": "أجب",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "اكتب متجانسات C₅H₁₂ وسمها:",
       "source": {
        "kind": "sample",
        "ref": "نهاية السنة 2023-2024، س1/ب",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "متجانسات C₅H₁₂.",
         "answer": "CH₃CH₂CH₂CH₂CH₃ ن-بنتان؛ CH₃CH(CH₃)CH₂CH₃ 2-مثيل بيوتان؛ C(CH₃)₄ 2،2-ثنائي مثيل بروبان",
         "why": "الكتاب ص97",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "اكتب متجانسات C₅H₁₂ وسمها:",
       "source": {
        "kind": "book",
        "ref": "تمرين 4-5",
        "page": 97
       },
       "choose": 1,
       "parts": [
        {
         "label": "متجانسات C₆H₁₄.",
         "answer": "هكسان، 2-مثيل بنتان، 3-مثيل بنتان، 2،2- و 2،3-ثنائي مثيل بيوتان",
         "why": "الكتاب ص97",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "k4-4-q2",
     "no": 2,
     "marks": 9,
     "topicId": "k4-4",
     "level": "exam",
     "skill": "صيغ",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "اكتب الصيغ التركيبية لثلاث مما يأتي:",
       "source": {
        "kind": "sample",
        "ref": "نهاية السنة 2023-2024، س4/أ",
        "page": 1
       },
       "choose": 3,
       "parts": [
        {
         "label": "2،2،3-ثلاثي مثيل بنتان",
         "answer": "CH₃−C(CH₃)₂−CH(CH₃)−CH₂−CH₃",
         "why": "الكتاب ص96",
         "marks": 3
        },
        {
         "label": "3-مثيل هبتان",
         "answer": "CH₃CH₂CH(CH₃)CH₂CH₂CH₂CH₃",
         "why": "الكتاب ص96",
         "marks": 3
        },
        {
         "label": "ن-بيوتان",
         "answer": "CH₃CH₂CH₂CH₃",
         "why": "الكتاب ص97",
         "marks": 3
        },
        {
         "label": "2-كلورو-3-مثيل بنتان",
         "answer": "CH₃−CHCl−CH(CH₃)−CH₂CH₃",
         "why": "الكتاب ص96",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "اكتب الصيغ التركيبية لثلاث مما يأتي:",
       "source": {
        "kind": "book",
        "ref": "تمرين 4-4",
        "page": 96
       },
       "choose": 3,
       "parts": [
        {
         "label": "2-كلورو-2-مثيل بيوتان",
         "answer": "CH₃−CCl(CH₃)−CH₂CH₃",
         "why": "الكتاب ص96",
         "marks": 3
        },
        {
         "label": "2،3-ثنائي مثيل بنتان",
         "answer": "CH₃−CH(CH₃)−CH(CH₃)−CH₂CH₃",
         "why": "الكتاب ص96",
         "marks": 3
        },
        {
         "label": "2،2-ثنائي مثيل بروبان",
         "answer": "C(CH₃)₄",
         "why": "الكتاب ص96",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "k4-4-q3",
     "no": 3,
     "marks": 3,
     "topicId": "k4-4",
     "level": "exam",
     "skill": "تعاريف",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عرّف:",
       "source": {
        "kind": "sample",
        "ref": "نهاية السنة 2023-2024، س3/أ-1",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "الجناس",
         "answer": "مركبات لها الصيغة الجزيئية نفسها وتختلف بالتركيبية والخواص.",
         "why": "الكتاب ص97",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س5",
        "page": 116
       },
       "choose": 1,
       "parts": [
        {
         "label": "الصيغة التركيبية",
         "answer": "تبين كيفية ارتباط الذرات.",
         "why": "الكتاب ص90",
         "marks": 3
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k4-4-q1": "أ",
      "k4-4-q2": "أ",
      "k4-4-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k4-4-q1": "ب",
      "k4-4-q2": "ب",
      "k4-4-q3": "ب"
     }
    }
   ],
   "pages": [
    95,
    97
   ]
  },
  {
   "id": "t-k4-5",
   "topicId": "k4-5",
   "title": "خواص الألكانات وتحضيرها",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k4-5-q1",
     "no": 1,
     "marks": 8,
     "topicId": "k4-5",
     "level": "exam",
     "skill": "معادلات",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أجب:",
       "source": {
        "kind": "sample",
        "ref": "نهاية السنة 2023-2024، س5/أ",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "منطلقاً من CH₄+Cl₂ بضوء الشمس اكتب معادلات التعويض.",
         "answer": "CH₃Cl+HCl؛ ثم CH₂Cl₂+HCl؛ ثم CHCl₃+HCl؛ ثم CCl₄+HCl",
         "why": "الكتاب ص100",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "الخواص الكيميائية",
        "page": 99
       },
       "choose": 1,
       "parts": [
        {
         "label": "اكتب معادلة احتراق الميثان.",
         "answer": "CH₄+2O₂ → CO₂+2H₂O+طاقة",
         "why": "الكتاب ص99",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "k4-5-q2",
     "no": 2,
     "marks": 8,
     "topicId": "k4-5",
     "level": "exam",
     "skill": "علل",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "علل اثنين:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س12",
        "page": 116
       },
       "choose": 2,
       "parts": [
        {
         "label": "درجة غليان الألكان تزداد بزيادة الكتلة المولية.",
         "answer": "لازدياد قوى فاندرفالز.",
         "why": "الكتاب ص98",
         "marks": 4
        },
        {
         "label": "الألكانات لا تذوب في الماء.",
         "answer": "لأنها غير قطبية.",
         "why": "الكتاب ص98",
         "marks": 4
        },
        {
         "label": "الألكانات غير فعالة.",
         "answer": "لأن أواصرها مفردة قوية.",
         "why": "الكتاب ص99",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "علل اثنين:",
       "source": {
        "kind": "book",
        "ref": "الخواص",
        "page": 98
       },
       "choose": 2,
       "parts": [
        {
         "label": "الأربعة الأولى غازات.",
         "answer": "لضعف قوى التجاذب لصغر كتلها.",
         "why": "الكتاب ص98",
         "marks": 4
        },
        {
         "label": "البنتان المستمر أعلى غلياناً من 2-مثيل بيوتان.",
         "answer": "لكبر مساحة سطحه.",
         "why": "الكتاب ص98",
         "marks": 4
        },
        {
         "label": "من الخطر استنشاق أبخرة الألكانات.",
         "answer": "تذيب دهون أغشية خلايا الرئة.",
         "why": "الكتاب ص98",
         "marks": 4
        }
       ]
      }
     ]
    },
    {
     "id": "k4-5-q3",
     "no": 3,
     "marks": 4,
     "topicId": "k4-5",
     "level": "exam",
     "skill": "تحضير",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حضر:",
       "source": {
        "kind": "book",
        "ref": "مثال الكتاب",
        "page": 102
       },
       "choose": 1,
       "parts": [
        {
         "label": "ن-بيوتان من كلوريد الإثيل.",
         "answer": "C₂H₅MgCl ثم مع C₂H₅Cl → CH₃CH₂CH₂CH₃+MgCl₂",
         "why": "الكتاب ص102",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "حضر:",
       "source": {
        "kind": "book",
        "ref": "التحضير",
        "page": 101
       },
       "choose": 1,
       "parts": [
        {
         "label": "الميثان من CH₃I.",
         "answer": "CH₃MgI ثم تحلل مائي → CH₄+Mg(OH)I",
         "why": "الكتاب ص102",
         "marks": 4
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k4-5-q1": "أ",
      "k4-5-q2": "أ",
      "k4-5-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k4-5-q1": "ب",
      "k4-5-q2": "ب",
      "k4-5-q3": "ب"
     }
    }
   ],
   "pages": [
    98,
    102
   ]
  },
  {
   "id": "t-k4-6",
   "topicId": "k4-6",
   "title": "الألكينات: التسمية والجناس الهندسي",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k4-6-q1",
     "no": 1,
     "marks": 6,
     "topicId": "k4-6",
     "level": "exam",
     "skill": "علل",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "علل:",
       "source": {
        "kind": "sample",
        "ref": "نهاية السنة 2023-2024، س2/أ-1",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "في الجناس الهندسي صعوبة الدوران حول الآصرة المزدوجة.",
         "answer": "لاختلاف نوع وترتيب المجاميع حول ذرتي المزدوجة، فتظهر سس وترانس.",
         "why": "الكتاب ص104",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "علل:",
       "source": {
        "kind": "book",
        "ref": "الجناس الهندسي",
        "page": 105
       },
       "choose": 1,
       "parts": [
        {
         "label": "2-مثيل بروبين لا يعطي جناساً هندسياً.",
         "answer": "لأن إحدى ذرتي المزدوجة تحمل مجموعتين متماثلتين.",
         "why": "الكتاب ص105",
         "marks": 6
        }
       ]
      }
     ]
    },
    {
     "id": "k4-6-q2",
     "no": 2,
     "marks": 10,
     "topicId": "k4-6",
     "level": "exam",
     "skill": "صيغ",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أجب:",
       "source": {
        "kind": "sample",
        "ref": "نهاية السنة 2023-2024، س6/ب",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "اكتب سس وترانس للمركب CH₃−CH=CH−CH₃.",
         "answer": "سس-2-بيوتين: المثيلان بجهة؛ ترانس-2-بيوتين: المثيلان متقابلان",
         "why": "الكتاب ص105",
         "marks": 10
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "تمرين 4-12",
        "page": 105
       },
       "choose": 1,
       "parts": [
        {
         "label": "اكتب متجانسات C₄H₈ وأيها يعطي جناساً هندسياً.",
         "answer": "1-بيوتين، 2-بيوتين، مثيل بروبين؛ 2-بيوتين فقط",
         "why": "الكتاب ص104",
         "marks": 10
        }
       ]
      }
     ]
    },
    {
     "id": "k4-6-q3",
     "no": 3,
     "marks": 4,
     "topicId": "k4-6",
     "level": "exam",
     "skill": "فراغ",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "القواعد",
        "page": 103
       },
       "choose": 2,
       "parts": [
        {
         "label": "يستبدل المقطع ـان بالمقطع ......",
         "answer": "ـين",
         "why": "الكتاب ص103",
         "marks": 2
        },
        {
         "label": "نرقم من الطرف الأقرب إلى ......",
         "answer": "الآصرة المزدوجة",
         "why": "الكتاب ص103",
         "marks": 2
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "الكواشف",
        "page": 106
       },
       "choose": 2,
       "parts": [
        {
         "label": "BF₃ كاشف باحث عن ......",
         "answer": "الإلكترونات",
         "why": "الكتاب ص106",
         "marks": 2
        },
        {
         "label": "OH⁻ كاشف باحث عن ......",
         "answer": "النواة",
         "why": "الكتاب ص106",
         "marks": 2
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k4-6-q1": "أ",
      "k4-6-q2": "أ",
      "k4-6-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k4-6-q1": "ب",
      "k4-6-q2": "ب",
      "k4-6-q3": "ب"
     }
    }
   ],
   "pages": [
    103,
    106
   ]
  },
  {
   "id": "t-k4-7",
   "topicId": "k4-7",
   "title": "تفاعلات الألكينات وتحضيرها",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k4-7-q1",
     "no": 1,
     "marks": 6,
     "topicId": "k4-7",
     "level": "exam",
     "skill": "علل",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "علل:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س12",
        "page": 116
       },
       "choose": 1,
       "parts": [
        {
         "label": "إضافة HBr للبروبين تعطي 2-برومو بروبان.",
         "answer": "حسب ماركوفنيكوف يضاف H للكاربون الأغنى بالهيدروجين.",
         "why": "الكتاب ص108",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "علل:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س12",
        "page": 116
       },
       "choose": 1,
       "parts": [
        {
         "label": "إضافة H₂SO₄ ثم التحلل المائي مهمة صناعياً.",
         "answer": "لفصل الألكينات عن الألكانات وتحضير الكحولات.",
         "why": "الكتاب ص109",
         "marks": 6
        }
       ]
      }
     ]
    },
    {
     "id": "k4-7-q2",
     "no": 2,
     "marks": 10,
     "topicId": "k4-7",
     "level": "exam",
     "skill": "معادلات",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عبّر بمعادلة:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س16",
        "page": 117
       },
       "choose": 1,
       "parts": [
        {
         "label": "سحب الماء من كحول الإثيل.",
         "answer": "C₂H₅OH → CH₂=CH₂+H₂O (H₂SO₄، 165°C)",
         "why": "الكتاب ص110",
         "marks": 10
        }
       ]
      },
      {
       "key": "ب",
       "text": "عبّر بمعادلة:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س16",
        "page": 117
       },
       "choose": 1,
       "parts": [
        {
         "label": "سحب HCl من كلوريد الإثيل.",
         "answer": "C₂H₅Cl+KOH (كحولي) → CH₂=CH₂+KCl+H₂O",
         "why": "الكتاب ص111",
         "marks": 10
        }
       ]
      }
     ]
    },
    {
     "id": "k4-7-q3",
     "no": 3,
     "marks": 4,
     "topicId": "k4-7",
     "level": "exam",
     "skill": "أجب",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "تمرين 4-14",
        "page": 110
       },
       "choose": 1,
       "parts": [
        {
         "label": "كيف تميز 2-مثيل بروبين عن البيوتان؟",
         "answer": "بمحلول Br₂ في CCl₄: يزول اللون مع الألكين فقط.",
         "why": "الكتاب ص108",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س14",
        "page": 117
       },
       "choose": 1,
       "parts": [
        {
         "label": "كيف تميز الإيثان من الإيثين؟",
         "answer": "بالبروم أو KMnO₄ المخفف.",
         "why": "الكتاب ص109",
         "marks": 4
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k4-7-q1": "أ",
      "k4-7-q2": "أ",
      "k4-7-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k4-7-q1": "ب",
      "k4-7-q2": "ب",
      "k4-7-q3": "ب"
     }
    }
   ],
   "pages": [
    107,
    110
   ]
  },
  {
   "id": "t-k4-8",
   "topicId": "k4-8",
   "title": "الألكاينات",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k4-8-q1",
     "no": 1,
     "marks": 6,
     "topicId": "k4-8",
     "level": "exam",
     "skill": "علل",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "علل:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س12",
        "page": 116
       },
       "choose": 1,
       "parts": [
        {
         "label": "كاشف تولن يتفاعل مع 1-بيوتاين لا مع 2-بيوتاين.",
         "answer": "لاحتواء الأول على هيدروجين حامضي.",
         "why": "الكتاب ص114",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "علل:",
       "source": {
        "kind": "book",
        "ref": "التفاعلية",
        "page": 111
       },
       "choose": 1,
       "parts": [
        {
         "label": "هيدروجين الثلاثية أكثر فعالية.",
         "answer": "لأنه حامضي قابل للإحلال بفلز.",
         "why": "الكتاب ص111",
         "marks": 6
        }
       ]
      }
     ]
    },
    {
     "id": "k4-8-q2",
     "no": 2,
     "marks": 10,
     "topicId": "k4-8",
     "level": "exam",
     "skill": "معادلات",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س15",
        "page": 117
       },
       "choose": 1,
       "parts": [
        {
         "label": "من كاربيد الكالسيوم حضر الأستيلين.",
         "answer": "CaC₂+2H₂O → C₂H₂+Ca(OH)₂",
         "why": "الكتاب ص114",
         "marks": 10
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س21",
        "page": 117
       },
       "choose": 1,
       "parts": [
        {
         "label": "معادلة الإضافة التامة للهيدروجين إلى 2-بيوتاين.",
         "answer": "CH₃C≡CCH₃+2H₂ → CH₃CH₂CH₂CH₃ (Ni)",
         "why": "الكتاب ص113",
         "marks": 10
        }
       ]
      }
     ]
    },
    {
     "id": "k4-8-q3",
     "no": 3,
     "marks": 4,
     "topicId": "k4-8",
     "level": "exam",
     "skill": "تعاريف",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "تعاريف",
        "page": 111
       },
       "choose": 1,
       "parts": [
        {
         "label": "الأستيلينات",
         "answer": "هيدروكاربونات ذات آصرة ثلاثية.",
         "why": "الكتاب ص111",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "تعاريف",
        "page": 114
       },
       "choose": 1,
       "parts": [
        {
         "label": "الأستيليد",
         "answer": "ملح فلز فعال مع ألكاين.",
         "why": "الكتاب ص114",
         "marks": 4
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k4-8-q1": "أ",
      "k4-8-q2": "أ",
      "k4-8-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k4-8-q1": "ب",
      "k4-8-q2": "ب",
      "k4-8-q3": "ب"
     }
    }
   ],
   "pages": [
    111,
    117
   ]
  },
  {
   "id": "t-k5-1",
   "topicId": "k5-1",
   "title": "النواة والنظائر",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k5-1-q1",
     "no": 1,
     "marks": 8,
     "topicId": "k5-1",
     "level": "exam",
     "skill": "أجب",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س29",
        "page": 144
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما عدد البروتونات والنيوترونات في ³⁸₁₉K؟",
         "answer": "19 بروتوناً و19 نيوتروناً",
         "why": "الكتاب ص119",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س29",
        "page": 144
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما عدد البروتونات والنيوترونات في ⁵⁹₂₆Fe؟",
         "answer": "26 بروتوناً و33 نيوتروناً",
         "why": "الكتاب ص119",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "k5-1-q2",
     "no": 2,
     "marks": 6,
     "topicId": "k5-1",
     "level": "exam",
     "skill": "تعاريف",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "تعاريف",
        "page": 120
       },
       "choose": 1,
       "parts": [
        {
         "label": "النظائر",
         "answer": "ذرات عنصر واحد تختلف بعدد الكتلة.",
         "why": "الكتاب ص120",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "تعاريف",
        "page": 119
       },
       "choose": 1,
       "parts": [
        {
         "label": "عدد الكتلة",
         "answer": "مجموع البروتونات والنيوترونات.",
         "why": "الكتاب ص119",
         "marks": 6
        }
       ]
      }
     ]
    },
    {
     "id": "k5-1-q3",
     "no": 3,
     "marks": 6,
     "topicId": "k5-1",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "مثال الكتاب",
        "page": 123
       },
       "choose": 1,
       "parts": [
        {
         "label": "الكتلة الذرية للكلور من نظيريه.",
         "answer": "≈35.46 amu",
         "why": "الكتاب ص123",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "تمرين 5-2",
        "page": 123
       },
       "choose": 1,
       "parts": [
        {
         "label": "بورون: ¹⁰B 18.8% و ¹¹B 81.2%. الكتلة الذرية؟",
         "answer": "≈10.81 amu",
         "why": "الكتاب ص123",
         "marks": 6
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k5-1-q1": "أ",
      "k5-1-q2": "أ",
      "k5-1-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k5-1-q1": "ب",
      "k5-1-q2": "ب",
      "k5-1-q3": "ب"
     }
    }
   ],
   "pages": [
    118,
    124
   ]
  },
  {
   "id": "t-k5-2",
   "topicId": "k5-2",
   "title": "الاستقرار النووي وطاقة الارتباط",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k5-2-q1",
     "no": 1,
     "marks": 10,
     "topicId": "k5-2",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "تمرين 5-3",
        "page": 126
       },
       "choose": 1,
       "parts": [
        {
         "label": "فرق كتلة He 0.03037 amu. احسب طاقة الارتباط.",
         "answer": "≈4.54×10⁻¹² J",
         "why": "الكتاب ص126",
         "marks": 10
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل:",
       "source": {
        "kind": "ijtihad",
        "ref": "على غرار مثال الكتاب",
        "page": 126
       },
       "choose": 1,
       "parts": [
        {
         "label": "فرق كتلة نواة 0.1 amu. احسب طاقة الارتباط.",
         "answer": "≈1.49×10⁻¹¹ J",
         "why": "الكتاب ص126",
         "marks": 10
        }
       ]
      }
     ]
    },
    {
     "id": "k5-2-q2",
     "no": 2,
     "marks": 6,
     "topicId": "k5-2",
     "level": "exam",
     "skill": "علل",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "علل:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س24",
        "page": 144
       },
       "choose": 1,
       "parts": [
        {
         "label": "وجود البروتونات في النواة دون أن تتنافر.",
         "answer": "لأن القوة النووية أقوى من التنافر الكهربائي.",
         "why": "الكتاب ص125",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "علل:",
       "source": {
        "kind": "book",
        "ref": "الاستقرار",
        "page": 125
       },
       "choose": 1,
       "parts": [
        {
         "label": "بعض النوى غير مستقرة.",
         "answer": "لأن نسبة n/p أكبر من الواحد فتشع لتستقر.",
         "why": "الكتاب ص125",
         "marks": 6
        }
       ]
      }
     ]
    },
    {
     "id": "k5-2-q3",
     "no": 3,
     "marks": 4,
     "topicId": "k5-2",
     "level": "exam",
     "skill": "تعاريف",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "تعاريف",
        "page": 126
       },
       "choose": 1,
       "parts": [
        {
         "label": "طاقة الارتباط النووية",
         "answer": "الطاقة التي تبقي النويات مجتمعة.",
         "why": "الكتاب ص126",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "تعاريف",
        "page": 125
       },
       "choose": 1,
       "parts": [
        {
         "label": "النشاط الإشعاعي",
         "answer": "إطلاق النوى غير المستقرة إشعاعات لتستقر.",
         "why": "الكتاب ص125",
         "marks": 4
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k5-2-q1": "أ",
      "k5-2-q2": "أ",
      "k5-2-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k5-2-q1": "ب",
      "k5-2-q2": "ب",
      "k5-2-q3": "ب"
     }
    }
   ],
   "pages": [
    124,
    126
   ]
  },
  {
   "id": "t-k5-3",
   "topicId": "k5-3",
   "title": "النشاط الإشعاعي وأنواع الإشعاع",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k5-3-q1",
     "no": 1,
     "marks": 8,
     "topicId": "k5-3",
     "level": "exam",
     "skill": "أجب",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "اكتب رمز وشحنة:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س8",
        "page": 142
       },
       "choose": 2,
       "parts": [
        {
         "label": "دقائق ألفا",
         "answer": "⁴₂He شحنتها +2",
         "why": "الكتاب ص128",
         "marks": 4
        },
        {
         "label": "دقائق بيتا",
         "answer": "⁰₋₁e شحنتها −1",
         "why": "الكتاب ص129",
         "marks": 4
        },
        {
         "label": "أشعة كاما",
         "answer": "⁰₀γ بلا شحنة",
         "why": "الكتاب ص129",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "اكتب رمز وشحنة:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س10",
        "page": 142
       },
       "choose": 2,
       "parts": [
        {
         "label": "أثر انبعاث ألفا في A و Z",
         "answer": "A ينقص 4 و Z ينقص 2",
         "why": "الكتاب ص128",
         "marks": 4
        },
        {
         "label": "أثر انبعاث بيتا",
         "answer": "Z يزيد 1 و A ثابت",
         "why": "الكتاب ص129",
         "marks": 4
        },
        {
         "label": "أثر انبعاث كاما",
         "answer": "لا تغير",
         "why": "الكتاب ص129",
         "marks": 4
        }
       ]
      }
     ]
    },
    {
     "id": "k5-3-q2",
     "no": 2,
     "marks": 8,
     "topicId": "k5-3",
     "level": "exam",
     "skill": "علل",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "علل:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س24",
        "page": 144
       },
       "choose": 1,
       "parts": [
        {
         "label": "تؤين دقيقة ألفا ذرات الهواء.",
         "answer": "لكبر شحنتها وكتلتها فتزيح الإلكترونات.",
         "why": "الكتاب ص128",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "علل:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س24",
        "page": 144
       },
       "choose": 1,
       "parts": [
        {
         "label": "لا تتأثر كاما بالمجالين الكهربائي والمغناطيسي.",
         "answer": "لأنها موجات عديمة الشحنة.",
         "why": "الكتاب ص129",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "k5-3-q3",
     "no": 3,
     "marks": 4,
     "topicId": "k5-3",
     "level": "exam",
     "skill": "معادلة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س7",
        "page": 142
       },
       "choose": 1,
       "parts": [
        {
         "label": "²¹⁰₈₂Pb → ₈₃Bi + ⁰₋₁e : ما عدد كتلة Bi؟",
         "answer": "210",
         "why": "الكتاب ص129",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س9",
        "page": 142
       },
       "choose": 1,
       "parts": [
        {
         "label": "⁹⁰₃₈Sr ينحل ببيتا. ما الناتج؟",
         "answer": "⁹⁰₃₉Y + ⁰₋₁e",
         "why": "الكتاب ص129",
         "marks": 4
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k5-3-q1": "أ",
      "k5-3-q2": "أ",
      "k5-3-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k5-3-q1": "ب",
      "k5-3-q2": "ب",
      "k5-3-q3": "ب"
     }
    }
   ],
   "pages": [
    127,
    131
   ]
  },
  {
   "id": "t-k5-4",
   "topicId": "k5-4",
   "title": "عمر النصف وتقدير الأعمار",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k5-4-q1",
     "no": 1,
     "marks": 12,
     "topicId": "k5-4",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "مثال الكتاب",
        "page": 134
       },
       "choose": 1,
       "parts": [
        {
         "label": "C-14 (5730 سنة): 2×10⁻² g بعد 3 أعمار. الزمن والمتبقي؟",
         "answer": "17190 سنة، 2.5×10⁻³ g",
         "why": "الكتاب ص134",
         "marks": 12
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س1",
        "page": 142
       },
       "choose": 1,
       "parts": [
        {
         "label": "Po-210 (138.4 يوم): 2 mg بعد 415.2 يوماً.",
         "answer": "0.25 mg",
         "why": "الكتاب ص142",
         "marks": 12
        }
       ]
      }
     ]
    },
    {
     "id": "k5-4-q2",
     "no": 2,
     "marks": 4,
     "topicId": "k5-4",
     "level": "exam",
     "skill": "تعاريف",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س25",
        "page": 144
       },
       "choose": 1,
       "parts": [
        {
         "label": "عمر النصف",
         "answer": "زمن انحلال نصف المادة.",
         "why": "الكتاب ص131",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س25",
        "page": 144
       },
       "choose": 1,
       "parts": [
        {
         "label": "عنصر البنت الوليدة",
         "answer": "العنصر المستقر الناتج من تحلل الأم.",
         "why": "الكتاب ص131",
         "marks": 4
        }
       ]
      }
     ]
    },
    {
     "id": "k5-4-q3",
     "no": 3,
     "marks": 4,
     "topicId": "k5-4",
     "level": "exam",
     "skill": "علل",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "علل:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س13",
        "page": 143
       },
       "choose": 1,
       "parts": [
        {
         "label": "تستعمل النظائر قصيرة العمر في التشخيص.",
         "answer": "لكي لا تبقى مصدر إشعاع خطراً على المريض.",
         "why": "الكتاب ص132",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "علل:",
       "source": {
        "kind": "book",
        "ref": "الكاربون",
        "page": 133
       },
       "choose": 1,
       "parts": [
        {
         "label": "تتناقص نسبة C-14 بعد موت الكائن.",
         "answer": "لانحلاله مع توقف تعويضه من الغذاء.",
         "why": "الكتاب ص133",
         "marks": 4
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k5-4-q1": "أ",
      "k5-4-q2": "أ",
      "k5-4-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k5-4-q1": "ب",
      "k5-4-q2": "ب",
      "k5-4-q3": "ب"
     }
    }
   ],
   "pages": [
    131,
    134
   ]
  },
  {
   "id": "t-k5-5",
   "topicId": "k5-5",
   "title": "المعادلات والتفاعلات النووية",
   "totalMarks": 22,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k5-5-q1",
     "no": 1,
     "marks": 10,
     "topicId": "k5-5",
     "level": "exam",
     "skill": "معادلة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "جد A و Z للعنصر X:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2023-2024، س6/ب",
        "page": 8
       },
       "choose": 1,
       "parts": [
        {
         "label": "²¹²₈₄Po → ⁴₂He + X",
         "answer": "A = 208 و Z = 82",
         "why": "الكتاب ص135",
         "marks": 10
        }
       ]
      },
      {
       "key": "ب",
       "text": "جد A و Z للعنصر X:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س4",
        "page": 142
       },
       "choose": 1,
       "parts": [
        {
         "label": "²⁷₁₄Si → ⁰₋₁e + X",
         "answer": "A = 27 و Z = 15",
         "why": "الكتاب ص135",
         "marks": 10
        }
       ]
      }
     ]
    },
    {
     "id": "k5-5-q2",
     "no": 2,
     "marks": 8,
     "topicId": "k5-5",
     "level": "exam",
     "skill": "أجب",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أجب:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2023-2024، س3/ب",
        "page": 8
       },
       "choose": 1,
       "parts": [
        {
         "label": "عدد أنواع التفاعلات النووية.",
         "answer": "الانحلال التلقائي، غير التلقائي، الانشطار، الاندماج.",
         "why": "الكتاب ص136",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س16",
        "page": 143
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما الفرق بين تفاعل الشمس وتفاعل المفاعل؟",
         "answer": "الشمس اندماج، والمفاعل انشطار.",
         "why": "الكتاب ص138",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "k5-5-q3",
     "no": 3,
     "marks": 4,
     "topicId": "k5-5",
     "level": "exam",
     "skill": "تعاريف",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عرّف:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2023-2024، س1/أ-4",
        "page": 8
       },
       "choose": 1,
       "parts": [
        {
         "label": "الاندماج النووي",
         "answer": "اندماج نوى خفيفة لتكوين نواة أثقل.",
         "why": "الكتاب ص138",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "تعاريف",
        "page": 137
       },
       "choose": 1,
       "parts": [
        {
         "label": "الانشطار النووي",
         "answer": "انشطار نواة ثقيلة إلى متوسطتين مع طاقة.",
         "why": "الكتاب ص137",
         "marks": 4
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k5-5-q1": "أ",
      "k5-5-q2": "أ",
      "k5-5-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k5-5-q1": "ب",
      "k5-5-q2": "ب",
      "k5-5-q3": "ب"
     }
    }
   ],
   "pages": [
    134,
    139
   ]
  },
  {
   "id": "t-k5-6",
   "topicId": "k5-6",
   "title": "الكشف عن الإشعاع والوقاية منه",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "k5-6-q1",
     "no": 1,
     "marks": 8,
     "topicId": "k5-6",
     "level": "exam",
     "skill": "أجب",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أجب:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2023-2024، س4/ب",
        "page": 8
       },
       "choose": 1,
       "parts": [
        {
         "label": "اذكر وسائل الاستدلال على النشاط الإشعاعي.",
         "answer": "عداد كايكر، والفلم الفوتوغرافي (فلم باج).",
         "why": "الكتاب ص139",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س27",
        "page": 144
       },
       "choose": 1,
       "parts": [
        {
         "label": "اذكر اثنين من أضرار الإشعاع.",
         "answer": "السرطانات، والعقم أو الطفرات.",
         "why": "الكتاب ص140",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "k5-6-q2",
     "no": 2,
     "marks": 8,
     "topicId": "k5-6",
     "level": "exam",
     "skill": "أجب",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "الوقاية",
        "page": 141
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما المفاهيم الأساسية للوقاية؟",
         "answer": "الزمن، المسافة، الدرع الواقي.",
         "why": "الكتاب ص141",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س17",
        "page": 143
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما الغرض من الفلم باج؟",
         "answer": "قياس كمية الإشعاع التي تعرض لها العامل.",
         "why": "الكتاب ص139",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "k5-6-q3",
     "no": 3,
     "marks": 4,
     "topicId": "k5-6",
     "level": "exam",
     "skill": "علل",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "علل:",
       "source": {
        "kind": "book",
        "ref": "أسئلة الفصل، س24",
        "page": 144
       },
       "choose": 1,
       "parts": [
        {
         "label": "خطورة الجذور الحرة من تحلل الماء.",
         "answer": "لأنها فعالة تتحد بمكونات الخلية وتغيرها.",
         "why": "الكتاب ص141",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "علل:",
       "source": {
        "kind": "book",
        "ref": "المؤين",
        "page": 140
       },
       "choose": 1,
       "parts": [
        {
         "label": "صعوبة تجنب الإشعاع المؤين.",
         "answer": "لأنه لا يرى ولا يحس.",
         "why": "الكتاب ص140",
         "marks": 4
        }
       ]
      }
     ]
    }
   ],
   "models": [
    {
     "id": "m1",
     "pick": {
      "k5-6-q1": "أ",
      "k5-6-q2": "أ",
      "k5-6-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "k5-6-q1": "ب",
      "k5-6-q2": "ب",
      "k5-6-q3": "ب"
     }
    }
   ],
   "pages": [
    139,
    144
   ]
  }
 ]
};
