(function (root) {
  "use strict";

  function ltr(text) {
    return '<span class="ltr-term" dir="ltr">' + text + "</span>";
  }

  var STUDY_CH10 = {
    chapter: 10,
    titleEn: "Chapter 10: Cellular Respiration & Fermentation",
    titleAr: "الشابتر 10: التنفس الخلوي والتخمر (Concepts 10.1 – 10.5)",
    scopeEn: "Concepts 10.1 – 10.5 ONLY (Campbell Biology 12th Ed / JUST 2027 Slides)",
    scopeAr: "المفاهيم المطلوبة فقط: " + ltr("10.1 – 10.5") + " (مطابق 100% لسلايدات " + ltr("2027") + " وبنك " + ltr("JUST") + ")",
    estimatedMinutes: 60,

    concepts: [
      {
        id: "concept_10_1",
        conceptNumber: "10.1",
        titleEn: "Catabolic Pathways Yield Energy by Oxidizing Organic Fuels",
        titleAr: "المفهوم " + ltr("10.1") + ": المسارات الهدمية تُحرّر الطاقة عبر أكسدة الوقود العضوي",
        subsections: [
          {
            id: "sub_10_1_a",
            titleEn: "10.1A — Ecosystem Energy Flow, Fuels & Catabolic Overview",
            titleAr: "تدفّق الطاقة في النظام البيئي، أنواع الوقود العضوي، والمسارات الهدمية",
            intuitionHtml:
              "تخيّل الخلية مثل مصنع يحتاج إلى كهرباء دائمة؛ مصدر هذه الكهرباء في الطبيعة هو <strong>الشمس</strong>. النبات يلتقط ضوء الشمس (" +
              ltr("Light energy") +
              ") عبر البناء الضوئي (" +
              ltr("Photosynthesis") +
              ") ليصنع السكر وغاز الأكسجين، ثم تأخذ خلايانا هذا السكر وتحرقه بهدوء داخل الميتوكوندريا لتشحن بطارية الخلية (" +
              ltr("ATP") +
              ")، وفي النهاية تخرج الطاقة من جسمك على شكل حرارة (" +
              ltr("Heat") +
              ") لا تعود للشمس أبداً، بينما تدور الذرات (" +
              ltr("CO2, H2O, O2") +
              ") في حلقة مغلقة بين البلاستيدات والميتوكوندريا.",
            bulletsHtml: [
              "<strong>مصدر الطاقة وتدفّقها:</strong> مصدر كل طاقة على الأرض (حتى طاقة تحريك يدك) هو الشمس بشكل غير مباشر. تدخل الطاقة النظام البيئي كضوء شمس (" +
                ltr("Sunlight / Light energy") +
                ") وتغادره كحرارة (" +
                ltr("Heat energy") +
                ") في مسار <strong>غير مُعاد تدويره</strong>، بينما العناصر الكيميائية الأساسية (" +
                ltr("O2, CO2, H2O, organic molecules") +
                ") <strong>يُعاد تدويرها</strong> باستمرار بين " +
                ltr("Chloroplasts") +
                " و" +
                ltr("Mitochondria") +
                ".",
              "<strong>الوقود العضوي (" + ltr("Organic fuels") + "):</strong> جزيئات تخزّن طاقة وضع كيميائية في روابطها الذرية: (1) <strong>الكربوهيدرات (" +
                ltr("Carbohydrates") +
                ")</strong> — المصدر الرئيسي لها في الغذاء هو النشا (" +
                ltr("Starch") +
                ") الذي يُهضم إلى " +
                ltr("Glucose") +
                "؛ (2) <strong>الدهون (" +
                ltr("Fats") +
                ")</strong> — تحتوي ذرات هيدروجين (" +
                ltr("H") +
                " / إلكترونات) أكثر من الكربوهيدرات، لذا تُولّد <strong>طاقة أكبر</strong> عند هدمها؛ (3) <strong>البروتينات (" +
                ltr("Proteins") +
                ")</strong> — لا تُستخدم كوقود أولي، لكن أثناء <strong>المجاعة (" +
                ltr("Starvation") +
                ")</strong> وبعد نفاد الكربوهيدرات والدهون، تُكسَّر بروتينات العضلات كمصدر بديل للطاقة.",
              "<strong>التفاعلات الطاردة والماصة للطاقة:</strong> المسارات الهدمية (" +
                ltr("Catabolic pathways") +
                ") تُحطّم الجزيئات المعقدة لإطلاق الطاقة المخزنة وهي تفاعلات طاردة للطاقة (" +
                ltr("Exergonic") +
                ") مثل التنفس الخلوي والتخمر؛ بينما بناء " +
                ltr("ATP") +
                " من " +
                ltr("ADP + Pi") +
                " عملية ماصة وتحتاج طاقة (" +
                ltr("Endergonic") +
                ").",
              "<strong>المسارات الهدمية الثلاثة:</strong> (1) " +
                ltr("Fermentation") +
                " تحطيم <strong>جزئي</strong> للسكريات بدون " +
                ltr("O2") +
                "؛ (2) " +
                ltr("Aerobic respiration") +
                " يستهلك الوقود العضوي + " +
                ltr("O2") +
                " لينتج " +
                ltr("ATP") +
                "؛ (3) " +
                ltr("Anaerobic respiration") +
                " يشبه الهوائي لكنه يستهلك مستقبِلاً غير الأكسجين (مثل " +
                ltr("Sulfate SO4^2-") +
                "). مصطلح " +
                ltr("Cellular respiration") +
                " يشمل الهوائي واللاهوائي لكنه يُطلق غالباً على الهوائي.",
              "<strong>المعادلة العامة للتنفس الهوائي:</strong> " +
                ltr("C6H12O6 + 6 O2 -> 6 CO2 + 6 H2O + Energy (ATP + heat)") +
                " — وظيفته الأساسية هي <strong>توليد " +
                ltr("ATP") +
                "</strong> لتشغيل عمل الخلية."
            ],
            figures: [
              {
                imagePath: "images/ch10_fig10_2.png",
                figureRef: "Figure 10.2 (Past-Exam Labeled A, B, C, D)",
                captionAr: "الشكل " + ltr("10.2") + ": تدفّق الطاقة (" + ltr("A -> B") + ") وإعادة تدوير المواد الكيميائية (" + ltr("C, D") + ") في النظام البيئي.",
                breakdownPointers: [
                  ltr("A (top yellow bolts)") + ": الطاقة الداخلة للنظام البيئي = " + ltr("Light energy") + " (ضوء الشمس إلى البلاستيدات).",
                  ltr("B (bottom red bolts)") + ": الطاقة المغادرة بعد أن يُشغّل " + ltr("ATP") + " العمل الخلوي = " + ltr("Heat energy") + " (حرارة).",
                  ltr("C (right arrow)") + ": نواتج البناء الضوئي الداخلة إلى التنفس الخلوي = " + ltr("Organic molecules (glucose) + O2") + ".",
                  ltr("D (left arrow)") + ": نواتج التنفس الخلوي العائدة إلى البلاستيدات = " + ltr("CO2 + H2O") + "."
                ],
                trapsAndHack:
                  "<strong>فخ الامتحان:</strong> لا تخلط بين " +
                  ltr("Light/Heat") +
                  " (تدفّق مفتوح غير متجدد) وبين " +
                  ltr("ATP") +
                  " (داخل الخلية بين " +
                  ltr("A") +
                  " و" +
                  ltr("B") +
                  "). <strong>اختصار &lt;15 ثانية:</strong> " +
                  ltr("In = Light (A)") +
                  "، " +
                  ltr("Out = Heat (B)") +
                  "، و" +
                  ltr("ATP") +
                  " محصور بالوسط لتشغيل العمل الخلوي."
              }
            ],
            questionIds: ["ch10_01", "ch10_02", "ch10_89"]
          },
          {
            id: "sub_10_1_b",
            titleEn: "10.1B — Redox Reactions, Electronegativity & Activation Energy",
            titleAr: "تفاعلات الأكسدة والاختزال، الكهروسلبية، وحاجز طاقة التنشيط",
            intuitionHtml:
              "تخيّل الإلكترون ككرة ثقيلة ممسوكة بأحدهم: الأكسجين أناني جداً وقوي الجذب للإلكترونات (عالي الكهروسلبية)، بينما الكربون والهيدروجين متساهلان. عندما تقفز الإلكترونات من الكربون والهيدروجين إلى الأكسجين، تسقط إلى مستوى طاقة أقل وتُطلق طاقة هائلة نستخدمها لصنع " +
              ltr("ATP") +
              " — لكن السكر لا يحترق تلقائياً على الطاولة لأن هناك جداراً يسمى طاقة التنشيط (" +
              ltr("Activation energy") +
              ") لا تفتحه داخل الخلية إلا <strong>الإنزيمات (" +
              ltr("Enzymes") +
              ")</strong>.",
            bulletsHtml: [
              "<strong>تعريف الأكسدة والاختزال (" + ltr("Redox reactions") + "):</strong> تفاعلات تنقل الإلكترونات بين المتفاعلات. <strong>الأكسدة (" +
                ltr("Oxidation") +
                ")</strong> = فقدان إلكترونات (أو ذرة " +
                ltr("H") +
                " لأنها " +
                ltr("1 e- + 1 H+") +
                "). <strong>الاختزال (" +
                ltr("Reduction") +
                ")</strong> = كسب إلكترونات (تقل الشحنة الموجبة؛ تذكّر: " +
                ltr("OIL RIG") +
                ").",
              "<strong>العامل المختزِل مقابل العامل المؤكسِد:</strong> مانح الإلكترونات هو <strong>العامل المختزِل (" +
                ltr("Reducing agent") +
                ")</strong> وهو الذي يتأكسد (مثل " +
                ltr("Glucose, C, H, CH4") +
                "). مستقبِل الإلكترونات هو <strong>العامل المؤكسِد (" +
                ltr("Oxidizing agent") +
                ")</strong> وهو الذي يُختَزل (مثل " +
                ltr("O2") +
                ").",
              "<strong>الانتقال الجزئي في الروابط التساهمية (" + ltr("Figure 10.3 &amp; 10.UN01") + "):</strong> في " +
                ltr("Na + Cl -> Na+ + Cl-") +
                " الانتقال كامل، أما في الجزيئات العضوية مثل احتراق الميثان " +
                ltr("CH4 + 2 O2 -> CO2 + 2 H2O + Energy") +
                " فتتغير المشاركة التساهمية: ذرتا " +
                ltr("C") +
                " و" +
                ltr("H") +
                " لهما <strong>نفس الكهروسلبية تقريباً</strong>، لكن عند الارتباط مع " +
                ltr("O2") +
                " تنسحب الإلكترونات نحو الأكسجين (الأعلى كهروسلبية)، فيُقال إن " +
                ltr("CH4") +
                " تأكسد و" +
                ltr("O2") +
                " اختُزل.",
              "<strong>في معادلة التنفس الخلوي:</strong> " +
                ltr("C6H12O6") +
                " يُتأكسد (" +
                ltr("Reducing agent") +
                ") ليعطي " +
                ltr("6 CO2") +
                "، و" +
                ltr("6 O2") +
                " يُختَزل (" +
                ltr("Oxidizing agent") +
                ") ليعطي " +
                ltr("6 H2O") +
                ". كلما زاد عدد ذرات الهيدروجين (" +
                ltr("C–H") +
                ") في الوقود زادت طاقته الكامنة.",
              "<strong>حاجز طاقة التنشيط (" + ltr("Activation energy barrier") + "):</strong> رغم أن أكسدة السكر طاردة للطاقة (" +
                ltr("Exergonic") +
                ")، تمنعها طاقة التنشيط من الاشتعال تلقائياً في درجة حرارة الجسم؛ وتقوم <strong>الإنزيمات (" +
                ltr("Enzymes") +
                ")</strong> بخفض هذا الحاجز لتبدأ التفاعلات بتحكم دقيق."
            ],
            figures: [
              {
                imagePath: "images/study_ch10_fig10_3.png",
                figureRef: "Figure 10.3",
                captionAr: "الشكل " + ltr("10.3") + ": احتراق الميثان كمثال على تفاعل " + ltr("Redox") + " تساهمي وتغيّر مواضع الإلكترونات.",
                breakdownPointers: [
                  ltr("CH4 (Methane)") + ": العامل المختزِل (" + ltr("Reducing agent") + ") — يفقد إلكترونات الرابطة التساهمية فيُصبح مؤكسَداً (" + ltr("becomes oxidized") + ") إلى " + ltr("CO2") + ".",
                  ltr("O2 (Oxygen)") + ": العامل المؤكسِد (" + ltr("Oxidizing agent") + ") — يسحب الإلكترونات بقوة كهروسلبية عالية فيُصبح مختَزَلاً (" + ltr("becomes reduced") + ") إلى " + ltr("H2O") + ".",
                  "النقاط الزرقاء: تمثّل أزواج الإلكترونات — في " + ltr("CH4") + " بالمنتصف تماماً بين " + ltr("C") + " و" + ltr("H") + "، وفي " + ltr("CO2") + " و" + ltr("H2O") + " منحازة نحو " + ltr("O") + "."
                ],
                trapsAndHack:
                  "<strong>فخ الامتحان:</strong> الخلط بين «يتأكسد» و«عامل مؤكسِد»! <strong>اختصار &lt;15 ثانية:</strong> الذي يفقد " +
                  ltr("H") +
                  " (" +
                  ltr("Glucose / CH4") +
                  ") <strong>يتأكسد</strong> وهو <strong>العامل المختزِل</strong>؛ أما " +
                  ltr("O2") +
                  " فـ<strong>يُختَزل</strong> وهو <strong>العامل المؤكسِد</strong>."
              }
            ],
            questionIds: ["ch10_03", "ch10_04", "ch10_05", "ch10_08"]
          },
          {
            id: "sub_10_1_c",
            titleEn: "10.1C — NAD+, FAD, Stepwise Electron Cascade, 4 Stages & SLP",
            titleAr: "الناقلان " + ltr("NAD+") + " و" + ltr("FAD") + "، التدرّج المتحكَّم للطاقة، المراحل الأربع، والفسفرة على مستوى الركيزة",
            intuitionHtml:
              "لو رميت كل طاقة البنزين في خزان السيارة بعود كبريت واحد لانفجرت السيارة وضاعت الطاقة كحرارة! لذلك لا تحرق الخلية الهيدروجين دفعة واحدة مع الأكسجين، بل تمرّر الإلكترونات أولاً عبر سائق مؤقت (" +
              ltr("NAD+") +
              ") ثم تُنزلها على درجات سلم (" +
              ltr("Electron transport chain") +
              ") لتحصد " +
              ltr("ATP") +
              " خطوة بخطوة.",
            bulletsHtml: [
              "<strong>لماذا التدرّج عبر " + ltr("NAD+") + " و" + ltr("ETC") + "؟</strong> انتقال الإلكترونات من " +
                ltr("NADH") +
                " إلى " +
                ltr("O2") +
                " تفاعل طارد للطاقة بقيمة " +
                ltr("ΔG = -53 kcal/mol (-222 kJ/mol)") +
                " (ملاحظة: ورد خطأ مطبعي في سلايد " +
                ltr("11") +
                " كـ " +
                ltr("-5.3 kcal/mole") +
                " والصحيح المؤكد في سلايد " +
                ltr("32") +
                " والملخص هو " +
                ltr("-53 kcal/mol") +
                "). إطلاقها دفعة واحدة يحرق الخلية، لذا يُنزّلها شلال الإلكترونات (" +
                ltr("Electron cascade") +
                ") بدفعات صغيرة آمنة.",
              "<strong>المرافقان الإنزيميان " + ltr("NAD+") + " و" + ltr("FAD") + ":</strong> كلاهما <strong>مرافقات إنزيمية (" +
                ltr("Coenzymes") +
                ") وليسا بروتينات</strong>! " +
                ltr("NAD+") +
                " (" +
                ltr("Nicotinamide adenine dinucleotide") +
                ") مشتق من فيتامين " +
                ltr("B3 (Niacin)") +
                " ويتكوّن من <strong>نيوكليوتيدين متصلين عند مجموعتَي الفوسفات</strong>؛ يعمل كـ<strong>عامل مؤكسِد</strong> يلتقط " +
                ltr("2 e- + 1 H+") +
                " من الغذاء عبر إنزيم <strong>" +
                ltr("Dehydrogenase") +
                "</strong> ليُختزل إلى " +
                ltr("NADH") +
                " (وينطلق البروتون الثاني " +
                ltr("H+") +
                " حراً في المحلول). أما " +
                ltr("FAD") +
                " (" +
                ltr("Flavin adenine dinucleotide") +
                ") فمشتق من فيتامين " +
                ltr("B2 (Riboflavin)") +
                " ويلتقط " +
                ltr("2 e- + 2 H+") +
                " ليصبح " +
                ltr("FADH2") +
                ". وعندما يفقد " +
                ltr("NADH") +
                " إلكتروناته لاحقاً إلى " +
                ltr("ETC") +
                "، فإنه <strong>يتأكسد</strong> عائداً إلى " +
                ltr("NAD+") +
                ".",
              "<strong>مراحل التنفس الخلوي (معاينة):</strong> تقسّم المراجع المراحل إما إلى 3 مراحل رئيسية (" +
                ltr("Glycolysis -> Pyruvate oxidation &amp; Citric acid cycle -> Oxidative phosphorylation") +
                ") أو 4 خطوات متسلسلة (" +
                ltr("Glycolysis -> Pyruvate oxidation -> Citric acid cycle -> Oxidative phosphorylation") +
                "). تنتج الفسفرة التأكسدية <strong>ما يقارب 90% من إجمالي " +
                ltr("ATP") +
                "</strong>، وتصنع الخلية من كل جزيء جلوكوز حتى <strong>" +
                ltr("~30–32 ATP") +
                "</strong>.",
              "<strong>الفسفرة على مستوى الركيزة (" + ltr("Substrate-level phosphorylation, SLP") + "):</strong> تصنيع كمية صغيرة من " +
                ltr("ATP") +
                " مباشرةً عبر نقل إنزيم لمجموعة فوسفات (" +
                ltr("P") +
                ") من جزيء عضوي (ركيزة) إلى " +
                ltr("ADP") +
                ". تحدث <strong>فقط</strong> في " +
                ltr("Glycolysis") +
                " و" +
                ltr("Citric acid cycle") +
                " (ولا تحدث في " +
                ltr("Pyruvate oxidation") +
                " ولا في " +
                ltr("ETC") +
                ")."
            ],
            figures: [
              {
                imagePath: "images/study_ch10_fig10_4.png",
                figureRef: "Figure 10.4",
                captionAr: "الشكل " + ltr("10.4") + ": آلية عمل " + ltr("NAD+ / NADH") + " وإنزيم " + ltr("Dehydrogenase") + ".",
                breakdownPointers: [
                  "الصندوق الأيسر: " + ltr("NAD+") + " = نيوكليوتيدان متحدان بالفوسفات؛ الحلقة البرتقالية " + ltr("Nicotinamide") + " هي موقع استقبال " + ltr("2 e- + 1 H+") + ".",
                  "سهم الاختزال (" + ltr("Reduction of NAD+") + "): إنزيم " + ltr("Dehydrogenase") + " ينزع " + ltr("2[H] = 2 e- + 2 H+") + " من الطعام، فيمنح " + ltr("2 e- + 1 H+") + " لـ " + ltr("NAD+") + " ويترك " + ltr("H+") + " حراً.",
                  "سهم الأكسدة (" + ltr("Oxidation of NADH") + "): عند نقل الإلكترونات إلى " + ltr("ETC") + " يتأكسد " + ltr("NADH") + " عائداً إلى " + ltr("NAD+") + "."
                ],
                trapsAndHack:
                  "<strong>فخ الامتحان:</strong> " +
                  ltr("NAD+") +
                  " يأخذ بروتوناً واحداً فقط (وليس اثنين!) بينما " +
                  ltr("FAD") +
                  " يأخذ بروتونين ليصبح " +
                  ltr("FADH2") +
                  ". وكلاهما " +
                  ltr("Coenzymes") +
                  " لا بروتينات."
              },
              {
                imagePath: "images/study_ch10_fig10_5.png",
                figureRef: "Figure 10.5",
                captionAr: "الشكل " + ltr("10.5") + ": التفاعل الانفجاري المباشر (" + ltr("a") + ") مقابل الإطلاق المتدرّج المتحكَّم به عبر " + ltr("ETC") + " (" + ltr("b") + ").",
                breakdownPointers: [
                  "(a) تفاعل غير متحكَّم به: " + ltr("H2 + 1/2 O2 -> H2O") + " في خطوة واحدة يُطلق طاقة انفجارية تذهب كحرارة.",
                  "(b) التنفس الخلوي: شلال الإلكترونات (" + ltr("ETC") + ") يُطلق دفعات صغيرة متتالية لتصنيع " + ltr("ATP") + " حتى تصل الإلكترونات إلى " + ltr("1/2 O2 + 2 H+ -> H2O") + "."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> وظيفة " +
                  ltr("ETC") +
                  " في " +
                  ltr("Fig 10.5") +
                  " هي تفتيت القفزة الحرارية الواحدة إلى خطوات صغيرة قابلة للالتقاط."
              },
              {
                imagePath: "images/ch10_fig10_6.png",
                figureRef: "Figure 10.6 (Past-Exam Labeled A, B, C, D)",
                captionAr: "الشكل " + ltr("10.6") + " (نسخة أسئلة السنوات بحروف " + ltr("A, B, C, D") + "): خريطة المراحل الأربع ومواقعها.",
                breakdownPointers: [
                  ltr("A (Cytosol)") + ": " + ltr("Glycolysis") + " — يُنتج " + ltr("ATP") + " عبر " + ltr("SLP") + " و" + ltr("NADH") + " (بدون " + ltr("CO2") + ").",
                  ltr("B (Mitochondrion, red box)") + ": " + ltr("Pyruvate oxidation") + " — الرابط بين التحلل وكريبس (يُنتج " + ltr("CO2 + NADH") + "، بدون أي " + ltr("ATP") + " مباشر!).",
                  ltr("C (Mitochondrial matrix, circle)") + ": " + ltr("Citric acid cycle (Krebs)") + " — يُنتج معظم " + ltr("CO2") + "، و" + ltr("ATP (SLP)") + "، و" + ltr("NADH + FADH2") + ".",
                  ltr("D (Cristae)") + ": " + ltr("Oxidative phosphorylation (ETC + Chemiosmosis)") + " — يعمل فيه " + ltr("ATP synthase") + "، ويُولّد معظم الـ " + ltr("ATP (~90%)") + " (بدون " + ltr("CO2") + ")."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية على " + ltr("Fig 10.6") + ":</strong> " +
                  ltr("CO2") +
                  " يخرج من " +
                  ltr("B + C") +
                  " فقط؛ " +
                  ltr("SLP") +
                  " يحدث في " +
                  ltr("A + C") +
                  " فقط؛ " +
                  ltr("Chemiosmosis / ATP synthase") +
                  " في " +
                  ltr("D") +
                  " فقط!"
              },
              {
                imagePath: "images/study_ch10_fig10_6_full.png",
                figureRef: "Figure 10.6 (Official Labeled Reference)",
                captionAr: "الشكل " + ltr("10.6") + " الكامل من السلايد الرسمي: يوضّح أعداد الكربون (" + ltr("6C -> 3C -> 2C") + ") ومصادر الـ " + ltr("ATP") + ".",
                breakdownPointers: [
                  ltr("Glucose (6C) -> Pyruvate (3C)") + " في الـ " + ltr("Cytosol") + "، ثم " + ltr("Acetyl CoA (2C)") + " داخل الميتوكوندريا.",
                  "الأسهم السفلية: أول سهمين = " + ltr("Substrate-level ATP") + "، والسهم الثالث الأكبر = " + ltr("Oxidative ATP") + "."
                ],
                trapsAndHack:
                  "<strong>تنبّه:</strong> لاحظ سهم الـ " +
                  ltr("NADH") +
                  " القادم من الـ " +
                  ltr("Cytosol") +
                  " نحو المرحلة " +
                  ltr("D") +
                  "، بينما كريبس يُرسل " +
                  ltr("NADH + FADH2") +
                  " معاً."
              },
              {
                imagePath: "images/ch10_fig10_7.png",
                figureRef: "Figure 10.7",
                captionAr: "الشكل " + ltr("10.7") + ": آلية الفسفرة على مستوى الركيزة (" + ltr("Substrate-level phosphorylation") + ").",
                breakdownPointers: [
                  "الإنزيم (" + ltr("Enzyme") + ") يربط ركيزة حاملة للفوسفات (" + ltr("Substrate–P") + ") مع " + ltr("ADP") + ".",
                  "ينقل الفوسفات مباشرةً إلى " + ltr("ADP") + " فيتحرر " + ltr("Product") + " + " + ltr("ATP") + " دون الحاجة لغشاء أو " + ltr("ATP synthase") + "."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> " +
                  ltr("SLP") +
                  " = إنزيم + ركيزة مفسفرة مباشرةً (في " +
                  ltr("Glycolysis") +
                  " و" +
                  ltr("Krebs") +
                  " فقط) — لا علاقة له بـ " +
                  ltr("H+") +
                  " أو " +
                  ltr("ETC") +
                  "."
              }
            ],
            questionIds: ["ch10_06", "ch10_07", "ch10_09", "ch10_10", "ch10_73"]
          }
        ]
      },
      {
        id: "concept_10_2",
        conceptNumber: "10.2",
        titleEn: "Glycolysis Harvests Chemical Energy by Oxidizing Glucose to Pyruvate",
        titleAr: "المفهوم " + ltr("10.2") + ": التحلّل السكري (" + ltr("Glycolysis") + ") وأكسدة الجلوكوز إلى البيروفات",
        subsections: [
          {
            id: "sub_10_2_a",
            titleEn: "10.2A — Cytosolic Location, 10 Enzymatic Steps, Investment vs. Payoff & Net Yield",
            titleAr: "الموقع في السيتوسول، الخطوات العشر وإنزيماتها، مرحلة الاستثمار مقابل العائد، والمحصّلة النهائية",
            intuitionHtml:
              "كلمة " +
              ltr("Glycolysis") +
              " تعني حرفياً «شقّ السكر». تخيّل أنك تريد فتح مشروع يجلب لك 4 دنانير، لكنه يشترط أن تدفع دينارين أولاً لتجهيز المحل: تدفع " +
              ltr("2 ATP") +
              " في النصف الأول (لشحن السكر بالفوسفات وشقّه لنصفين ذوي 3 كربونات)، ثم يردّ لك كل نصف دينارين، فتحصل على <strong>4 إجمالي (" +
              ltr("Gross") +
              ")</strong>، وبعد خصم رأس المال يكون ربحك <strong>الصافي (" +
              ltr("Net") +
              ") = " +
              ltr("2 ATP") +
              "</strong>! ولاحظ أن الجلوكوز (6 كربونات) قُسم إلى جزيئين × 3 كربونات (" +
              ltr("2 Pyruvate") +
              ") فلم يضِع أي كربون كـ " +
              ltr("CO2") +
              "!",
            bulletsHtml: [
              "<strong>الموقع والاستقلالية عن الأكسجين:</strong> يحدث في الـ <strong>" +
                ltr("Cytosol (cytoplasm)") +
                "</strong> في <strong>كلٍّ من بدائيات وحقيقيات النوى</strong> (لا يتطلب عضيات غشائية)، ويعمل بشكل طبيعي تماماً <strong>سواء وُجد " +
                ltr("O2") +
                " أم غاب</strong>.",
              "<strong>لماذا لا يخرج " + ltr("CO2") + "؟</strong> كل ذرات الكربون الـ 6 في الجلوكوز تدخل في تكوين جزيئي الـ " +
                ltr("2 Pyruvate (2 × 3C)") +
                "؛ لذلك ينتج <strong>" +
                ltr("0 CO2") +
                "</strong> و<strong>" +
                ltr("0 FADH2") +
                "</strong>. وتبقى معظم الطاقة الكيميائية للغذاء محبوسة داخل الـ " +
                ltr("2 Pyruvate") +
                ".",
              "<strong>النصف الأول — مرحلة استثمار الطاقة (" + ltr("Energy Investment Phase") + ", الخطوات 1–5):</strong> تستهلك " +
                ltr("2 ATP") +
                " للتنشيط بإضافة مجموعتي فوسفات للسكر: (1) " +
                ltr("Hexokinase") +
                " يحوّل " +
                ltr("Glucose") +
                " إلى " +
                ltr("Glucose 6-phosphate") +
                " (استهلاك ATP #1)؛ (2) " +
                ltr("Phosphoglucoisomerase") +
                " يحوله إلى " +
                ltr("Fructose 6-phosphate") +
                "؛ (3) " +
                ltr("Phosphofructokinase") +
                " يحوله إلى " +
                ltr("Fructose 1,6-bisphosphate") +
                " (استهلاك ATP #2)؛ (4) " +
                ltr("Aldolase") +
                " يشقّه إلى " +
                ltr("G3P") +
                " + " +
                ltr("DHAP") +
                "؛ (5) " +
                ltr("Isomerase") +
                " يحوّل " +
                ltr("DHAP") +
                " إلى " +
                ltr("G3P") +
                " فيصبح لدينا جزيئا " +
                ltr("2 G3P") +
                ".",
              "<strong>النصف الثاني — مرحلة العائد (" + ltr("Energy Payoff Phase") + ", الخطوات 6–10 — تتكرر مرتين لكل جلوكوز):</strong> تُنتج " +
                ltr("NADH") +
                " و" +
                ltr("ATP") +
                " عبر " +
                ltr("SLP") +
                ": (6) " +
                ltr("Triose phosphate dehydrogenase") +
                " يختزل " +
                ltr("2 NAD+") +
                " إلى " +
                ltr("2 NADH + 2 H+") +
                " ويضيف " +
                ltr("2 Pi") +
                " مكوناً " +
                ltr("2 × 1,3-Bisphosphoglycerate") +
                "؛ (7) " +
                ltr("Phosphoglycerokinase") +
                " يُنتج <strong>أول " +
                ltr("2 ATP") +
                " (" +
                ltr("SLP") +
                ")</strong> و" +
                ltr("2 × 3-Phosphoglycerate") +
                "؛ (8) " +
                ltr("Phosphoglyceromutase") +
                " -> " +
                ltr("2 × 2-Phosphoglycerate") +
                "؛ (9) " +
                ltr("Enolase") +
                " يُطلق <strong>" +
                ltr("2 H2O") +
                "</strong> مكوناً " +
                ltr("2 Phosphoenolpyruvate (PEP)") +
                "؛ (10) " +
                ltr("Pyruvate kinase") +
                " يُنتج <strong>ثاني " +
                ltr("2 ATP") +
                " (" +
                ltr("SLP") +
                ")</strong> و" +
                ltr("2 Pyruvate") +
                ".",
              "<strong>المعادلة الصافية لكل 1 جلوكوز (" + ltr("Net Yield") + "):</strong> يُستهلك " +
                ltr("2 ATP") +
                " ويُنتج " +
                ltr("4 Gross ATP") +
                " -> <strong>الصافي = " +
                ltr("2 Net ATP") +
                "</strong> + <strong>" +
                ltr("2 NADH + 2 H+") +
                "</strong> + <strong>" +
                ltr("2 Pyruvate") +
                "</strong> + <strong>" +
                ltr("2 H2O") +
                "</strong>.",
              "<strong>حساب الـ ATP غير المباشر والكلي للتحلل السكري:</strong> في التنفس الهوائي (عند دخول إلكترونات الـ " +
                ltr("2 NADH") +
                " إلى الميتوكوندريا عبر ناقل " +
                ltr("NAD+") +
                ") تعطي " +
                ltr("2 × 2.5 = 5 Indirect ATP") +
                " + " +
                ltr("2 Direct ATP") +
                " = <strong>" +
                ltr("7 Overall ATP") +
                "</strong> من الجليكوليسيس وحدها! ومعادلات التكبير لـ " +
                ltr("n") +
                " جزيء جلوكوز: " +
                ltr("Net ATP = 2n") +
                "، " +
                ltr("Gross ATP = 4n") +
                "، " +
                ltr("Pyruvate = 2n") +
                "، " +
                ltr("NADH = 2n") +
                "."
            ],
            figures: [
              {
                imagePath: "images/study_ch10_fig10_8.png",
                figureRef: "Figure 10.8",
                captionAr: "الشكل " + ltr("10.8") + ": ملخص المدخلات والمخرجات والمحصّلة الصافية للتحلّل السكري (" + ltr("Glycolysis") + ").",
                breakdownPointers: [
                  ltr("Energy Investment Phase") + ": استهلاك " + ltr("2 ATP") + " -> " + ltr("2 ADP + 2 P") + ".",
                  ltr("Energy Payoff Phase") + ": تكوين " + ltr("4 ATP") + " (إجمالي " + ltr("Gross") + ") + " + ltr("2 NADH + 2 H+") + " + " + ltr("2 Pyruvate + 2 H2O") + ".",
                  ltr("Net") + ": " + ltr("4 ATP formed - 2 ATP used = 2 Net ATP") + "."
                ],
                trapsAndHack:
                  "<strong>فخ شائع في امتحانات " + ltr("JUST") + ":</strong> انتبه لكلمة " +
                  ltr("GROSS (total formed)") +
                  " مقابل " +
                  ltr("NET") +
                  "! لـ 5 جلوكوز: الصافي " +
                  ltr("= 10 ATP") +
                  " بينما الإجمالي " +
                  ltr("Gross = 20 ATP") +
                  "."
              },
              {
                imagePath: "images/study_ch10_fig10_9a.png",
                figureRef: "Figure 10.9a",
                captionAr: "الشكل " + ltr("10.9a") + ": الخطوات الخمس الأولى — مرحلة استثمار الطاقة (" + ltr("Steps 1–5") + ").",
                breakdownPointers: [
                  "استهلاك " + ltr("ATP") + " يحدث في الخطوة 1 (" + ltr("Hexokinase") + ") والخطوة 3 (" + ltr("Phosphofructokinase") + ") فقط.",
                  "الخطوة 4 (" + ltr("Aldolase") + ") تشق السكر السداسي إلى " + ltr("G3P") + " و" + ltr("DHAP") + "، والخطوة 5 (" + ltr("Isomerase") + ") تحولهما إلى جزيئي " + ltr("G3P") + "."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> لا يوجد أي " +
                  ltr("NADH") +
                  " ولا أي إنتاج " +
                  ltr("ATP") +
                  " في الخطوات 1–5؛ كلها صرف طاقة فقط."
              },
              {
                imagePath: "images/study_ch10_fig10_9b.png",
                figureRef: "Figure 10.9b",
                captionAr: "الشكل " + ltr("10.9b") + ": الخطوات الخمس الأخيرة — مرحلة العائد (" + ltr("Steps 6–10") + ").",
                breakdownPointers: [
                  "الخطوة 6 (" + ltr("Triose phosphate dehydrogenase") + "): تختزل " + ltr("2 NAD+") + " إلى " + ltr("2 NADH + 2 H+") + ".",
                  "الخطوة 7 (" + ltr("Phosphoglycerokinase") + ") والخطوة 10 (" + ltr("Pyruvate kinase") + "): هما موقعا تصنيع الـ " + ltr("ATP") + " عبر " + ltr("Substrate-level phosphorylation") + " (2 + 2 = 4).",
                  "الخطوة 9 (" + ltr("Enolase") + "): تطلق جزيئي ماء (" + ltr("2 H2O") + ")."
                ],
                trapsAndHack:
                  "<strong>فخ الامتحان:</strong> السؤال «أي مرحلة فرعية تختزل " +
                  ltr("NAD+") +
                  " وتصنع " +
                  ltr("ATP") +
                  " بـ " +
                  ltr("SLP") +
                  "؟» الجواب هو <strong>" +
                  ltr("Energy payoff phase") +
                  "</strong> دائماً."
              }
            ],
            questionIds: [
              "ch10_11",
              "ch10_12",
              "ch10_13",
              "ch10_14",
              "ch10_15",
              "ch10_16",
              "ch10_17",
              "ch10_18",
              "ch10_19",
              "ch10_20",
              "ch10_21",
              "ch10_22",
              "ch10_80"
            ]
          }
        ]
      },
      {
        id: "concept_10_3",
        conceptNumber: "10.3",
        titleEn: "After Pyruvate Is Oxidized, the Citric Acid Cycle Completes the Energy-Yielding Oxidation",
        titleAr: "المفهوم " + ltr("10.3") + ": أكسدة البيروفات ودورة حمض الستريك (" + ltr("Krebs Cycle") + ")",
        subsections: [
          {
            id: "sub_10_3_a",
            titleEn: "10.3A — Pyruvate Oxidation to Acetyl CoA (The Link Step)",
            titleAr: "أكسدة البيروفات إلى أسيتيل مرافق الإنزيم أ (الخطوة الرابطة)",
            intuitionHtml:
              "تخيل البيروفات مثل راكب وصل إلى بوابة الميتوكوندريا ومعه بطاقة مشحونة (" +
              ltr("charged molecule") +
              ") لا تسمح له بالمرور بحرية عبر الغشاء؛ فيحتاج بوابة خاصة تستهلك طاقة (" +
              ltr("Active transport via transport protein") +
              "). وبمجرد دخوله، يمر بـ 3 خطوات تجهيز سريعة ليُسمح له بدخول دورة كريبس: يُقصّ منه كربون واحد كـ " +
              ltr("CO2") +
              "، ثم تُسحب منه إلكترونات إلى " +
              ltr("NADH") +
              "، ثم يُربط بسائق يدخله الدورة اسمه " +
              ltr("Coenzyme A") +
              " — ولا يُصنع هنا أي " +
              ltr("ATP") +
              " مباشر إطلاقاً!",
            bulletsHtml: [
              "<strong>الشرط والموقع وآلية الدخول:</strong> تحدث فقط <strong>بوجود الأكسجين (" +
                ltr("O2") +
                ")</strong>، وهي الخطوة الرابطة بين " +
                ltr("Glycolysis") +
                " و" +
                ltr("Citric acid cycle") +
                ". في <strong>حقيقيات النوى (" +
                ltr("Eukaryotes") +
                ")</strong> يدخل البيروفات (جزيء مشحون) من السيتوسول إلى <strong>" +
                ltr("Mitochondrial matrix") +
                "</strong> عبر <strong>بروتين ناقل بالنقل النشط (" +
                ltr("Active transport via transport protein") +
                ")</strong>. أما في <strong>بدائيات النوى (" +
                ltr("Prokaryotes") +
                ")</strong> فلا يدخل ميتوكوندريا لعدم وجودها، بل تتم الخطوة في الـ <strong>" +
                ltr("Cytosol") +
                "</strong>.",
              "<strong>التفاعلات الثلاثة لمعقّد إنزيمات البيروفات (" + ltr("Multienzyme complex") + "):</strong> (1) <strong>نزع الكربوكسيل (" +
                ltr("Decarboxylation") +
                "):</strong> إزالة مجموعة الكربوكسيل من البيروفات (3C) وإطلاقها على شكل <strong>" +
                ltr("CO2") +
                "</strong> فينتج مركب ثنائي الكربون (2C)؛ (2) <strong>الأكسدة (" +
                ltr("Oxidation") +
                "):</strong> يتأكسد المركب ثنائي الكربون ويُختزل <strong>" +
                ltr("NAD+") +
                "</strong> إلى <strong>" +
                ltr("NADH + H+") +
                "</strong>؛ (3) <strong>الارتباط بـ " +
                ltr("CoA") +
                ":</strong> يرتبط الأسيتيل (2C) بالمرافق الإنزيمي <strong>" +
                ltr("Coenzyme A (CoASH)") +
                "</strong> المشتق من فيتامين <strong>" +
                ltr("B5") +
                "</strong> عبر <strong>رابطة ثيوإستر عالية الطاقة (" +
                ltr("Thioester / sulfur bond") +
                ")</strong> مكوّناً <strong>" +
                ltr("Acetyl CoA") +
                "</strong> («مركب ثنائي الكربون نشط»).",
              "<strong>المعادلة والنواتج لكل 1 جلوكوز (أي " + ltr("2 Pyruvate") + "):</strong> " +
                ltr("2 Pyruvate + 2 NAD+ + 2 CoA -> 2 Acetyl CoA + 2 CO2 + 2 NADH + 2 H+") +
                ".",
              "<strong>ثوابت وقواعد الحل السريع لـ " + ltr("Pyruvate Oxidation") + ":</strong> ينتج <strong>" +
                ltr("0 Direct ATP") +
                "</strong> و<strong>" +
                ltr("0 FADH2") +
                "</strong>! كل الطاقة الناتجة منه (حوالي " +
                ltr("5 Indirect ATP") +
                " لكل جلوكوز من الـ " +
                ltr("2 NADH") +
                ") هي <strong>غير مباشرة 100%</strong>. والنسبة بين " +
                ltr("Pyruvate : CO2 : NADH : Acetyl CoA") +
                " هي <strong>" +
                ltr("1 : 1 : 1 : 1") +
                "</strong> (أي لكل جلوكوز واحد = " +
                ltr("2 : 2 : 2") +
                "). إذا نتج مثلاً " +
                ltr("8 CO2") +
                " في هذه الخطوة -> عدد " +
                ltr("NADH = 8") +
                " وعدد الجلوكوز " +
                ltr("= 8 / 2 = 4") +
                "."
            ],
            figures: [
              {
                imagePath: "images/ch10_fig10_10.png",
                figureRef: "Figure 10.10",
                captionAr: "الشكل " + ltr("10.10") + ": أكسدة البيروفات بخطواتها المرقّمة (" + ltr("1, 2, 3") + ") عبر البروتين الناقل إلى " + ltr("Mitochondrion") + ".",
                breakdownPointers: [
                  "الجدار البرتقالي: غشاء الميتوكوندريا وفيه البنفسجي = " + ltr("Transport protein") + " (نقل نشط للبيروفات).",
                  "الخطوة (1): نزع مجموعة الكربوكسيل الرمادية وإطلاق جزيء " + ltr("CO2") + ".",
                  "الخطوة (2): اختزال المرافق " + ltr("NAD+") + " وتحرّر الناتج النهائي لهذا السهم = " + ltr("NADH + H+") + ".",
                  "الخطوة (3): إضافة المجموعة المرافقة " + ltr("Coenzyme A") + " لتكوين " + ltr("Acetyl CoA") + " (مركب ثنائي الكربون نشط)."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية على " + ltr("Fig 10.10") + ":</strong> حفظ أرقام الخطوات إجباري: (1) خروج " +
                  ltr("CO2") +
                  "، (2) اختزال " +
                  ltr("NAD+ -> NADH") +
                  "، (3) دخول " +
                  ltr("Coenzyme A") +
                  ". وتذكّر دائماً: <strong>صفر " +
                  ltr("ATP") +
                  " مباشر وصفر " +
                  ltr("FADH2") +
                  "</strong>!"
              }
            ],
            questionIds: [
              "ch10_23",
              "ch10_24",
              "ch10_25",
              "ch10_26",
              "ch10_27",
              "ch10_28",
              "ch10_29",
              "ch10_30",
              "ch10_31",
              "ch10_81",
              "ch10_82",
              "ch10_83",
              "ch10_84"
            ]
          },
          {
            id: "sub_10_3_b",
            titleEn: "10.3B — The Citric Acid Cycle (Krebs / TCA Cycle): 8 Steps, Turns & Ratios",
            titleAr: "دورة حمض الستريك (دورة كريبس): الخطوات الثماني، حساب الدورات، والنسب الفورية",
            intuitionHtml:
              "سميت «دورة» لأن أول جزيء يستقبل " +
              ltr("Acetyl CoA") +
              " وهو " +
              ltr("Oxaloacetate (4C)") +
              " يعود ويتجدد في النهاية وكأنه عجلة تدور! يلتقط ذرتي كربون من " +
              ltr("Acetyl CoA") +
              " ليكوّن سترات سداسي الكربون (" +
              ltr("Citrate 6C") +
              ")، ثم يلف 7 خطوات يقصّ خلالها ذرتي الكربون على شكل " +
              ltr("2 CO2") +
              " ويملأ بها جيوب الطاقة (" +
              ltr("3 NADH, 1 FADH2, 1 ATP") +
              ") ليعود رباعياً جاهزاً لاستقبال " +
              ltr("Acetyl CoA") +
              " التالي — وكل جزيء جلوكوز يدور هذه العجلة <strong>مرتين</strong>!",
            bulletsHtml: [
              "<strong>الموقع والمسمّيات:</strong> تُسمى أيضاً <strong>" +
                ltr("Krebs cycle") +
                "</strong> (نسبة للعالم " +
                ltr("Hans Krebs") +
                ") و<strong>" +
                ltr("Tricarboxylic Acid (TCA) cycle") +
                "</strong>. تقع في <strong>" +
                ltr("Mitochondrial matrix") +
                "</strong> عند حقيقيات النوى، وفي <strong>" +
                ltr("Cytosol") +
                "</strong> عند بدائيات النوى (البكتيريا).",
              "<strong>الدور المركزي في الأكسدة:</strong> تُكمل تكسير الجلوكوز بالكامل إلى " +
                ltr("CO2") +
                "، وهي المرحلة التي <strong>تُطلق معظم غاز " +
                ltr("CO2") +
                "</strong> في التنفس الخلوي (" +
                ltr("4 CO2") +
                " من أصل " +
                ltr("6") +
                "). مهم جداً: <strong>لا يُستهلك الأكسجين (" +
                ltr("O2") +
                ") مباشرةً داخل دورة كريبس!</strong>",
              "<strong>الخطوات الثماني بالتفصيل (" + ltr("8 Enzymatic Steps") + "):</strong> (1) " +
                ltr("Citrate synthase") +
                " يدمج " +
                ltr("Acetyl CoA (2C)") +
                " مع <strong>" +
                ltr("Oxaloacetate (4C)") +
                "</strong> لتكوين <strong>" +
                ltr("Citrate (6C)") +
                "</strong> وتحرير " +
                ltr("CoA") +
                "؛ (2) " +
                ltr("Aconitase") +
                " -> " +
                ltr("Isocitrate") +
                "؛ (3) " +
                ltr("Isocitrate dehydrogenase") +
                " -> " +
                ltr("α-Ketoglutarate (5C)") +
                " + <strong>" +
                ltr("1 CO2 + 1 NADH") +
                "</strong>؛ (4) " +
                ltr("α-Ketoglutarate dehydrogenase") +
                " -> " +
                ltr("Succinyl CoA (4C)") +
                " + <strong>" +
                ltr("1 CO2 + 1 NADH") +
                "</strong>؛ (5) " +
                ltr("Succinyl CoA synthetase") +
                " -> " +
                ltr("Succinate") +
                " + <strong>" +
                ltr("1 GTP / ATP (via SLP)") +
                "</strong>؛ (6) " +
                ltr("Succinate dehydrogenase") +
                " -> " +
                ltr("Fumarate") +
                " + <strong>" +
                ltr("1 FADH2") +
                "</strong>؛ (7) " +
                ltr("Fumarase") +
                " (بإضافة " +
                ltr("H2O") +
                ") -> " +
                ltr("Malate") +
                "؛ (8) " +
                ltr("Malate dehydrogenase") +
                " -> <strong>" +
                ltr("Oxaloacetate (4C)") +
                "</strong> + <strong>" +
                ltr("1 NADH") +
                "</strong>.",
              "<strong>النواتج لكل دورة واحدة (" + ltr("1 Acetyl CoA") + "):</strong> " +
                ltr("2 CO2 + 3 NADH + 1 FADH2 + 1 direct ATP (GTP via SLP)") +
                ". وبإضافة الفسفرة التأكسدية: " +
                ltr("1 direct + (3 × 2.5) + (1 × 1.5) = 1 + 7.5 + 1.5 = 10 Total ATP") +
                " لكل دورة واحدة!",
              "<strong>النواتج لكل 1 جلوكوز (" + ltr("2 Turns") + "):</strong> تضاعف كل ناتج " +
                ltr("× 2") +
                " -> <strong>" +
                ltr("4 CO2") +
                "</strong>، <strong>" +
                ltr("6 NADH") +
                "</strong>، <strong>" +
                ltr("2 FADH2") +
                "</strong>، <strong>" +
                ltr("2 direct ATP (SLP)") +
                "</strong> (= " +
                ltr("20 Total ATP") +
                ").",
              "<strong>جدول النسب الذهبي لكريبس (احفظه كاسمك):</strong> " +
                ltr("Glucose : Turns : CO2 : NADH : FADH2 : Direct ATP = 1 : 2 : 4 : 6 : 2 : 2") +
                ". مثلاً: إذا نتج " +
                ltr("12 CO2") +
                " في كريبس -> هذا يعادل " +
                ltr("3") +
                " جلوكوز -> ينتج معها " +
                ltr("18 NADH") +
                " و" +
                ltr("6 FADH2") +
                ". وإذا دارت الدورة " +
                ltr("80") +
                " مرة -> دخلت " +
                ltr("40") +
                " جزيء جلوكوز."
            ],
            figures: [
              {
                imagePath: "images/ch10_fig10_12.png",
                figureRef: "Figure 10.11 / 10.12",
                captionAr: "الشكل " + ltr("10.11 / 10.12") + ": النظرة الكلية لأكسدة البيروفات ودورة حمض الستريك (مضاعفة لكل جزيء جلوكوز).",
                breakdownPointers: [
                  "النصف العلوي (" + ltr("Pyruvate Oxidation") + "): لكل جلوكوز (" + ltr("2 Pyruvate") + ") يخرج " + ltr("2 CO2") + " و" + ltr("2 NADH") + " و" + ltr("2 Acetyl CoA") + " (صفر " + ltr("ATP") + ").",
                  "الحلقة السفلية (" + ltr("Citric Acid Cycle") + "): يدخل " + ltr("2 Acetyl CoA") + " فيخرج إجمالاً " + ltr("4 CO2") + " (في الرسم كُتب " + ltr("2 CO2") + " على السهم للتمثيل الدوري ولكن الناتج الفعلي لكل جلوكوز = " + ltr("4 CO2") + ") + " + ltr("6 NADH") + " + " + ltr("2 FADH2") + " + " + ltr("2 ATP") + "."
                ],
                trapsAndHack:
                  "<strong>انتبه لِسؤال المفرد vs المثنى!</strong> إذا سألك عن <strong>" +
                  ltr("ONE turn / 1 Acetyl CoA") +
                  "</strong> فالناتج " +
                  ltr("10 ATP (1 direct + 9 indirect)") +
                  " و" +
                  ltr("3 NADH, 1 FADH2, 2 CO2") +
                  "؛ أما إذا سألك عن <strong>" +
                  ltr("1 Glucose") +
                  "</strong> فاضرب بـ " +
                  ltr("2") +
                  " فوراً!"
              },
              {
                imagePath: "images/study_ch10_fig10_12_steps.png",
                figureRef: "Citric Acid Cycle — 8 Steps Detail (Slide 28)",
                captionAr: "مخطط الخطوات الثماني التفصيلية لدورة كريبس (" + ltr("TCA Cycle") + ") مع كافة الإنزيمات والنواتج.",
                breakdownPointers: [
                  "البداية (أعلى اليسار): " + ltr("Oxaloacetate (4C) + Acetyl CoA (2C) -> Citrate (6C)") + " عبر " + ltr("1. Citrate synthase") + ".",
                  "الخطوتان (3) و(4): تخرجان جزيئي " + ltr("CO2") + " وجزيئين من " + ltr("NADH") + "، والخطوة (8) تعطي " + ltr("NADH") + " الثالث.",
                  "الخطوة (5): " + ltr("GTP / ATP") + " بآلية " + ltr("SLP") + "؛ والخطوة (6): " + ltr("FADH2") + " الوحيد في الدورة."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> " +
                  ltr("4C (Oxaloacetate) + 2C (Acetyl CoA) = 6C (Citrate)") +
                  ". كل " +
                  ltr("CO2") +
                  " يخرج يرافقه " +
                  ltr("NADH") +
                  " (خطوتان 3 و 4)."
              }
            ],
            questionIds: [
              "ch10_32",
              "ch10_33",
              "ch10_34",
              "ch10_35",
              "ch10_36",
              "ch10_37",
              "ch10_38",
              "ch10_39",
              "ch10_40",
              "ch10_41",
              "ch10_42",
              "ch10_43",
              "ch10_44",
              "ch10_45",
              "ch10_74",
              "ch10_75",
              "ch10_76",
              "ch10_90"
            ]
          }
        ]
      },
      {
        id: "concept_10_4",
        conceptNumber: "10.4",
        titleEn: "During Oxidative Phosphorylation, Chemiosmosis Couples Electron Transport to ATP Synthesis",
        titleAr: "المفهوم " + ltr("10.4") + ": الفسفرة التأكسدية — سلسلة نقل الإلكترونات (" + ltr("ETC") + ") والأسموزية الكيميائية (" + ltr("Chemiosmosis") + ")",
        subsections: [
          {
            id: "sub_10_4_a",
            titleEn: "10.4A — Electron Transport Chain (Complexes I–IV, Q, Cytochromes & O2)",
            titleAr: "سلسلة نقل الإلكترونات: المعقّدات (I–IV)، النواقل، السيتوكرومات، ودور الأكسجين النهائي",
            intuitionHtml:
              "الآن لدينا كل الإلكترونات المحمولة على " +
              ltr("NADH") +
              " و" +
              ltr("FADH2") +
              ". في الغشاء الداخلي للميتوكوندريا تقف 4 مضخات/محطات (" +
              ltr("I, II, III, IV") +
              ") يتناوب فيها سائقون يمررون الإلكترونات من الأقل جذباً (" +
              ltr("NADH") +
              ") إلى الأقوى جذباً في النهاية وهو <strong>الأكسجين (" +
              ltr("O2") +
              ")</strong>. مهمة هذه السلسلة <strong>ليست</strong> صنع " +
              ltr("ATP") +
              " مباشرةً، بل استخدام طاقة سقوط الإلكترونات لضخ البروتونات (" +
              ltr("H+") +
              ") وتخزينها خلف السد مثل خزان ماء عالٍ!",
            bulletsHtml: [
              "<strong>لماذا تُسمى الفسفرة التأكسدية (" + ltr("Oxidative Phosphorylation") + ")؟</strong> لأنها تبدأ بـ<strong>أكسدة</strong> " +
                ltr("NADH / FADH2") +
                " وتنتهي بـ<strong>فسفرة</strong> " +
                ltr("ADP") +
                " إلى " +
                ltr("ATP") +
                ". وتنتج قرابة <strong>90% من إجمالي " +
                ltr("ATP") +
                "</strong>.",
              "<strong>الموقع:</strong> في <strong>حقيقيات النوى</strong> تقع في الغشاء الداخلي المطوي للميتوكوندريا: الـ <strong>" +
                ltr("Cristae") +
                "</strong> (حيث توجد آلاف النسخ من " +
                ltr("ETC") +
                "). في <strong>بدائيات النوى (البكتيريا)</strong> تقع في الـ <strong>" +
                ltr("Plasma membrane") +
                "</strong>.",
              "<strong>مكوّنات السلسلة الـ 6 بالتفصيل:</strong> معظمها معقدات متعددة البروتينات تحتوي مجموعات مساعدة غير بروتينية (" +
                ltr("Prosthetic groups") +
                ") تتناوب بين التأكسد والاختزال: (1) <strong>" +
                ltr("Complex I") +
                "</strong> (يحتوي " +
                ltr("Flavoprotein") +
                " مع " +
                ltr("FMN") +
                " + بروتينات " +
                ltr("Fe·S") +
                "؛ يستقبل من " +
                ltr("NADH") +
                " ويضخ <strong>" +
                ltr("4 H+") +
                "</strong>)؛ (2) <strong>" +
                ltr("Complex II") +
                "</strong> (يحتوي " +
                ltr("FAD") +
                " و" +
                ltr("Fe·S") +
                "؛ يستقبل من " +
                ltr("FADH2") +
                " و<strong>لا يضخ أي " +
                ltr("H+ (0 H+)") +
                "</strong>!)؛ (3) <strong>" +
                ltr("Ubiquinone / Coenzyme Q (Q)") +
                "</strong> (جزيء <strong>دهني صغير كاره للماء — ليس بروتيناً!</strong> ينقل الإلكترونات من " +
                ltr("I") +
                " و" +
                ltr("II") +
                " إلى " +
                ltr("III") +
                ")؛ (4) <strong>" +
                ltr("Complex III") +
                "</strong> (يحتوي " +
                ltr("Cyt b, Fe·S, Cyt c1") +
                " بمجموعات " +
                ltr("Heme") +
                "؛ يضخ <strong>" +
                ltr("4 H+") +
                "</strong>)؛ (5) <strong>" +
                ltr("Cytochrome c (Cyt c)") +
                "</strong> (بروتين صغير متحرك ينقل من " +
                ltr("III") +
                " إلى " +
                ltr("IV") +
                ")؛ (6) <strong>" +
                ltr("Complex IV") +
                "</strong> (يحتوي " +
                ltr("Cyt a, Cyt a3") +
                " بمجموعات " +
                ltr("Heme") +
                "؛ يضخ <strong>" +
                ltr("2 H+") +
                "</strong> ويتفاعل مباشرةً مع " +
                ltr("O2") +
                ").",
              "<strong>السيتوكرومات (" + ltr("Cytochromes") + "):</strong> بروتينات حاملة للإلكترونات تحتوي ذرة حديد ضمن مجموعة <strong>" +
                ltr("Heme") +
                "</strong>.",
              "<strong>مسار " + ltr("NADH") + " مقابل مسار " + ltr("FADH2") + " — لماذا يعطي " + ltr("FADH2") + " طاقة أقل؟</strong> يمر " +
                ltr("NADH") +
                " عبر " +
                ltr("I -> Q -> III -> Cyt c -> IV -> O2") +
                " (يتجاوز " +
                ltr("II") +
                " ويضخ <strong>" +
                ltr("10 H+") +
                "</strong>). بينما يمر " +
                ltr("FADH2") +
                " عبر " +
                ltr("II -> Q -> III -> Cyt c -> IV -> O2") +
                " (يتجاوز " +
                ltr("I") +
                " ويضخ <strong>" +
                ltr("6 H+") +
                " فقط</strong>!). رغم أن كليهما يمنح إلكترونين (" +
                ltr("2 e-") +
                ")، يدخل " +
                ltr("FADH2") +
                " السلسلة عند مستوى طاقة حرة <strong>أدنى</strong> وعبر " +
                ltr("Complex II") +
                " الذي لا يضخ بروتونات، لذا ينتج " +
                ltr("ATP") +
                " أقل من " +
                ltr("NADH") +
                ".",
              "<strong>قاعدتان ذهبيتان للـ " + ltr("ETC") + ":</strong> (1) سلسلة نقل الإلكترونات <strong>لا تصنع أي " +
                ltr("ATP") +
                " مباشرةً!</strong> هي فقط سلسلة تفاعلات " +
                ltr("Redox") +
                " طاردة للطاقة تضخ " +
                ltr("H+") +
                ". (2) <strong>المستقبِل النهائي للإلكترونات هو الأكسجين (" +
                ltr("O2") +
                ")</strong> — الأعلى كهروسلبية وأعلى ألفة للإلكترونات — فيتحد مع " +
                ltr("2 H+ + 2 e-") +
                " في الخطوة الأخيرة مكوّناً <strong>" +
                ltr("H2O") +
                "</strong>. وإذا غاب " +
                ltr("O2") +
                "، يتكدس الازدحام في " +
                ltr("ETC") +
                " فتتوقف أكسدة " +
                ltr("NADH / FADH2") +
                " وينفد " +
                ltr("NAD+") +
                " و" +
                ltr("FAD") +
                "، فتتوقف دورة كريبس فوراً رغم أنها لا تستهلك " +
                ltr("O2") +
                " مباشرةً!"
            ],
            figures: [
              {
                imagePath: "images/study_ch10_fig10_13_energy.png",
                figureRef: "Figure 10.13",
                captionAr: "الشكل " + ltr("10.13") + ": انحدار الطاقة الحرة عبر معقّدات " + ltr("ETC") + " (" + ltr("I–IV") + ") من " + ltr("NADH") + " (أقل ألفة) إلى " + ltr("O2") + " (أعلى ألفة).",
                breakdownPointers: [
                  "الأعلى طاقة حرة (~53 kcal/mol) وأقل ألفة/كهروسلبية: " + ltr("NADH") + " عند " + ltr("Complex I") + ".",
                  ltr("FADH2") + " يدخل عند " + ltr("Complex II") + " بمستوى طاقة أخفض، ثم يلتقي الاثنان عند الناقل غير البروتيني " + ltr("Q") + ".",
                  "الأسفل (أعلى كهروسلبية وأعلى ألفة للإلكترونات): " + ltr("2 H+ + 1/2 O2") + " -> تكوين " + ltr("H2O") + " في الخطوة الأخيرة."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> " +
                  ltr("Q") +
                  " = دهن غير بروتيني؛ " +
                  ltr("Complex II") +
                  " = يستقبل " +
                  ltr("FADH2") +
                  " ولا يضخ " +
                  ltr("H+") +
                  "؛ " +
                  ltr("ETC") +
                  " = صفر " +
                  ltr("ATP") +
                  " مباشر."
              }
            ],
            questionIds: [
              "ch10_55",
              "ch10_56",
              "ch10_57",
              "ch10_58",
              "ch10_59",
              "ch10_60",
              "ch10_61",
              "ch10_63",
              "ch10_64",
              "ch10_65",
              "ch10_66",
              "ch10_87"
            ]
          },
          {
            id: "sub_10_4_b",
            titleEn: "10.4B — Chemiosmosis, ATP Synthase, Exact ATP Accounting, Shuttles & Brown Fat",
            titleAr: "الأسموزية الكيميائية، " + ltr("ATP Synthase") + "، حساب الـ " + ltr("ATP") + " الكامل، النواقل، والدهن البني",
            intuitionHtml:
              "تخيل سداً ضخماً امتلأ بالماء (أيونات " +
              ltr("H+") +
              " المحشورة في الفراغ بين الغشائين). الطريق الوحيد لرجوع هذه البروتونات إلى المصفوفة (" +
              ltr("Matrix") +
              ") هو توربين دوّار اسمه <strong>" +
              ltr("ATP synthase") +
              "</strong>. تتدفق البروتونات تلقائياً (نقل سلبي بدون طاقة) فتُدير دوّار التوربين والعصا الداخلية، فيتحفز الرأس التحفيزي ليربط " +
              ltr("ADP + Pi") +
              " ويُخرج " +
              ltr("ATP") +
              "!",
            bulletsHtml: [
              "<strong>الأسموزية الكيميائية (" + ltr("Chemiosmosis") + ") — فرضية بيتر ميتشل (" + ltr("Peter Mitchell, 1961") + "):</strong> استخدام الطاقة المخزنة في تدرّج أيونات الهيدروجين (" +
                ltr("H+ gradient") +
                ") عبر غشاء لتصنيع " +
                ltr("ATP") +
                ". تحدث في: (1) <strong>الغشاء الداخلي للميتوكوندريا</strong>؛ (2) <strong>البلاستيدات الخضراء (" +
                ltr("Chloroplasts") +
                ")</strong>؛ (3) <strong>أغشية البكتيريا</strong> (لعدم وجود ميتوكوندريا).",
              "<strong>مقارنة الوسطين أثناء التنفس النشط (سؤال سنوات متكرر جداً!):</strong> ضخ البروتونات من الماتريكس إلى الفراغ بين الغشائين (" +
                ltr("Intermembrane space") +
                ") ينشئ <strong>القوة الدافعة البروتونية (" +
                ltr("Proton-motive force, PMF") +
                ")</strong> وهي تدرّج " +
                ltr("pH") +
                " وتدرّج كهروكيميائي: يصبح <strong>" +
                ltr("Intermembrane space") +
                "</strong> ذا <strong>تركيز " +
                ltr("H+") +
                " عالٍ / حموضة عالية / " +
                ltr("pH") +
                " منخفض (" +
                ltr("Low pH") +
                ")</strong>، بينما تكون <strong>" +
                ltr("Mitochondrial matrix") +
                "</strong> ذات <strong>تركيز " +
                ltr("H+") +
                " منخفض / حموضة منخفضة / " +
                ltr("pH") +
                " مرتفع (" +
                ltr("High pH") +
                ")</strong>.",
              "<strong>إنزيم صانع الـ ATP (" + ltr("ATP Synthase / Complex V") + "):</strong> موجود في " +
                ltr("Cristae") +
                "، وهو <strong>البوابة الوحيدة</strong> لعودة " +
                ltr("H+") +
                " بانتشار سلبي (" +
                ltr("Passive") +
                ") مع التدرج الكهروكيميائي (وهذا التدفق المباشر هو المصدر المباشر للطاقة اللازمة لتحويل " +
                ltr("ADP + Pi -> ATP") +
                "). أجزاء الطاحونة الجزيئية: يدخل " +
                ltr("H+") +
                " عبر قناة في الجزء الثابت (<strong>" +
                ltr("Stator") +
                "</strong>)، فيُدير الـ <strong>" +
                ltr("Rotor") +
                "</strong> و<strong>" +
                ltr("Internal rod") +
                "</strong> دورة كاملة (هما اللذان <strong>يدوران فيزيائياً</strong>!)، فينشط ذلك المواقع الفعالة في الرأس التحفيزي (<strong>" +
                ltr("Catalytic knob") +
                "</strong>) لصنع " +
                ltr("ATP") +
                " (كل <strong>" +
                ltr("4 H+") +
                "</strong> عائدة تنتج حوالي <strong>" +
                ltr("1 ATP") +
                "</strong>). *(ملاحظة سلايد 35: تصف بعض السلايدات «دوران الجزء الكروي»، لكن الدوران الفيزيائي الدقيق حسب منهج كامبل وبنك الأسئلة هو لـ " +
                ltr("Rotor + Internal rod") +
                " بينما يحمل الـ " +
                ltr("Catalytic knob") +
                " مواقع الربط).*",
              "<strong>الثوابت الحسابية الذهبية للـ " + ltr("ATP") + ":</strong> كل <strong>" +
                ltr("1 NADH") +
                "</strong> يضخ " +
                ltr("10 H+") +
                " -> يعطي <strong>" +
                ltr("2.5 ATP") +
                "</strong>؛ وكل <strong>" +
                ltr("1 FADH2") +
                "</strong> يضخ " +
                ltr("6 H+") +
                " -> يعطي <strong>" +
                ltr("1.5 ATP") +
                "</strong> (الأرقام النظرية القديمة كانت 3 و2). مثال تطبيقي: " +
                ltr("15 NADH + 5 FADH2 = (15 × 2.5) + (5 × 1.5) = 37.5 + 7.5 = 45 ATP") +
                ". والمجموع الكلي للجلوكوز الواحد: " +
                ltr("4 direct ATP (SLP)") +
                " + " +
                ltr("26 or 28 indirect ATP (OP)") +
                " = <strong>" +
                ltr("~30 or 32 ATP") +
                "</strong>.",
              "<strong>لماذا الكفاءة ~34% فقط ولماذا الرقم ليس عدداً صحيحاً ثابتاً (~30 أو 32)؟</strong> يتم التقاط حوالي <strong>" +
                ltr("34%") +
                " فقط</strong> من طاقة الجلوكوز في " +
                ltr("ATP") +
                "، وتُفقد الـ <strong>" +
                ltr("66%") +
                " الباقية كحرارة</strong>! وهناك <strong>3 أسباب</strong> لعدم ثبات الرقم: (1) الفسفرة التأكسدية وتفاعلات الأكسدة غير مقترنتين بنسبة عدد صحيح مباشرةً (ورد سهو مطبعي في سلايد 39 باسم " +
                ltr("Photophosphorylation") +
                " والمقصود الفسفرة التأكسدية)؛ (2) يختلف العائد حسب <strong>نواقل الإلكترون (" +
                ltr("Electron shuttles") +
                ")</strong> لأن الغشاء الداخلي غير منفذ لـ " +
                ltr("2 NADH") +
                " القادمين من الجليكوليسيس: فـ<strong>ناقل " +
                ltr("FAD shuttle") +
                "</strong> (في خلايا الدماغ " +
                ltr("Brain") +
                ") يمررها إلى " +
                ltr("FADH2") +
                " فتعطي " +
                ltr("3 ATP") +
                " (المجموع = " +
                ltr("30 ATP") +
                ")، بينما <strong>ناقل " +
                ltr("NAD shuttle") +
                "</strong> (في خلايا الكبد والعضلات " +
                ltr("Liver &amp; muscle") +
                ") يمررها إلى " +
                ltr("NADH") +
                " فتعطي " +
                ltr("5 ATP") +
                " (المجموع = " +
                ltr("32 ATP") +
                ")؛ (3) جزء من الـ " +
                ltr("Proton-motive force") +
                " يُستهلك لتشغيل أعمال أخرى (مثل النقل النشط للبيروفات).",
              "<strong>بروتينات فك الارتباط في الدهن البني (" + ltr("Uncoupling proteins in Brown fat") + "):</strong> تفيد الثدييات في <strong>السبات الشتوي (" +
                ltr("Hibernating mammals") +
                ")</strong>؛ تُكوّن قنوات في الغشاء الداخلي تسمح بعودة " +
                ltr("H+") +
                " إلى الماتريكس <strong>دون المرور عبر " +
                ltr("ATP synthase") +
                "</strong>، فينخفض تصنيع " +
                ltr("ATP") +
                " وتتحرر <strong>كل الطاقة كحرارة</strong> لتدفئة الأعضاء الداخلية."
            ],
            figures: [
              {
                imagePath: "images/ch10_fig10_13.png",
                figureRef: "Figure 10.15 (ETC + Chemiosmosis)",
                captionAr: "الشكل " + ltr("10.15") + ": اقتران سلسلة نقل الإلكترونات (" + ltr("1") + ") بالأسموزية الكيميائية (" + ltr("2") + ") داخل الغشاء الداخلي (" + ltr("Cristae") + ").",
                breakdownPointers: [
                  "القسم (1) " + ltr("ETC") + ": " + ltr("Complexes I, III, IV") + " تضخ " + ltr("H+") + " للأعلى نحو " + ltr("Intermembrane space") + "؛ " + ltr("Complex II") + " يستقبل " + ltr("FADH2") + " ولا يضخ " + ltr("H+") + ".",
                  "الناقلان " + ltr("Q") + " (وسط الغشاء، دهن غير بروتيني) و" + ltr("Cyt c") + " (على السطح الخارجي، بروتين حديدي).",
                  "القسم (2) " + ltr("Chemiosmosis") + ": تدفّق " + ltr("H+") + " عبر " + ltr("ATP synthase") + " لصنع " + ltr("ATP") + " في الماتريكس."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> أعلى تركيز " +
                  ltr("H+") +
                  " وأقل " +
                  ltr("pH") +
                  " يكونان دائماً في <strong>" +
                  ltr("Intermembrane space") +
                  "</strong>؛ والماء يتكوّن في الماتريكس عند " +
                  ltr("Complex IV") +
                  "."
              },
              {
                imagePath: "images/study_ch10_fig10_14.png",
                figureRef: "Figure 10.14",
                captionAr: "الشكل " + ltr("10.14") + ": الطاحونة الجزيئية " + ltr("ATP synthase") + " وأجزاؤها الأربعة.",
                breakdownPointers: [
                  ltr("Stator") + ": الجزء الثابت الذي تدخل عبره أيونات " + ltr("H+") + ".",
                  ltr("Rotor + Internal rod") + ": الجزآن اللذان <strong>يدوران فعلياً</strong> بتدفق " + ltr("H+") + ".",
                  ltr("Catalytic knob") + ": يضم المواقع الفعالة التي تربط " + ltr("ADP + Pi") + " لتكوين " + ltr("ATP") + "."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> الدوّاران = " +
                  ltr("Rotor + Internal rod") +
                  "؛ مصنع " +
                  ltr("ATP") +
                  " الفعلي = " +
                  ltr("Catalytic knob") +
                  "."
              },
              {
                imagePath: "images/study_ch10_fig10_16.png",
                figureRef: "Figure 10.16",
                captionAr: "الشكل " + ltr("10.16") + ": المحاسبة الكاملة لإنتاج الـ " + ltr("ATP") + " (~" + ltr("30 or 32 ATP") + ") وتفرّع نواقل الإلكترون.",
                breakdownPointers: [
                  "من " + ltr("Cytosol") + ": جزيئا " + ltr("2 NADH") + " يتفرعان عبر " + ltr("Electron shuttles") + " إلى " + ltr("2 NADH") + " (كبد/عضلات -> " + ltr("32 ATP") + ") أو " + ltr("2 FADH2") + " (دماغ -> " + ltr("30 ATP") + ").",
                  "المباشر (" + ltr("SLP") + "): " + ltr("2 + 2 = 4 ATP") + "؛ غير المباشر (" + ltr("OP") + "): " + ltr("~26 or 28 ATP") + "."
                ],
                trapsAndHack:
                  "<strong>حساب فوري في الامتحان:</strong> عند إعطاء أعداد " +
                  ltr("NADH") +
                  " و" +
                  ltr("FADH2") +
                  "، اضرب فوراً: " +
                  ltr("(NADH × 2.5) + (FADH2 × 1.5)") +
                  " (تذكّر: 10×2.5 + 4×1.5 = 31)."
              }
            ],
            questionIds: [
              "ch10_46",
              "ch10_47",
              "ch10_48",
              "ch10_49",
              "ch10_50",
              "ch10_51",
              "ch10_52",
              "ch10_53",
              "ch10_54",
              "ch10_62",
              "ch10_77",
              "ch10_78",
              "ch10_79",
              "ch10_88"
            ]
          }
        ]
      },
      {
        id: "concept_10_5",
        conceptNumber: "10.5",
        titleEn: "Fermentation and Anaerobic Respiration Enable Cells to Produce ATP Without O2",
        titleAr: "المفهوم " + ltr("10.5") + ": التخمر والتنفس اللاهوائي — إنتاج الطاقة بدون أكسجين",
        subsections: [
          {
            id: "sub_10_5_a",
            titleEn: "10.5A — Anaerobic Respiration vs. Fermentation, Alcohol vs. Lactic Acid & Pyruvate Fork",
            titleAr: "التنفس اللاهوائي مقابل التخمر، التخمر الكحولي واللبني، ومفترق البيروفات",
            intuitionHtml:
              "إذا غاب الأكسجين توقفت سلسلة نقل الإلكترونات (" +
              ltr("ETC") +
              ") مثل مصنع أُغلق ميناء التصدير فيه؛ فتتكدس شاحنات الـ " +
              ltr("NADH") +
              " ولا يعود للخلية أي " +
              ltr("NAD+") +
              " فارغ لتشغيل الجليكوليسيس! فيُجبر ذلك الخلية على عمل <strong>التخمر (" +
              ltr("Fermentation") +
              ")</strong>: لا يصنع أي " +
              ltr("ATP") +
              " إضافي بعد الجليكوليسيس، بل هو حيلة ذكية لتفريغ إلكترونات " +
              ltr("NADH") +
              " في جزيء عضوي وإرجاع " +
              ltr("NAD+") +
              " حياً حتى تستمر الجليكوليسيس في إنتاج " +
              ltr("2 Net ATP") +
              "!",
            bulletsHtml: [
              "<strong>التنفس اللاهوائي (" + ltr("Anaerobic respiration") + "):</strong> يحدث فقط في <strong>بعض بدائيات النوى (" +
                ltr("Prokaryotes") +
                ")</strong>. يشبه الهوائي في استخدام <strong>سلسلة نقل إلكترونات (" +
                ltr("ETC") +
                ")</strong> (وملاحظة ملخص الكورس: بدون دورة كريبس في مسارها اللاهوائي المعروض)، لكن <strong>المستقبِل النهائي للإلكترونات ليس " +
                ltr("O2") +
                "</strong> بل مادة أخرى أقل كهروسلبية مثل <strong>الكبريتات (" +
                ltr("Sulfate SO4^2-") +
                ")</strong> أو <strong>النترات (" +
                ltr("Nitrate NO3^-") +
                ")</strong>. مثال: بعض البكتيريا البحرية تختزل الكبريتات إلى غاز كبريتيد الهيدروجين <strong>" +
                ltr("H2S") +
                "</strong> ذي رائحة البيض الفاسد. وهو أقل كفاءة من التنفس الهوائي.",
              "<strong>التخمر (" + ltr("Fermentation") + "):</strong> تحطيم <strong>جزئي</strong> للوقود العضوي بدون " +
                ltr("O2") +
                " و<strong>بدون أي " +
                ltr("ETC") +
                "</strong> وبدون دورة كريبس — يعتمد كلياً على الـ " +
                ltr("Glycolysis (2 Net ATP via SLP)") +
                ". <strong>الهدف الوحيد</strong> للخطوات بعد الجليكوليسيس هو <strong>إعادة توليد " +
                ltr("NAD+") +
                "</strong> لأكسدة " +
                ltr("NADH") +
                " حتى لا تتوقف الجليكوليسيس! والمستقبِل النهائي للإلكترونات في التخمر دائماً <strong>جزيء عضوي</strong>.",
              "<strong>التخمر الكحولي (" + ltr("Alcohol fermentation") + "):</strong> يحدث في <strong>الخميرة (" +
                ltr("Yeast") +
                ") وبعض البكتيريا</strong> (يُستخدم في التخمير وصناعة الخمر والخبز). يتم في <strong>خطوتين</strong> بعد الجليكوليسيس: (1) نزع الكربوكسيل من " +
                ltr("2 Pyruvate") +
                " -> إطلاق <strong>" +
                ltr("2 CO2") +
                "</strong> + تكوين <strong>" +
                ltr("2 Acetaldehyde") +
                "</strong>؛ (2) يُختَزل <strong>" +
                ltr("2 Acetaldehyde") +
                "</strong> (هو المستقبِل النهائي للإلكترونات!) بواسطة " +
                ltr("2 NADH") +
                " -> <strong>" +
                ltr("2 Ethanol") +
                "</strong> + <strong>" +
                ltr("2 NAD+") +
                "</strong>. المعادلة: " +
                ltr("Glucose + 2 ADP + 2 Pi -> 2 Ethanol + 2 CO2 + 2 ATP") +
                ".",
              "<strong>التخمر اللبني (" + ltr("Lactic acid fermentation") + "):</strong> يحدث في <strong>عضلات الإنسان الهيكلية</strong> أثناء التمرين الشاق عند شحّ " +
                ltr("O2") +
                "، وفي <strong>خلايا الدم الحمراء (" +
                ltr("RBCs") +
                ")</strong>، وبعض الفطريات والبكتيريا (يُستخدم في صناعة الجبن واللبن). يتم في <strong>خطوة واحدة</strong> بعد الجليكوليسيس: يُختَزل <strong>" +
                ltr("2 Pyruvate") +
                "</strong> مباشرةً (هو المستقبِل النهائي للإلكترونات، بإنزيم " +
                ltr("Lactate dehydrogenase") +
                ") إلى <strong>" +
                ltr("2 Lactate") +
                "</strong> + <strong>" +
                ltr("2 NAD+") +
                "</strong> — <strong>بدون أي إطلاق لـ " +
                ltr("CO2") +
                "!</strong> المعادلة: " +
                ltr("Glucose + 2 ADP + 2 Pi -> 2 Lactate + 2 ATP") +
                ". تراكم اللاكتات يرتبط بألم العضلات وإرهاقها وتشنّجها، ثم يُنقل اللاكتات إلى <strong>الكبد (" +
                ltr("Liver") +
                ")</strong> حيث يُحوّل مجدداً إلى " +
                ltr("Pyruvate") +
                ".",
              "<strong>مقارنة المسارات الثلاثة (التشابه والاختلاف):</strong> <em>التشابه:</em> جميعها تحصد طاقة الغذاء، جميعها تستخدم " +
                ltr("Glycolysis") +
                " بإنتاج صافي " +
                ltr("2 ATP (SLP)") +
                "، وجميعها تستخدم " +
                ltr("NAD+") +
                " كعامل مؤكسِد في الجليكوليسيس. <em>الاختلاف:</em> (1) طريقة إعادة أكسدة " +
                ltr("NADH -> NAD+") +
                " (جزيء عضوي في التخمر مقابل " +
                ltr("ETC") +
                " في التنفس)؛ (2) كمية " +
                ltr("ATP") +
                " (" +
                ltr("~32 ATP") +
                " في التنفس الهوائي مقابل " +
                ltr("2 ATP") +
                " في التخمر).",
              "<strong>تصنيف الكائنات حسب الأكسجين ومفترق البيروفات (" + ltr("Figure 10.18") + "):</strong> (1) <strong>اللاهوائيات الإجبارية (" +
                ltr("Obligate anaerobes") +
                ")</strong> — بدائيات نوى تقوم فقط بالتخمر أو التنفس اللاهوائي و<strong>لا تستطيع العيش بوجود " +
                ltr("O2") +
                "</strong>؛ (2) <strong>اللاهوائيات الاختيارية (" +
                ltr("Facultative anaerobes") +
                ")</strong> — مثل <strong>الخميرة والعديد من البكتيريا</strong> (وكذلك خلايا العضلات تلجأ للتخمر عند نقص " +
                ltr("O2") +
                ")، حيث يقف <strong>" +
                ltr("Pyruvate") +
                "</strong> عند مفترق طريق: بغياب " +
                ltr("O2") +
                " يذهب للتخمر في السيتوسول، وبوجود " +
                ltr("O2") +
                " يدخل الميتوكوندريا إلى " +
                ltr("Acetyl CoA -> Citric acid cycle") +
                "؛ (3) خلايا هوائية حصرية مثل <strong>خلايا الدماغ (" +
                ltr("Brain cells") +
                ")</strong> تحتاج " +
                ltr("O2") +
                " دائماً للبقاء.",
              "<strong>الأهمية التطورية للتحلّل السكري (" + ltr("Evolutionary significance") + "):</strong> عملية قديمة جداً استخدمتها بدائيات النوى المبكرة قبل تراكم " +
                ltr("O2") +
                " في الغلاف الجوي؛ وهي <strong>أوسع مسار أيضي انتشاراً على الأرض</strong> (مشترك بين جميع خلايا الكائنات) وتحدث في الـ " +
                ltr("Cytosol") +
                " لذا لا تحتاج عضيات غشائية."
            ],
            figures: [
              {
                imagePath: "images/ch10_fig10_17b.png",
                figureRef: "Figure 10.17a",
                captionAr: "الشكل " + ltr("10.17a") + ": التخمر الكحولي (" + ltr("Alcohol fermentation") + ") في الخميرة والبكتيريا.",
                breakdownPointers: [
                  "يخرج جزيئا " + ltr("2 CO2") + " أولاً لتحويل " + ltr("2 Pyruvate") + " إلى " + ltr("2 Acetaldehyde") + ".",
                  ltr("2 Acetaldehyde") + " هو المستقبِل النهائي للإلكترونات من " + ltr("2 NADH") + "، فينتج " + ltr("2 Ethanol + 2 NAD+") + "."
                ],
                trapsAndHack:
                  "<strong>فخ الامتحان:</strong> في التخمر الكحولي، المستقبِل المباشر للإلكترونات من " +
                  ltr("NADH") +
                  " هو <strong>" +
                  ltr("Acetaldehyde") +
                  "</strong> (وليس البيروفات!)، ويصاحبه خروج " +
                  ltr("CO2") +
                  "."
              },
              {
                imagePath: "images/ch10_fig10_17a.png",
                figureRef: "Figure 10.17b",
                captionAr: "الشكل " + ltr("10.17b") + ": التخمر اللبني (" + ltr("Lactic acid fermentation") + ") في العضلات والبكتيريا.",
                breakdownPointers: [
                  ltr("2 Pyruvate") + " يستقبل الإلكترونات مباشرةً من " + ltr("2 NADH + 2 H+") + " ويتحول إلى " + ltr("2 Lactate") + " وتعود " + ltr("2 NAD+") + " للجليكوليسيس.",
                  "<strong>لا يوجد أي " + ltr("CO2") + "</strong> ناتج في هذا المسار إطلاقاً!"
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> " +
                  ltr("Lactic acid = Pyruvate -> Lactate (0 CO2)") +
                  "؛ " +
                  ltr("Alcohol = Pyruvate -> Acetaldehyde + CO2 -> Ethanol") +
                  "."
              },
              {
                imagePath: "images/study_ch10_fig10_18.png",
                figureRef: "Figure 10.18",
                captionAr: "الشكل " + ltr("10.18") + ": البيروفات كنقطة مفترق استقلابية (" + ltr("Metabolic fork") + ") حسب وجود الأكسجين.",
                breakdownPointers: [
                  "بغياب " + ltr("O2") + ": يبقى في الـ " + ltr("CYTOSOL") + " -> " + ltr("Fermentation (Ethanol, lactate)") + ".",
                  "بوجود " + ltr("O2") + ": يدخل الـ " + ltr("MITOCHONDRION") + " -> " + ltr("Acetyl CoA -> Citric acid cycle") + "."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> نقطة التفرّع في الخميرة والعضلات هي جزيء <strong>" +
                  ltr("Pyruvate") +
                  "</strong>، والقرار يعتمد على وجود أو غياب " +
                  ltr("O2") +
                  "."
              }
            ],
            questionIds: [
              "ch10_67",
              "ch10_68",
              "ch10_69",
              "ch10_70",
              "ch10_71",
              "ch10_72",
              "ch10_85",
              "ch10_86"
            ]
          }
        ]
      }
    ],

    goldenSummary: {
      titleEn: "Golden Summary — Chapter 10 (1-Hour Pen & Paper Cheat Sheet)",
      titleAr: "الملخص الذهبي للشابتر " + ltr("10") + ": جميع الأرقام، المواقع، المقارنات، وأشهر فخاخ " + ltr("JUST"),
      stageTableRows: [
        {
          stage: "1. Glycolysis",
          eukLoc: "Cytosol",
          prokLoc: "Cytosol",
          directAtp: "2 Net (4 gross - 2 used) [SLP]",
          nadh: "2 NADH (+ 2 H+)",
          fadh2: "0",
          co2: "0",
          indirectAtp: "5 ATP (NAD shuttle) / 3 ATP (FAD)",
          totalAtp: "7 (or 5)"
        },
        {
          stage: "2. Pyruvate Oxidation",
          eukLoc: "Mitochondrial Matrix",
          prokLoc: "Cytosol",
          directAtp: "0",
          nadh: "2 NADH (+ 2 H+)",
          fadh2: "0",
          co2: "2 CO2",
          indirectAtp: "5 ATP",
          totalAtp: "5"
        },
        {
          stage: "3. Citric Acid Cycle (2 Turns)",
          eukLoc: "Mitochondrial Matrix",
          prokLoc: "Cytosol",
          directAtp: "2 ATP (GTP) [SLP]",
          nadh: "6 NADH (+ 6 H+)",
          fadh2: "2 FADH2",
          co2: "4 CO2",
          indirectAtp: "18 ATP (15 + 3)",
          totalAtp: "20"
        },
        {
          stage: "4. Oxidative Phosphorylation (ETC + Chemiosmosis)",
          eukLoc: "Inner Membrane (Cristae)",
          prokLoc: "Plasma Membrane",
          directAtp: "0 (ETC makes 0)",
          nadh: "Uses 10 NADH",
          fadh2: "Uses 2 FADH2",
          co2: "0",
          indirectAtp: "~26 or 28 ATP (H+ via ATP synthase)",
          totalAtp: "~26–28"
        }
      ],
      totalSummaryRow: {
        stage: "TOTAL per 1 Glucose (Aerobic)",
        eukLoc: "Cytosol + Mitochondrion",
        prokLoc: "Cytosol + Plasma Membrane",
        directAtp: "4 Direct ATP (SLP)",
        nadh: "10 NADH total",
        fadh2: "2 FADH2 total",
        co2: "6 CO2 total",
        indirectAtp: "~26 or 28 Indirect ATP",
        totalAtp: "~30 or 32 ATP (~34% eff.)"
      },
      keyRatiosHtml: [
        "<strong>ثوابت الفسفرة التأكسدية:</strong> " +
          ltr("1 NADH -> 10 H+ -> ~2.5 ATP") +
          " | " +
          ltr("1 FADH2 -> 6 H+ -> ~1.5 ATP") +
          " | " +
          ltr("4 H+ -> 1 ATP") +
          " | المستقبِل النهائي = " +
          ltr("O2 -> H2O") +
          ".",
        "<strong>نِسَب كريبس السريعة:</strong> دورة واحدة (" +
          ltr("1 Acetyl CoA") +
          ") = " +
          ltr("2 CO2, 3 NADH, 1 FADH2, 1 direct ATP = 10 Total ATP") +
          " | كل جلوكوز = دورتان = " +
          ltr("4 CO2, 6 NADH, 2 FADH2, 2 direct ATP = 20 Total ATP") +
          ".",
        "<strong>نِسَب أكسدة البيروفات:</strong> " +
          ltr("1 Glucose -> 2 Pyruvate -> 2 CO2 + 2 NADH + 2 Acetyl CoA + 0 ATP + 0 FADH2") +
          " (علاقة " +
          ltr("1 : 1") +
          " بين " +
          ltr("CO2") +
          " و" +
          ltr("NADH") +
          ").",
        "<strong>التخمر (بدون " + ltr("O2") + " وبدون " + ltr("ETC") + "):</strong> المحصّلة = " +
          ltr("2 Net ATP") +
          " فقط عبر " +
          ltr("Glycolysis SLP") +
          ". الكحولي يعطي " +
          ltr("2 Ethanol + 2 CO2") +
          " (المستقبِل = " +
          ltr("Acetaldehyde") +
          ")؛ واللبني يعطي " +
          ltr("2 Lactate + 0 CO2") +
          " (المستقبِل = " +
          ltr("Pyruvate") +
          ")."
      ],
      topTrapsHtml: [
        "<strong>فخ " + ltr("Prokaryotes") + ":</strong> البكتيريا لا تملك ميتوكوندريا! لذا الجليكوليسيس وأكسدة البيروفات وكريبس كلها في <strong>" +
          ltr("Cytosol") +
          "</strong>، و" +
          ltr("ETC / Chemiosmosis") +
          " في <strong>" +
          ltr("Plasma membrane") +
          "</strong>.",
        "<strong>فخ " + ltr("Direct vs. Indirect ATP") + ":</strong> المرحلة التي تُنتج <strong>صفر " +
          ltr("ATP") +
          " مباشر</strong> هي <strong>" +
          ltr("Pyruvate oxidation") +
          "</strong> (وكذلك " +
          ltr("ETC") +
          " وحدها لا تصنع " +
          ltr("ATP") +
          " مباشرةً بل تضخ " +
          ltr("H+") +
          " فقط).",
        "<strong>فخ " + ltr("Complex II &amp; Q") + ":</strong> " +
          ltr("Complex II") +
          " يستقبل " +
          ltr("FADH2") +
          " ولا يضخ أي " +
          ltr("H+") +
          "؛ و" +
          ltr("Ubiquinone (Q)") +
          " جزيء دهني غير بروتيني.",
        "<strong>فخ " + ltr("pH") + " والميتوكوندريا:</strong> أثناء التنفس النشط يكون الـ <strong>" +
          ltr("Intermembrane space") +
          "</strong> أعلى تركيز " +
          ltr("H+") +
          " وأعلى حموضة و<strong>أقل " +
          ltr("pH") +
          "</strong> مقارنة بالـ " +
          ltr("Matrix") +
          ".",
        "<strong>فخ " + ltr("Brain vs. Muscle") + ":</strong> الدماغ يستخدم " +
          ltr("FAD shuttle") +
          " (" +
          ltr("30 ATP") +
          ") وهو هوائي إجباري؛ الكبد والعضلات تستخدمان " +
          ltr("NAD shuttle") +
          " (" +
          ltr("32 ATP") +
          ")؛ والعضلات تلجأ للتخمر اللبني عند نقص " +
          ltr("O2") +
          " ثم يُرسل اللاكتات للكبد ليعود بيروفات."
      ]
    }
  };

  root.STUDY_MODULES = root.STUDY_MODULES || {};
  root.STUDY_MODULES[10] = STUDY_CH10;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = STUDY_CH10;
  }
})(typeof window !== "undefined" ? window : globalThis);
