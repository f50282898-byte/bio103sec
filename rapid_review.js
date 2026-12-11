(function (root) {
  "use strict";

  function ltr(text) {
    return '<span class="ltr-term" dir="ltr">' + text + "</span>";
  }

  var RAPID_REVIEW_DATA = {
    meta: {
      titleAr: "المراجعة السريعة الخاطفة — 20 دقيقة قبل القاعة",
      titleEn: "Rapid High-Speed Final Review — 20 Minutes Before Exam",
      subtitleAr: "ملخص مكثف عالي الكثافة لشباتر الامتحان الثاني (10.1–10.5، 12 كامل، 13 كامل، 14.1–14.3 فقط) + أخطر 15 فخاً في امتحانات التكنو.",
      subtitleEn: "Ultra-dense cheat sheets covering Second Exam scope (Ch 10: 10.1–10.5, Ch 12: all, Ch 13: all, Ch 14: 14.1–14.3 ONLY) + Deadly 15 JUST Traps.",
      targetMinutes: 20,
      trapCount: 15
    },
    tabs: [
      {
        id: "ch10",
        labelAr: "شابتر 10: التنفس",
        labelEn: "Ch 10 Lightning Sheet",
        badge: "10.1–10.5",
        headlineAr: "ورقة البرق — " + ltr("Chapter 10: Cellular Respiration (10.1–10.5)"),
        summaryNoteAr: "القاعدة الذهبية: في كل سؤال حسابي، حدد أولاً هل المطلوب لـ " + ltr("1 Glucose") + " أم لـ " + ltr("1 Pyruvate") + " أم لإجمالي جزيئات معطاة.",
        blocks: [
          {
            type: "table",
            titleAr: "1) خريطة المراحل الأربع لكل " + ltr("1 Glucose") + " (المكان + النواتج الصافية + الشرط)",
            headers: ["المرحلة (Stage)", "المكان (Location)", "شرط " + ltr("O₂"), "الناتج المباشر (" + ltr("ATP") + ")", "النواقل و " + ltr("CO₂")],
            rows: [
              [
                ltr("1. Glycolysis"),
                ltr("Cytosol") + " (حقيقية وبدائية)",
                "يحدث بوجود أو غياب " + ltr("O₂"),
                ltr("2 Net ATP") + " (" + ltr("2 invested → 4 formed") + ") عبر " + ltr("SLP"),
                ltr("2 NADH + 2 H⁺") + "، " + ltr("2 Pyruvate") + "، " + ltr("2 H₂O") + "، " + ltr("0 CO₂") + "، " + ltr("0 FADH₂")
              ],
              [
                ltr("2. Pyruvate Oxidation"),
                ltr("Mitochondrial Matrix") + " (وفي البكتيريا: " + ltr("Cytosol") + ")",
                "هوائي (يتطلب " + ltr("O₂") + " غير مباشر)",
                ltr("0 direct ATP"),
                ltr("2 CO₂") + "، " + ltr("2 NADH") + "، " + ltr("2 Acetyl-CoA") + " (نسبة " + ltr("1:1") + " لكل " + ltr("Pyruvate") + ")"
              ],
              [
                ltr("3. Citric Acid Cycle (Krebs)"),
                ltr("Mitochondrial Matrix") + " (دورتان لكل غلوكوز)",
                "هوائي",
                ltr("2 direct ATP / GTP") + " عبر " + ltr("SLP"),
                ltr("4 CO₂") + "، " + ltr("6 NADH") + "، " + ltr("2 FADH₂") + " (لكل دورة: " + ltr("2 CO₂, 3 NADH, 1 FADH₂, 1 ATP") + ")"
              ],
              [
                ltr("4. Oxidative Phosphorylation (ETC + Chemiosmosis)"),
                ltr("Inner Mitochondrial Membrane (Cristae)") + " (وفي البدائية: " + ltr("Plasma Membrane") + ")",
                "يتوقف تماماً عند غياب " + ltr("O₂"),
                ltr("~26–28 ATP") + " (" + ltr("1 NADH ≈ 2.5 ATP") + "، " + ltr("1 FADH₂ ≈ 1.5 ATP") + ")",
                "المستقبل النهائي للإلكترونات هو " + ltr("O₂") + " لتكوين " + ltr("H₂O") + "؛ القوة المحركة: " + ltr("Proton-motive force")
              ]
            ]
          },
          {
            type: "grid",
            titleAr: "2) ثوابت ومعادلات الحل في 5 ثوانٍ (" + ltr("5-Second Reverse Math") + ")",
            cards: [
              {
                headingAr: "معادلات الحساب العكسي (تكررت كثيراً)",
                bullets: [
                  "عدد جزيئات الغلوكوز من " + ltr("CO₂") + " أكسدة البيروفيت = " + ltr("CO₂ ÷ 2") + ".",
                  "عدد جزيئات الغلوكوز من " + ltr("NADH") + " كريبس = " + ltr("NADH ÷ 6") + " (أو " + ltr("CO₂ ÷ 4") + ").",
                  "نسبة نواتج دورة كريبس الواحدة: " + ltr("2 CO₂ : 3 NADH : 1 FADH₂ : 1 ATP") + ".",
                  "حساب الفسفرة التأكسدية الدقيق: " + ltr("Total ATP = (NADH × 2.5) + (FADH₂ × 1.5)") + " (مثال: " + ltr("15 NADH + 5 FADH₂ = 37.5 + 7.5 = 45 ATP") + ").",
                  "المجموع الكلي للهوائي ≈ " + ltr("30–32 ATP") + "؛ كفاءة حفظ الطاقة ≈ " + ltr("34%") + " والباقي يتبدد كـ " + ltr("Heat") + "."
                ]
              },
              {
                headingAr: "مفاهيم الأكسدة والاختزال و " + ltr("ATP Synthase"),
                bullets: [
                  "في " + ltr("C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + Energy") + ": الغلوكوز يتأكسد (" + ltr("oxidized / reducing agent") + ") إلى " + ltr("CO₂") + "، والأكسجين يُختزل (" + ltr("reduced / oxidizing agent") + ") إلى " + ltr("H₂O") + ".",
                  "في " + ltr("ETC") + ": الإلكترونات تنتقل عبر " + ltr("Complexes I–IV") + " و " + ltr("Ubiquinone (Q)") + " و " + ltr("Cytochrome c (Cyt c)") + " نحو الأعلى سالبية كهربائية " + ltr("O₂") + " مع هبوط الطاقة الحرة (" + ltr("ΔG < 0") + ").",
                  "بكتيريا/خلايا بنيّة أو موانع الاقتران: البروتينات تفصل " + ltr("ETC") + " عن تخليق " + ltr("ATP") + " فتطلق الطاقة على شكل " + ltr("Heat") + "."
                ]
              },
              {
                headingAr: "التخمر vs التنفس اللاهوائي (" + ltr("10.5") + ")",
                bullets: [
                  ltr("Fermentation") + ": يحدث في " + ltr("Cytosol") + "، بدون " + ltr("O₂") + " وبدون " + ltr("ETC") + "، ناتجه " + ltr("2 Net ATP") + " فقط من " + ltr("Glycolysis") + "، وهدفه الوحيد تجديد " + ltr("NAD⁺") + ".",
                  ltr("Alcohol fermentation") + " (الخميرة وبعض البكتيريا): " + ltr("Pyruvate → CO₂ + Acetaldehyde → Ethanol") + " (يُنتج " + ltr("CO₂") + ").",
                  ltr("Lactic acid fermentation") + " (عضلات الإنسان + بعض الفطريات/البكتيريا): " + ltr("Pyruvate → Lactate") + " (" + ltr("0 CO₂") + "!).",
                  ltr("Anaerobic respiration") + ": يستخدم " + ltr("ETC") + " ومستقبلاً نهائياً غير الأكسجين مثل " + ltr("SO₄²⁻") + "، بينما الهوائي يستخدم " + ltr("O₂") + "."
                ]
              }
            ]
          },
          {
            type: "pointers",
            titleAr: "3) استدعاء مؤشرات الرسومات (" + ltr("Ch 10 Figure Pointer Recall") + ")",
            items: [
              ltr("Figure 10.2") + ": تدفق الطاقة في النظام البيئي خطي من " + ltr("Light → Chemical (Organic molecules + O₂) → ATP → Heat") + "، بينما " + ltr("CO₂ + H₂O") + " و " + ltr("Chemical elements") + " يُعاد تدويرها.",
              ltr("Figure 10.6") + ": علامات " + ltr("A, B, C, D") + " عبر " + ltr("Cytosol") + " والميتوكوندريا: " + ltr("A = Glycolysis") + "، " + ltr("B = Pyruvate oxidation") + "، " + ltr("C = Citric acid cycle") + "، " + ltr("D = Oxidative phosphorylation (ETC + Chemiosmosis)") + ".",
              ltr("Figure 10.10") + ": خطوات أكسدة البيروفيت: (1) نزع " + ltr("CO₂") + " من مجموعة الكربوكسيل، (2) أكسدة بقايا الكربونين واختزال " + ltr("NAD⁺ → NADH") + "، (3) ربط " + ltr("Coenzyme A") + " لتكوين " + ltr("Acetyl-CoA") + ".",
              ltr("Figure 10.13 & 10.14") + ": مكونات " + ltr("ATP synthase") + " الأربعة: " + ltr("Stator") + " (مثبت في الغشاء)، " + ltr("Rotor") + " (يدور بعبور " + ltr("H⁺") + " من " + ltr("Intermembrane space → Matrix") + ")، " + ltr("Internal rod") + "، و " + ltr("Catalytic knob") + " (يصنع " + ltr("ATP") + ").",
              ltr("Figure 10.17") + ": الفرق الحاسم في الصورة: المسار الذي يخرج منه سهم " + ltr("2 CO₂") + " ثم " + ltr("2 Acetaldehyde") + " هو " + ltr("Alcohol fermentation") + "؛ المباشر بدون " + ltr("CO₂") + " هو " + ltr("Lactic acid fermentation") + "."
            ]
          }
        ]
      },
      {
        id: "ch12",
        labelAr: "شابتر 12: الانقسام المتساوي",
        labelEn: "Ch 12 Lightning Sheet",
        badge: "12.1–12.3",
        headlineAr: "ورقة البرق — " + ltr("Chapter 12: The Cell Cycle & Mitosis (All Sections)"),
        summaryNoteAr: "القاعدة الذهبية: تتبع دائماً أربع قيم في كل طور: عدد الكروموسومات، عدد السنتروميرات، عدد الكروماتيدات الشقيقة، ومضاعفة العدد في " + ltr("Anaphase") + ".",
        blocks: [
          {
            type: "grid",
            titleAr: "1) أطوار دورة الخلية والانقسام المتساوي في سطر واحد",
            cards: [
              {
                headingAr: "البينية (" + ltr("Interphase ~90%") + ") وأطوار " + ltr("M Phase ~10%"),
                bullets: [
                  ltr("G₁") + ": نمو وتأدية وظائف الخلية؛ الخلية التي تمتلك نصف كمية " + ltr("DNA") + " مقارنة بخلايا منقسمة أخرى تكون في " + ltr("G₁") + ".",
                  ltr("S") + ": تضاعف الـ " + ltr("DNA") + " (يتضاعف المحتوى من " + ltr("2C → 4C") + " دون تغير عدد الكروموسومات!).",
                  ltr("G₂") + ": نمو وبناء بروتينات الانقسام؛ الجسيمان المركزيان (" + ltr("2 centrosomes") + ") متضاعفان، الكروموسومات غير متكثفة (" + ltr("chromatin") + ")، والغلاف النووي سليم.",
                  ltr("Prophase") + ": تكثف الكروماتين، اختفاء النوية، بدء تشكل المغزل وتباعد الجسيمين المركزيين.",
                  ltr("Prometaphase") + ": تفكك الغلاف النووي، وارتباط " + ltr("kinetochore microtubules") + " بالـ " + ltr("kinetochores") + " عند السنترومير.",
                  ltr("Metaphase") + ": اصطفاف الكروموسومات على " + ltr("Metaphase plate") + " (أطول طور في الـ " + ltr("Mitosis") + ").",
                  ltr("Anaphase") + ": قطع بروتينات " + ltr("Cohesins") + " بإنزيم " + ltr("Separase") + "؛ انفصال " + ltr("sister chromatids") + " لتصبح " + ltr("daughter chromosomes") + " (أقصر طور في الـ " + ltr("Mitosis") + ")؛ تسحبها بروتينات حركية مع تفكك التوبولين عند الـ " + ltr("kinetochore end") + "، بينما تطيل " + ltr("nonkinetochore microtubules") + " الخلية.",
                  ltr("Telophase & Cytokinesis") + ": عودة الغلاف النووي، فك تكثف الكروموسومات؛ الانقسام السيتوبلازمي يبدأ في " + ltr("late anaphase / telophase") + "."
                ]
              },
              {
                headingAr: "مقارنة السيتوكينيسيز والانقسام الثنائي",
                bullets: [
                  "الخلية الحيوانية: " + ltr("Cleavage furrow") + " عبر حلقة منقبضة من ألياف " + ltr("actin microfilaments + myosin") + ".",
                  "الخلية النباتية: " + ltr("Cell plate") + " تتشكل في الوسط من اندماج حويصلات جهاز غولجي (" + ltr("Golgi-derived vesicles") + ").",
                  "بدائيات النوى (" + ltr("Binary fission") + "): لا يوجد مغزل (" + ltr("NO spindle formation") + ")؛ يتضاعف الـ " + ltr("DNA") + " الدائري عند " + ltr("origin of replication") + " وتتحرك النسختان نحو القطبين ببروتينات شبيهة بالأكتين."
                ]
              }
            ]
          },
          {
            type: "table",
            titleAr: "2) جدول تعقب الكروموسومات والـ " + ltr("DNA") + " لخلية " + ltr("2n = 10") + " (مثال متكرر)",
            headers: ["المرحلة (Stage)", "عدد الكروموسومات", "عدد السنتروميرات", "عدد جزيئات " + ltr("DNA") + " / الكروماتيدات", "كمية " + ltr("DNA")],
            rows: [
              [ltr("G₁"), ltr("10"), ltr("10"), ltr("10") + " (غير متضاعفة)", ltr("1× (2C)")],
              [ltr("After S / G₂ / Prophase / Metaphase"), ltr("10"), ltr("10"), ltr("20 sister chromatids"), ltr("2× (4C)")],
              [ltr("Anaphase") + " (بعد انفصال الكروماتيدات)", ltr("20") + " (تتضاعف مؤقتاً!)", ltr("20"), ltr("20 daughter chromosomes"), ltr("2× (4C)")],
              ["كل خلية ناتجة بعد " + ltr("Cytokinesis"), ltr("10"), ltr("10"), ltr("10"), ltr("1× (2C)")]
            ]
          },
          {
            type: "grid",
            titleAr: "3) نظام التحكم الجزيئي والسرطان (" + ltr("12.3") + ") + مؤشرات الرسومات",
            cards: [
              {
                headingAr: "المنظمات الجزيئية ونقاط التفتيش",
                bullets: [
                  ltr("G₀ phase") + ": حالة عدم انقسام دائمة أو مؤقتة (خلايا الأعصاب والعضلات الناضجة لا تنقسم؛ خلايا الكبد تعود من " + ltr("G₀") + " بعوامل نمو).",
                  ltr("Cdk") + ": تركيزه ثابت طوال الدورة؛ " + ltr("Cyclin") + ": يتذبذب (يُبنى من أواخر " + ltr("S") + " و " + ltr("G₂") + " ويُهدم في " + ltr("M / Anaphase") + ").",
                  ltr("MPF (Cyclin-Cdk)") + ": يدفع الخلية عبر " + ltr("G₂ checkpoint") + " إلى " + ltr("M") + " بفسفرة " + ltr("nuclear lamina") + "، تبلغ ذروته في " + ltr("G₂/M & Metaphase") + " ويبدأ بنفسه تحفيز تكسير الـ " + ltr("Cyclin") + " في " + ltr("M") + ".",
                  ltr("M checkpoint") + ": إشارة داخلية — طالما هناك " + ltr("unattached kinetochore") + " يُمنع تنشيط " + ltr("separase") + ".",
                  "إشارات خارجية: " + ltr("Growth factors (PDGF)") + "، " + ltr("Density-dependent inhibition") + "، و " + ltr("Anchorage dependence") + ".",
                  "الخلايا السرطانية (" + ltr("HeLa 1951") + "): لا تستجيب لإشارات التثبيط، وإذا توقفت عن الانقسام تتوقف عند نقاط عشوائية (" + ltr("random points") + "، وليس " + ltr("G₀") + "). ورم حميد (" + ltr("Benign") + ") يبقى بموقعه، والخبيث ينتشر عبر الدم والليمف (" + ltr("Metastasis") + ")."
                ]
              },
              {
                headingAr: "مؤشرات رسومات شابتر 12 (عالية التكرار)",
                bullets: [
                  "مؤشرات المغزل (" + ltr("Fig 12.8") + " — تكررت 6 مرات): النجمة القصيرة حول الجسيم المركزي = " + ltr("Aster") + "، مركز الكروموسوم = " + ltr("Centromere") + "، الخيط المتصل بالكروموسوم = " + ltr("Kinetochore MT") + "، الخيط الممتد من قطب لآخر دون لمس كروموسوم = " + ltr("Nonkinetochore MT") + ".",
                  "منحنى " + ltr("DNA / MPF") + " عبر دورتين (" + ltr("Regions I–V") + "): الصعود المائل = " + ltr("S phase") + "؛ الهضبة العليا = " + ltr("G₂ + Prophase–Anaphase") + "؛ الهبوط العمودي = " + ltr("Cytokinesis") + "؛ القاع المنخفض = " + ltr("G₁") + "؛ ذروة " + ltr("MPF") + " عند حدود " + ltr("G₂/M") + ".",
                  "قانون عدد الخلايا بعد " + ltr("n") + " انقسام ميتوزي من خلية واحدة: " + ltr("2ⁿ") + " خلية."
                ]
              }
            ]
          }
        ]
      },
      {
        id: "ch13",
        labelAr: "شابتر 13: الانقسام المنصف",
        labelEn: "Ch 13 Lightning Sheet",
        badge: "13.1–13.4",
        headlineAr: "ورقة البرق — " + ltr("Chapter 13: Sexual Life Cycles & Meiosis (All Sections)"),
        summaryNoteAr: "القاعدة الذهبية: كلتا الخليتين " + ltr("n") + " و " + ltr("2n") + " يمكنهما القيام بـ " + ltr("Mitosis") + "، بينما وحدها الخلايا ثنائية المجموعة " + ltr("2n") + " تستطيع القيام بـ " + ltr("Meiosis") + ".",
        blocks: [
          {
            type: "grid",
            titleAr: "1) الكاريوتايب ودورات الحياة الجنسية الثلاث (" + ltr("Fig 13.3 & 13.6") + ")",
            cards: [
              {
                headingAr: "الكروموسومات و " + ltr("Karyotype"),
                bullets: [
                  "يُصوَّر الـ " + ltr("Karyotype") + " في طور " + ltr("Metaphase of mitosis") + " لأن الكروموسومات تكون بأقصى درجات التكثف.",
                  "الخلية الجسدية للإنسان (" + ltr("Somatic, 2n = 46") + "): " + ltr("22 pairs autosomes + 1 pair sex chromosomes (XX or XY)") + ".",
                  "الجاميت (" + ltr("Gamete, n = 23") + "): " + ltr("22 autosomes + 1 sex chromosome") + " (فمثلاً " + ltr("22 autosomes + Y = Sperm") + ").",
                  "الكروموسومات المتماثلة (" + ltr("Homologous chromosomes") + "): نفس الطول وموقع السنترومير وترتيب الجينات (" + ltr("loci") + ")، لكنها قد تحمل " + ltr("alleles") + " مختلفة (أحدهما من الأم والآخر من الأب)."
                ]
              },
              {
                headingAr: "فحص الـ 5 ثوانٍ لدورات الحياة الثلاث (" + ltr("Fig 13.6") + ")",
                bullets: [
                  "1. الحيوانات (" + ltr("Animals") + "): الجاميتات (" + ltr("n") + ") هي الخلايا الأحادية الوحيدة؛ " + ltr("Meiosis") + " تصنع الجاميتات مباشرة؛ الزيجوت (" + ltr("2n") + ") ينمو بالـ " + ltr("Mitosis") + ".",
                  "2. النباتات وبعض الطحالب (" + ltr("Alternation of generations") + "): طوران متعددا الخلايا! " + ltr("Sporophyte (2n)") + " يصنع أبواغاً (" + ltr("Spores, n") + ") بـ " + ltr("Meiosis") + " → تنمو بـ " + ltr("Mitosis") + " إلى " + ltr("Gametophyte (n)") + " → يصنع الجاميتات بـ " + ltr("Mitosis") + " (وليس " + ltr("Meiosis") + " أبداً!).",
                  "3. معظم الفطريات وبعض الطلائعيات (" + ltr("Fungi & some protists") + "): الزيجوت (" + ltr("2n") + ") هو المرحلة ثنائية المجموعة الوحيدة؛ ينقسم مباشرة بـ " + ltr("Meiosis") + " ثم تنمو الخلايا الأحادية بـ " + ltr("Mitosis") + " وتُنتج جاميتاتها بـ " + ltr("Mitosis") + "."
                ]
              }
            ]
          },
          {
            type: "table",
            titleAr: "2) " + ltr("Meiosis I vs. Meiosis II vs. Mitosis") + " + تعقب الكروموسومات",
            headers: ["المرحلة / الخاصية", ltr("Mitosis"), ltr("Meiosis I (Reductional)"), ltr("Meiosis II (Equational)")],
            rows: [
              ["تضاعف الـ " + ltr("DNA"), "مرة واحدة في " + ltr("S phase"), "مرة واحدة في " + ltr("S phase"), "لا يوجد تضاعف " + ltr("DNA") + " بين الأول والثاني!"],
              [ltr("Prophase") + " (التمهيدي)", "لا يوجد " + ltr("synapsis") + " ولا عبور", ltr("~90%") + " من زمن الانقسام؛ " + ltr("Synapsis + Crossing over + Chiasmata") + " بين " + ltr("nonsister chromatids"), "تكثف بدون عبور ولا تشابك رباعيات"],
              [ltr("Metaphase") + " (الاستوائي)", "اصطفاف كروموسومات منفردة (" + ltr("2n") + ")", "اصطفاف أزواج متماثلة (" + ltr("Tetrads") + ") على الصفيحة؛ لا تزال " + ltr("2n") + "!", "اصطفاف كروموسومات منفردة في خلايا أحادية (" + ltr("1n") + ")"],
              [ltr("Anaphase") + " (الانفصالي)", "انفصال " + ltr("sister chromatids"), "تحلل " + ltr("cohesins") + " على الأذرع فقط → انفصال " + ltr("homologous chromosomes") + " (أساس " + ltr("Law of Segregation") + ")", "تحلل " + ltr("cohesins") + " عند السنترومير → انفصال " + ltr("sister chromatids")],
              ["الخلايا الناتجة", "خليتان متطابقتان " + ltr("2n") + " (كروماتيد واحد)", "خليتان " + ltr("n") + "، كل كروموسوم ما زال بـ " + ltr("2 sister chromatids") + "!", "4 خلايا متباينة وراثياً " + ltr("n") + " (كروماتيد واحد)"]
            ]
          },
          {
            type: "grid",
            titleAr: "3) مصادر التنوع الوراثي (13.4) ومؤشرات " + ltr("Fig 13.8 & 13.9"),
            cards: [
              {
                headingAr: "الآليات الثلاث + فخ التنوع داخل الجاميتات",
                bullets: [
                  "1. " + ltr("Independent assortment") + " (في " + ltr("Metaphase I") + "): عدد التراكيب الممكنة = " + ltr("2ⁿ") + " (في الإنسان: " + ltr("2²³ ≈ 8.4 million") + ").",
                  "2. " + ltr("Crossing over") + " (في " + ltr("Prophase I") + "): ينتج " + ltr("recombinant chromosomes") + " تجمع أليلات أمومية وأبوية (معدل " + ltr("1–3") + " عبورات لكل كروموسوم بشري).",
                  "3. " + ltr("Random fertilization") + ": اتحاد أي جاميتين يعطي " + ltr("2²³ × 2²³ ≈ 70 trillion") + " احتمال زيجوت (حتى قبل حساب العبور).",
                  "فخ حاسم: مصدر التنوع الوراثي في الـ " + ltr("Gametes") + " وحدها هو " + ltr("Crossing over + Independent assortment") + " فقط (ولا يدخل " + ltr("Random fertilization") + " لأنه يحدث عند الإخصاب!)."
                ]
              },
              {
                headingAr: "تمييز الصور " + ltr("Fig 13.8 (A–H)") + " و " + ltr("Fig 13.9"),
                bullets: [
                  "كيف تفرق بالنظر بين " + ltr("Metaphase I (2n)") + " و " + ltr("Metaphase II (1n)") + " و " + ltr("Mitosis Metaphase (2n)") + ": إذا كانت الكروموسومات في أزواج متقابلة (رباعيات) = " + ltr("Metaphase I (2n)") + "؛ وإذا كانت صفاً واحداً بمزيج ألوان (عبور) وبنصف العدد = " + ltr("Metaphase II (1n)") + "؛ وإذا كانت صفاً واحداً بنفس العدد الزوجي الأصلي دون عبور = " + ltr("Mitosis") + ".",
                  "في " + ltr("Fig 13.9") + ": الهيكل البروتيني الرابط يشبه السحّاب = " + ltr("Synaptonemal complex") + "، ونقطة التقاطع على شكل " + ltr("X") + " = " + ltr("Chiasma") + " بين " + ltr("nonsister chromatids") + "."
                ]
              }
            ]
          }
        ]
      },
      {
        id: "ch14",
        labelAr: "شابتر 14: الوراثة المندلية",
        labelEn: "Ch 14 Lightning Sheet",
        badge: "14.1–14.3 ONLY",
        headlineAr: "ورقة البرق — " + ltr("Chapter 14: Mendelian Genetics (14.1–14.3 ONLY)"),
        summaryNoteAr: "تنبيه النطاق الرسمي: يشمل الامتحان المفاهيم " + ltr("14.1–14.3") + " فقط؛ ركّز على حسابات الاحتمال والجاميتات وأنماط السيادة والامتدادات السبعة.",
        blocks: [
          {
            type: "grid",
            titleAr: "1) القوانين المندلية + اختصارات الجاميتات والاحتمالات (14.1–14.2)",
            cards: [
              {
                headingAr: "أساسيات مندل والـ " + ltr("Testcross"),
                bullets: [
                  ltr("Character") + " (الصفة العامة مثل لون الزهرة) vs " + ltr("Trait") + " (الشكل المتباين مثل أرجواني أو أبيض).",
                  "التهجين الأحادي " + ltr("F₂") + ": النسبة الظاهرية " + ltr("3:1") + " والجينية " + ltr("1:2:1") + " (" + ltr("PP : Pp : pp") + ").",
                  ltr("Testcross") + ": تزاوج فرد طرازه الظاهري سائد (مجهول النقاء) مع متنحٍ نقي (" + ltr("homozygous recessive") + "). إذا كان كل النسل سائداً → سائد نقي؛ إذا ظهر أي متنحٍ (" + ltr("1:1") + ") → خليط.",
                  ltr("Law of Segregation") + ": انفصال أليلي الصفة في " + ltr("Anaphase I") + " (ينطبق على الأليلين للجين نفسه، وليس الكروموسومات المختلفة).",
                  ltr("Law of Independent Assortment") + ": نسبة التهجين الثنائي " + ltr("9:3:3:1") + "؛ ينطبق فقط على الجينات التي على كروموسومات غير متماثلة أو بعيدة جداً على الكروموسوم نفسه."
                ]
              },
              {
                headingAr: "اختصارات الجاميتات ومسائل الاحتمالات (<15 ثانية)",
                bullets: [
                  "شرط الجاميت الصالح: حرف واحد فقط من كل جين (مثلاً من " + ltr("DdBb") + " يكون " + ltr("DB") + " صحيحاً و " + ltr("Dd") + " خاطئاً!).",
                  "عدد أنواع الجاميتات الممكنة = " + ltr("2ⁿ") + " حيث " + ltr("n") + " = عدد الجينات الهجينة (" + ltr("heterozygous loci ONLY") + "): " + ltr("AaTtRr → 2³ = 8") + "، " + ltr("AaBBCCDD → 2¹ = 2") + "، " + ltr("AABBCC → 2⁰ = 1") + " (أشهر فخ!).",
                  ltr("Multiplication rule") + ": أحداث مستقلة معاً (" + ltr("AND") + ") نضربها؛ " + ltr("Addition rule") + ": أحداث متنافية (" + ltr("OR") + ") نجمعها (مثل " + ltr("Rr = 1/4 + 1/4 = 1/2") + ").",
                  "افصل الجينات واحسب كل جين منفرداً ثم اضرب: مثال " + ltr("AaBbCc × AaBbCc → AABBCC = 1/4 × 1/4 × 1/4 = 1/64") + "؛ ومثال " + ltr("ggDdAa × GgDdAa → ggDDaa = 1/2 × 1/4 × 1/4 = 1/32") + "."
                ]
              }
            ]
          },
          {
            type: "table",
            titleAr: "2) مقارنة الأنماط السبعة الممتدة للوراثة (14.3)",
            headers: ["النمط (Pattern)", "القاعدة التشخيصية", "المثال الكلاسيكي والنسبة المميزة"],
            rows: [
              [ltr("Complete Dominance"), "الخليط يطابق السائد النقي ظاهرياً", "لون زهرة البازلاء " + ltr("F₂ = 3:1")],
              [ltr("Incomplete Dominance"), "الخليط يظهر صفة وسطية بين الأبوين", "نبات " + ltr("Snapdragons") + " الوردي وأزهار " + ltr("Radish") + " البنفسجية؛ " + ltr("F₂ = 1:2:1") + " ظاهري وجيني!"],
              [ltr("Codominance"), "الأليلان يظهران معاً بوضوح منفصل في الطراز الظاهري", "فصيلة الدم " + ltr("MN") + " (والـ " + ltr("IAIB") + " في نظام " + ltr("ABO") + ")"],
              [ltr("Multiple Alleles"), "أكثر من أليلين للجين الواحد في المجتمع", "نظام " + ltr("ABO") + ": " + ltr("3 alleles (IA, IB, i)") + "، " + ltr("6 genotypes") + "، " + ltr("4 phenotypes (A, B, AB, O)") + ""],
              [ltr("Pleiotropy"), "جين واحد يسبب عدة أعراض ظاهرية مختلفة", ltr("Sickle-cell disease") + " و " + ltr("Cystic fibrosis") + " (تكرر 5 مرات في الامتحانات!)"],
              [ltr("Epistasis"), "جين في موقع (" + ltr("locus") + ") يؤثر/يُخفي تعبير جين في موقع ثانٍ", "لون فراء كلاب لابرادور " + ltr("BbEe × BbEe → 9 black : 3 chocolate : 4 yellow") + ""],
              [ltr("Polygenic Inheritance"), "عدة جينات لها تأثير تراكمي (" + ltr("additive") + ") على صفة متصلة (" + ltr("continuum") + ")", "الطول (" + ltr(">180") + " جين) ولون البشرة (نموذج " + ltr("3 genes AaBbCc") + " → " + ltr("7 phenotypes") + " بنسب " + ltr("1:6:15:20:15:6:1") + ")"]
            ]
          },
          {
            type: "pointers",
            titleAr: "3) تفاصيل دقيقة متوقعة في أسئلة " + ltr("14.3"),
            items: [
              "مستويات " + ltr("Tay-Sachs") + " الثلاثة (عجز إنزيم ليبيز ليسوسومي): على المستوى العضوي (" + ltr("Organismal") + ") = " + ltr("Recessive") + "؛ على المستوى الكيميائي الحيوي (" + ltr("Biochemical / enzyme activity") + ") = " + ltr("Incomplete dominance (50%)") + "؛ على المستوى الجزيئي (" + ltr("Molecular") + ") = " + ltr("Codominant") + ".",
              "كثرة الأصابع (" + ltr("Polydactyly") + "): سائد (" + ltr("Dominant") + ") ومع ذلك نادر (" + ltr("1 in 400") + ") — إذن السيادة لا تعني الأكثر شيوعاً!",
              "في لون البشرة متعدد الجينات (" + ltr("AaBbCc") + "): الأحرف الكبيرة تعني صبغة داكنة (" + ltr("dark-skin alleles") + ") والأحرف الصغيرة تعني صبغة فاتحة، وليست سيادة مندل العادية!",
              "تأثير البيئة (" + ltr("Nature & Nurture") + "): مدى التنوع البيئي أوسع ما يكون في الصفات متعددة الجينات (" + ltr("polygenic") + ")؛ مثال " + ltr("Hydrangeas") + ": التربة القاعدية (" + ltr("basic") + ") = وردي، التربة الحامضية مع الألمنيوم الحر (" + ltr("acidic + Al") + ") = أزرق/أرجواني."
            ]
          }
        ]
      },
      {
        id: "traps",
        labelAr: "أخطر 15 فخاً في التكنو",
        labelEn: "Deadly 15 JUST Traps",
        badge: "15 TRAPS",
        headlineAr: "رادار الفخاخ — أخطر " + ltr("15 JUST Traps") + " تصنع فرق الـ " + ltr("30/30"),
        summaryNoteAr: "هذه الأنماط تسببت في 90% من الأخطاء المتكررة في امتحانات التكنو السابقة. راجعها بالترتيب قبل فتح ورقة الأسئلة.",
        blocks: [
          {
            type: "traps",
            titleAr: "القائمة الحاسمة: " + ltr("The Deadly 15 JUST Traps"),
            traps: [
              {
                num: 1,
                chapter: "Ch 10",
                trapEn: "Pyruvate oxidation direct ATP = ZERO",
                fixAr: "أكسدة البيروفيت تُنتج " + ltr("0 direct ATP") + " و " + ltr("0 FADH₂") + "؛ نواتجها لكل غلوكوز هي فقط " + ltr("2 CO₂ + 2 NADH + 2 Acetyl-CoA") + "."
              },
              {
                num: 2,
                chapter: "Ch 10",
                trapEn: "Oxidized (Reducing agent) vs. Reduced (Oxidizing agent)",
                fixAr: "العامل المختزل هو الذي يفقد الإلكترونات (يتأكسد مثل الغلوكوز)، والعامل المؤكسد هو الذي يكتسبها (يُختزل مثل " + ltr("O₂") + ")."
              },
              {
                num: 3,
                chapter: "Ch 10",
                trapEn: "Lactic acid fermentation releases ZERO CO₂",
                fixAr: "غاز " + ltr("CO₂") + " يخرج في " + ltr("Alcohol fermentation") + " و " + ltr("Pyruvate oxidation") + " و " + ltr("Citric acid cycle") + "، ولا يخرج أبداً في " + ltr("Glycolysis") + " ولا " + ltr("Lactic acid fermentation") + "."
              },
              {
                num: 4,
                chapter: "Ch 10",
                trapEn: "1 Glucose vs. 1 Pyruvate vs. 1 Turn of Krebs",
                fixAr: "دورة كريبس تدور مرتين لكل غلوكوز! لذا للغلوكوز " + ltr("6 NADH, 2 FADH₂, 4 CO₂, 2 ATP") + "، وللبيروفيت/الدورة الواحدة نصف هذه الأرقام."
              },
              {
                num: 5,
                chapter: "Ch 10",
                trapEn: "Prokaryote respiration locations",
                fixAr: "في بدائيات النوى لا توجد ميتوكوندريا: " + ltr("Glycolysis + Pyruvate ox + Krebs") + " في " + ltr("Cytosol") + "، والـ " + ltr("ETC / Chemiosmosis") + " في " + ltr("Plasma membrane") + "."
              },
              {
                num: 6,
                chapter: "Ch 12",
                trapEn: "Half as much DNA in mitotically active tissue = G₁",
                fixAr: "إذا وُجدت خلية فيها نصف كمية " + ltr("DNA") + " مقارنة بأغلب خلايا النسيج النشط بالانقسام (الموجودة في " + ltr("G₂/M") + ")، فهي في طور " + ltr("G₁") + "!"
              },
              {
                num: 7,
                chapter: "Ch 12",
                trapEn: "Cytokinesis timing & Binary fission spindle",
                fixAr: "الـ " + ltr("Cytokinesis") + " يبدأ في " + ltr("late anaphase / telophase") + " (انتبه لخيار " + ltr("None of these") + "!)، و " + ltr("Binary fission") + " يحدث بدون مغزل (" + ltr("NO spindle") + ")."
              },
              {
                num: 8,
                chapter: "Ch 12",
                trapEn: "Anaphase doubles chromosome & centromere count",
                fixAr: "انفصال الكروماتيدات الشقيقة في " + ltr("Anaphase") + " يضاعف عدد الكروموسومات والسنتروميرات فوراً داخل الخلية نفسها (مثلاً " + ltr("10 → 20") + ")."
              },
              {
                num: 9,
                chapter: "Ch 12",
                trapEn: "Cdk constant vs. Cyclin fluctuates vs. MPF degrades cyclin",
                fixAr: "تركيز " + ltr("Cdk") + " ثابت؛ الذي يصعد ويهبط هو " + ltr("Cyclin") + "؛ و " + ltr("MPF") + " ذروته عند " + ltr("G₂/M & Metaphase") + " ويحفز بنفسه تحلل الـ " + ltr("Cyclin") + "، بينما الخلايا السرطانية تتوقف في " + ltr("random points") + " لا " + ltr("G₀") + "."
              },
              {
                num: 10,
                chapter: "Ch 13",
                trapEn: "Alternation of generations: Gametes by MITOSIS",
                fixAr: "في النباتات (" + ltr("Fig 13.6") + "): الـ " + ltr("Gametophyte (n)") + " يصنع الجاميتات بـ " + ltr("Mitosis") + " (وليس " + ltr("Meiosis") + "!)، والـ " + ltr("Sporophyte (2n)") + " يصنع " + ltr("Spores (n)") + " بـ " + ltr("Meiosis") + "."
              },
              {
                num: 11,
                chapter: "Ch 13",
                trapEn: "Metaphase I (2n tetrads) vs. Metaphase II (1n single)",
                fixAr: "الأزواج المتقابلة = " + ltr("Metaphase I (2n)") + "؛ صف منفرد بنصف العدد مع آثار عبور = " + ltr("Metaphase II (1n)") + "؛ ونهاية " + ltr("Meiosis I") + " خلايا " + ltr("n") + " بكروموسومات ما زالت مكونة من كروماتيدين!"
              },
              {
                num: 12,
                chapter: "Ch 13",
                trapEn: "Somatic vs. Gametes word order & Gamete variation sources",
                fixAr: "انتبه لترتيب الأرقام: " + ltr("2n = 46") + " جسدية و " + ltr("n = 23") + " جاميتات (" + ltr("22 autosomes + Y = sperm") + "). وتنوع الجاميتات سببه " + ltr("Crossing over + Independent assortment") + " فقط."
              },
              {
                num: 13,
                chapter: "Ch 14",
                trapEn: "2^n counts HETEROZYGOUS loci ONLY (AABBCC = 1)",
                fixAr: "الطراز " + ltr("AABBCC") + " أو " + ltr("TTAACC") + " فيه صفر من المواقع الهجينة (" + ltr("n = 0") + ")، لذا عدد أنواع جاميتاته = " + ltr("2⁰ = 1") + " (وليس 2!)."
              },
              {
                num: 14,
                chapter: "Ch 14",
                trapEn: "Pleiotropy vs. Epistasis vs. Polygenic vs. Tay-Sachs levels",
                fixAr: "جين واحد → عدة أعراض = " + ltr("Pleiotropy (Sickle cell)") + "؛ جين يخفي جيناً ثانياً = " + ltr("Epistasis (9:3:4)") + "؛ عدة جينات تجمع صفة متدرجة = " + ltr("Polygenic (1:6:15:20:15:6:1)") + "."
              },
              {
                num: 15,
                chapter: "ALL",
                trapEn: "EXCEPT / NOT / FALSE / None of these triggers",
                fixAr: "اقرأ آخر 3 كلمات في السؤال أولاً: هل يريد الجملة الصحيحة أم " + ltr("EXCEPT / FALSE") + "؟ وهل البدائل تخلو من الجواب الدقيق فيكون " + ltr("None of these") + "؟"
              }
            ]
          }
        ]
      }
    ]
  };

  root.RAPID_REVIEW_DATA = RAPID_REVIEW_DATA;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = RAPID_REVIEW_DATA;
  }
})(typeof globalThis !== "undefined" ? globalThis : window);
