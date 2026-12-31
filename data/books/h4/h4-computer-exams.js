export default {
 "subject": "computer",
 "grade": "h4",
 "blueprint": {
  "reviewStatus": "draft",
  "source": {
   "kind": "sample",
   "ref": "امتحان الشهر الأول للحاسوب (لا توجد ورقة سنوية، التوزيع مقترح)",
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
   "id": "t-c1-1",
   "topicId": "c1-1",
   "title": "الصيانة الوقائية للمكونات المادية",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "c1-1-q1",
     "no": 1,
     "marks": 6,
     "topicId": "c1-1",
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
        "ref": "الكتاب، الدرس 1-1",
        "page": 7
       },
       "choose": 1,
       "parts": [
        {
         "label": "الصيانة الوقائية",
         "answer": "العناية الدورية بالمكونات المادية تجنباً لحدوث خلل مستقبلاً",
         "why": "الكتاب ص7",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "الكتاب، الدرس 1-1",
        "page": 7
       },
       "choose": 1,
       "parts": [
        {
         "label": "صيانة الحاسوب",
         "answer": "إجراءات لتشخيص وإزالة مشكلة وضمان العمل بالشكل الأمثل",
         "why": "الكتاب ص7",
         "marks": 6
        }
       ]
      }
     ]
    },
    {
     "id": "c1-1-q2",
     "no": 2,
     "marks": 6,
     "topicId": "c1-1",
     "level": "exam",
     "skill": "فراغ",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "أكمل وأجب:",
       "source": {
        "kind": "sample",
        "ref": "امتحان الشهر الأول للحاسوب (أرشيف الرابع)",
        "page": 1
       },
       "choose": 2,
       "parts": [
        {
         "label": "...... هي العناية بالمكونات المادية تجنباً لحدوث أي خلل",
         "answer": "الصيانة الوقائية",
         "why": "الكتاب ص7",
         "marks": 3
        },
        {
         "label": "عدد أهم أنواع صيانة الحاسوب",
         "answer": "وقائية، تصحيحية، تكيفية",
         "why": "الكتاب ص7",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل وأجب:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 9
       },
       "choose": 2,
       "parts": [
        {
         "label": "أداة أساسية لتنظيف المراوح",
         "answer": "علبة الهواء المضغوط",
         "why": "الكتاب ص9",
         "marks": 3
        },
        {
         "label": "تنظف الشاشة بـ",
         "answer": "منظف النوافذ وقماش قطني",
         "why": "الكتاب ص9",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "c1-1-q3",
     "no": 3,
     "marks": 8,
     "topicId": "c1-1",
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
        "ref": "مراجعة الفصل",
        "page": 15
       },
       "choose": 1,
       "parts": [
        {
         "label": "كيف تعالج تراكم الغبار على لوحة المفاتيح؟",
         "answer": "قماش مبلل بكحول طبي وهواء مضغوط بفوهة طويلة",
         "why": "الكتاب ص8",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 9
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما إجراءات تنظيف الطابعة؟",
         "answer": "إطفاؤها، إزالة خزان الحبر، قماش جاف، منفاخ هواء، ثم ورقة اختبار",
         "why": "الكتاب ص9",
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
      "c1-1-q1": "أ",
      "c1-1-q2": "أ",
      "c1-1-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "c1-1-q1": "ب",
      "c1-1-q2": "ب",
      "c1-1-q3": "ب"
     }
    }
   ],
   "pages": [
    6,
    10
   ]
  },
  {
   "id": "t-c1-2",
   "topicId": "c1-2",
   "title": "الصيانة التصحيحية للمكونات المادية",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "c1-2-q1",
     "no": 1,
     "marks": 8,
     "topicId": "c1-2",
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
        "ref": "امتحان الشهر الأول للحاسوب",
        "page": 2
       },
       "choose": 1,
       "parts": [
        {
         "label": "من أهم أعطال سواقة الأقراص المدمجة؟ (عطل واحد)",
         "answer": "عدم القدرة على القراءة، أو فشل التسجيل",
         "why": "الكتاب ص12",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "مراجعة الدرس",
        "page": 13
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما سبب توقف لوحة المفاتيح كلياً أو جزئياً؟",
         "answer": "فصل الموصل أو قطع في التوصيلات",
         "why": "الكتاب ص11",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "c1-2-q2",
     "no": 2,
     "marks": 6,
     "topicId": "c1-2",
     "level": "exam",
     "skill": "أعطال",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "شخّص اثنين:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 12
       },
       "choose": 2,
       "parts": [
        {
         "label": "ارتفاع حرارة المعالج",
         "answer": "جفاف المعجون أو توقف المروحة أو حرارة المكان",
         "why": "الكتاب ص12",
         "marks": 3
        },
        {
         "label": "طباعة رموز غريبة",
         "answer": "موصل سيئ أو تعريف غير صحيح",
         "why": "الكتاب ص13",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "شخّص اثنين:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 11
       },
       "choose": 2,
       "parts": [
        {
         "label": "الفأرة لا تستجيب",
         "answer": "موصل غير صحيح، ويفضل استبدالها",
         "why": "الكتاب ص11",
         "marks": 3
        },
        {
         "label": "الماسح لا يعمل",
         "answer": "تأكد من الطاقة وموصل البيانات والتعريف",
         "why": "الكتاب ص11",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "c1-2-q3",
     "no": 3,
     "marks": 6,
     "topicId": "c1-2",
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
        "ref": "مراجعة الفصل",
        "page": 14
       },
       "choose": 2,
       "parts": [
        {
         "label": "ظهور خطوط على الشاشة يدل على عطل في الشاشة أو ...... أو ناقل البيانات",
         "answer": "بطاقة الشاشة",
         "why": "الكتاب ص13",
         "marks": 3
        },
        {
         "label": "إذا استمر عطل الماسح نرجع إلى ......",
         "answer": "فني متخصص",
         "why": "الكتاب ص11",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "مراجعة الفصل",
        "page": 14
       },
       "choose": 2,
       "parts": [
        {
         "label": "جفاف معجون التبريد يسبب ......",
         "answer": "ارتفاع حرارة المعالج",
         "why": "الكتاب ص12",
         "marks": 3
        },
        {
         "label": "...... يسبب عدم القراءة من القرص المدمج",
         "answer": "تجمع الغبار على العدسة",
         "why": "الكتاب ص12",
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
      "c1-2-q1": "أ",
      "c1-2-q2": "أ",
      "c1-2-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "c1-2-q1": "ب",
      "c1-2-q2": "ب",
      "c1-2-q3": "ب"
     }
    }
   ],
   "pages": [
    11,
    15
   ]
  },
  {
   "id": "t-c2-1",
   "topicId": "c2-1",
   "title": "الصيانة الوقائية للبرمجيات",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "c2-1-q1",
     "no": 1,
     "marks": 8,
     "topicId": "c2-1",
     "level": "exam",
     "skill": "خطوات",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عدد:",
       "source": {
        "kind": "sample",
        "ref": "امتحان الشهر الأول للحاسوب",
        "page": 1
       },
       "choose": 1,
       "parts": [
        {
         "label": "خطوات تحديث Windows",
         "answer": "Start ثم Settings، Update & Security، Windows Update، Check for Update",
         "why": "الكتاب ص17",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "عدد:",
       "source": {
        "kind": "sample",
        "ref": "امتحان الشهر الأول للحاسوب",
        "page": 2
       },
       "choose": 1,
       "parts": [
        {
         "label": "تتبع مسار إعادة تشغيل الحاسوب",
         "answer": "Start ثم Power ثم Restart",
         "why": "الكتاب ص20",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "c2-1-q2",
     "no": 2,
     "marks": 6,
     "topicId": "c2-1",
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
        "ref": "امتحان الشهر الأول للحاسوب",
        "page": 1
       },
       "choose": 2,
       "parts": [
        {
         "label": "...... هي إصدار جديد من التطبيق نفسه بتحسينات جوهرية",
         "answer": "الترقية",
         "why": "الكتاب ص18",
         "marks": 3
        },
        {
         "label": "من أهم إجراءات صيانة نظام التشغيل ...... و ......",
         "answer": "فحص الأقراص وإلغاء تجزئة القرص",
         "why": "الكتاب ص19",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 17
       },
       "choose": 2,
       "parts": [
        {
         "label": "تحديث النظام من الصيانة ......",
         "answer": "الوقائية",
         "why": "الكتاب ص17",
         "marks": 3
        },
        {
         "label": "يمكن جدولة Optimize يومياً أو أسبوعياً أو ......",
         "answer": "شهرياً",
         "why": "الكتاب ص20",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "c2-1-q3",
     "no": 3,
     "marks": 6,
     "topicId": "c2-1",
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
        "ref": "مراجعة الدرس",
        "page": 21
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما الغرض من Disk Defragment؟",
         "answer": "تجميع البيانات متجاورة وتسريع الوصول",
         "why": "الكتاب ص19",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 17
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما أثر إهمال تحديث النظام؟",
         "answer": "عدم توافق بعض التطبيقات أو الإصابة ببرمجيات خبيثة",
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
      "c2-1-q1": "أ",
      "c2-1-q2": "أ",
      "c2-1-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "c2-1-q1": "ب",
      "c2-1-q2": "ب",
      "c2-1-q3": "ب"
     }
    }
   ],
   "pages": [
    16,
    21
   ]
  },
  {
   "id": "t-c2-2",
   "topicId": "c2-2",
   "title": "الصيانة التصحيحية للبرمجيات",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "c2-2-q1",
     "no": 1,
     "marks": 8,
     "topicId": "c2-2",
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
        "ref": "امتحان الشهر الأول للحاسوب",
        "page": 2
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما وظيفة Repair؟",
         "answer": "إصلاح أخطاء ملفات التطبيق بإعادة تحميل السليمة",
         "why": "الكتاب ص24",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "مراجعة الدرس",
        "page": 24
       },
       "choose": 1,
       "parts": [
        {
         "label": "قارن بين Modify وRemove",
         "answer": "Modify يعدل الخصائص، وRemove يزيل التطبيق كاملاً",
         "why": "الكتاب ص24",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "c2-2-q2",
     "no": 2,
     "marks": 6,
     "topicId": "c2-2",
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
        "ref": "امتحان الشهر الأول للحاسوب",
        "page": 2
       },
       "choose": 2,
       "parts": [
        {
         "label": "برنامج مسؤول عن كل ما يلزم لتثبيت التطبيق اسمه ......",
         "answer": "Setup",
         "why": "الكتاب ص22",
         "marks": 3
        },
        {
         "label": "للتأكد من أن التطبيق نسخة أصلية نتأكد أنه ......",
         "answer": "مرخص",
         "why": "الكتاب ص22",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 23
       },
       "choose": 2,
       "parts": [
        {
         "label": "إزالة ملفات تطبيق من النظام تسمى ......",
         "answer": "إلغاء التثبيت",
         "why": "الكتاب ص23",
         "marks": 3
        },
        {
         "label": "نلغي التثبيت من Settings ثم ......",
         "answer": "Apps",
         "why": "الكتاب ص23",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "c2-2-q3",
     "no": 3,
     "marks": 6,
     "topicId": "c2-2",
     "level": "exam",
     "skill": "خطوات",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "رتب:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 22
       },
       "choose": 1,
       "parts": [
        {
         "label": "خطوات تثبيت تطبيق",
         "answer": "التأكد من الترخيص والمساحة، فتح القرص، Setup، Yes، Next، رمز التفعيل",
         "why": "الكتاب ص22",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "رتب:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 23
       },
       "choose": 1,
       "parts": [
        {
         "label": "خطوات إلغاء التثبيت",
         "answer": "Start، Settings، Apps، Apps & Features، Uninstall ثم التأكيد",
         "why": "الكتاب ص23",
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
      "c2-2-q1": "أ",
      "c2-2-q2": "أ",
      "c2-2-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "c2-2-q1": "ب",
      "c2-2-q2": "ب",
      "c2-2-q3": "ب"
     }
    }
   ],
   "pages": [
    22,
    24
   ]
  },
  {
   "id": "t-c2-3",
   "topicId": "c2-3",
   "title": "إدارة القرص الصلب",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "c2-3-q1",
     "no": 1,
     "marks": 8,
     "topicId": "c2-3",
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
        "ref": "مراجعة الفصل",
        "page": 31
       },
       "choose": 1,
       "parts": [
        {
         "label": "قارن بين FAT32 وNTFS",
         "answer": "FAT32 للوحدات الصغيرة والأنظمة القديمة؛ NTFS أحدث وأكثر أمناً ويدعم الكبير",
         "why": "الكتاب ص29",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "مراجعة الدرس",
        "page": 29
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما الغاية من تقسيم القرص؟",
         "answer": "فصل الملفات، تعدد الأنظمة، سرعة الوصول",
         "why": "الكتاب ص26",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "c2-3-q2",
     "no": 2,
     "marks": 6,
     "topicId": "c2-3",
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
        "ref": "مراجعة الفصل",
        "page": 30
       },
       "choose": 2,
       "parts": [
        {
         "label": "أمر ...... أولى إجراءات التقسيم",
         "answer": "Shrink Volume",
         "why": "الكتاب ص27",
         "marks": 3
        },
        {
         "label": "حجم الجزء قبل التقسيم في حقل ......",
         "answer": "Total size before shrink",
         "why": "الكتاب ص27",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 28
       },
       "choose": 2,
       "parts": [
        {
         "label": "لدمج المساحة الحرة مع تقسيم نختار ......",
         "answer": "Extend Volume",
         "why": "الكتاب ص28",
         "marks": 3
        },
        {
         "label": "لإزالة تقسيم نختار ......",
         "answer": "Delete Volume",
         "why": "الكتاب ص28",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "c2-3-q3",
     "no": 3,
     "marks": 6,
     "topicId": "c2-3",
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
        "ref": "الكتاب",
        "page": 28
       },
       "choose": 1,
       "parts": [
        {
         "label": "تهيئة محرك الأقراص",
         "answer": "إعداد القرص بحذف بياناته وإنشاء نظام ملفات",
         "why": "الكتاب ص28",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 28
       },
       "choose": 1,
       "parts": [
        {
         "label": "إلغاء تقسيم القرص",
         "answer": "دمج سعة تقسيم مع تقسيم آخر",
         "why": "الكتاب ص28",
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
      "c2-3-q1": "أ",
      "c2-3-q2": "أ",
      "c2-3-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "c2-3-q1": "ب",
      "c2-3-q2": "ب",
      "c2-3-q3": "ب"
     }
    }
   ],
   "pages": [
    25,
    31
   ]
  },
  {
   "id": "t-c3-1",
   "topicId": "c3-1",
   "title": "PowerPoint: الواجهة وقائمة ملف",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "c3-1-q1",
     "no": 1,
     "marks": 8,
     "topicId": "c3-1",
     "level": "exam",
     "skill": "عدد",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عدد:",
       "source": {
        "kind": "book",
        "ref": "مراجعة الدرس",
        "page": 40
       },
       "choose": 1,
       "parts": [
        {
         "label": "أهم مميزات PowerPoint",
         "answer": "نصوص وصور وصوت وفيديو، رسم أشكال، حركات، تحكم بالعرض، نشر ويب",
         "why": "الكتاب ص34",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "عدد:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 36
       },
       "choose": 1,
       "parts": [
        {
         "label": "أجزاء النافذة الرئيسة",
         "answer": "العنوان، التبويبات، عرض الشرائح، العمل، الحالة",
         "why": "الكتاب ص36",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "c3-1-q2",
     "no": 2,
     "marks": 6,
     "topicId": "c3-1",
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
        "ref": "مراجعة الفصل",
        "page": 55
       },
       "choose": 2,
       "parts": [
        {
         "label": "المنطقة التي تتيح بناء الشريحة تسمى ......",
         "answer": "منطقة العمل",
         "why": "الكتاب ص37",
         "marks": 3
        },
        {
         "label": "نعرف حجم الملف بالأمر ......",
         "answer": "Info",
         "why": "الكتاب ص37",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 39
       },
       "choose": 2,
       "parts": [
        {
         "label": "صيغة الحفظ كصورة ......",
         "answer": "jpeg",
         "why": "الكتاب ص39",
         "marks": 3
        },
        {
         "label": "صيغة إصدار 2003 ......",
         "answer": "ppt",
         "why": "الكتاب ص39",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "c3-1-q3",
     "no": 3,
     "marks": 6,
     "topicId": "c3-1",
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
        "ref": "مراجعة الفصل",
        "page": 55
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما وظيفة PowerPoint؟",
         "answer": "إنشاء وعرض شرائح لدعم عرض تقديمي",
         "why": "الكتاب ص34",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 38
       },
       "choose": 1,
       "parts": [
        {
         "label": "كيف تفتح عرضاً محفوظاً؟",
         "answer": "File ثم Open ثم Browse واختيار الملف ثم Open",
         "why": "الكتاب ص38",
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
      "c3-1-q1": "أ",
      "c3-1-q2": "أ",
      "c3-1-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "c3-1-q1": "ب",
      "c3-1-q2": "ب",
      "c3-1-q3": "ب"
     }
    }
   ],
   "pages": [
    32,
    40
   ]
  },
  {
   "id": "t-c3-2",
   "topicId": "c3-2",
   "title": "PowerPoint: تبويبا Home وInsert",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "c3-2-q1",
     "no": 1,
     "marks": 8,
     "topicId": "c3-2",
     "level": "exam",
     "skill": "خطوات",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "وضح:",
       "source": {
        "kind": "book",
        "ref": "مراجعة الدرس",
        "page": 47
       },
       "choose": 1,
       "parts": [
        {
         "label": "إدراج صورة إلى الشريحة",
         "answer": "وضع المؤشر، Insert، Picture، تحديد الملف، Open",
         "why": "الكتاب ص46",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "وضح:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 45
       },
       "choose": 1,
       "parts": [
        {
         "label": "إدراج جدول",
         "answer": "Insert، Table، Insert Table، تحديد الأعمدة والصفوف، Ok",
         "why": "الكتاب ص45",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "c3-2-q2",
     "no": 2,
     "marks": 6,
     "topicId": "c3-2",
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
        "ref": "مراجعة الفصل",
        "page": 55
       },
       "choose": 2,
       "parts": [
        {
         "label": "أوامر مجموعة Font تتم على نص ......",
         "answer": "محدد",
         "why": "الكتاب ص42",
         "marks": 3
        },
        {
         "label": "تنسق مجموعة Paragraph الفقرات من حيث ......",
         "answer": "الاتجاه والمحاذاة والمسافة بين الأسطر",
         "why": "الكتاب ص43",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 42
       },
       "choose": 2,
       "parts": [
        {
         "label": "لإضافة شريحة نختار ......",
         "answer": "New Slide",
         "why": "الكتاب ص42",
         "marks": 3
        },
        {
         "label": "للبحث عن كلمة نستعمل ......",
         "answer": "Find",
         "why": "الكتاب ص44",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "c3-2-q3",
     "no": 3,
     "marks": 6,
     "topicId": "c3-2",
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
        "ref": "الكتاب",
        "page": 41
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما وظيفة Format Painter؟",
         "answer": "نسخ تنسيق نص ونقله إلى نص آخر",
         "why": "الكتاب ص41",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 45
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما وظيفة تبويب Insert؟",
         "answer": "إدراج الكائنات كالجداول والصور والأشكال الذكية",
         "why": "الكتاب ص45",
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
      "c3-2-q1": "أ",
      "c3-2-q2": "أ",
      "c3-2-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "c3-2-q1": "ب",
      "c3-2-q2": "ب",
      "c3-2-q3": "ب"
     }
    }
   ],
   "pages": [
    41,
    47
   ]
  },
  {
   "id": "t-c3-3",
   "topicId": "c3-3",
   "title": "PowerPoint: التصميم والانتقالات",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "c3-3-q1",
     "no": 1,
     "marks": 8,
     "topicId": "c3-3",
     "level": "exam",
     "skill": "خطوات",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "وضح:",
       "source": {
        "kind": "book",
        "ref": "مراجعة الدرس",
        "page": 51
       },
       "choose": 1,
       "parts": [
        {
         "label": "تغيير حجم الشريحة",
         "answer": "Design ثم Slide Size واختيار النسبة",
         "why": "الكتاب ص49",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "وضح:",
       "source": {
        "kind": "book",
        "ref": "مراجعة الدرس",
        "page": 51
       },
       "choose": 1,
       "parts": [
        {
         "label": "إضافة صوت عند الانتقال",
         "answer": "Transitions، Timing، Sound واختيار الملف",
         "why": "الكتاب ص50",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "c3-3-q2",
     "no": 2,
     "marks": 6,
     "topicId": "c3-3",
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
        "ref": "مراجعة الدرس",
        "page": 51
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما وظيفة Design؟",
         "answer": "التحكم بلون وخلفية وحجم ونمط الشرائح",
         "why": "الكتاب ص48",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 49
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما وظيفة Transitions؟",
         "answer": "إضافة تأثيرات الانتقال وضبطها",
         "why": "الكتاب ص49",
         "marks": 6
        }
       ]
      }
     ]
    },
    {
     "id": "c3-3-q3",
     "no": 3,
     "marks": 6,
     "topicId": "c3-3",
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
        "ref": "الكتاب",
        "page": 50
       },
       "choose": 2,
       "parts": [
        {
         "label": "للتحديد التلقائي نفعل خيار ......",
         "answer": "After",
         "why": "الكتاب ص50",
         "marks": 3
        },
        {
         "label": "لتطبيق التأثير على الكل ......",
         "answer": "Apply To All",
         "why": "الكتاب ص50",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 49
       },
       "choose": 2,
       "parts": [
        {
         "label": "يتحكم بلون ونوع الخط للنمط ......",
         "answer": "Variant",
         "why": "الكتاب ص49",
         "marks": 3
        },
        {
         "label": "اختيار تأثير للانتقالة من ......",
         "answer": "Effect Options",
         "why": "الكتاب ص50",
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
      "c3-3-q1": "أ",
      "c3-3-q2": "أ",
      "c3-3-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "c3-3-q1": "ب",
      "c3-3-q2": "ب",
      "c3-3-q3": "ب"
     }
    }
   ],
   "pages": [
    48,
    51
   ]
  },
  {
   "id": "t-c3-4",
   "topicId": "c3-4",
   "title": "PowerPoint: الحركات وعرض الشرائح",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "c3-4-q1",
     "no": 1,
     "marks": 8,
     "topicId": "c3-4",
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
        "ref": "مراجعة الفصل",
        "page": 55
       },
       "choose": 1,
       "parts": [
        {
         "label": "أهم إعدادات Slide Show",
         "answer": "من البداية، من الحالية، مباشر، مخصص، إعدادات، إخفاء، تمرين، تسجيل",
         "why": "الكتاب ص54",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "مراجعة الدرس",
        "page": 54
       },
       "choose": 1,
       "parts": [
        {
         "label": "كيف تحدد وقت عرض كل كائن؟",
         "answer": "Animations ثم Timing: Duration وDelay",
         "why": "الكتاب ص53",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "c3-4-q2",
     "no": 2,
     "marks": 6,
     "topicId": "c3-4",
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
        "ref": "مراجعة الفصل",
        "page": 55
       },
       "choose": 2,
       "parts": [
        {
         "label": "توقيتات حركة الكائنات في مجموعة ......",
         "answer": "Timing",
         "why": "الكتاب ص53",
         "marks": 3
        },
        {
         "label": "لإخفاء شريحة نختار ......",
         "answer": "Hide Slide",
         "why": "الكتاب ص54",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 54
       },
       "choose": 2,
       "parts": [
        {
         "label": "العرض من الشريحة المحددة ......",
         "answer": "From Current Slide",
         "why": "الكتاب ص54",
         "marks": 3
        },
        {
         "label": "عرض شرائح منتقاة ......",
         "answer": "Custom Slide Show",
         "why": "الكتاب ص54",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "c3-4-q3",
     "no": 3,
     "marks": 6,
     "topicId": "c3-4",
     "level": "exam",
     "skill": "قارن",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "قارن:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 53
       },
       "choose": 1,
       "parts": [
        {
         "label": "With Previous وAfter Previous",
         "answer": "الأولى مع السابقة، والثانية بعد انتهائها",
         "why": "الكتاب ص53",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "قارن:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 54
       },
       "choose": 1,
       "parts": [
        {
         "label": "From Beginning وFrom Current Slide",
         "answer": "الأولى من أول شريحة، والثانية من الحالية",
         "why": "الكتاب ص54",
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
      "c3-4-q1": "أ",
      "c3-4-q2": "أ",
      "c3-4-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "c3-4-q1": "ب",
      "c3-4-q2": "ب",
      "c3-4-q3": "ب"
     }
    }
   ],
   "pages": [
    52,
    55
   ]
  },
  {
   "id": "t-c4-1",
   "topicId": "c4-1",
   "title": "Publisher: الواجهة وقائمة ملف",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "c4-1-q1",
     "no": 1,
     "marks": 8,
     "topicId": "c4-1",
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
        "ref": "الكتاب",
        "page": 57
       },
       "choose": 1,
       "parts": [
        {
         "label": "بماذا يتميز Publisher؟",
         "answer": "عناصر مطبوعة متنوعة، قوالب، مساحة عمل مرنة، طباعة وحفظ بصيغ",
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
        "ref": "مراجعة الدرس",
        "page": 63
       },
       "choose": 1,
       "parts": [
        {
         "label": "وضح طرائق تشغيله",
         "answer": "Start ثم All Programs، أو البحث، أو أيقونة سطح المكتب",
         "why": "الكتاب ص58",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "c4-1-q2",
     "no": 2,
     "marks": 6,
     "topicId": "c4-1",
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
        "ref": "مراجعة الفصل",
        "page": 71
       },
       "choose": 2,
       "parts": [
        {
         "label": "حجم ملف Publisher نعرفه من الأمر ......",
         "answer": "Info",
         "why": "الكتاب ص61",
         "marks": 3
        },
        {
         "label": "نغلقه بالمفتاحين ......",
         "answer": "Alt+F4",
         "why": "الكتاب ص59",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 62
       },
       "choose": 2,
       "parts": [
        {
         "label": "لفتح قالب محفوظ نختار ......",
         "answer": "Open",
         "why": "الكتاب ص62",
         "marks": 3
        },
        {
         "label": "للحفظ باسم جديد ......",
         "answer": "Save As",
         "why": "الكتاب ص62",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "c4-1-q3",
     "no": 3,
     "marks": 6,
     "topicId": "c4-1",
     "level": "exam",
     "skill": "عدد",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عدد:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 59
       },
       "choose": 1,
       "parts": [
        {
         "label": "أجزاء النافذة الرئيسة",
         "answer": "العنوان، التبويبات، عرض الصفحات، العمل، الحالة",
         "why": "الكتاب ص59",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "عدد:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 59
       },
       "choose": 1,
       "parts": [
        {
         "label": "طرائق الإغلاق",
         "answer": "زر الإغلاق، File ثم Close، Alt+F4",
         "why": "الكتاب ص59",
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
      "c4-1-q1": "أ",
      "c4-1-q2": "أ",
      "c4-1-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "c4-1-q1": "ب",
      "c4-1-q2": "ب",
      "c4-1-q3": "ب"
     }
    }
   ],
   "pages": [
    56,
    63
   ]
  },
  {
   "id": "t-c4-2",
   "topicId": "c4-2",
   "title": "Publisher: تبويبا Home وInsert",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "c4-2-q1",
     "no": 1,
     "marks": 8,
     "topicId": "c4-2",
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
        "ref": "مراجعة الدرس",
        "page": 70
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما الحافظة وأهم أوامرها؟",
         "answer": "مجموعة Cut وCopy وPaste وFormat Painter",
         "why": "الكتاب ص64",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 67
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما صندوق النص وما وظيفته؟",
         "answer": "إطار لإدخال النص ويمكن ربطه بآخر",
         "why": "الكتاب ص67",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "c4-2-q2",
     "no": 2,
     "marks": 6,
     "topicId": "c4-2",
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
        "ref": "مراجعة الفصل",
        "page": 71
       },
       "choose": 2,
       "parts": [
        {
         "label": "القص والنسخ واللصق في مجموعة ......",
         "answer": "الحافظة Clipboard",
         "why": "الكتاب ص64",
         "marks": 3
        },
        {
         "label": "يستخدم الأمر ...... لإدراج الإعلانات",
         "answer": "Advertisement",
         "why": "الكتاب ص69",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 69
       },
       "choose": 2,
       "parts": [
        {
         "label": "لإدراج إطار نستعمل ......",
         "answer": "Borders & Accents",
         "why": "الكتاب ص69",
         "marks": 3
        },
        {
         "label": "لإدراج تقويم ......",
         "answer": "Calendar",
         "why": "الكتاب ص69",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "c4-2-q3",
     "no": 3,
     "marks": 6,
     "topicId": "c4-2",
     "level": "exam",
     "skill": "خطوات",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "وضح:",
       "source": {
        "kind": "book",
        "ref": "مراجعة الدرس",
        "page": 70
       },
       "choose": 1,
       "parts": [
        {
         "label": "تطبيق نمط جاهز",
         "answer": "تحديد النص ثم Home ثم Style واختيار النمط",
         "why": "الكتاب ص66",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "وضح:",
       "source": {
        "kind": "book",
        "ref": "مراجعة الفصل",
        "page": 71
       },
       "choose": 1,
       "parts": [
        {
         "label": "تغيير لون نص",
         "answer": "تحديده ثم Font Color من مجموعة الخط",
         "why": "الكتاب ص65",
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
      "c4-2-q1": "أ",
      "c4-2-q2": "أ",
      "c4-2-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "c4-2-q1": "ب",
      "c4-2-q2": "ب",
      "c4-2-q3": "ب"
     }
    }
   ],
   "pages": [
    64,
    71
   ]
  },
  {
   "id": "t-c5-1",
   "topicId": "c5-1",
   "title": "أهمية التكرار وحلقة التكرار",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "c5-1-q1",
     "no": 1,
     "marks": 6,
     "topicId": "c5-1",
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
        "ref": "الكتاب",
        "page": 75
       },
       "choose": 1,
       "parts": [
        {
         "label": "حلقة التكرار",
         "answer": "عمليات تتكرر حتى يتحقق شرط التوقف",
         "why": "الكتاب ص75",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "مراجعة الدرس",
        "page": 77
       },
       "choose": 1,
       "parts": [
        {
         "label": "جسم حلقة التكرار",
         "answer": "العمليات المطلوب تكرارها",
         "why": "الكتاب ص76",
         "marks": 6
        }
       ]
      }
     ]
    },
    {
     "id": "c5-1-q2",
     "no": 2,
     "marks": 8,
     "topicId": "c5-1",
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
        "ref": "مراجعة الدرس",
        "page": 77
       },
       "choose": 1,
       "parts": [
        {
         "label": "عدد أجزاء الحلقة",
         "answer": "متغير التحكم (تهيئة واختبار وتحديث) وجسم الحلقة",
         "why": "الكتاب ص76",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "مراجعة الفصل",
        "page": 84
       },
       "choose": 1,
       "parts": [
        {
         "label": "ماذا يحصل إذا وضع التعبير الاختباري في البداية؟",
         "answer": "يفحص قبل التنفيذ، وإن لم يتحقق لا ينفذ الجسم",
         "why": "الكتاب ص76",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "c5-1-q3",
     "no": 3,
     "marks": 6,
     "topicId": "c5-1",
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
        "ref": "مراجعة الفصل",
        "page": 83
       },
       "choose": 2,
       "parts": [
        {
         "label": "LCV اختصار لـ ......",
         "answer": "Loop Control Variable",
         "why": "الكتاب ص76",
         "marks": 3
        },
        {
         "label": "يحدث تحديث العداد في ...... الحلقة",
         "answer": "جسم",
         "why": "الكتاب ص76",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 74
       },
       "choose": 2,
       "parts": [
        {
         "label": "من تطبيقات التكرار في الأجهزة ......",
         "answer": "المؤقتات",
         "why": "الكتاب ص74",
         "marks": 3
        },
        {
         "label": "المعلومات المتكررة ...... جيداً",
         "answer": "تُتذكر",
         "why": "الكتاب ص74",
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
      "c5-1-q1": "أ",
      "c5-1-q2": "أ",
      "c5-1-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "c5-1-q1": "ب",
      "c5-1-q2": "ب",
      "c5-1-q3": "ب"
     }
    }
   ],
   "pages": [
    72,
    77
   ]
  },
  {
   "id": "t-c5-2",
   "topicId": "c5-2",
   "title": "تمثيل التكرار بالمخطط الانسيابي",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "c5-2-q1",
     "no": 1,
     "marks": 8,
     "topicId": "c5-2",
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
        "ref": "مراجعة الدرس",
        "page": 82
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما أهمية المخططات الانسيابية؟",
         "answer": "تتبع الخطوات المنطقية وتسهيل كتابة البرنامج",
         "why": "الكتاب ص78",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "مراجعة الدرس",
        "page": 82
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما أهمية العداد؟",
         "answer": "عد مرات العملية واعتماد الشرط عليه",
         "why": "الكتاب ص79",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "c5-2-q2",
     "no": 2,
     "marks": 6,
     "topicId": "c5-2",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "احسب:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 80
       },
       "choose": 2,
       "parts": [
        {
         "label": "عداد يبدأ 2 وزيادته 2 لخمس دورات",
         "answer": "12",
         "why": "الكتاب ص80",
         "marks": 3
        },
        {
         "label": "عداد يبدأ 10 وينقص 1 لعشر دورات",
         "answer": "0",
         "why": "الكتاب ص82",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "احسب:",
       "source": {
        "kind": "book",
        "ref": "مراجعة الدرس",
        "page": 82
       },
       "choose": 2,
       "parts": [
        {
         "label": "عداد يبدأ 20 ويزيد 0.5 لعشر دورات",
         "answer": "25",
         "why": "الكتاب ص82",
         "marks": 3
        },
        {
         "label": "عداد يبدأ 8 ويتغير −2 لخمس دورات",
         "answer": "−2",
         "why": "الكتاب ص83",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "c5-2-q3",
     "no": 3,
     "marks": 6,
     "topicId": "c5-2",
     "level": "exam",
     "skill": "خوارزمية",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "اكتب خوارزمية:",
       "source": {
        "kind": "book",
        "ref": "مثال الكتاب",
        "page": 81
       },
       "choose": 1,
       "parts": [
        {
         "label": "طباعة y = 25 − x للأعداد 1 إلى 25",
         "answer": "x=1، إن x<=25 احسب y واطبع، x=x+1 وكرر، النهاية",
         "why": "الكتاب ص81",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "اكتب خوارزمية:",
       "source": {
        "kind": "book",
        "ref": "مراجعة الفصل",
        "page": 84
       },
       "choose": 1,
       "parts": [
        {
         "label": "طباعة الأعداد الفردية من 1 إلى 10",
         "answer": "i=1، إن i<=10 اطبع i، i=i+2 وكرر",
         "why": "الكتاب ص84",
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
      "c5-2-q1": "أ",
      "c5-2-q2": "أ",
      "c5-2-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "c5-2-q1": "ب",
      "c5-2-q2": "ب",
      "c5-2-q3": "ب"
     }
    }
   ],
   "pages": [
    78,
    84
   ]
  },
  {
   "id": "t-c6-1",
   "topicId": "c6-1",
   "title": "جمل التكرار في Scratch",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "c6-1-q1",
     "no": 1,
     "marks": 8,
     "topicId": "c6-1",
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
        "ref": "مراجعة الدرس",
        "page": 90
       },
       "choose": 1,
       "parts": [
        {
         "label": "عدد لبنات التكرار",
         "answer": "repeat وforever وrepeat until",
         "why": "الكتاب ص87",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "مراجعة الدرس",
        "page": 90
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما أهمية المنصة وقائمة اللبنات؟",
         "answer": "المنصة تعرض التنفيذ، والقائمة تضم اللبنات بحسب عملها",
         "why": "الكتاب ص86",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "c6-1-q2",
     "no": 2,
     "marks": 6,
     "topicId": "c6-1",
     "level": "exam",
     "skill": "قارن",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "قارن:",
       "source": {
        "kind": "book",
        "ref": "تفكير ناقد",
        "page": 90
       },
       "choose": 1,
       "parts": [
        {
         "label": "repeat وforever",
         "answer": "الأولى بعدد محدد وتتوقف بعده، والثانية بلا نهاية",
         "why": "الكتاب ص87",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "قارن:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 89
       },
       "choose": 1,
       "parts": [
        {
         "label": "repeat وrepeat until",
         "answer": "الأولى بعدد، والثانية بشرط",
         "why": "الكتاب ص89",
         "marks": 6
        }
       ]
      }
     ]
    },
    {
     "id": "c6-1-q3",
     "no": 3,
     "marks": 6,
     "topicId": "c6-1",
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
        "ref": "مراجعة الفصل",
        "page": 103
       },
       "choose": 2,
       "parts": [
        {
         "label": "توجد لبنات التكرار في مجموعة ......",
         "answer": "Control",
         "why": "الكتاب ص87",
         "marks": 3
        },
        {
         "label": "إضافة وحذف الكائن من نافذة ......",
         "answer": "Sprites",
         "why": "الكتاب ص87",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 86
       },
       "choose": 2,
       "parts": [
        {
         "label": "لغة Scratch برمجة ......",
         "answer": "مرئية",
         "why": "الكتاب ص86",
         "marks": 3
        },
        {
         "label": "يظهر الناتج على ......",
         "answer": "المنصة",
         "why": "الكتاب ص87",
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
      "c6-1-q1": "أ",
      "c6-1-q2": "أ",
      "c6-1-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "c6-1-q1": "ب",
      "c6-1-q2": "ب",
      "c6-1-q3": "ب"
     }
    }
   ],
   "pages": [
    85,
    90
   ]
  },
  {
   "id": "t-c6-2",
   "topicId": "c6-2",
   "title": "برامج المجموع والمعدل والأعداد الزوجية",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "c6-2-q1",
     "no": 1,
     "marks": 8,
     "topicId": "c6-2",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "اكتب خوارزمية:",
       "source": {
        "kind": "book",
        "ref": "مثال 1",
        "page": 91
       },
       "choose": 1,
       "parts": [
        {
         "label": "مجموع ومعدل 1 إلى 10",
         "answer": "sum=0, i=1، ما دام i<=10 أضف i وزده، ثم sum/10",
         "why": "الكتاب ص91",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "اكتب خوارزمية:",
       "source": {
        "kind": "book",
        "ref": "مثال 2",
        "page": 95
       },
       "choose": 1,
       "parts": [
        {
         "label": "مجموع الزوجية 1 إلى 10",
         "answer": "sum=0, i=1، إن i mod 2=0 أضف i، i=i+1 حتى 10",
         "why": "الكتاب ص95",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "c6-2-q2",
     "no": 2,
     "marks": 6,
     "topicId": "c6-2",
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
        "ref": "الكتاب",
        "page": 95
       },
       "choose": 2,
       "parts": [
        {
         "label": "ما فائدة Mod؟",
         "answer": "معرفة باقي القسمة",
         "why": "الكتاب ص95",
         "marks": 3
        },
        {
         "label": "لماذا sum = 0 أولاً؟",
         "answer": "حتى لا يضاف شيء للمجموع",
         "why": "الكتاب ص91",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 96
       },
       "choose": 2,
       "parts": [
        {
         "label": "متى يتوقف repeat 10؟",
         "answer": "بعد عشر دورات",
         "why": "الكتاب ص96",
         "marks": 3
        },
        {
         "label": "متى يتوقف forever؟",
         "answer": "بالضغط على stop",
         "why": "الكتاب ص96",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "c6-2-q3",
     "no": 3,
     "marks": 6,
     "topicId": "c6-2",
     "level": "exam",
     "skill": "ناتج",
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
        "ref": "الكتاب",
        "page": 93
       },
       "choose": 2,
       "parts": [
        {
         "label": "معدل 3,10,5,2",
         "answer": "5",
         "why": "الكتاب ص93",
         "marks": 3
        },
        {
         "label": "مجموع 1..10",
         "answer": "55",
         "why": "الكتاب ص92",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "جد:",
       "source": {
        "kind": "book",
        "ref": "مراجعة الدرس",
        "page": 102
       },
       "choose": 2,
       "parts": [
        {
         "label": "عدد دورات مجموع 100 إلى 115",
         "answer": "16",
         "why": "الكتاب ص102",
         "marks": 3
        },
        {
         "label": "عدد دورات معدل 50 إلى 65",
         "answer": "16",
         "why": "الكتاب ص102",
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
      "c6-2-q1": "أ",
      "c6-2-q2": "أ",
      "c6-2-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "c6-2-q1": "ب",
      "c6-2-q2": "ب",
      "c6-2-q3": "ب"
     }
    }
   ],
   "pages": [
    91,
    96
   ]
  },
  {
   "id": "t-c6-3",
   "topicId": "c6-3",
   "title": "برامج الضرب والمضروب والأس",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "c6-3-q1",
     "no": 1,
     "marks": 8,
     "topicId": "c6-3",
     "level": "exam",
     "skill": "مسألة",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "اكتب خوارزمية:",
       "source": {
        "kind": "book",
        "ref": "مثال 3",
        "page": 97
       },
       "choose": 1,
       "parts": [
        {
         "label": "ضرب 1 إلى 5",
         "answer": "product=1, i=1، ما دام i<=5: product×i ثم i+1",
         "why": "الكتاب ص97",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "اكتب خوارزمية:",
       "source": {
        "kind": "book",
        "ref": "مثال 4",
        "page": 99
       },
       "choose": 1,
       "parts": [
        {
         "label": "مضروب 5",
         "answer": "fact=1, i=5، حتى i=1: fact×i ثم i−1",
         "why": "الكتاب ص99",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "c6-3-q2",
     "no": 2,
     "marks": 6,
     "topicId": "c6-3",
     "level": "exam",
     "skill": "ناتج",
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
        "ref": "مثال 4",
        "page": 99
       },
       "choose": 2,
       "parts": [
        {
         "label": "5!",
         "answer": "120",
         "why": "الكتاب ص99",
         "marks": 3
        },
        {
         "label": "10^5",
         "answer": "100000",
         "why": "الكتاب ص100",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "جد:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 98
       },
       "choose": 2,
       "parts": [
        {
         "label": "ضرب 10 إلى 13",
         "answer": "17160",
         "why": "الكتاب ص98",
         "marks": 3
        },
        {
         "label": "2^10",
         "answer": "1024",
         "why": "الكتاب ص85",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "c6-3-q3",
     "no": 3,
     "marks": 6,
     "topicId": "c6-3",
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
        "ref": "مراجعة الدرس",
        "page": 102
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما المقصود بمضروب العدد؟",
         "answer": "ضربه بالأعداد الأصغر حتى 1",
         "why": "الكتاب ص99",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 97
       },
       "choose": 1,
       "parts": [
        {
         "label": "لماذا القيمة الأولية 1 في الضرب؟",
         "answer": "لأن الصفر يجعل الناتج صفراً",
         "why": "الكتاب ص97",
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
      "c6-3-q1": "أ",
      "c6-3-q2": "أ",
      "c6-3-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "c6-3-q1": "ب",
      "c6-3-q2": "ب",
      "c6-3-q3": "ب"
     }
    }
   ],
   "pages": [
    97,
    103
   ]
  },
  {
   "id": "t-c7-1",
   "topicId": "c7-1",
   "title": "أساسيات لغة HTML",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "c7-1-q1",
     "no": 1,
     "marks": 8,
     "topicId": "c7-1",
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
        "ref": "مراجعة الدرس",
        "page": 110
       },
       "choose": 1,
       "parts": [
        {
         "label": "عرف HTML واذكر فائدتها",
         "answer": "لغة ترميز لإنشاء صفحات ومواقع الويب بنصوص وصور",
         "why": "الكتاب ص106",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 107
       },
       "choose": 1,
       "parts": [
        {
         "label": "خطوات حفظ مستند HTML",
         "answer": "File، Save As، الاسم .html، All Files، UTF-8، Save",
         "why": "الكتاب ص107",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "c7-1-q2",
     "no": 2,
     "marks": 6,
     "topicId": "c7-1",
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
        "ref": "مراجعة الفصل",
        "page": 127
       },
       "choose": 2,
       "parts": [
        {
         "label": "منطقة head تضم ......",
         "answer": "عنوان الصفحة ومعلومات التعريف",
         "why": "الكتاب ص107",
         "marks": 3
        },
        {
         "label": "الوسم ...... يبدأ سطراً جديداً",
         "answer": "br",
         "why": "الكتاب ص110",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 110
       },
       "choose": 2,
       "parts": [
        {
         "label": "الوسم ...... يبدأ فقرة",
         "answer": "p",
         "why": "الكتاب ص110",
         "marks": 3
        },
        {
         "label": "لترك فراغ نكتب ......",
         "answer": "&nbsp;",
         "why": "الكتاب ص110",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "c7-1-q3",
     "no": 3,
     "marks": 6,
     "topicId": "c7-1",
     "level": "exam",
     "skill": "رسم",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "اكتب:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 107
       },
       "choose": 1,
       "parts": [
        {
         "label": "المناطق الثلاث لهيكل HTML",
         "answer": "html إطار، head رأس، body جسم",
         "why": "الكتاب ص107",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "اكتب:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 106
       },
       "choose": 1,
       "parts": [
        {
         "label": "إظهار \"السلام عليكم\" بخط عريض",
         "answer": "<b>السلام عليكم</b>",
         "why": "الكتاب ص106",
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
      "c7-1-q1": "أ",
      "c7-1-q2": "أ",
      "c7-1-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "c7-1-q1": "ب",
      "c7-1-q2": "ب",
      "c7-1-q3": "ب"
     }
    }
   ],
   "pages": [
    104,
    110
   ]
  },
  {
   "id": "t-c7-2",
   "topicId": "c7-2",
   "title": "الألوان والصور والنصوص في HTML",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "c7-2-q1",
     "no": 1,
     "marks": 8,
     "topicId": "c7-2",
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
        "ref": "مراجعة الدرس",
        "page": 117
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما إعدادات الصورة بعد إدراجها؟",
         "answer": "الموقع float والعرض width والارتفاع height",
         "why": "الكتاب ص113",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "مراجعة الدرس",
        "page": 117
       },
       "choose": 1,
       "parts": [
        {
         "label": "اشرح تمثيل الألوان",
         "answer": "ستة رموز 0 إلى F، لكل من RGB رمزان",
         "why": "الكتاب ص111",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "c7-2-q2",
     "no": 2,
     "marks": 6,
     "topicId": "c7-2",
     "level": "exam",
     "skill": "وسوم",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "وضح عمل:",
       "source": {
        "kind": "book",
        "ref": "مراجعة الفصل",
        "page": 127
       },
       "choose": 2,
       "parts": [
        {
         "label": "<body style=\"background-color:#AAFF00\">",
         "answer": "تلوين خلفية الصفحة",
         "why": "الكتاب ص112",
         "marks": 3
        },
        {
         "label": "<img src=\"ali_folder/photo1.jpg\" style=\"float:right\">",
         "answer": "إدراج صورة من مجلد على اليمين",
         "why": "الكتاب ص113",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "وضح عمل:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 114
       },
       "choose": 2,
       "parts": [
        {
         "label": "<mark>",
         "answer": "إبراز النص",
         "why": "الكتاب ص114",
         "marks": 3
        },
        {
         "label": "<hr>",
         "answer": "خط أفقي",
         "why": "الكتاب ص114",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "c7-2-q3",
     "no": 3,
     "marks": 6,
     "topicId": "c7-2",
     "level": "exam",
     "skill": "اكتب",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "اكتب وسماً:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 113
       },
       "choose": 1,
       "parts": [
        {
         "label": "صورة leaf.jpg بارتفاع 75",
         "answer": "<img src=\"leaf.jpg\" height=\"75\">",
         "why": "الكتاب ص113",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "اكتب وسماً:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 112
       },
       "choose": 1,
       "parts": [
        {
         "label": "خلفية صفراء",
         "answer": "<body style=\"background-color:#FFFF00\">",
         "why": "الكتاب ص112",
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
      "c7-2-q1": "أ",
      "c7-2-q2": "أ",
      "c7-2-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "c7-2-q1": "ب",
      "c7-2-q2": "ب",
      "c7-2-q3": "ب"
     }
    }
   ],
   "pages": [
    111,
    117
   ]
  },
  {
   "id": "t-c7-3",
   "topicId": "c7-3",
   "title": "الجداول والارتباطات التشعبية",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "c7-3-q1",
     "no": 1,
     "marks": 8,
     "topicId": "c7-3",
     "level": "exam",
     "skill": "وسوم",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "اكتب وسوم:",
       "source": {
        "kind": "book",
        "ref": "مراجعة الدرس",
        "page": 126
       },
       "choose": 1,
       "parts": [
        {
         "label": "جدول من صفين وثلاثة أعمدة",
         "answer": "<table><tr><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td></tr></table>",
         "why": "الكتاب ص118",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "اكتب وسوم:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 118
       },
       "choose": 1,
       "parts": [
        {
         "label": "جدول 2×2",
         "answer": "<table><tr><td>1</td><td>2</td></tr><tr><td>3</td><td>4</td></tr></table>",
         "why": "الكتاب ص118",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "c7-3-q2",
     "no": 2,
     "marks": 6,
     "topicId": "c7-3",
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
        "ref": "الكتاب",
        "page": 124
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما الفرق بين الرابط الخارجي والمحلي؟",
         "answer": "الخارجي لموقع آخر بمسار مطلق، والمحلي لملف بالمجلد نفسه",
         "why": "الكتاب ص124",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 119
       },
       "choose": 1,
       "parts": [
        {
         "label": "وضح <table border=\"2\" width=\"100%\" cellspacing=\"3\">",
         "answer": "حدود 2 وعرض كامل ومسافة 3",
         "why": "الكتاب ص119",
         "marks": 6
        }
       ]
      }
     ]
    },
    {
     "id": "c7-3-q3",
     "no": 3,
     "marks": 6,
     "topicId": "c7-3",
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
        "ref": "مراجعة الفصل",
        "page": 127
       },
       "choose": 2,
       "parts": [
        {
         "label": "الخاصية href تأخذ المسار ...... أو ......",
         "answer": "المطلق أو القريب",
         "why": "الكتاب ص124",
         "marks": 3
        },
        {
         "label": "الوسم tr ينشئ ......",
         "answer": "صفاً",
         "why": "الكتاب ص118",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 120
       },
       "choose": 2,
       "parts": [
        {
         "label": "لمحاذاة الجدول نستعمل ......",
         "answer": "align",
         "why": "الكتاب ص120",
         "marks": 3
        },
        {
         "label": "لون خلفية الجدول ......",
         "answer": "bgcolor",
         "why": "الكتاب ص120",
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
      "c7-3-q1": "أ",
      "c7-3-q2": "أ",
      "c7-3-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "c7-3-q1": "ب",
      "c7-3-q2": "ب",
      "c7-3-q3": "ب"
     }
    }
   ],
   "pages": [
    118,
    127
   ]
  },
  {
   "id": "t-c8-1",
   "topicId": "c8-1",
   "title": "الهجمات الإلكترونية",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "c8-1-q1",
     "no": 1,
     "marks": 6,
     "topicId": "c8-1",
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
        "ref": "مراجعة الدرس",
        "page": 133
       },
       "choose": 1,
       "parts": [
        {
         "label": "الهجوم الإلكتروني",
         "answer": "محاولة كشف أو سرقة أو تخريب المعلومات",
         "why": "الكتاب ص129",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "مراجعة الدرس",
        "page": 133
       },
       "choose": 1,
       "parts": [
        {
         "label": "فايروس الحاسوب",
         "answer": "جزء خبيث ينتشر دون علم المستخدم",
         "why": "الكتاب ص130",
         "marks": 6
        }
       ]
      }
     ]
    },
    {
     "id": "c8-1-q2",
     "no": 2,
     "marks": 8,
     "topicId": "c8-1",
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
        "ref": "مراجعة الدرس",
        "page": 133
       },
       "choose": 1,
       "parts": [
        {
         "label": "أعراض الفايروس (ثلاثة)",
         "answer": "البطء، عدم الاستجابة، تلف الملفات",
         "why": "الكتاب ص131",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "أجب:",
       "source": {
        "kind": "book",
        "ref": "مراجعة الفصل",
        "page": 144
       },
       "choose": 1,
       "parts": [
        {
         "label": "أضرار الديدان",
         "answer": "باب خلفي، مهاجمة أجهزة أخرى، تحميل برامج ضارة",
         "why": "الكتاب ص132",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "c8-1-q3",
     "no": 3,
     "marks": 6,
     "topicId": "c8-1",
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
        "ref": "مراجعة الفصل",
        "page": 143
       },
       "choose": 2,
       "parts": [
        {
         "label": "تنفذ الهجمات بواسطة ...... أو ......",
         "answer": "الهندسة الاجتماعية أو البرامج الضارة",
         "why": "الكتاب ص129",
         "marks": 3
        },
        {
         "label": "من خصائص ...... التكاثر السريع",
         "answer": "الديدان",
         "why": "الكتاب ص131",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "مراجعة الفصل",
        "page": 143
       },
       "choose": 2,
       "parts": [
        {
         "label": "...... تتابع سلوك المستخدم",
         "answer": "برامج التجسس",
         "why": "الكتاب ص132",
         "marks": 3
        },
        {
         "label": "فتح باب خلفي من ......",
         "answer": "الديدان",
         "why": "الكتاب ص132",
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
      "c8-1-q1": "أ",
      "c8-1-q2": "أ",
      "c8-1-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "c8-1-q1": "ب",
      "c8-1-q2": "ب",
      "c8-1-q3": "ب"
     }
    }
   ],
   "pages": [
    128,
    133
   ]
  },
  {
   "id": "t-c8-2",
   "topicId": "c8-2",
   "title": "أمن المعلومات والتشفير",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "c8-2-q1",
     "no": 1,
     "marks": 6,
     "topicId": "c8-2",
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
        "ref": "مراجعة الدرس",
        "page": 142
       },
       "choose": 1,
       "parts": [
        {
         "label": "أمن المعلومات",
         "answer": "تدابير لحماية المعلومات من الوصول غير المصرح أو الضرر",
         "why": "الكتاب ص134",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "عرّف:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 135
       },
       "choose": 1,
       "parts": [
        {
         "label": "التشفير",
         "answer": "تحويل البيانات لشكل غير مفهوم لا يعيده إلا المصرح",
         "why": "الكتاب ص135",
         "marks": 6
        }
       ]
      }
     ]
    },
    {
     "id": "c8-2-q2",
     "no": 2,
     "marks": 8,
     "topicId": "c8-2",
     "level": "exam",
     "skill": "عدد",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "عدد واشرح:",
       "source": {
        "kind": "book",
        "ref": "مراجعة الدرس",
        "page": 142
       },
       "choose": 1,
       "parts": [
        {
         "label": "عناصر أمن المعلومات",
         "answer": "السرية، السلامة، التوافر",
         "why": "الكتاب ص134",
         "marks": 8
        }
       ]
      },
      {
       "key": "ب",
       "text": "عدد واشرح:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 135
       },
       "choose": 1,
       "parts": [
        {
         "label": "عمليتا التشفير ومفتاحه في المتناظر",
         "answer": "تشفير وفك تشفير بالمفتاح نفسه",
         "why": "الكتاب ص135",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "c8-2-q3",
     "no": 3,
     "marks": 6,
     "topicId": "c8-2",
     "level": "exam",
     "skill": "تشفير",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "نفذ:",
       "source": {
        "kind": "book",
        "ref": "تفكير ناقد",
        "page": 144
       },
       "choose": 1,
       "parts": [
        {
         "label": "شفر good morning بمفتاح +3",
         "answer": "jrrg pruqlqj",
         "why": "الكتاب ص136",
         "marks": 6
        }
       ]
      },
      {
       "key": "ب",
       "text": "نفذ:",
       "source": {
        "kind": "book",
        "ref": "تفكير ناقد",
        "page": 142
       },
       "choose": 1,
       "parts": [
        {
         "label": "فك \"ظجثذ ثهرتش\" بمفتاح −3",
         "answer": "صباح الخير",
         "why": "الكتاب ص136",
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
      "c8-2-q1": "أ",
      "c8-2-q2": "أ",
      "c8-2-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "c8-2-q1": "ب",
      "c8-2-q2": "ب",
      "c8-2-q3": "ب"
     }
    }
   ],
   "pages": [
    134,
    136
   ]
  },
  {
   "id": "t-c8-3",
   "topicId": "c8-3",
   "title": "مكافح الفايروسات والجدار الناري والنسخ",
   "totalMarks": 20,
   "needsPaper": false,
   "reviewStatus": "draft",
   "slots": [
    {
     "id": "c8-3-q1",
     "no": 1,
     "marks": 8,
     "topicId": "c8-3",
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
        "ref": "مراجعة الدرس",
        "page": 142
       },
       "choose": 1,
       "parts": [
        {
         "label": "ما الجدار الناري وأنواعه؟",
         "answer": "برنامج يراقب البيانات؛ للمؤسسات وللحواسيب الشخصية",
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
        "ref": "مراجعة الفصل",
        "page": 144
       },
       "choose": 1,
       "parts": [
        {
         "label": "التهديدات المادية",
         "answer": "بشرية، مصادر الخدمات، طبيعية",
         "why": "الكتاب ص141",
         "marks": 8
        }
       ]
      }
     ]
    },
    {
     "id": "c8-3-q2",
     "no": 2,
     "marks": 6,
     "topicId": "c8-3",
     "level": "exam",
     "skill": "عدد",
     "use": [
      "test",
      "monthly"
     ],
     "variants": [
      {
       "key": "أ",
       "text": "اذكر:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 136
       },
       "choose": 2,
       "parts": [
        {
         "label": "ثلاثة برامج مكافحة",
         "answer": "Norton وMcAfee وKaspersky",
         "why": "الكتاب ص136",
         "marks": 3
        },
        {
         "label": "ثلاثة إجراءات حماية مادية",
         "answer": "حراسة وكاميرات، أجهزة تعريف، توعية العاملين",
         "why": "الكتاب ص141",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "اذكر:",
       "source": {
        "kind": "book",
        "ref": "مراجعة الدرس",
        "page": 142
       },
       "choose": 2,
       "parts": [
        {
         "label": "ثلاثة بنود للسياسة",
         "answer": "صلاحيات المجموعات، كلمات مرور قوية، آلية النسخ",
         "why": "الكتاب ص140",
         "marks": 3
        },
        {
         "label": "جوانب متابعة المكافح",
         "answer": "الحالة، التحديث، الإعدادات",
         "why": "الكتاب ص137",
         "marks": 3
        }
       ]
      }
     ]
    },
    {
     "id": "c8-3-q3",
     "no": 3,
     "marks": 6,
     "topicId": "c8-3",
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
        "ref": "مراجعة الفصل",
        "page": 143
       },
       "choose": 2,
       "parts": [
        {
         "label": "...... خطوات مكتوبة تضعها الإدارة العليا لأمن المعلومات",
         "answer": "السياسة الأمنية",
         "why": "الكتاب ص140",
         "marks": 3
        },
        {
         "label": "أحد برامج المكافحة ......",
         "answer": "Avira",
         "why": "الكتاب ص136",
         "marks": 3
        }
       ]
      },
      {
       "key": "ب",
       "text": "أكمل:",
       "source": {
        "kind": "book",
        "ref": "الكتاب",
        "page": 140
       },
       "choose": 2,
       "parts": [
        {
         "label": "نسخ البيانات على وسائط يسمى ......",
         "answer": "النسخ الاحتياطي",
         "why": "الكتاب ص140",
         "marks": 3
        },
        {
         "label": "أداة Windows لذلك ......",
         "answer": "Backup",
         "why": "الكتاب ص140",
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
      "c8-3-q1": "أ",
      "c8-3-q2": "أ",
      "c8-3-q3": "أ"
     }
    },
    {
     "id": "m2",
     "pick": {
      "c8-3-q1": "ب",
      "c8-3-q2": "ب",
      "c8-3-q3": "ب"
     }
    }
   ],
   "pages": [
    136,
    144
   ]
  }
 ]
};
