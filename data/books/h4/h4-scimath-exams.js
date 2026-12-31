export default {
 "subject": "math",
 "branch": "scientific",
 "grade": "h4",
 "blueprint": {
  "reviewStatus": "draft",
  "source": {
   "kind": "sample",
   "ref": "نصف السنة 2025-2026، ورقة الرياضيات",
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
   "id": "t-r1-1",
   "topicId": "r1-1",
   "title": "الأعداد الحقيقية وخواصها",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "r1-1-q1",
     "no": 1,
     "marks": 6,
     "topicId": "r1-1",
     "level": "exam",
     "skill": "أكمل",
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
        "ref": "خواص الأعداد الحقيقية",
        "page": 6
       },
       "choose": 2,
       "parts": [
        {
         "label": "a + (−a) = ......",
         "answer": "0",
         "why": "الكتاب ص6",
         "marks": 3
        },
        {
         "label": "العنصر المحايد للجمع هو ......",
         "answer": "0",
         "why": "الكتاب ص6",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "خواص الأعداد الحقيقية",
        "page": 6
       },
       "choose": 2,
       "parts": [
        {
         "label": "a × (1/a) = ...... حيث a ≠ 0",
         "answer": "1",
         "why": "الكتاب ص6",
         "marks": 3
        },
        {
         "label": "a(b + c) = ......",
         "answer": "ab + ac",
         "why": "الكتاب ص6",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "r1-1-q2",
     "no": 2,
     "marks": 8,
     "topicId": "r1-1",
     "level": "exam",
     "skill": "تبسيط",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "بسط:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-1، س5 وس7",
        "page": 9
       },
       "choose": 2,
       "parts": [
        {
         "label": "(3+√7)/√7",
         "answer": "(3√7+7)/7",
         "why": "الكتاب ص9",
         "marks": 4
        },
        {
         "label": "√3(√3 − √27)",
         "answer": "−6",
         "why": "الكتاب ص9",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "بسط:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-1، س6 وس8",
        "page": 9
       },
       "choose": 2,
       "parts": [
        {
         "label": "√8(1−√2)",
         "answer": "2√2 − 4",
         "why": "الكتاب ص9",
         "marks": 4
        },
        {
         "label": "6(√125 + 2√5 − 4√5)",
         "answer": "18√5",
         "why": "الكتاب ص9",
         "marks": 4
        }
       ]
      }
     ]
    },
    {
     "id": "r1-1-q3",
     "no": 3,
     "marks": 6,
     "topicId": "r1-1",
     "level": "exam",
     "skill": "تبسيط",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "بسط:",
       "source": {
        "kind": "book",
        "ref": "مثال 1",
        "page": 6
       },
       "choose": 1,
       "parts": [
        {
         "label": "5(3x−4y) − ½(6x−2y)",
         "answer": "12x − 19y",
         "why": "الكتاب ص6",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "بسط:",
       "source": {
        "kind": "book",
        "ref": "مثال 1",
        "page": 6
       },
       "choose": 1,
       "parts": [
        {
         "label": "(3x+4)(x−2)",
         "answer": "3x² − 2x − 8",
         "why": "الكتاب ص6",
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
      "r1-1-q1": "أ",
      "r1-1-q2": "أ",
      "r1-1-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "r1-1-q1": "ب",
      "r1-1-q2": "ب",
      "r1-1-q3": "ب"
     }
    }
   ],
   "pages": [
    6,
    6
   ]
  },
  {
   "id": "t-r1-2",
   "topicId": "r1-2",
   "title": "الفترات الحقيقية وتمثيلها",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "r1-2-q1",
     "no": 1,
     "marks": 6,
     "topicId": "r1-2",
     "level": "exam",
     "skill": "فترات",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "اكتب بصيغة الفترة:",
       "source": {
        "kind": "book",
        "ref": "مثال 3",
        "page": 8
       },
       "choose": 2,
       "parts": [
        {
         "label": "{x : x < 3}",
         "answer": "(−∞,3)",
         "why": "الكتاب ص8",
         "marks": 3
        },
        {
         "label": "{x : x ≥ 5}",
         "answer": "[5,∞)",
         "why": "الكتاب ص8",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "اكتب بصيغة الفترة:",
       "source": {
        "kind": "book",
        "ref": "مثال 2 من المتباينات",
        "page": 10
       },
       "choose": 2,
       "parts": [
        {
         "label": "x ≤ 1",
         "answer": "(−∞,1]",
         "why": "الكتاب ص10",
         "marks": 3
        },
        {
         "label": "−2 ≤ x ≤ 3",
         "answer": "[−2,3]",
         "why": "الكتاب ص10",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "r1-2-q2",
     "no": 2,
     "marks": 8,
     "topicId": "r1-2",
     "level": "exam",
     "skill": "صف",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "اكتب نوع الفترة وصفتها المميزة:",
       "source": {
        "kind": "book",
        "ref": "مثال 2",
        "page": 8
       },
       "choose": 2,
       "parts": [
        {
         "label": "[4,7]",
         "answer": "مغلقة، {x : 4 ≤ x ≤ 7}",
         "why": "الكتاب ص8",
         "marks": 4
        },
        {
         "label": "[−2,5)",
         "answer": "نصف مفتوحة، {x : −2 ≤ x < 5}",
         "why": "الكتاب ص8",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "اكتب نوع الفترة وصفتها المميزة:",
       "source": {
        "kind": "book",
        "ref": "مثال 2",
        "page": 8
       },
       "choose": 2,
       "parts": [
        {
         "label": "(11,15)",
         "answer": "مفتوحة، {x : 11 < x < 15}",
         "why": "الكتاب ص8",
         "marks": 4
        },
        {
         "label": "(−10,2]",
         "answer": "نصف مفتوحة، {x : −10 < x ≤ 2}",
         "why": "الكتاب ص8",
         "marks": 4
        }
       ]
      }
     ]
    },
    {
     "id": "r1-2-q3",
     "no": 3,
     "marks": 6,
     "topicId": "r1-2",
     "level": "exam",
     "skill": "اختيار",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "اختر الصحيح:",
       "source": {
        "kind": "book",
        "ref": "الاختيار من متعدد 1",
        "page": 9
       },
       "choose": 1,
       "parts": [
        {
         "label": "2 ∈ (1,2) أو (2,5] أو [2,3) أو (−1,2)؟",
         "answer": "[2,3)",
         "why": "الكتاب ص9",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "اختر الصحيح:",
       "source": {
        "kind": "book",
        "ref": "الاختيار من متعدد 4",
        "page": 9
       },
       "choose": 1,
       "parts": [
        {
         "label": "√3 ∈ [0,1] أو (2,3) أو (1,2) أو [3,5)؟",
         "answer": "(1,2)",
         "why": "الكتاب ص9",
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
      "r1-2-q1": "أ",
      "r1-2-q2": "أ",
      "r1-2-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "r1-2-q1": "ب",
      "r1-2-q2": "ب",
      "r1-2-q3": "ب"
     }
    }
   ],
   "pages": [
    7,
    7
   ]
  },
  {
   "id": "t-r1-3",
   "topicId": "r1-3",
   "title": "العمليات على الفترات",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "r1-3-q1",
     "no": 1,
     "marks": 8,
     "topicId": "r1-3",
     "level": "exam",
     "skill": "فترات",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "لتكن X = [1,6] و Y = [3,8]، جد ومثّل:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2025-2026، س5/A",
        "page": 1
       },
       "choose": 4,
       "parts": [
        {
         "label": "X ∩ Y",
         "answer": "[3,6]",
         "why": "الكتاب ص8",
         "marks": 2
        },
        {
         "label": "X ∪ Y",
         "answer": "[1,8]",
         "why": "الكتاب ص8",
         "marks": 2
        },
        {
         "label": "X − Y",
         "answer": "[1,3)",
         "why": "الكتاب ص9",
         "marks": 2
        },
        {
         "label": "Y − X",
         "answer": "(6,8]",
         "why": "الكتاب ص9",
         "marks": 2
        }
       ]
      },
      {
       "key": "ب",
       "text": "لتكن X = [1,6] و Y = [3,8]، جد ومثّل:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2024-2025، ورقة المدرسة",
        "page": 1
       },
       "choose": 4,
       "parts": [
        {
         "label": "A=[−2,5] و B={x : x≥1}: جد A∪B",
         "answer": "[−2,∞)",
         "why": "الكتاب ص8",
         "marks": 2
        },
        {
         "label": "جد A∩B",
         "answer": "[1,5]",
         "why": "الكتاب ص8",
         "marks": 2
        },
        {
         "label": "جد A−B",
         "answer": "[−2,1)",
         "why": "الكتاب ص9",
         "marks": 2
        },
        {
         "label": "جد Aᶜ",
         "answer": "(−∞,−2) ∪ (5,∞)",
         "why": "الكتاب ص9",
         "marks": 2
        }
       ]
      }
     ]
    },
    {
     "id": "r1-3-q2",
     "no": 2,
     "marks": 6,
     "topicId": "r1-3",
     "level": "exam",
     "skill": "فترات",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "جد الناتج ومثّله على خط الأعداد:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2023-2024، س4/أ",
        "page": 7
       },
       "choose": 2,
       "parts": [
        {
         "label": "{x : x ≥ −3} ∪ (−5,2]",
         "answer": "(−5,∞)",
         "why": "الكتاب ص8",
         "marks": 3
        },
        {
         "label": "{x : x ≥ −3} ∩ (−5,2]",
         "answer": "[−3,2]",
         "why": "الكتاب ص8",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "جد الناتج ومثّله على خط الأعداد:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-1",
        "page": 9
       },
       "choose": 2,
       "parts": [
        {
         "label": "[−1,4] ∪ [2,3]",
         "answer": "[−1,4]",
         "why": "الكتاب ص9",
         "marks": 3
        },
        {
         "label": "[0,1] ∩ [−2,4]",
         "answer": "[0,1]",
         "why": "الكتاب ص9",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "r1-3-q3",
     "no": 3,
     "marks": 6,
     "topicId": "r1-3",
     "level": "exam",
     "skill": "متممة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "جد المتممة:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-1",
        "page": 9
       },
       "choose": 2,
       "parts": [
        {
         "label": "[4,6]ᶜ",
         "answer": "(−∞,4) ∪ (6,∞)",
         "why": "الكتاب ص9",
         "marks": 3
        },
        {
         "label": "(9,∞)ᶜ",
         "answer": "(−∞,9]",
         "why": "الكتاب ص9",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "جد المتممة:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-1، س13",
        "page": 9
       },
       "choose": 2,
       "parts": [
        {
         "label": "[4,6)ᶜ",
         "answer": "(−∞,4) ∪ [6,∞)",
         "why": "الكتاب ص9",
         "marks": 3
        },
        {
         "label": "[0,5]ᶜ",
         "answer": "(−∞,0) ∪ (5,∞)",
         "why": "الكتاب ص9",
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
      "r1-3-q1": "أ",
      "r1-3-q2": "أ",
      "r1-3-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "r1-3-q1": "ب",
      "r1-3-q2": "ب",
      "r1-3-q3": "ب"
     }
    }
   ],
   "pages": [
    8,
    9
   ]
  },
  {
   "id": "t-r2-1",
   "topicId": "r2-1",
   "title": "المتباينات من الدرجة الأولى",
   "totalMarks": 16,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "r2-1-q1",
     "no": 1,
     "marks": 6,
     "topicId": "r2-1",
     "level": "exam",
     "skill": "متباينة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حل ومثّل:",
       "source": {
        "kind": "book",
        "ref": "مثال 3 وتمرين 3",
        "page": 10
       },
       "choose": 2,
       "parts": [
        {
         "label": "x − 8 < −2",
         "answer": "(−∞,6)",
         "why": "الكتاب ص10",
         "marks": 3
        },
        {
         "label": "4x + 4 ≤ 16",
         "answer": "(−∞,3]",
         "why": "الكتاب ص14",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل ومثّل:",
       "source": {
        "kind": "book",
        "ref": "أمثلة المتباينات",
        "page": 10
       },
       "choose": 2,
       "parts": [
        {
         "label": "x + 85 ≥ 120",
         "answer": "[35,∞)",
         "why": "الكتاب ص10",
         "marks": 3
        },
        {
         "label": "−3x + 17 < −13",
         "answer": "(10,∞)",
         "why": "الكتاب ص14",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "r2-1-q2",
     "no": 2,
     "marks": 6,
     "topicId": "r2-1",
     "level": "exam",
     "skill": "صيغة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "اكتب بالصيغة العامة بأبسط صورة:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-2، س4",
        "page": 14
       },
       "choose": 1,
       "parts": [
        {
         "label": "17x + 5 ≥ −6x²",
         "answer": "6x² + 17x + 5 ≥ 0",
         "why": "الكتاب ص14",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "اكتب بالصيغة العامة بأبسط صورة:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-2، س5",
        "page": 14
       },
       "choose": 1,
       "parts": [
        {
         "label": "5x² + 3x ≤ 2x² − 1",
         "answer": "3x² + 3x + 1 ≤ 0",
         "why": "الكتاب ص14",
         "marks": 6
        }
       ]
      }
     ]
    },
    {
     "id": "r2-1-q3",
     "no": 3,
     "marks": 4,
     "topicId": "r2-1",
     "level": "exam",
     "skill": "فترات",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عبّر بفترة:",
       "source": {
        "kind": "book",
        "ref": "مثال 2",
        "page": 10
       },
       "choose": 2,
       "parts": [
        {
         "label": "x ≤ 1",
         "answer": "(−∞,1]",
         "why": "الكتاب ص10",
         "marks": 2
        },
        {
         "label": "6 < x < 9",
         "answer": "(6,9)",
         "why": "الكتاب ص10",
         "marks": 2
        }
       ]
      },
      {
       "key": "ب",
       "text": "عبّر بفترة:",
       "source": {
        "kind": "book",
        "ref": "مثال 2",
        "page": 10
       },
       "choose": 2,
       "parts": [
        {
         "label": "−2 ≤ x ≤ 3",
         "answer": "[−2,3]",
         "why": "الكتاب ص10",
         "marks": 2
        },
        {
         "label": "x > 4",
         "answer": "(4,∞)",
         "why": "الكتاب ص10",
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
      "r2-1-q1": "أ",
      "r2-1-q2": "أ",
      "r2-1-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "r2-1-q1": "ب",
      "r2-1-q2": "ب",
      "r2-1-q3": "ب"
     }
    }
   ],
   "pages": [
    10,
    10
   ]
  },
  {
   "id": "t-r2-2",
   "topicId": "r2-2",
   "title": "المتباينات التربيعية",
   "totalMarks": 26,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "r2-2-q1",
     "no": 1,
     "marks": 10,
     "topicId": "r2-2",
     "level": "exam",
     "skill": "متباينة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "جد مجموعة الحل:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2024-2025، ورقة المدرسة",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "3x² − 27 > 0",
         "answer": "(−∞,−3) ∪ (3,∞)",
         "why": "الكتاب ص11",
         "marks": 10
        }
       ]
      },
      {
       "key": "ب",
       "text": "جد مجموعة الحل:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2024-2025، ورقة المدرسة",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "2x² ≤ 8",
         "answer": "[−2,2]",
         "why": "الكتاب ص11",
         "marks": 10
        }
       ]
      }
     ]
    },
    {
     "id": "r2-2-q2",
     "no": 2,
     "marks": 10,
     "topicId": "r2-2",
     "level": "exam",
     "skill": "متباينة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "حل باستعمال الإشارات:",
       "source": {
        "kind": "book",
        "ref": "مثال 4",
        "page": 11
       },
       "choose": 1,
       "parts": [
        {
         "label": "x² − x − 6 < 0",
         "answer": "(−2,3)",
         "why": "الكتاب ص11",
         "marks": 10
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل باستعمال الإشارات:",
       "source": {
        "kind": "book",
        "ref": "مثال 6",
        "page": 12
       },
       "choose": 1,
       "parts": [
        {
         "label": "3x² − 2x − 8 ≥ 0",
         "answer": "(−∞,−4/3] ∪ [2,∞)",
         "why": "الكتاب ص12",
         "marks": 10
        }
       ]
      }
     ]
    },
    {
     "id": "r2-2-q3",
     "no": 3,
     "marks": 6,
     "topicId": "r2-2",
     "level": "exam",
     "skill": "متباينة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "جد مجموعة الحل:",
       "source": {
        "kind": "book",
        "ref": "اختبار الفصل، س7",
        "page": 31
       },
       "choose": 1,
       "parts": [
        {
         "label": "x² − 6x + 5 ≥ 0",
         "answer": "(−∞,1] ∪ [5,∞)",
         "why": "الكتاب ص31",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "جد مجموعة الحل:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-2، س8",
        "page": 14
       },
       "choose": 1,
       "parts": [
        {
         "label": "4x² − 8x + 3 ≤ 0",
         "answer": "[1/2,3/2]",
         "why": "الكتاب ص14",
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
      "r2-2-q1": "أ",
      "r2-2-q2": "أ",
      "r2-2-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "r2-2-q1": "ب",
      "r2-2-q2": "ب",
      "r2-2-q3": "ب"
     }
    }
   ],
   "pages": [
    11,
    12
   ]
  },
  {
   "id": "t-r2-3",
   "topicId": "r2-3",
   "title": "متباينات القيمة المطلقة",
   "totalMarks": 26,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "r2-3-q1",
     "no": 1,
     "marks": 10,
     "topicId": "r2-3",
     "level": "exam",
     "skill": "متباينة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "جد مجموعة الحل ثم مثلها:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2025-2026، س4/B",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "|x−2| > 5",
         "answer": "(−∞,−3) ∪ (7,∞)",
         "why": "الكتاب ص13",
         "marks": 10
        }
       ]
      },
      {
       "key": "ب",
       "text": "جد مجموعة الحل ثم مثلها:",
       "source": {
        "kind": "book",
        "ref": "مثال 8",
        "page": 13
       },
       "choose": 1,
       "parts": [
        {
         "label": "|x−5| ≥ 2",
         "answer": "(−∞,3] ∪ [7,∞)",
         "why": "الكتاب ص13",
         "marks": 10
        }
       ]
      }
     ]
    },
    {
     "id": "r2-3-q2",
     "no": 2,
     "marks": 10,
     "topicId": "r2-3",
     "level": "exam",
     "skill": "متباينة",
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
        "ref": "تمرينات 1-2",
        "page": 14
       },
       "choose": 2,
       "parts": [
        {
         "label": "|2x−1| ≤ 7",
         "answer": "[−3,4]",
         "why": "الكتاب ص14",
         "marks": 5
        },
        {
         "label": "|x+5| < −8",
         "answer": "∅",
         "why": "الكتاب ص14",
         "marks": 5
        }
       ]
      },
      {
       "key": "ب",
       "text": "حل:",
       "source": {
        "kind": "book",
        "ref": "اختبار الفصل",
        "page": 31
       },
       "choose": 2,
       "parts": [
        {
         "label": "|x+2| ≤ −3",
         "answer": "∅",
         "why": "الكتاب ص31",
         "marks": 5
        },
        {
         "label": "|x+2| ≥ −3",
         "answer": "R",
         "why": "الكتاب ص31",
         "marks": 5
        }
       ]
      }
     ]
    },
    {
     "id": "r2-3-q3",
     "no": 3,
     "marks": 6,
     "topicId": "r2-3",
     "level": "exam",
     "skill": "تمثيل",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "اكتب متباينة القيمة المطلقة:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-2، س11 وس12",
        "page": 14
       },
       "choose": 2,
       "parts": [
        {
         "label": "فترة مفتوحة بين −4 و 4",
         "answer": "|x| < 4",
         "why": "الكتاب ص14",
         "marks": 3
        },
        {
         "label": "خارج −5 و 5 مع الحدين",
         "answer": "|x| ≥ 5",
         "why": "الكتاب ص14",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "اكتب متباينة القيمة المطلقة:",
       "source": {
        "kind": "book",
        "ref": "تمرين 13 والغذاء",
        "page": 14
       },
       "choose": 2,
       "parts": [
        {
         "label": "خارج −2 و 2 دون الحدين",
         "answer": "|x| > 2",
         "why": "الكتاب ص14",
         "marks": 3
        },
        {
         "label": "علب عسل 950 غم المرفوضة إذا زاد الفرق على 10 غم",
         "answer": "|w−950| > 10",
         "why": "الكتاب ص14",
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
      "r2-3-q1": "أ",
      "r2-3-q2": "أ",
      "r2-3-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "r2-3-q1": "ب",
      "r2-3-q2": "ب",
      "r2-3-q3": "ب"
     }
    }
   ],
   "pages": [
    12,
    14
   ]
  },
  {
   "id": "t-r3-1",
   "topicId": "r3-1",
   "title": "الدالة والدالة الثابتة والمحايدة",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "r3-1-q1",
     "no": 1,
     "marks": 8,
     "topicId": "r3-1",
     "level": "exam",
     "skill": "رسم",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "ارسم وحدد المجال والمدى:",
       "source": {
        "kind": "book",
        "ref": "مثال 2",
        "page": 16
       },
       "choose": 1,
       "parts": [
        {
         "label": "f(x) = 3",
         "answer": "مستقيم أفقي، المجال R والمدى {3}",
         "why": "الكتاب ص16",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "ارسم وحدد المجال والمدى:",
       "source": {
        "kind": "book",
        "ref": "مثال 3",
        "page": 17
       },
       "choose": 1,
       "parts": [
        {
         "label": "f(x) = 2x",
         "answer": "مستقيم يمر بالأصل و(1,2)، المجال R والمدى R",
         "why": "الكتاب ص17",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "r3-1-q2",
     "no": 2,
     "marks": 8,
     "topicId": "r3-1",
     "level": "exam",
     "skill": "رسم",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "مثّل بيانياً:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-3، س14",
        "page": 20
       },
       "choose": 1,
       "parts": [
        {
         "label": "f(x) = −3x",
         "answer": "يمر بـ(0,0) و(1,−3)، المجال R",
         "why": "الكتاب ص20",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "مثّل بيانياً:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-3، س16",
        "page": 20
       },
       "choose": 1,
       "parts": [
        {
         "label": "f(x) = 2x − 1",
         "answer": "يمر بـ(0,−1) و(1,1)، المجال R",
         "why": "الكتاب ص20",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "r3-1-q3",
     "no": 3,
     "marks": 4,
     "topicId": "r3-1",
     "level": "exam",
     "skill": "أجب",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "بيّن مع السبب:",
       "source": {
        "kind": "book",
        "ref": "مثال 1",
        "page": 15
       },
       "choose": 1,
       "parts": [
        {
         "label": "عنصر من المجال بلا صورة، هل هي دالة؟",
         "answer": "لا، لأن كل عنصر يجب أن يرتبط بصورة",
         "why": "الكتاب ص15",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "بيّن مع السبب:",
       "source": {
        "kind": "book",
        "ref": "مثال 1",
        "page": 15
       },
       "choose": 1,
       "parts": [
        {
         "label": "كل عنصر من A مرتبط بعنصر واحد، هل هي دالة؟",
         "answer": "نعم",
         "why": "الكتاب ص15",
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
      "r3-1-q1": "أ",
      "r3-1-q2": "أ",
      "r3-1-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "r3-1-q1": "ب",
      "r3-1-q2": "ب",
      "r3-1-q3": "ب"
     }
    }
   ],
   "pages": [
    15,
    16
   ]
  },
  {
   "id": "t-r3-2",
   "topicId": "r3-2",
   "title": "دالة الجذر التربيعي",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "r3-2-q1",
     "no": 1,
     "marks": 6,
     "topicId": "r3-2",
     "level": "exam",
     "skill": "مجال",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "جد المجال:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-3 و1-4",
        "page": 20
       },
       "choose": 2,
       "parts": [
        {
         "label": "√(x−5)",
         "answer": "[5,∞)",
         "why": "الكتاب ص20",
         "marks": 3
        },
        {
         "label": "2/√(2x−3)",
         "answer": "(3/2,∞)",
         "why": "الكتاب ص25",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "جد المجال:",
       "source": {
        "kind": "book",
        "ref": "اختبار الفصل والاختيار من متعدد",
        "page": 31
       },
       "choose": 2,
       "parts": [
        {
         "label": "x/√(x+3)",
         "answer": "(−3,∞)",
         "why": "الكتاب ص31",
         "marks": 3
        },
        {
         "label": "√(2x−4)",
         "answer": "[2,∞)",
         "why": "الكتاب ص19",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "r3-2-q2",
     "no": 2,
     "marks": 8,
     "topicId": "r3-2",
     "level": "exam",
     "skill": "رسم",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "ارسم وحدد المجال:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-3، س17",
        "page": 20
       },
       "choose": 1,
       "parts": [
        {
         "label": "f(x) = √x + 3",
         "answer": "يبدأ (0,3) ويمر بـ(1,4) و(4,5)، المجال x≥0",
         "why": "الكتاب ص20",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "ارسم وحدد المجال:",
       "source": {
        "kind": "book",
        "ref": "اختبار الفصل، س13",
        "page": 31
       },
       "choose": 1,
       "parts": [
        {
         "label": "f(x) = 2√x + 1",
         "answer": "يبدأ (0,1) ويمر بـ(1,3) و(4,5)، المجال x≥0",
         "why": "الكتاب ص31",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "r3-2-q3",
     "no": 3,
     "marks": 6,
     "topicId": "r3-2",
     "level": "exam",
     "skill": "تطبيق",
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
        "ref": "تمرينات 1-3، س20",
        "page": 20
       },
       "choose": 1,
       "parts": [
        {
         "label": "y = √x + 2 لضلع الزجاج، إلى أي دالة أم تنتمي وأين تبدأ؟",
         "answer": "الجذر التربيعي، من (0,2)",
         "why": "الكتاب ص20",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "مثال 4",
        "page": 17
       },
       "choose": 1,
       "parts": [
        {
         "label": "f(x) = 3√x: ما علاقتها بالأم؟",
         "answer": "تمدد رأسي 3 مرات",
         "why": "الكتاب ص17",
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
      "r3-2-q1": "أ",
      "r3-2-q2": "أ",
      "r3-2-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "r3-2-q1": "ب",
      "r3-2-q2": "ب",
      "r3-2-q3": "ب"
     }
    }
   ],
   "pages": [
    17,
    17
   ]
  },
  {
   "id": "t-r3-3",
   "topicId": "r3-3",
   "title": "الدالة النسبية والدرجية",
   "totalMarks": 24,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "r3-3-q1",
     "no": 1,
     "marks": 10,
     "topicId": "r3-3",
     "level": "exam",
     "skill": "مجال",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "جد أوسع مجال:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2022-2023، س1/ب",
        "page": 19
       },
       "choose": 1,
       "parts": [
        {
         "label": "g(x) = 2/(x²−4)",
         "answer": "R \\ {−2,2}",
         "why": "الكتاب ص18",
         "marks": 10
        }
       ]
      },
      {
       "key": "ب",
       "text": "جد أوسع مجال:",
       "source": {
        "kind": "book",
        "ref": "اختبار الفصل، س4",
        "page": 31
       },
       "choose": 1,
       "parts": [
        {
         "label": "f(x) = 2/(x²−25)",
         "answer": "R \\ {−5,5}",
         "why": "الكتاب ص31",
         "marks": 10
        }
       ]
      }
     ]
    },
    {
     "id": "r3-3-q2",
     "no": 2,
     "marks": 6,
     "topicId": "r3-3",
     "level": "exam",
     "skill": "قيم",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "جد الناتج:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-3",
        "page": 20
       },
       "choose": 2,
       "parts": [
        {
         "label": "[[0.5]]",
         "answer": "0",
         "why": "الكتاب ص20",
         "marks": 3
        },
        {
         "label": "[[−1.99]]",
         "answer": "−2",
         "why": "الكتاب ص20",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "جد الناتج:",
       "source": {
        "kind": "book",
        "ref": "مثال 8",
        "page": 19
       },
       "choose": 2,
       "parts": [
        {
         "label": "[[3.6]]",
         "answer": "3",
         "why": "الكتاب ص19",
         "marks": 3
        },
        {
         "label": "[[−2.1]]",
         "answer": "−3",
         "why": "الكتاب ص19",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "r3-3-q3",
     "no": 3,
     "marks": 8,
     "topicId": "r3-3",
     "level": "exam",
     "skill": "رسم",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "ارسم وحدد المجال:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-3، س18",
        "page": 20
       },
       "choose": 1,
       "parts": [
        {
         "label": "f(x) = 1/(x+2)",
         "answer": "فرعان حول x=−2، المجال R \\ {−2}",
         "why": "الكتاب ص20",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "ارسم وحدد المجال:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-3، س15",
        "page": 20
       },
       "choose": 1,
       "parts": [
        {
         "label": "f(x) = [[x]] + 1",
         "answer": "درجات ترتفع وحدة، المجال R",
         "why": "الكتاب ص20",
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
      "r3-3-q1": "أ",
      "r3-3-q2": "أ",
      "r3-3-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "r3-3-q1": "ب",
      "r3-3-q2": "ب",
      "r3-3-q3": "ب"
     }
    }
   ],
   "pages": [
    18,
    20
   ]
  },
  {
   "id": "t-r4-1",
   "topicId": "r4-1",
   "title": "الدالتان التربيعية والتكعيبية",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "r4-1-q1",
     "no": 1,
     "marks": 10,
     "topicId": "r4-1",
     "level": "exam",
     "skill": "رسم",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "ارسم مع جدول القيم واذكر المجال والمدى:",
       "source": {
        "kind": "book",
        "ref": "الدالة التربيعية الأم",
        "page": 21
       },
       "choose": 1,
       "parts": [
        {
         "label": "f(x) = x²",
         "answer": "(±2,4),(±1,1),(0,0)، المجال R والمدى y≥0",
         "why": "الكتاب ص21",
         "marks": 10
        }
       ]
      },
      {
       "key": "ب",
       "text": "ارسم مع جدول القيم واذكر المجال والمدى:",
       "source": {
        "kind": "book",
        "ref": "الدالة التكعيبية الأم",
        "page": 21
       },
       "choose": 1,
       "parts": [
        {
         "label": "f(x) = x³",
         "answer": "(±2,±8),(±1,±1),(0,0)، المجال والمدى R",
         "why": "الكتاب ص21",
         "marks": 10
        }
       ]
      }
     ]
    },
    {
     "id": "r4-1-q2",
     "no": 2,
     "marks": 6,
     "topicId": "r4-1",
     "level": "exam",
     "skill": "أكمل",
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
        "ref": "الدالة الأم",
        "page": 21
       },
       "choose": 2,
       "parts": [
        {
         "label": "بيان x² متناظر حول ......",
         "answer": "محور الصادات",
         "why": "الكتاب ص21",
         "marks": 3
        },
        {
         "label": "رأسه النقطة ......",
         "answer": "(0,0)",
         "why": "الكتاب ص21",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "الدالة الأم",
        "page": 21
       },
       "choose": 2,
       "parts": [
        {
         "label": "بيان x³ متناظر حول ......",
         "answer": "نقطة الأصل",
         "why": "الكتاب ص21",
         "marks": 3
        },
        {
         "label": "مداه ......",
         "answer": "R",
         "why": "الكتاب ص21",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "r4-1-q3",
     "no": 3,
     "marks": 4,
     "topicId": "r4-1",
     "level": "exam",
     "skill": "قيم",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "جد:",
       "source": {
        "kind": "book",
        "ref": "الدالة التربيعية",
        "page": 21
       },
       "choose": 2,
       "parts": [
        {
         "label": "x² عند x = −4",
         "answer": "16",
         "why": "الكتاب ص21",
         "marks": 2
        },
        {
         "label": "x³ عند x = −1",
         "answer": "−1",
         "why": "الكتاب ص21",
         "marks": 2
        }
       ]
      },
      {
       "key": "ب",
       "text": "جد:",
       "source": {
        "kind": "book",
        "ref": "الدالة التكعيبية",
        "page": 21
       },
       "choose": 2,
       "parts": [
        {
         "label": "x² عند x = 5",
         "answer": "25",
         "why": "الكتاب ص21",
         "marks": 2
        },
        {
         "label": "x³ عند x = 3",
         "answer": "27",
         "why": "الكتاب ص21",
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
      "r4-1-q1": "أ",
      "r4-1-q2": "أ",
      "r4-1-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "r4-1-q1": "ب",
      "r4-1-q2": "ب",
      "r4-1-q3": "ب"
     }
    }
   ],
   "pages": [
    21,
    21
   ]
  },
  {
   "id": "t-r4-2",
   "topicId": "r4-2",
   "title": "التحويلات الهندسية للدالة التربيعية",
   "totalMarks": 24,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "r4-2-q1",
     "no": 1,
     "marks": 10,
     "topicId": "r4-2",
     "level": "exam",
     "skill": "رسم",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "ارسم وبين نوع التحويل:",
       "source": {
        "kind": "book",
        "ref": "اختبار الفصل",
        "page": 31
       },
       "choose": 1,
       "parts": [
        {
         "label": "y = x² + 6",
         "answer": "انسحاب للأعلى 6، الرأس (0,6)",
         "why": "الكتاب ص31",
         "marks": 10
        }
       ]
      },
      {
       "key": "ب",
       "text": "ارسم وبين نوع التحويل:",
       "source": {
        "kind": "book",
        "ref": "اختبار الفصل",
        "page": 31
       },
       "choose": 1,
       "parts": [
        {
         "label": "y = (x−4)²",
         "answer": "انسحاب لليمين 4، الرأس (4,0)",
         "why": "الكتاب ص31",
         "marks": 10
        }
       ]
      }
     ]
    },
    {
     "id": "r4-2-q2",
     "no": 2,
     "marks": 8,
     "topicId": "r4-2",
     "level": "exam",
     "skill": "تحويلات",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "اذكر التحويل والرأس:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-4",
        "page": 25
       },
       "choose": 2,
       "parts": [
        {
         "label": "y = x² − 10",
         "answer": "للأسفل 10، (0,−10)",
         "why": "الكتاب ص25",
         "marks": 4
        },
        {
         "label": "y = −(x+1)²",
         "answer": "انعكاس ولليسار 1، (−1,0)",
         "why": "الكتاب ص25",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "اذكر التحويل والرأس:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-4",
        "page": 25
       },
       "choose": 2,
       "parts": [
        {
         "label": "y = (x−14)²",
         "answer": "لليمين 14، (14,0)",
         "why": "الكتاب ص25",
         "marks": 4
        },
        {
         "label": "y = 4 − x²",
         "answer": "انعكاس وللأعلى 4، (0,4)",
         "why": "الكتاب ص25",
         "marks": 4
        }
       ]
      }
     ]
    },
    {
     "id": "r4-2-q3",
     "no": 3,
     "marks": 6,
     "topicId": "r4-2",
     "level": "exam",
     "skill": "مدى",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "جد المجال والمدى:",
       "source": {
        "kind": "book",
        "ref": "مثال 1",
        "page": 24
       },
       "choose": 1,
       "parts": [
        {
         "label": "f(x) = x² + 5",
         "answer": "المجال R، المدى y ≥ 5",
         "why": "الكتاب ص24",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "جد المجال والمدى:",
       "source": {
        "kind": "book",
        "ref": "مثال 2",
        "page": 24
       },
       "choose": 1,
       "parts": [
        {
         "label": "f(x) = x² − 5",
         "answer": "المجال R، المدى y ≥ −5",
         "why": "الكتاب ص24",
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
      "r4-2-q1": "أ",
      "r4-2-q2": "أ",
      "r4-2-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "r4-2-q1": "ب",
      "r4-2-q2": "ب",
      "r4-2-q3": "ب"
     }
    }
   ],
   "pages": [
    22,
    22
   ]
  },
  {
   "id": "t-r4-3",
   "topicId": "r4-3",
   "title": "التحويلات الهندسية للدالة التكعيبية",
   "totalMarks": 24,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "r4-3-q1",
     "no": 1,
     "marks": 10,
     "topicId": "r4-3",
     "level": "exam",
     "skill": "رسم",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "ارسم وبين التحويل:",
       "source": {
        "kind": "book",
        "ref": "اختبار الفصل",
        "page": 31
       },
       "choose": 1,
       "parts": [
        {
         "label": "y = x³ − 6",
         "answer": "للأسفل 6، الانعطاف (0,−6)",
         "why": "الكتاب ص31",
         "marks": 10
        }
       ]
      },
      {
       "key": "ب",
       "text": "ارسم وبين التحويل:",
       "source": {
        "kind": "book",
        "ref": "اختبار الفصل",
        "page": 31
       },
       "choose": 1,
       "parts": [
        {
         "label": "y = (x+4)³",
         "answer": "لليسار 4، الانعطاف (−4,0)",
         "why": "الكتاب ص31",
         "marks": 10
        }
       ]
      }
     ]
    },
    {
     "id": "r4-3-q2",
     "no": 2,
     "marks": 8,
     "topicId": "r4-3",
     "level": "exam",
     "skill": "تحويلات",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "اذكر التحويل ونقطة الانعطاف:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-4",
        "page": 25
       },
       "choose": 2,
       "parts": [
        {
         "label": "y = x³ + 12",
         "answer": "للأعلى 12، (0,12)",
         "why": "الكتاب ص25",
         "marks": 4
        },
        {
         "label": "y = −(x−1)³",
         "answer": "انعكاس ولليمين 1، (1,0)",
         "why": "الكتاب ص25",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "اذكر التحويل ونقطة الانعطاف:",
       "source": {
        "kind": "book",
        "ref": "اختبار الفصل",
        "page": 31
       },
       "choose": 2,
       "parts": [
        {
         "label": "y = 8 − x³",
         "answer": "انعكاس وللأعلى 8، (0,8)",
         "why": "الكتاب ص31",
         "marks": 4
        },
        {
         "label": "y = (x−4)³",
         "answer": "لليمين 4، (4,0)",
         "why": "الكتاب ص31",
         "marks": 4
        }
       ]
      }
     ]
    },
    {
     "id": "r4-3-q3",
     "no": 3,
     "marks": 6,
     "topicId": "r4-3",
     "level": "exam",
     "skill": "تطبيق",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "ارسم وبين العلاقة بالأم:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-4، س30",
        "page": 25
       },
       "choose": 1,
       "parts": [
        {
         "label": "f(x) = −(x+2)³",
         "answer": "انعكاس ولليسار 2، الانعطاف (−2,0)",
         "why": "الكتاب ص25",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "ارسم وبين العلاقة بالأم:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-4، س27",
        "page": 25
       },
       "choose": 1,
       "parts": [
        {
         "label": "y = −x³ − 2",
         "answer": "انعكاس وللأسفل 2، (0,−2)",
         "why": "الكتاب ص25",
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
      "r4-3-q1": "أ",
      "r4-3-q2": "أ",
      "r4-3-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "r4-3-q1": "ب",
      "r4-3-q2": "ب",
      "r4-3-q3": "ب"
     }
    }
   ],
   "pages": [
    23,
    25
   ]
  },
  {
   "id": "t-r5-1",
   "topicId": "r5-1",
   "title": "القيمة المطلقة وخواصها",
   "totalMarks": 20,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "r5-1-q1",
     "no": 1,
     "marks": 10,
     "topicId": "r5-1",
     "level": "exam",
     "skill": "معادلة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "جد مجموعة الحل:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2023-2024، س3/ب",
        "page": 7
       },
       "choose": 1,
       "parts": [
        {
         "label": "x² + |x| − 12 = 0",
         "answer": "{−3,3}",
         "why": "الكتاب ص26",
         "marks": 10
        }
       ]
      },
      {
       "key": "ب",
       "text": "جد مجموعة الحل:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2024-2025، ورقة المدرسة",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "x²·|x| − 8 = 0",
         "answer": "{−2,2}",
         "why": "الكتاب ص26",
         "marks": 10
        }
       ]
      }
     ]
    },
    {
     "id": "r5-1-q2",
     "no": 2,
     "marks": 6,
     "topicId": "r5-1",
     "level": "exam",
     "skill": "خواص",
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
        "ref": "خواص المطلق",
        "page": 26
       },
       "choose": 2,
       "parts": [
        {
         "label": "|x·y| = ......",
         "answer": "|x|·|y|",
         "why": "الكتاب ص26",
         "marks": 3
        },
        {
         "label": "x² = ......",
         "answer": "|x|²",
         "why": "الكتاب ص26",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "خواص المطلق",
        "page": 26
       },
       "choose": 2,
       "parts": [
        {
         "label": "|x+y| ≤ ......",
         "answer": "|x|+|y|",
         "why": "الكتاب ص26",
         "marks": 3
        },
        {
         "label": "|−x| = ......",
         "answer": "|x|",
         "why": "الكتاب ص26",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "r5-1-q3",
     "no": 3,
     "marks": 4,
     "topicId": "r5-1",
     "level": "exam",
     "skill": "تحقق",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "تحقق من |x+y| ≤ |x|+|y|:",
       "source": {
        "kind": "book",
        "ref": "مثال 1",
        "page": 26
       },
       "choose": 1,
       "parts": [
        {
         "label": "x = 2, y = −6",
         "answer": "4 < 8",
         "why": "الكتاب ص26",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "تحقق من |x+y| ≤ |x|+|y|:",
       "source": {
        "kind": "book",
        "ref": "خواص المطلق",
        "page": 26
       },
       "choose": 1,
       "parts": [
        {
         "label": "x = 2, y = 6",
         "answer": "8 = 8",
         "why": "الكتاب ص26",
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
      "r5-1-q1": "أ",
      "r5-1-q2": "أ",
      "r5-1-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "r5-1-q1": "ب",
      "r5-1-q2": "ب",
      "r5-1-q3": "ب"
     }
    }
   ],
   "pages": [
    26,
    26
   ]
  },
  {
   "id": "t-r5-2",
   "topicId": "r5-2",
   "title": "دالة المطلق الأم وانسحابها",
   "totalMarks": 24,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "r5-2-q1",
     "no": 1,
     "marks": 10,
     "topicId": "r5-2",
     "level": "exam",
     "skill": "رسم",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "ارسم الدالة:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2022-2023، س1/أ ونصف السنة 2024-2025",
        "page": 19
       },
       "choose": 1,
       "parts": [
        {
         "label": "y = |x|",
         "answer": "V رأسها (0,0) وتمر بـ(±2,2)",
         "why": "الكتاب ص27",
         "marks": 10
        }
       ]
      },
      {
       "key": "ب",
       "text": "ارسم الدالة:",
       "source": {
        "kind": "sample",
        "ref": "نصف السنة 2025-2026، س2/A ونصف السنة 2023-2024، س2/أ",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "y = |x−1| + 3",
         "answer": "V رأسها (1,3) وتمر بـ(0,4) و(3,5)",
         "why": "الكتاب ص28",
         "marks": 10
        }
       ]
      }
     ]
    },
    {
     "id": "r5-2-q2",
     "no": 2,
     "marks": 8,
     "topicId": "r5-2",
     "level": "exam",
     "skill": "تحويل",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "اذكر الرأس ونوع الانسحاب:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-5",
        "page": 30
       },
       "choose": 2,
       "parts": [
        {
         "label": "y = |x−5|",
         "answer": "(5,0) لليمين",
         "why": "الكتاب ص30",
         "marks": 4
        },
        {
         "label": "y = |x| − 5",
         "answer": "(0,−5) للأسفل",
         "why": "الكتاب ص30",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "اذكر الرأس ونوع الانسحاب:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-5",
        "page": 30
       },
       "choose": 2,
       "parts": [
        {
         "label": "y = |x+6|",
         "answer": "(−6,0) لليسار",
         "why": "الكتاب ص30",
         "marks": 4
        },
        {
         "label": "y = |x+2| − 3",
         "answer": "(−2,−3)",
         "why": "الكتاب ص30",
         "marks": 4
        }
       ]
      }
     ]
    },
    {
     "id": "r5-2-q3",
     "no": 3,
     "marks": 6,
     "topicId": "r5-2",
     "level": "exam",
     "skill": "مدى",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "جد المجال والمدى:",
       "source": {
        "kind": "book",
        "ref": "مثال 4",
        "page": 29
       },
       "choose": 2,
       "parts": [
        {
         "label": "|x| + 2",
         "answer": "R و y ≥ 2",
         "why": "الكتاب ص29",
         "marks": 3
        },
        {
         "label": "|x| − 2",
         "answer": "R و y ≥ −2",
         "why": "الكتاب ص29",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "جد المجال والمدى:",
       "source": {
        "kind": "book",
        "ref": "مثال 2 و3",
        "page": 28
       },
       "choose": 2,
       "parts": [
        {
         "label": "|x| + 3",
         "answer": "R و y ≥ 3",
         "why": "الكتاب ص28",
         "marks": 3
        },
        {
         "label": "|x+2| − 3",
         "answer": "R و y ≥ −3",
         "why": "الكتاب ص28",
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
      "r5-2-q1": "أ",
      "r5-2-q2": "أ",
      "r5-2-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "r5-2-q1": "ب",
      "r5-2-q2": "ب",
      "r5-2-q3": "ب"
     }
    }
   ],
   "pages": [
    27,
    28
   ]
  },
  {
   "id": "t-r5-3",
   "topicId": "r5-3",
   "title": "انعكاس دالة المطلق والرسم بالتمدد",
   "totalMarks": 26,
   "needsPaper": true,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "r5-3-q1",
     "no": 1,
     "marks": 10,
     "topicId": "r5-3",
     "level": "exam",
     "skill": "رسم",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "ارسم باستعمال الأم والانعكاس:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-5، س16",
        "page": 30
       },
       "choose": 1,
       "parts": [
        {
         "label": "y = 6 − |x|",
         "answer": "مقلوبة رأسها (0,6) وتمر بـ(±6,0)",
         "why": "الكتاب ص30",
         "marks": 10
        }
       ]
      },
      {
       "key": "ب",
       "text": "ارسم باستعمال الأم والانعكاس:",
       "source": {
        "kind": "book",
        "ref": "اختبار الفصل",
        "page": 31
       },
       "choose": 1,
       "parts": [
        {
         "label": "y = −|x−4|",
         "answer": "مقلوبة رأسها (4,0)",
         "why": "الكتاب ص31",
         "marks": 10
        }
       ]
      }
     ]
    },
    {
     "id": "r5-3-q2",
     "no": 2,
     "marks": 8,
     "topicId": "r5-3",
     "level": "exam",
     "skill": "تحويل",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "بين نوع التحويل والرأس:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-5",
        "page": 30
       },
       "choose": 2,
       "parts": [
        {
         "label": "y = −|x+1|",
         "answer": "انعكاس ولليسار 1، (−1,0)",
         "why": "الكتاب ص30",
         "marks": 4
        },
        {
         "label": "y = −5 − |x|",
         "answer": "انعكاس وللأسفل 5، (0,−5)",
         "why": "الكتاب ص30",
         "marks": 4
        }
       ]
      },
      {
       "key": "ب",
       "text": "بين نوع التحويل والرأس:",
       "source": {
        "kind": "book",
        "ref": "اختبار الفصل",
        "page": 31
       },
       "choose": 2,
       "parts": [
        {
         "label": "y = −|x+4|",
         "answer": "انعكاس ولليسار 4، (−4,0)",
         "why": "الكتاب ص31",
         "marks": 4
        },
        {
         "label": "y = −|x| − 4",
         "answer": "انعكاس وللأسفل 4، (0,−4)",
         "why": "الكتاب ص31",
         "marks": 4
        }
       ]
      }
     ]
    },
    {
     "id": "r5-3-q3",
     "no": 3,
     "marks": 8,
     "topicId": "r5-3",
     "level": "exam",
     "skill": "رسم",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "ضع جدول قيم وارسم:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-5، س5",
        "page": 29
       },
       "choose": 1,
       "parts": [
        {
         "label": "f(x) = 2|x| + 5",
         "answer": "(0,5),(±1,7),(±2,9)",
         "why": "الكتاب ص29",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "ضع جدول قيم وارسم:",
       "source": {
        "kind": "book",
        "ref": "تمرينات 1-5، س6",
        "page": 29
       },
       "choose": 1,
       "parts": [
        {
         "label": "f(x) = 3|x+2|",
         "answer": "(−2,0),(−1,3),(0,6),(−3,3)",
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
      "r5-3-q1": "أ",
      "r5-3-q2": "أ",
      "r5-3-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "r5-3-q1": "ب",
      "r5-3-q2": "ب",
      "r5-3-q3": "ب"
     }
    }
   ],
   "pages": [
    28,
    30
   ]
  }
 ]
};
