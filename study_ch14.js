(function (root) {
  "use strict";

  function ltr(text) {
    return '<span class="ltr-term" dir="ltr">' + text + "</span>";
  }

  var STUDY_CH14 = {
    chapter: 14,
    titleEn: "Chapter 14: Mendelian Genetics (Concepts 14.1 – 14.3)",
    titleAr: "الشابتر 14: الوراثة المندلية وتوسّعاتها (Concepts 14.1 – 14.3 فقط)",
    scopeEn: "STRICTLY Concepts 14.1, 14.2, and 14.3 ONLY (Campbell Biology 12th Ed / JUST 2027 Slides)",
    scopeAr: "المفاهيم المطلوبة حصراً: " + ltr("14.1 – 14.3") + " فقط (مطابق 100% لسلايدات " + ltr("2027") + " وبنك " + ltr("JUST") + ")",
    estimatedMinutes: 60,

    concepts: [
      {
        id: "concept_14_1",
        conceptNumber: "14.1",
        titleEn: "Mendel Used the Scientific Approach to Identify Two Laws of Inheritance",
        titleAr: "المفهوم " + ltr("14.1") + ": استخدم مندل المنهج العلمي الكمّي لاكتشاف قانونَي الوراثة",
        subsections: [
          {
            id: "sub_14_1_a",
            titleEn: "14.1A — Blending vs. Particulate, Pea Advantages, Mendel's 4-Concept Model, Law of Segregation & The Testcross",
            titleAr: "فرضية المزج مقابل الجسيمات، مزايا البازلاء، نموذج مندل الرباعي، قانون الانعزال، والتزاوج الاختباري (" + ltr("Testcross") + ")",
            intuitionKicker: "الطبقة 1 — القصة والمنطق من الصفر (Intuition):",
            intuitionHtml:
              "قبل مندل ساد اعتقاد خاطئ اسمه <strong>فرضية المزج (" +
              ltr("Blending hypothesis") +
              ")</strong>: كأنك تخلط طلاءً أزرق مع أصفر فيعطيان أخضر ولا تستطيع فصلهما بعد ذلك أبداً! لكن مندل أثبت أن الوراثة تشبه <strong>كرات زجاجية ملوّنة في كيس (" +
              ltr("Particulate hypothesis") +
              ")</strong>: لو وضعت كرة بنفسجية قوية وكرة بيضاء في الكيس نفسه، يغلب اللون البنفسجي ظاهرياً في الجيل الأول (" +
              ltr("F1") +
              ") لكن الكرة البيضاء لم تذُب ولم تتدمّر، فتخرج صافيةً تماماً في الجيل الثاني (" +
              ltr("F2") +
              ") بنسبة " +
              ltr("3 : 1") +
              "! ولكي تعرف هل فرد بنفسجي المظهر يحمل كرتين بنفسجيتين (" +
              ltr("PP") +
              ") أم كرة بنفسجية وأخرى بيضاء (" +
              ltr("Pp") +
              ")، تجري اختبار كشف الحقيقة بتزويجه بفرد أبيض متنحٍّ (" +
              ltr("pp — Testcross") +
              ")!",
            bulletsKicker: "الطبقة 2 — التفصيل الجامعي الكامل (Campbell 12th Ed / JUST 2027 Slides):",
            bulletsHtml: [
              "<strong>الفرضيتان والمصطلحات التأسيسية:</strong> سقطت فرضية المزج (" +
                ltr("Blending hypothesis") +
                ") وثبتت <strong>فرضية الجسيمات (" +
                ltr("Particulate hypothesis") +
                ")</strong> التي تنص على أن الوالدين يورّثان وحدات منفصلة تُسمّى <strong>" +
                ltr("Genes") +
                "</strong>. <strong>الصفة (" +
                ltr("Character") +
                ")</strong> هي ميزة وراثية تتنوع بين الأفراد (مثل لون الزهرة " +
                ltr("Flower color") +
                " أو لون العينين)؛ و<strong>السمة / الشكل (" +
                ltr("Trait") +
                ")</strong> هو كل شكل بديل لتلك الصفة (مثل بنفسجي " +
                ltr("Purple") +
                " أو أبيض " +
                ltr("White") +
                ")؛ و<strong>الجين (" +
                ltr("Gene") +
                ")</strong> قطعة من " +
                ltr("DNA") +
                " مسؤولة عن صفة معينة؛ و<strong>الأليلات (" +
                ltr("Alleles") +
                ")</strong> نسخ بديلة للجين نفسه تقع في الموقع نفسه (" +
                ltr("Locus") +
                ") على الكروموسومات المتماثلة.",
              "<strong>لماذا اختار مندل نبات بازلاء الحدائق (" + ltr("Pisum sativum — Figure 14.2") + ")؟</strong> لأربع مزايا حاسمة: (1) توافر أصناف عديدة واضحة الصفات؛ (2) <strong>قصر زمن الجيل (" +
                ltr("Short generation time") +
                ")</strong> (انتبه للفخ: ليس طويلاً!)؛ (3) إنتاج أعداد كبيرة من النسل لإجراء حسابات إحصائية؛ (4) <strong>سهولة التحكم بالتلقيح</strong> (تلقيح ذاتي طبيعي، أو تلقيح خلطي بإزالة الأسدية غير الناضجة " +
                ltr("Immature stamens") +
                " قبل إنتاج حبوب اللقاح لمنع التلقيح الذاتي ثم نقل اللقاح إلى المتاع " +
                ltr("Carpel") +
                ").",
              "<strong>مصطلحات التجربة (" + ltr("Figure 14.3 & Table 14.1") + "):</strong> <strong>السلالة النقية (" +
                ltr("True-breeding") +
                ")</strong> نبات يعطي الصنف نفسه تماماً عبر أجيال من التلقيح الذاتي؛ <strong>التهجين (" +
                ltr("Hybridization") +
                ")</strong> تزاوج صنفين نقيين متعاكسين؛ الجيل الأبوي <strong>" +
                ltr("P generation") +
                "</strong>؛ الجيل الأول الهجين <strong>" +
                ltr("F1 generation") +
                "</strong> (ظهر كله أزهاراً بنفسجية " +
                ltr("Purple") +
                ")؛ الجيل الثاني <strong>" +
                ltr("F2 generation") +
                "</strong> (نتج عن تلقيح " +
                ltr("F1") +
                " فظهر " +
                ltr("705 purple : 224 white ≈ 3 : 1") +
                "). <strong>تنبيه:</strong> تتبّع مندل " +
                ltr("7") +
                " صفات في البازلاء (" +
                ltr("Table 14.1") +
                "): الصفات السائدة فيها هي (أزهار بنفسجية، بذور صفراء، بذور ملساء، قرون خضراء، قرون منتفخة، أزهار محورية " +
                ltr("Axial") +
                "، ساق طويلة " +
                ltr("Tall") +
                ")، والمتنحية هي (أزهار بيضاء، بذور خضراء، بذور مجعدة، قرون صفراء، قرون منقبضة، أزهار طرفية " +
                ltr("Terminal") +
                "، ساق قزمة " +
                ltr("Dwarf") +
                ").",
              "<strong>نموذج مندل ذو المفاهيم الأربعة (" + ltr("Mendel's 4-Concept Model") + "):</strong><br>" +
                "• <strong>أولاً (" + ltr("Alleles — Figure 14.4") + "):</strong> نسخ بديلة للجين تفسر التنوع. على المستوى الجزيئي: أليل الزهرة البنفسجية (" +
                ltr("CTAAATCGGT") +
                ") يشفر <strong>إنزيماً وظيفياً</strong> يصنع الصبغة البنفسجية، بينما أليل الزهرة البيضاء (" +
                ltr("ATAAATCGGT") +
                ") يفتقد هذا الإنزيم؛ وجود أليل بنفسجي واحد يكفي لصنع صبغة كافية.<br>" +
                "• <strong>ثانياً:</strong> يرث الكائن <strong>أليلين (" + ltr("2 alleles") + ")</strong> لكل صفة (أحدهما من الأب والآخر من الأم).<br>" +
                "• <strong>ثالثاً (" + ltr("Dominant vs. Recessive") + "):</strong> إذا اختلف الأليلان، يحدد <strong>الأليل السائد (" +
                ltr("Dominant allele") +
                ")</strong> مظهر الكائن، ولا يُظهر الأليل المتنحي (" +
                ltr("Recessive allele") +
                ") تأثيراً ملحوظاً في المظهر.<br>" +
                "• <strong>رابعاً (قانون الانعزال — " + ltr("Law of Segregation") + "):</strong> ينفصل الأليلان الخاصان بالصفة الوراثية أثناء تكوّن الجاميتات ليذهب كل أليل في جاميت مختلف (الأساس الكروموسومي = <strong>" +
                ltr("Anaphase I of meiosis") +
                "</strong>). <em>ملاحظة دقيقة:</em> يصف القانون توارث وانفصال <strong>أليلين مختلفين</strong> للجين بالنسبة لبعضهما، وليس كروموسومات غير متماثلة!",
              "<strong>المفردات الجينية (" + ltr("Figures 14.5 & 14.6") + "):</strong> <strong>متماثل الجينات / نقي (" +
                ltr("Homozygote / Homozygous") +
                " مثل " +
                ltr("PP") +
                " أو " +
                ltr("pp") +
                " — هو وحده " +
                ltr("True-breeding") +
                ")</strong>؛ <strong>غير متماثل / هجين (" +
                ltr("Heterozygote / Heterozygous") +
                " مثل " +
                ltr("Pp") +
                " — ليس نقي السلالة)</strong>؛ <strong>الطراز الشكلي (" +
                ltr("Phenotype") +
                ")</strong> يشمل المظهر الخارجي والتشريح الداخلي والفسيولوجيا والسلوك، بينما <strong>الطراز الجيني (" +
                ltr("Genotype") +
                ")</strong> هو التركيب الوراثي. في " +
                ltr("F2") +
                " للتهجين الأحادي (" +
                ltr("Pp × Pp") +
                "): النسبة الشكلية <strong>" +
                ltr("3 : 1") +
                "</strong>، والنسبة الجينية <strong>" +
                ltr("1 PP : 2 Pp : 1 pp (1:2:1)") +
                "</strong>.",
              "<strong>التزاوج الاختباري (" + ltr("The Testcross — Figure 14.7") + "):</strong> تزويج فرد يظهر الصفة السائدة وطرازه الجيني مجهول (" +
                ltr("PP") +
                " أم " +
                ltr("Pp") +
                ") مع فرد <strong>متماثل متنحٍّ (" +
                ltr("Homozygous recessive, pp") +
                ")</strong>: إذا كان النسل كله سائداً " +
                ltr("100%") +
                " فالأب المجهول نقي <strong>" +
                ltr("PP") +
                "</strong>؛ وإذا ظهر أي نسل متنحٍّ (بنسبة " +
                ltr("1 : 1") +
                ") فالأب هجين <strong>" +
                ltr("Pp") +
                "</strong>."
            ],
            ploidyKicker: "خريطة الحل السريع للمسائل (Rapid Mental Math & Cross Shortcuts):",
            ploidyHtml:
              "• حافظ النسب القياسية فوراً: " +
              ltr("PP × pp -> 100% Pp (all dominant)") +
              " | " +
              ltr("Pp × Pp -> 3:1 phenotype, 1:2:1 genotype") +
              " | " +
              ltr("Pp × pp -> 1:1") +
              ".<br>" +
              "• <strong>تحديد طراز الأبوين من النسب العكسية (" + ltr("ch14_11, ch14_13, ch14_14") + "):</strong><br>" +
              "&nbsp;&nbsp;- نتج " + ltr("302 green : 98 blue ≈ 3 : 1") + " -> الأبوان حتماً <strong>" + ltr("Gg × Gg") + "</strong>.<br>" +
              "&nbsp;&nbsp;- في " + ltr("Testcross") + " نتج " + ltr("100 tall : 0 short") + " -> الأب السائد المجهول <strong>" + ltr("TT") + "</strong>.<br>" +
              "&nbsp;&nbsp;- في " + ltr("Testcross") + " نتج " + ltr("52 purple : 48 white ≈ 1 : 1") + " -> الأب السائد المجهول <strong>" + ltr("Pp") + "</strong>.",
            examDnaHtml:
              "• <strong>فخ الأساس الخلوي لقانون الانعزال (" + ltr("ch14_15 & ch14_16") + "):</strong> يحدث الانعزال في <strong>" +
              ltr("Anaphase I of meiosis") +
              "</strong> (انفصال المتماثلة)، ويصف انفصال <strong>" +
              ltr("Two alleles of a gene relative to each other") +
              "</strong> (احذر فخ «كروموسومات غير متماثلة»!).<br>" +
              "• <strong>فخ صفات جدول " + ltr("14.1") + " (" + ltr("ch14_67") + "):</strong> تذكّر أن لون البذور الأصفر سائد والأخضر متنحٍّ، أما لون القرن فالعكس: <strong>الأخضر سائد والأصفر متنحٍّ</strong>!<br>" +
              "• <strong>فخ منع التلقيح الذاتي (" + ltr("ch14_74") + "):</strong> فعل مندل ذلك عبر <strong>" +
              ltr("Removing immature stamens (pollen-producing organs)") +
              "</strong> من الزهرة البنفسجية قبل نضج اللقاح.",
            figures: [
              {
                imagePath: "images/study_ch14_fig14_2.png",
                figureRef: "Figure 14.2 (Mendel's Cross-Pollination Technique)",
                captionAr: "الشكل " + ltr("14.2") + ": خطوات التهجين الخلطي والتحكم بالتلقيح (" + ltr("1–5") + ") في أزهار البازلاء.",
                breakdownPointers: [
                  ltr("Step 1 (Scissors)") + ": قص الأسدية غير الناضجة (" + ltr("Removal of stamens") + ") من الزهرة البنفسجية لمنع التلقيح الذاتي.",
                  ltr("Step 2 (Brush)") + ": نقل حبوب اللقاح من أسدية (" + ltr("Stamens") + ") الزهرة البيضاء إلى ميسم/متاع (" + ltr("Carpel") + ") الزهرة البنفسجية.",
                  ltr("Steps 3–5") + ": نضج الكربلة إلى قرن بذور -> زراعتها فتنتج نباتات " + ltr("F1") + " كلها بأزهار بنفسجية!"
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> سُئلت كيف منع مندل التلقيح الذاتي؟ الجواب فوراً: <strong>" +
                  ltr("Removed immature stamens") +
                  "</strong>!"
              },
              {
                imagePath: "images/study_ch14_fig14_3.png",
                figureRef: "Figure 14.3_3 (Law of Segregation Experiment: 705:224 ≈ 3:1)",
                captionAr: "الشكل " + ltr("14.3") + ": تجربة مندل الكلاسيكية عبر الأجيال " + ltr("P -> F1 (all purple) -> F2 (705:224 ≈ 3:1)") + ".",
                breakdownPointers: [
                  ltr("P Generation (True-breeding)") + ": تزاوج سلالة نقية بنفسجية × بيضاء -> نباتات " + ltr("F1") + " كلها بنفسجية " + ltr("100%") + ".",
                  ltr("F2 Generation") + ": ظهور " + ltr("705 purple : 224 white ≈ 3 : 1") + " — دليل قاطع على بقاء عامل اللون الأبيض سليماً دون ذوبان."
                ],
                trapsAndHack:
                  "<strong>فخ الامتحان:</strong> ظهور الصفة البيضاء في " +
                  ltr("F2") +
                  " يثبت سقوط <strong>" +
                  ltr("Blending hypothesis") +
                  "</strong> وصحة <strong>" +
                  ltr("Particulate hypothesis") +
                  "</strong>."
              },
              {
                imagePath: "images/study_ch14_table14_1.png",
                figureRef: "Table 14.1 (All 7 Garden Pea Characters Studied by Mendel)",
                captionAr: "الجدول " + ltr("14.1") + ": الصفات السبع الكاملة في نبات البازلاء ونتائج الجيل الثاني (" + ltr("~3:1") + ") في كل صفة.",
                breakdownPointers: [
                  ltr("Seed vs. Pod Color Trap") + ": البذرة (" + ltr("Yellow dominant, Green recessive") + ") بينما القرن (" + ltr("Green dominant, Yellow recessive") + ")!",
                  ltr("Flower & Stem") + ": " + ltr("Purple &gt; White") + " | " + ltr("Axial &gt; Terminal") + " | " + ltr("Round &gt; Wrinkled") + " | " + ltr("Inflated &gt; Constricted") + " | " + ltr("Tall &gt; Dwarf") + "."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> احفظ المتنحيات السبعة في سطر: <strong>" +
                  ltr("White flowers, Green seeds, Wrinkled seeds, Yellow pods, Constricted pods, Terminal flowers, Dwarf stem") +
                  "</strong>."
              },
              {
                imagePath: "images/study_ch14_fig14_4.png",
                figureRef: "Figure 14.4 (Molecular Basis of Alleles at a Locus)",
                captionAr: "الشكل " + ltr("14.4") + ": الأساس الجزيئي للأليلات (" + ltr("CTAAATCGGT") + " البنفسجي المنتج للإنزيم مقابل " + ltr("ATAAATCGGT") + " الأبيض الفاقد للإنزيم).",
                breakdownPointers: [
                  ltr("Purple allele (blue chromosome)") + ": تتابع " + ltr("CTAAATCGGT") + " ينتج إنزيماً وظيفياً يصنع الصبغة البنفسجية؛ وأليل واحد منه يكفي.",
                  ltr("White allele (red chromosome)") + ": تتابع " + ltr("ATAAATCGGT") + " عند الموقع نفسه (" + ltr("Locus") + ") لا ينتج الإنزيم الوظيفي."
                ],
                trapsAndHack:
                  "<strong>فخ الامتحان:</strong> الأليل السائد والأليل المتنحي يحتلان دائماً <strong>نفس الـ " +
                  ltr("Locus") +
                  "</strong> على زوج من <strong>" +
                  ltr("Homologous chromosomes") +
                  "</strong>."
              },
              {
                imagePath: "images/study_ch14_fig14_5.png",
                figureRef: "Figure 14.5_3 (Monohybrid P -> F1 -> F2 Punnett Square)",
                captionAr: "الشكل " + ltr("14.5") + ": تتبّع الأليلات والجاميتات من " + ltr("P (PP × pp)") + " إلى " + ltr("F1 (Pp)") + " ثم مربع بانيت للـ " + ltr("F2") + ".",
                breakdownPointers: [
                  ltr("F1 (Pp)") + ": ينتج جاميتات بنسبة " + ltr("1/2 P") + " و" + ltr("1/2 p") + " بفعل قانون الانعزال.",
                  ltr("F2 Punnett Square") + ": يجمع الاحتمالات الأربعة (" + ltr("PP, Pp, Pp, pp") + ") بنسبة شكلية " + ltr("3 : 1") + "."
                ],
                trapsAndHack:
                  "<strong>اختصار:</strong> إذا رأيت جيلين نقيين متعاكسين -> " +
                  ltr("F1 = 100% Heterozygous (Pp)") +
                  "."
              },
              {
                imagePath: "images/study_ch14_fig14_6.png",
                figureRef: "Figure 14.6 (Phenotype 3:1 vs. Genotype 1:2:1)",
                captionAr: "الشكل " + ltr("14.6") + ": التفريق البصري الحاسم بين النسبة الشكلية (" + ltr("3:1") + ") والنسبة الجينية (" + ltr("1:2:1") + ") في " + ltr("Pp × Pp") + ".",
                breakdownPointers: [
                  ltr("Phenotype column (Ratio 3:1)") + ": " + ltr("3 Purple (1 PP + 2 Pp)") + " مقابل " + ltr("1 White (pp)") + ".",
                  ltr("Genotype column (Ratio 1:2:1)") + ": " + ltr("1 PP (homozygous) : 2 Pp (heterozygous) : 1 pp (homozygous)") + "."
                ],
                trapsAndHack:
                  "<strong>فخ JUST:</strong> طراز " +
                  ltr("PP") +
                  " و" +
                  ltr("Pp") +
                  " لهما نفس الـ " +
                  ltr("Phenotype") +
                  " ولكن " +
                  ltr("Genotype") +
                  " مختلف — لذلك النسبة " +
                  ltr("3:1") +
                  " شكلية و" +
                  ltr("1:2:1") +
                  " جينية!"
              },
              {
                imagePath: "images/study_ch14_fig14_7.png",
                figureRef: "Figure 14.7 (The Testcross Decision Tree)",
                captionAr: "الشكل " + ltr("14.7") + ": التزاوج الاختباري (" + ltr("Testcross") + ") لكشف الطراز الجيني المجهول (" + ltr("PP or Pp?") + ") عبر التزويج بـ " + ltr("pp") + ".",
                breakdownPointers: [
                  ltr("Case 1 (Parent is PP)") + ": جميع الأبناء " + ltr("100% Pp") + " (كلهم أزهار بنفسجية).",
                  ltr("Case 2 (Parent is Pp)") + ": نصف الأبناء بنفسجي (" + ltr("Pp") + ") ونصفهم أبيض (" + ltr("pp") + ") بنسبة " + ltr("1 : 1") + "."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> " +
                  ltr("Testcross") +
                  " دائماً يكون التزاوج مع <strong>" +
                  ltr("Homozygous recessive (pp)") +
                  "</strong>؛ وظهور طفل متنحٍّ واحد يكفي لإثبات أن الأب المجهول <strong>هجين (" +
                  ltr("Pp") +
                  ")</strong>."
              }
            ],
            questionIds: [
              "ch14_01",
              "ch14_02",
              "ch14_03",
              "ch14_04",
              "ch14_05",
              "ch14_06",
              "ch14_07",
              "ch14_08",
              "ch14_09",
              "ch14_10",
              "ch14_11",
              "ch14_12",
              "ch14_13",
              "ch14_14",
              "ch14_15",
              "ch14_16",
              "ch14_67",
              "ch14_74"
            ]
          },
          {
            id: "sub_14_1_b",
            titleEn: "14.1B — Law of Independent Assortment, Dihybrid Cross & Gamete Formation (2^n Rules)",
            titleAr: "قانون التوزيع المستقل، التهجين الثنائي (" + ltr("Dihybrid Cross") + ")، وقواعد تكوين الجاميتات وصيغة " + ltr("2^n"),
            intuitionKicker: "الطبقة 1 — القصة والمنطق من الصفر (Intuition):",
            intuitionHtml:
              "تخيّل أن لديك في الخزانة درجين منفصلين: درجاً للقمصان (أصفر " +
              ltr("Y") +
              " أو أخضر " +
              ltr("y") +
              ") ودرجاً للأحذية (أملس " +
              ltr("R") +
              " أو مجعد " +
              ltr("r") +
              "). اختيار قميص أصفر لا يُجبرك على حذاء معين، فيستقل كل درج عن الآخر (" +
              ltr("Independent assortment") +
              ") لتخرج التشكيلات الأربع بنسبة <strong>" +
              ltr("9 : 3 : 3 : 1") +
              "</strong>! وعندما تجهز حقيبة سفر أحادية المجموعة (" +
              ltr("Gamete") +
              ")، القاعدة المقدّسة أن تضع فيها <strong>حرفاً واحداً بالضبط من كل جين</strong> (مستحيل أن تضع حرفين من نفس الجين مثل " +
              ltr("Dd") +
              " أو " +
              ltr("BB") +
              ") — وإذا كان الجين نقياً متماثلاً (" +
              ltr("AA") +
              " أو " +
              ltr("TT") +
              ") فلا يوجد فيه إلا خيار واحد، لذا لا نحسب في صيغة " +
              ltr("2^n") +
              " إلا الأزواج <strong>الهجينة (" +
              ltr("Heterozygous") +
              ")</strong> فقط!",
            bulletsKicker: "الطبقة 2 — التفصيل الجامعي الكامل (Campbell 12th Ed / JUST 2027 Slides):",
            bulletsHtml: [
              "<strong>التهجين الأحادي مقابل التهجين الثنائي (" + ltr("Monohybrid vs. Dihybrid Cross") + "):</strong> اشتق مندل قانون الانعزال من تتبع صفة واحدة (" +
                ltr("Monohybrid cross") +
                ": تزاوج فردين هجينين لصفة واحدة). ولاختبار هل تتورث صفتان معاً كحزمة واحدة (" +
                ltr("Dependent assortment -> 3:1") +
                ") أم باستقلال (" +
                ltr("Independent assortment -> 9:3:3:1") +
                ")، أجرى <strong>التهجين الثنائي (" +
                ltr("Dihybrid cross — Figure 14.8") +
                ")</strong> بتزويج أبوين نقيين متعاكسين في صفتين " +
                ltr("YYRR × yyrr") +
                " -> فأنتجا جيل " +
                ltr("F1") +
                " ثنائي الهجين (" +
                ltr("YyRr — Dihybrids") +
                ") -> وعند تزاوج " +
                ltr("YyRr × YyRr") +
                " ظهرت النتيجة في " +
                ltr("F2") +
                ": <strong>" +
                ltr("315 yellow round : 108 green round : 101 yellow wrinkled : 32 green wrinkled ≈ 9 : 3 : 3 : 1") +
                "</strong>، وهو ما أسقط فرضية الارتباط الحتمي وأثبت القانون الثاني!",
              "<strong>قانون التوزيع المستقل (" + ltr("Law of Independent Assortment") + "):</strong> ينص على أن كل زوج من الأليلات يتوزع (" +
                ltr("Segregates") +
                ") داخل الجاميتات <strong>باستقلال تام</strong> عن أي زوج أليلات آخر خلال تكوّن الجاميتات (أفضل مثال توضيحي: فرد طرازه الجيني " +
                ltr("AaBb") +
                " ينتج الجاميتات الأربع " +
                ltr("AB, Ab, aB, ab") +
                " بنسب متساوية " +
                ltr("25%") +
                " لكل منها).",
              "<strong>الاستثناء والشرط الصارم للقانون (Slide 33 &amp; " + ltr("ch14_19") + "):</strong> ينطبق قانون التوزيع المستقل <strong>فقط</strong> على الجينات الواقعة على <strong>كروموسومات مختلفة غير متماثلة (" +
                ltr("Different, nonhomologous chromosomes") +
                ")</strong> أو <strong>متباعدة جداً على الكروموسوم نفسه (" +
                ltr("Far apart on the same chromosome") +
                ")</strong>؛ أما الجينات القريبة جداً من بعضها على الكروموسوم نفسه فتميل إلى أن تُورَّث معاً (جينات مرتبطة).",
              "<strong>قاعدة الجاميت الصحيح (" + ltr("Valid Gamete Rule") + "):</strong> كل جاميت أحادي المجموعة (" +
                ltr("n") +
                ") يحمل <strong>أليلاً واحداً فقط من كل جين</strong> (" +
                ltr("1 copy of each letter") +
                ")؛ مثلاً " +
                ltr("DdBb") +
                " يعطي جاميتات صالحة مثل " +
                ltr("DB, Db, dB, db") +
                "، بينما " +
                ltr("Dd") +
                " أو " +
                ltr("Bb") +
                " مستحيل لأنها ثنائية في أحد الجينات وتفتقد الآخر!"
            ],
            ploidyKicker: "خريطة الحل السريع للمسائل (Rapid Mental Math & Gamete Rules):",
            ploidyHtml:
              "• <strong>صيغة عدد أنواع الجاميتات: " + ltr("Number of gamete types = 2^n") + "</strong> حيث <strong>" + ltr("n = number of HETEROZYGOUS loci ONLY") + "</strong>!<br>" +
              "• <strong>جميع مسائل حساب الجاميتات من بنك التكنو (" + ltr("ch14_23 – ch14_28") + "):</strong><br>" +
              "&nbsp;&nbsp;1) " + ltr("AaTtRr") + ": فيها 3 أزواج هجينة (" + ltr("Aa, Tt, Rr") + ") -> " + ltr("2^3 = 8") + " أنواع جاميتات.<br>" +
              "&nbsp;&nbsp;2) " + ltr("AaBbCcDdEe") + ": فيها 5 أزواج هجينة -> " + ltr("2^5 = 32") + " نوعاً.<br>" +
              "&nbsp;&nbsp;3) " + ltr("AABbCcDDeeFf") + ": الهجينة فقط " + ltr("Bb, Cc, Ff (n = 3)") + " -> " + ltr("2^3 = 8") + " أنواع.<br>" +
              "&nbsp;&nbsp;4) " + ltr("AaBBCCDD") + ": الهجين فقط " + ltr("Aa (n = 1)") + " -> " + ltr("2^1 = 2") + " نوعان فقط: <strong>" + ltr("ABCD") + " و" + ltr("aBCD") + "</strong>.<br>" +
              "&nbsp;&nbsp;5) <strong>الفخ الأعظم — " + ltr("AABBCC") + " و" + ltr("TTAACC") + ":</strong> الهجين " + ltr("n = 0") + " -> <strong>" + ltr("2^0 = 1 gamete type ONLY") + "</strong> (لا تقل أبداً 2 أو 8!).",
            examDnaHtml:
              "• <strong>فخ الامتحان #1 (" + ltr("ch14_25 / ch14_26") + "):</strong> عندما ترى طرازاً نقياً بالكامل مثل " +
              ltr("AABBCC") +
              " أو " +
              ltr("TTAACC") +
              " فعدد الجاميتات الممكنة = <strong>" +
              ltr("1 (NOT 2!)") +
              "</strong> لأن " +
              ltr("2^0 = 1") +
              ".<br>" +
              "• <strong>فخ الامتحان #2 (اختيار الجاميت الصالح — " + ltr("ch14_20 – ch14_22") + "):</strong> احذف فوراً أي خيار فيه حرفان من النوع نفسه (مثل " +
              ltr("Hh, Tt, Dd, aa, bb") +
              ") أو ينقصه أحد أحرف الصفة.<br>" +
              "• <strong>اختصار &lt;15 ثانية:</strong> التهجين الثنائي للـ " +
              ltr("F1 (YyRr × YyRr)") +
              " يعطي في " +
              ltr("F2") +
              " دائماً النسبة <strong>" +
              ltr("9 : 3 : 3 : 1") +
              "</strong>، وأفضل برهان على التوزيع المستقل في سطر واحد هو: <strong>" +
              ltr("AaBb -> AB, Ab, aB, ab") +
              "</strong>.",
            figures: [
              {
                imagePath: "images/study_ch14_fig14_8.png",
                figureRef: "Figure 14.8 (Dihybrid Cross: Independent vs. Dependent Assortment)",
                captionAr: "الشكل " + ltr("14.8") + ": تجربة التهجين الثنائي (" + ltr("YYRR × yyrr -> YyRr -> F2") + ") ومقارنة التوقعين " + ltr("3:1") + " (المرفوض) مقابل " + ltr("9:3:3:1") + " (المثبت).",
                breakdownPointers: [
                  ltr("Left prediction (Dependent assortment)") + ": تفترض التصاق " + ltr("YR") + " معاً و" + ltr("yr") + " معاً لتعطي نسبة " + ltr("3 : 1") + " فقط (فشلت!).",
                  ltr("Right prediction (Independent assortment)") + ": كل أب ينتج 4 جاميتات (" + ltr("1/4 YR, Yr, yR, yr") + ") ومربع الـ 16 خانة يعطي <strong>" + ltr("9/16 yellow round : 3/16 green round : 3/16 yellow wrinkled : 1/16 green wrinkled") + "</strong>."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> هل ينطبق هذا على جينين متلاصقين على الكروموسوم نفسه؟ <strong>لا</strong> — يجب أن يكونا على <strong>كروموسومات مختلفة</strong> أو <strong>متباعدين جداً</strong> على الكروموسوم نفسه!"
              }
            ],
            questionIds: [
              "ch14_17",
              "ch14_18",
              "ch14_19",
              "ch14_20",
              "ch14_21",
              "ch14_22",
              "ch14_23",
              "ch14_24",
              "ch14_25",
              "ch14_26",
              "ch14_27",
              "ch14_28"
            ]
          }
        ]
      },
      {
        id: "concept_14_2",
        conceptNumber: "14.2",
        titleEn: "Probability Laws Govern Mendelian Inheritance",
        titleAr: "المفهوم " + ltr("14.2") + ": تحكم قوانين الاحتمالات الوراثة المندلية",
        subsections: [
          {
            id: "sub_14_2_a",
            titleEn: "14.2A — Multiplication & Addition Rules + Rapid Multi-Gene Probability Drill",
            titleAr: "قاعدتا الضرب والجمع، وحل مسائل الاحتمالات متعددة الجينات في ثوانٍ بدون مربع بانيت",
            intuitionKicker: "الطبقة 1 — القصة والمنطق من الصفر (Intuition):",
            intuitionHtml:
              "رمي قطعة النقد في المرة الأولى لا يترك أي ذاكرة للرمية الثانية: فرصة الصورة دائماً " +
              ltr("1/2") +
              "! وكذلك كل جين في المورثات المستقلة هو قطعة نقد خاصة به. إذا سألك السؤال عن حدثين <strong>معاً (" +
              ltr("AND / Together") +
              ")</strong> مثل «أصفر <strong>و</strong>مجعد» فالمطلوب أصعب لذا <strong>اضرب الاحتمالات (" +
              ltr("Multiplication rule: ×") +
              ")</strong>. وإذا سألك عن <strong>طريقتين متنافيتين (" +
              ltr("OR / Mutually exclusive") +
              ")</strong> تحققان الشرط نفسه (مثل الحصول على صورة وكتابة من رميتين: إما " +
              ltr("HT") +
              " أو " +
              ltr("TH") +
              ")، فالفرصة تكبر لذا <strong>اجمع الاحتمالات (" +
              ltr("Addition rule: +") +
              ")</strong>! وهكذا تحل مسألة " +
              ltr("4") +
              " جينات في " +
              ltr("10 seconds") +
              " بفصلها إلى " +
              ltr("4") +
              " مسائل صغيرة ثم الضرب!",
            bulletsKicker: "الطبقة 2 — التفصيل الجامعي الكامل (Campbell 12th Ed / JUST 2027 Slides):",
            bulletsHtml: [
              "<strong>استقلالية الأحداث وقاعدة الضرب (" + ltr("Multiplication Rule — Figure 14.9") + "):</strong> تنعزل أليلات أحد الجينات داخل الجاميتات باستقلال تام عن أليلات الجينات الأخرى (مثل رمي قطعتَي نقد مستقلتين). تنص <strong>قاعدة الضرب (" +
                ltr("Multiplication rule") +
                ")</strong> على أن احتمال وقوع <strong>حدثين مستقلين أو أكثر معاً (" +
                ltr("Occurring together") +
                ")</strong> يساوي <strong>حاصل ضرب</strong> احتمالات كل حدث منفرد (مثال: احتمال تكوّن " +
                ltr("rr") +
                " من تزاوج " +
                ltr("Rr × Rr") +
                " = " +
                ltr("1/2 (r egg) × 1/2 (r sperm) = 1/4") +
                ").",
              "<strong>قاعدة الجمع (" + ltr("Addition Rule") + "):</strong> تنص على أن احتمال وقوع <strong>أي واحد من حدثين متنافيين (" +
                ltr("Any one of two or more mutually exclusive events") +
                ")</strong> يساوي <strong>مجموع</strong> احتمالاتهم المنفردة. تطبيقها الكلاسيكي: (1) في تزاوج " +
                ltr("Rr × Rr") +
                " يمكن أن ينتج الهجين " +
                ltr("Rr") +
                " بطريقتين متنافيتين: بويضة " +
                ltr("R") +
                " مع نطفة " +
                ltr("r") +
                " (" +
                ltr("1/4") +
                ") <strong>أو</strong> بويضة " +
                ltr("r") +
                " مع نطفة " +
                ltr("R") +
                " (" +
                ltr("1/4") +
                ") -> المجموع = <strong>" +
                ltr("1/4 + 1/4 = 1/2") +
                "</strong>! (2) عند رمي عملتين معدنيتين معاً للحصول على صورة واحدة وكتابة واحدة (" +
                ltr("ch14_42") +
                ") = " +
                ltr("1/4 (HT) + 1/4 (TH) = 1/2") +
                ".",
              "<strong>حل التهجينات متعددة الصفات (" + ltr("Multicharacter Crosses — Figure 14.UN02") + "):</strong> أي تزاوج متعدد الجينات يُعامل كمجموعة من <strong>التهجينات الأحادية المستقلة المتزامنة (" +
                ltr("Independent monohybrid crosses") +
                ")</strong>؛ نحسب احتمال كل جين على حدة ثم نضرب النتائج معاً (مثال السلايد " +
                ltr("PpYyRr × Ppyyrr") +
                ": نسبة النسل الذي يظهر <strong>صفتين متنحيتين على الأقل</strong> عبر جميع الطرق المتنافية = " +
                ltr("1/16 + 1/16 + 2/16 + 1/16 + 1/16 = 6/16 (or 3/8)") +
                ")."
            ],
            ploidyKicker: "خريطة الحل السريع للمسائل (كل أسئلة حساب الاحتمالات في JUST):",
            ploidyHtml:
              "• <strong>جدول المرجع الفوري للجين الواحد:</strong> " +
              ltr("Aa × Aa -> AA(1/4), Aa(1/2), aa(1/4), A_(3/4)") +
              " | " +
              ltr("Aa × aa -> Aa(1/2), aa(1/2)") +
              " | " +
              ltr("AA × Aa -> AA(1/2), Aa(1/2)") +
              " | " +
              ltr("AA × aa -> Aa(1)") +
              ".<br>" +
              "• <strong>تطبيقات التكنو الكاملة بالحساب الذهني:</strong><br>" +
              "&nbsp;&nbsp;1) " + ltr("AaBbCcDd × aaBBccDD -> aaBbccDD (ch14_31)") + ": " + ltr("1/2 × 1/2 × 1/2 × 1/2 = ") + "<strong>" + ltr("1/16") + "</strong>.<br>" +
              "&nbsp;&nbsp;2) " + ltr("RrTT × rrTt -> RrTt heterozygous for both (ch14_32)") + ": " + ltr("1/2 (Rr) × 1/2 (Tt) = ") + "<strong>" + ltr("1/4") + "</strong>.<br>" +
              "&nbsp;&nbsp;3) " + ltr("AaBbCc × AaBbCc -> AABBCC (ch14_33)") + ": " + ltr("1/4 × 1/4 × 1/4 = ") + "<strong>" + ltr("1/64") + "</strong> | كله سائد (" + ltr("A_B_C_ — ch14_40") + "): " + ltr("3/4 × 3/4 × 3/4 = ") + "<strong>" + ltr("27/64") + "</strong>.<br>" +
              "&nbsp;&nbsp;4) " + ltr("AABbCc × AaBbCc -> AaBbCc (ch14_34)") + ": " + ltr("1/2 × 1/2 × 1/2 = ") + "<strong>" + ltr("1/8") + "</strong>.<br>" +
              "&nbsp;&nbsp;5) " + ltr("YyTt × YyTt -> yytt (ch14_35)") + ": " + ltr("1/4 × 1/4 = ") + "<strong>" + ltr("1/16") + "</strong> | " + ltr("Y_tt or yyT_ (ch14_39)") + ": " + ltr("3/4 × 1/4 = ") + "<strong>" + ltr("3/16") + "</strong> | متماثل للصفتين (" + ltr("AABB, AAbb, aaBB, aabb — ch14_69") + "): " + ltr("1/2 × 1/2 = ") + "<strong>" + ltr("1/4 (4/16)") + "</strong>.<br>" +
              "&nbsp;&nbsp;6) " + ltr("AaBb × Aabb -> Aabb (ch14_41)") + ": " + ltr("1/2 (Aa) × 1/2 (bb) = ") + "<strong>" + ltr("1/4 (2/8)") + "</strong> | " + ltr("TtPp × ttpp (ch14_68)") + ": <strong>" + ltr("1 : 1 : 1 : 1") + "</strong>.<br>" +
              "&nbsp;&nbsp;7) <strong>انتبه للفارق بحرف واحد!</strong> " + ltr("ggDdAa × GgDdAa -> ggDDaa (ch14_36)") + ": " + ltr("1/2 × 1/4 × 1/4 = ") + "<strong>" + ltr("1/32") + "</strong>؛ بينما " + ltr("ggDdAa × GgDdaa -> ggDDaa (ch14_37)") + ": " + ltr("1/2 × 1/4 × 1/2 = ") + "<strong>" + ltr("1/16") + "</strong>!",
            examDnaHtml:
              "• <strong>فخ الاحتمال الشرطي الأعظم (" + ltr("ch14_70") + "):</strong> في تزاوج " +
              ltr("Pp × Pp") +
              "، «<strong>بما أن النسل ظهر بنفسجي الزهرة (" +
              ltr("GIVEN purple flowers") +
              ")</strong>، ما احتمال أنه هجين " +
              ltr("Pp") +
              "؟» -> شطبنا " +
              ltr("pp") +
              " من المقام! لم يبق إلا " +
              ltr("3") +
              " أفراد متساوية (" +
              ltr("PP, Pp, Pp") +
              ")، اثنان منها " +
              ltr("Pp") +
              " -> الجواب الصحيح <strong>" +
              ltr("2/3") +
              "</strong> (وليس " +
              ltr("1/2") +
              "!).<br>" +
              "• <strong>فخ التمييز النظري:</strong> كلمات " +
              ltr("Independent + Together") +
              " = <strong>" +
              ltr("Multiplication rule") +
              "</strong> | كلمات " +
              ltr("Any one + Mutually exclusive") +
              " = <strong>" +
              ltr("Addition rule") +
              "</strong>.",
            figures: [
              {
                imagePath: "images/study_ch14_fig14_9.png",
                figureRef: "Figure 14.9 (Coin-Toss Probability Diagram: Rr × Rr)",
                captionAr: "الشكل " + ltr("14.9") + ": تمثيل قاعدة الضرب وقاعدة الجمع باستخدام قطعة النقد في التزاوج الأحادي (" + ltr("Rr × Rr") + ").",
                breakdownPointers: [
                  ltr("Each gamete (1/2 R, 1/2 r)") + ": تماماً كرمي عملة معدنية واحدة.",
                  ltr("Homozygotes (RR or rr)") + ": تحسب بقاعدة الضرب مباشرة = " + ltr("1/2 × 1/2 = 1/4") + ".",
                  ltr("Heterozygote (Rr)") + ": يجتمع من حالتين متنافيتين (" + ltr("Rr = 1/4") + " أو " + ltr("rR = 1/4") + ") -> تحسب بقاعدة الجمع = <strong>" + ltr("1/2") + "</strong>."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> سُئلت عن نسبة الهجين " +
                  ltr("Rr") +
                  " في تزاوج " +
                  ltr("Rr × Rr") +
                  "؟ استعمل <strong>الجمع (" +
                  ltr("1/4 + 1/4 = 1/2") +
                  ")</strong> لأن لها طريقتين!"
              },
              {
                imagePath: "images/study_ch14_fig14_un02.png",
                figureRef: "Figure 14.UN02 (Worked Slide Example: PpYyRr × Ppyyrr)",
                captionAr: "الشكل " + ltr("14.UN02") + ": الحل التفصيلي الرسمي من السلايدات لمثال الثلاثة جينات (" + ltr("PpYyRr × Ppyyrr") + ") بقاعدتَي الضرب والجمع معاً.",
                breakdownPointers: [
                  ltr("Step 1 (Multiplication per genotype)") + ": حساب كل توليفة تحمل صفتين أو ثلاثاً متنحية على حدة بضرب احتمالات الجينات الثلاثة (" + ltr("ppyyRr = 1/16, ppYyrr = 1/16, Ppyyrr = 2/16, PPyyrr = 1/16, ppyyrr = 1/16") + ").",
                  ltr("Step 2 (Addition across all 5 ways)") + ": جمع النواتج الخمسة = <strong>" + ltr("6/16 = 3/8") + "</strong>."
                ],
                trapsAndHack:
                  "<strong>فخ السلايد الشهير (" + ltr("ch14_38") + "):</strong> السؤال يطلب «<strong>at least two recessive traits</strong>» (صفتين متنحيتين <em>أو ثلاثاً</em>)، لذا لا تنسَ إضافة " +
                  ltr("ppyyrr (1/16)") +
                  " لتحصل على <strong>" +
                  ltr("6/16 = 3/8") +
                  "</strong>!"
              }
            ],
            questionIds: [
              "ch14_29",
              "ch14_30",
              "ch14_31",
              "ch14_32",
              "ch14_33",
              "ch14_34",
              "ch14_35",
              "ch14_36",
              "ch14_37",
              "ch14_38",
              "ch14_39",
              "ch14_40",
              "ch14_41",
              "ch14_42",
              "ch14_68",
              "ch14_69",
              "ch14_70"
            ]
          }
        ]
      },
      {
        id: "concept_14_3",
        conceptNumber: "14.3",
        titleEn: "Inheritance Patterns Are Often More Complex Than Predicted by Simple Mendelian Genetics",
        titleAr: "المفهوم " + ltr("14.3") + ": أنماط الوراثة غالباً أكثر تعقيداً من توقعات الوراثة المندلية البسيطة",
        subsections: [
          {
            id: "sub_14_3_a",
            titleEn: "14.3A — Extending Single-Gene Genetics: Degrees of Dominance, 3 Levels, Polydactyly, ABO/MN & Pleiotropy",
            titleAr: "توسيع وراثة الجين الواحد: درجات السيادة، المستويات الثلاثة (تاي-ساكس)، كثرة الأصابع، فصائل " + ltr("ABO / MN") + "، وتعدد الأثر (" + ltr("Pleiotropy") + ")",
            intuitionKicker: "الطبقة 1 — القصة والمنطق من الصفر (Intuition):",
            intuitionHtml:
              "تخيّل في المطبخ خلطتين: في <strong>السيادة غير التامة (" +
              ltr("Incomplete dominance") +
              ")</strong> تخلط عصير رمان أحمر مع حليب أبيض فيخرج لون <strong>وردي وسط بينهما (" +
              ltr("Pink / Purple") +
              ")</strong> لا يشبه أياً من الأبوين! أما في <strong>السيادة المشتركة (" +
              ltr("Codominance") +
              ")</strong> فتضع شريحة فراولة وشريحة موز في الطبق نفسه جنباً إلى جنب: تبقى كلتاهما واضحة ومستقلة تماماً (مثل فصيلة " +
              ltr("AB") +
              " حيث تحمل خلية الدم الحمراء سكريات " +
              ltr("A") +
              " و" +
              ltr("B") +
              " معاً بوضوح!). وأما <strong>تعدّد الأثر (" +
              ltr("Pleiotropy") +
              ")</strong> فهو كتعطّل قاطع الكهرباء الرئيسي في البيت: عطل واحد في جين واحد يُسبّب فوضى في عشرات الأعراض المختلفة معاً!",
            bulletsKicker: "الطبقة 2 — التفصيل الجامعي الكامل (Campbell 12th Ed / JUST 2027 Slides):",
            bulletsHtml: [
              "<strong>1) درجات السيادة (" + ltr("Degrees of Dominance — Figure 14.10") + "):</strong><br>" +
                "• <strong>السيادة التامة (" + ltr("Complete dominance") + "):</strong> يتطابق مظهر الهجين (" + ltr("Pp") + ") تماماً مع متماثل السائد (" + ltr("PP") + ").<br>" +
                "• <strong>السيادة غير التامة (" + ltr("Incomplete dominance") + "):</strong> يظهر الفرد الهجين في " + ltr("F1") + " بمظهر <strong>وسط بين مظهرَي الأبوين (" + ltr("Intermediate phenotype") + ")</strong> — مثل نبات فم السمكة (" + ltr("Snapdragons") + "): " + ltr("C^R C^R") + " (أحمر) × " + ltr("C^W C^W") + " (أبيض) -> " + ltr("F1") + " كله وردي " + ltr("C^R C^W") + "؛ وعند تزاوج " + ltr("F1 × F1") + " في " + ltr("F2") + " تتساوى النسبة الجينية والشكلية لتصبح <strong>" + ltr("1 red : 2 pink : 1 white (1:2:1)") + "</strong>! (ومثال امتحان التكنو الماضي: الفجل الأحمر × الأبيض -> الجيل الأول كله <strong>بنفسجي " + ltr("Purple") + "</strong>).<br>" +
                "• <strong>السيادة المشتركة (" + ltr("Codominance") + "):</strong> يؤثر كلا الأليلين السائدين في الطراز الشكلي <strong>بطرق منفصلة ومميّزة واضحة</strong> (يُعبّر عنهما معاً بالكامل)، مثل فصيلة الدم " + ltr("MN") + " (أليلان " + ltr("M") + " و" + ltr("N") + " سيادة مشتركة) وفصيلة " + ltr("AB (I^A I^B)") + " في نظام " + ltr("ABO") + ".",
              "<strong>2) العلاقة بين السيادة والطراز الشكلي تعتمد على مستوى التحليل (" + ltr("3 Levels — Slides 47–48") + "):</strong><br>" +
                "• <strong>شكل بذور البازلاء (" + ltr("R/r") + "):</strong> يشفر الأليل السائد (" + ltr("R") + ") إنزيماً يحوّل النشا غير المتفرع إلى نشا متفرع، بينما يشفر المتنحي (" + ltr("r") + ") إنزيماً معطلاً فيتراكم النشا غير المتفرع (" + ltr("Amylose") + ") في البذرة -> يجذب الماء بالخاصية الأسموزية -> فتتجعد البذرة عند جفافها.<br>" +
                "• <strong>مرض تاي-ساكس (" + ltr("Tay-Sachs disease") + "):</strong> مرض قاتل ينجم عن خلل في <strong>إنزيم ليسوسومي (" + ltr("Lysosomal enzyme") + ")</strong> مسؤول عن هضم الدهون، فتتراكم الدهون في الدماغ مسببةً تخلفاً عقلياً وموتاً مبكراً (" + ltr("T = 100%, Tt = 50% سليم بلا أعراض لأن 50% تكفي لمنع تراكم الدهون, tt = 0% مريض") + "). توصيف الأليل يختلف حسب المستوى:<br>" +
                "&nbsp;&nbsp;1) <strong>على مستوى الكائن الحي (" + ltr("Organismal level") + "):</strong> <strong>متنحٍّ (" + ltr("Recessive") + ")</strong> (المريض " + ltr("tt") + " فقط).<br>" +
                "&nbsp;&nbsp;2) <strong>على المستوى الكيميائي الحيوي — نشاط الإنزيم (" + ltr("Biochemical level") + "):</strong> <strong>سائد سيادة غير تامة (" + ltr("Incompletely dominant") + ")</strong> لأن نشاط الهجين " + ltr("Tt = 50%") + " وسط بين " + ltr("100%") + " و" + ltr("0%") + ".<br>" +
                "&nbsp;&nbsp;3) <strong>على المستوى الجزيئي (" + ltr("Molecular level") + "):</strong> <strong>سيادة مشتركة (" + ltr("Codominant") + ")</strong> لأن الخلية تصنع كميات متساوية من جزيئات الإنزيم الطبيعي والمعطّل معاً.",
              "<strong>3) تكرار الأليلات السائدة في الجماعات (" + ltr("Frequency of Dominant Alleles — Slide 49") + "):</strong> لا يعني كون الأليل سائداً أنه الأكثر شيوعاً في المجتمع! مثال: <strong>كثرة الأصابع (" +
                ltr("Polydactyly") +
                ")</strong> — ولادة طفل من كل " +
                ltr("400") +
                " طفل في أمريكا بأصابع إضافية في اليدين أو القدمين — يُسببه <strong>أليل سائد</strong> لكنه أندر بكثير من الأليل المتنحي للخمسة أصابع.",
              "<strong>4) الأليلات المتعددة (" + ltr("Multiple Alleles — Figure 14.11") + "):</strong> معظم الجينات توجد في المجتمع بأكثر من شكلين أليليين (عكس صفات البازلاء!). في <strong>نظام فصائل الدم " +
                ltr("ABO") +
                "</strong> يوجد <strong>" +
                ltr("3 alleles (I^A, I^B, i)") +
                "</strong> تشفر إنزيمات تربط السكريات على سطح خلايا الدم الحمراء: " +
                ltr("I^A") +
                " يضيف كربوهيدرات " +
                ltr("A") +
                "؛ و" +
                ltr("I^B") +
                " يضيف كربوهيدرات " +
                ltr("B") +
                "؛ و" +
                ltr("i") +
                " لا يضيف شيئاً (" +
                ltr("none") +
                "). ينتج عن ذلك <strong>" +
                ltr("6 genotypes (I^A I^A, I^A i, I^B I^B, I^B i, I^A I^B, ii)") +
                "</strong> و<strong>" +
                ltr("4 phenotypes (A, B, AB, O)") +
                "</strong>! هذا النظام يجمع معاً ظاهرتَي <strong>" +
                ltr("Multiple alleles") +
                "</strong> و<strong>" +
                ltr("Codominance (I^A I^B)") +
                "</strong>.",
              "<strong>5) تعدّد الأثر (" + ltr("Pleiotropy — Slide 52, Repeated 5x in JUST!") + "):</strong> قدرة جين واحد (أو أليل واحد في موقع واحد) على إحداث <strong>تأثيرات شكلية/أعراض متعددة</strong>. المثالان الحرفيان في سلايدات " +
                ltr("2027") +
                ":<br>" +
                "• <strong>التليف الكيسي (" + ltr("Cystic fibrosis") + "):</strong> ارتفاع الملح في العرق، سعال مستمر مع بلغم/مخاط سميك (" + ltr("Thick mucus / sputum") + ")، صفير وضيق تنفس، عدم تحمل المجهود، والتهابات رئوية متكررة.<br>" +
                "• <strong>فقر الدم المنجلي (" + ltr("Sickle-cell disease") + "):</strong> فقر دم (" + ltr("Anemia") + ")، نوبات ألم، تورم مؤلم باليدين والقدمين، التهابات متكررة، تأخر النمو، ومشاكل في الرؤية."
            ],
            ploidyKicker: "خريطة الحل السريع للمسائل (ABO & MN & Incomplete Dominance):",
            ploidyHtml:
              "• <strong>قواعد تزاوجات " + ltr("ABO") + " السريعة:</strong><br>" +
              "&nbsp;&nbsp;- أم " + ltr("AB (I^A I^B)") + " × أب " + ltr("O (ii)") + " -> الأطفال فقط <strong>" + ltr("Type A (I^A i) or Type B (I^B i)") + "</strong> (" + ltr("ch14_48") + ").<br>" +
              "&nbsp;&nbsp;- التزاوج الوحيد الذي يعطي <strong>الفصائل الأربع كلها (" + ltr("A, B, AB, O") + ")</strong>: <strong>" + ltr("I^A i × I^B i") + "</strong> بنسبة " + ltr("1/4") + " لكل فصيلة (" + ltr("ch14_49, ch14_71") + ").<br>" +
              "&nbsp;&nbsp;- هل يمكن لأم " + ltr("AB") + " وأب " + ltr("A") + " إنجاب طفل " + ltr("O") + " (" + ltr("ch14_72") + ")؟ <strong>مستحيل (" + ltr("0%") + ")</strong> لأن الأم لا تملك " + ltr("i") + "!<br>" +
              "&nbsp;&nbsp;- " + ltr("I^A I^B × I^A I^B (ch14_73)") + " -> النسبة: <strong>" + ltr("1 Type A : 2 Type AB : 1 Type B") + "</strong>.<br>" +
              "• <strong>مسألة نظام " + ltr("MN (ch14_50)") + ":</strong> أبوان أنجبا طفلين فصيلة دمهما <strong>" + ltr("M (MM)") + "</strong> -> يجب أن يمرر كل أب أليل " + ltr("M") + "، إذن كل واحد من الأبوين هو <strong>" + ltr("either type M or type MN") + "</strong>.",
            examDnaHtml:
              "• <strong>احفظ ترتيب تاي-ساكس الثلاثي بالملّي (" + ltr("ch14_54") + "):</strong><br>" +
              "&nbsp;&nbsp;" + ltr("Organismal = Recessive") + " -> " + ltr("Biochemical = Incompletely dominant") + " -> " + ltr("Molecular = Codominant") + ".<br>" +
              "• <strong>كلمة " + ltr("Pleiotropy") + " = 5 علامات مضمونة في JUST:</strong> جين واحد + أعراض كثيرة = " + ltr("Pleiotropy") + " | وأمثلتها " + ltr("Sickle-cell disease") + " و" + ltr("Cystic fibrosis") + " (" + ltr("ch14_55 – ch14_57") + ").<br>" +
              "• <strong>الفرق الحاسم:</strong> " + ltr("Incomplete dominance") + " = لون جديد وسط بين الأبوين (وردي/بنفسجي، نسبة " + ltr("1:2:1") + ") | " + ltr("Codominance") + " = التعبير عن الصفتين معاً بوضوح (" + ltr("I^A I^B") + "، أو " + ltr("MN") + ").",
            figures: [
              {
                imagePath: "images/study_ch14_fig14_10.png",
                figureRef: "Figure 14.10 (Incomplete Dominance in Snapdragon Flowers)",
                captionAr: "الشكل " + ltr("14.10") + ": السيادة غير التامة في أزهار فم السمكة (" + ltr("Snapdragons") + ") — تساوي النسبة الشكلية والجينية " + ltr("1:2:1") + " في " + ltr("F2") + ".",
                breakdownPointers: [
                  ltr("P -> F1") + ": أحمر " + ltr("C^R C^R") + " × أبيض " + ltr("C^W C^W") + " -> الجيل الأول كله <strong>وردي " + ltr("C^R C^W") + "</strong> (صفة وسطية).",
                  ltr("F2 (1:2:1)") + ": " + ltr("1 Red (C^R C^R) : 2 Pink (C^R C^W) : 1 White (C^W C^W)") + "."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> سُئلت عن نسبة الأنماط الشكلية في " +
                  ltr("F2") +
                  " للسيادة غير التامة؟ ليست " +
                  ltr("3:1") +
                  " بل <strong>" +
                  ltr("1 : 2 : 1") +
                  "</strong> (تماماً كالنسبة الجينية!)."
              },
              {
                imagePath: "images/ch14_fig14_11.png",
                figureRef: "Figure 14.11 (ABO Blood Groups: Multiple Alleles & Codominance)",
                captionAr: "الشكل " + ltr("14.11") + ": أليلات فصائل الدم الثلاثة (" + ltr("I^A, I^B, i") + ")، الكربوهيدرات السطحية، الـ " + ltr("6 genotypes") + "، والـ " + ltr("4 phenotypes") + ".",
                breakdownPointers: [
                  ltr("(a) Enzyme carbohydrate attachment") + ": " + ltr("I^A") + " يضيف مثلثات " + ltr("A") + "، و" + ltr("I^B") + " يضيف دوائر " + ltr("B") + "، و" + ltr("i") + " لا يضيف شيئاً.",
                  ltr("(b) Genotype -> Phenotype") + ": الفصيلة " + ltr("A (I^A I^A or I^A i)") + " والفصيلة " + ltr("B (I^B I^B or I^B i)") + " لكل منهما طرازان جينيان؛ الفصيلة " + ltr("AB (I^A I^B)") + " تحمل المثلثات والدوائر معاً (" + ltr("Codominance") + ")؛ والفصيلة " + ltr("O (ii)") + " ملساء خالية."
                ],
                trapsAndHack:
                  "<strong>فخ JUST (" + ltr("ch14_75 & ch14_76") + "):</strong> تذكّر الأرقام الثلاثة للـ " +
                  ltr("ABO") +
                  ": <strong>" +
                  ltr("3 alleles, 6 genotypes, 4 phenotypes") +
                  "</strong>!"
              }
            ],
            questionIds: [
              "ch14_43",
              "ch14_44",
              "ch14_45",
              "ch14_46",
              "ch14_47",
              "ch14_48",
              "ch14_49",
              "ch14_50",
              "ch14_51",
              "ch14_52",
              "ch14_53",
              "ch14_54",
              "ch14_55",
              "ch14_56",
              "ch14_57",
              "ch14_71",
              "ch14_72",
              "ch14_73",
              "ch14_75",
              "ch14_76"
            ]
          },
          {
            id: "sub_14_3_b",
            titleEn: "14.3B — Extending Multi-Gene Genetics & Environment: Epistasis, Polygenic Inheritance & Nature vs. Nurture",
            titleAr: "الوراثة متعددة الجينات والبيئة: التفوّق الجيني (" + ltr("Epistasis") + ")، الوراثة الكمّية (" + ltr("Polygenic") + ")، وأثر البيئة (" + ltr("Nature & Nurture") + ")",
            intuitionKicker: "الطبقة 1 — القصة والمنطق من الصفر (Intuition):",
            intuitionHtml:
              "فرّق بين المفهومين في ثانيتين: في <strong>التفوّق الجيني (" +
              ltr("Epistasis") +
              ")</strong> هناك متجر دهان (" +
              ltr("B = أسود، b = بني") +
              ") وشاحنة توصيل (" +
              ltr("E = توصّل الصبغة، e = الشاحنة معطلة") +
              "): مهما طلب كلب اللابرادور دهاناً أسود (" +
              ltr("BBee") +
              " أو " +
              ltr("Bbee") +
              ") أو بنياً (" +
              ltr("bbee") +
              ")، إذا تعطلت الشاحنة (" +
              ltr("ee") +
              ") لن يصل أي لون إلى الشعر فيخرج الكلب <strong>أصفر/ذهبياً (" +
              ltr("Yellow") +
              ")</strong> غصباً عنه — فتصبح نسبة الجيل الثاني " +
              ltr("9 : 3 : 4") +
              "! أما في <strong>الوراثة متعددة الجينات (" +
              ltr("Polygenic inheritance") +
              ")</strong> فهي كإضافة ملاعق كاكاو (" +
              ltr("A, B, C") +
              ") إلى كوب حليب: كلما زادت الحروف الكبيرة زاد اللون غُمقاً بالتدريج على شكل منحنى جرس (" +
              ltr("Bell curve") +
              ") دون وجود أليل سائد أو متنحٍ! وأخيراً: حتى التوأم المتطابق (" +
              ltr("Identical twins") +
              ") أو زهرة <strong>" +
              ltr("Hydrangea") +
              "</strong> متطابقة الجينات يتغيّر مظهرها بحسب البيئة (درجة حموضة التربة والألمنيوم، الغذاء، الرياضة، والشمس)!",
            bulletsKicker: "الطبقة 2 — التفصيل الجامعي الكامل (Campbell 12th Ed / JUST 2027 Slides):",
            bulletsHtml: [
              "<strong>6A) التفوّق الجيني (" + ltr("Epistasis — Figure 14.12") + "):</strong> هو تغيّر أو تعديل التعبير الشكلي لجين في موقع معيّن بواسطة جين آخر في موقع ثانٍ بسبب تفاعل ناتجيهما الجينيين. <strong>مثال كلاب اللابرادور (" +
                ltr("Labrador retrievers") +
                "):</strong><br>" +
                "• <strong>الجين الأول (" + ltr("B/b") + "):</strong> يحدد لون الصبغة (" + ltr("B = black dominant") + "، و" + ltr("bb = brown / chocolate") + ").<br>" +
                "• <strong>الجين الثاني (" + ltr("E/e") + " — المتفوق " + ltr("Epistatic to B/b") + "):</strong> يحدد هل ستُرسَّب الصبغة في الشعر أم لا! السائد " + ltr("E") + " يسمح بترسيب الصبغة (أسود أو شوكولاتة بحسب " + ltr("B/b") + ")، أما المتنحي <strong>" + ltr("ee") + " فيمنع ترسيب الصبغة تماماً فيكون الفرو أصفر (" + ltr("Yellow / golden") + ")</strong> بغض النظر عن " + ltr("BB") + " أو " + ltr("Bb") + " أو " + ltr("bb") + "!<br>" +
                "• عند تزاوج " + ltr("BbEe × BbEe") + " تتعدّل النسبة المندلية " + ltr("9:3:3:1") + " لتصبح <strong>" + ltr("9 black (B_E_) : 3 chocolate (bbE_) : 4 yellow (B_ee + bbee)") + "</strong>.",
              "<strong>6B) الوراثة متعددة الجينات (" + ltr("Polygenic Inheritance — Figure 14.13") + "):</strong> وهي <strong>عكس الـ " +
                ltr("Pleiotropy") +
                "</strong> تماماً: تتضافر عدّة جينات (" +
                ltr("Two or more genes") +
                ") بتأثير تجمعي (" +
                ltr("Additive / accumulative effect") +
                ") على سمة واحد متدرّجة تُسمّى <strong>صفة كمّية (" +
                ltr("Quantitative character") +
                ")</strong> تتوزع على متّصل (" +
                ltr("Continuum / Bell curve") +
                "). الأمثلة: <strong>الطول عند الإنسان</strong> (أكثر من " +
                ltr("180 genes") +
                ") و<strong>لون الجلد / تصبّغ الميلانين (" +
                ltr("Skin pigmentation") +
                " — إجمالاً " +
                ltr("378 genes") +
                ")</strong>.",
              "<strong>نموذج الـ 3 جينات للون البشرة (" + ltr("Figure 14.13") + "):</strong> نفرض 3 جينات (" +
                ltr("A/a, B/b, C/c") +
                " = 6 أليلات) حيث الحروف الكبيرة " +
                ltr("A, B, C") +
                " تعطي صبغة داكنة والحروف الصغيرة " +
                ltr("a, b, c") +
                " تعطي لوناً فاتحاً (<strong>تنبيه حاسم: لا علاقة سيادة/تنحٍّ هنا بل تأثير تجميعي بعدد الحروف الكبيرة فقط!</strong>). تزاوج " +
                ltr("AaBbCc × AaBbCc") +
                " ينتج <strong>" +
                ltr("7") +
                " درجات لونية</strong> بنسبة منحنى الجرس: <strong>" +
                ltr("1/64 (0) : 6/64 (1) : 15/64 (2) : 20/64 (3) : 15/64 (4) : 6/64 (5) : 1/64 (6)") +
                "</strong>.",
              "<strong>7) الطبيعة والتنشئة — أثر البيئة على الطراز الشكلي (" + ltr("Nature and Nurture — Figure 14.14") + "):</strong> يتأثر الـ " +
                ltr("Phenotype") +
                " بكل من الطراز الجيني الكلي وتاريخ البيئة الفريد؛ ويكون <strong>المدى الشكلي أوسع ما يمكن في الصفات متعددة الجينات (" +
                ltr("Broadest for polygenic characters") +
                ")</strong> مثل التغذية والطول، الرياضة والبنية، والتعرض للشمس ولون الجلد — وحتى التوائم المتطابقة (" +
                ltr("Identical twins") +
                ") تتراكم بينها اختلافات شكلية عبر حياتها! وتُسمّى الصفات المعتمدة على جينات متعددة وعوامل بيئية معاً باسم <strong>صفات متعددة العوامل (" +
                ltr("Multifactorial characters") +
                ")</strong>. المثال البصري: نباتات <strong>" +
                ltr("Hydrangeas") +
                "</strong> من الصنف الوراثي نفسه تعطي أزهاراً <strong>زهرية في التربة القاعدية (" +
                ltr("Basic soil -> pink") +
                ")</strong> و<strong>زرقاء-بنفسجية في التربة الحمضية مع ألمنيوم حر (" +
                ltr("Acidic soil with free aluminum -> blue-violet") +
                ")</strong>. والتعريف الشامل للـ " +
                ltr("Phenotype") +
                " يضم: <strong>المظهر الخارجي + التشريح الداخلي + الفسيولوجيا + السلوك</strong>."
            ],
            ploidyKicker: "خريطة الحل السريع للمسائل (Epistasis & Polygenic Counting):",
            ploidyHtml:
              "• <strong>قاعدة اللابرادور الفورية (" + ltr("ch14_59, ch14_60, ch14_77, ch14_78") + "):</strong><br>" +
              "&nbsp;&nbsp;- أي طراز فيه <strong>" + ltr("ee") + "</strong> (" + ltr("BBee, Bbee, bbee") + ") = <strong>" + ltr("Yellow (4/16)") + "</strong> فوراً!<br>" +
              "&nbsp;&nbsp;- أي طراز <strong>" + ltr("bbE_") + "</strong> (" + ltr("bbEE, bbEe") + ") = <strong>" + ltr("Chocolate / brown (3/16)") + "</strong>!<br>" +
              "&nbsp;&nbsp;- أي طراز <strong>" + ltr("B_E_") + "</strong> = <strong>" + ltr("Black (9/16)") + "</strong>!<br>" +
              "&nbsp;&nbsp;- تمرين النوتس: تزاوج " + ltr("BbEe × bbEe") + " لإنجاب جرو أصفر (" + ltr("ee") + ") = تجاهل " + ltr("B/b") + " واحسب " + ltr("Ee × Ee -> ee = 1/4 (25%)") + "!<br>" +
              "• <strong>خدعة لون الجلد في 3 ثوانٍ (" + ltr("ch14_79, ch14_80") + "):</strong> عُدّ الحروف الكبيرة فقط! مثلاً " + ltr("AABbcc") + " (3 كبار) و" + ltr("aaBBCc") + " (3 كبار) و" + ltr("AaBbCc") + " (3 كبار) لها <strong>نفس درجة لون الجلد بالضبط (" + ltr("20/64") + ")</strong>، وأغمق لون (" + ltr("6") + " كبار) = " + ltr("1/64") + ".",
            examDnaHtml:
              "• <strong>مثلث الفروقات المصيري في التكنو:</strong><br>" +
              "&nbsp;&nbsp;- <strong>" + ltr("Pleiotropy") + ":</strong> جين واحد -> عدة صفات/أعراض.<br>" +
              "&nbsp;&nbsp;- <strong>" + ltr("Polygenic") + ":</strong> عدة جينات مستقلة متجمعة -> صفة كمية واحدة (طول/جلد).<br>" +
              "&nbsp;&nbsp;- <strong>" + ltr("Epistasis") + ":</strong> جين في موقع يعدّل/يُخفي تعبير جين في موقع ثانٍ (" + ltr("9 : 3 : 4") + ").<br>" +
              "• <strong>فخ " + ltr("BBee") + " (" + ltr("ch14_60") + "):</strong> الطالب المتسرع يرى " + ltr("BB") + " فيختار أسود! تذكر وجود " + ltr("ee") + " فيلغي الصبغة ويصبح <strong>" + ltr("Yellow (golden)") + "</strong>.<br>" +
              "• <strong>فخ التربة (" + ltr("ch14_64") + "):</strong> نبات " + ltr("Hydrangeas") + " = دليل <strong>" + ltr("Environmental impact on phenotype (Nature & Nurture)") + "</strong>: التربة الحمضية (+ ألمنيوم) = <strong>أزرق</strong>، التربة القاعدية = <strong>زهري</strong>.",
            figures: [
              {
                imagePath: "images/ch14_fig14_12.png",
                figureRef: "Figure 14.12 (Epistasis in Labrador Retrievers: 9:3:4)",
                captionAr: "الشكل " + ltr("14.12") + ": التفوّق الجيني (" + ltr("Epistasis") + ") في لون فراء كلاب اللابرادور (" + ltr("BbEe × BbEe -> 9 black : 3 chocolate : 4 yellow") + ").",
                breakdownPointers: [
                  ltr("9/16 Black (B_E_)") + ": " + ltr("BBEE, BbEE, BBEe, BbEe") + " (يوجد " + ltr("B") + " مع " + ltr("E") + ").",
                  ltr("3/16 Chocolate (bbE_)") + ": " + ltr("bbEE, bbEe") + " فقط (بني مسموح بترسيبه بوجود " + ltr("E") + ").",
                  ltr("4/16 Yellow (__ee)") + ": " + ltr("BBee, Bbee, bbee") + " — " + ltr("ee") + " يحجب أي لون عن الفراء!"
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> سُئلت عن طراز الشوكولاتة في المربع = <strong>" +
                  ltr("bbEE and bbEe") +
                  "</strong>؛ وطراز الأصفر = <strong>كل ما ينتهي بـ " +
                  ltr("ee") +
                  "</strong> (" +
                  ltr("BBee, Bbee, bbee") +
                  ")."
              },
              {
                imagePath: "images/ch14_fig14_13.png",
                figureRef: "Figure 14.13 (Polygenic Inheritance Bell Curve: AaBbCc × AaBbCc)",
                captionAr: "الشكل " + ltr("14.13") + ": الوراثة متعددة الجينات للون الجلد البشري (" + ltr("7") + " أنماط شكلية بنسبة " + ltr("1/64, 6/64, 15/64, 20/64, 15/64, 6/64, 1/64") + ").",
                breakdownPointers: [
                  ltr("Sperm & Eggs (1/8 each)") + ": كل أب هجين بثلاثة جينات (" + ltr("AaBbCc") + ") يعطي " + ltr("2^3 = 8") + " أنواع جاميتات باحتمال " + ltr("1/8") + ".",
                  ltr("Bell distribution (0 to 6 dark alleles)") + ": الأفتح (" + ltr("0") + ") والأغمق (" + ltr("6") + ") نادران (" + ltr("1/64") + ")، والوسط (" + ltr("3 dark alleles") + ") هو الأكثر شيوعاً (" + ltr("20/64") + ")."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> هل يسألك من له نفس لون الجلد؟ فقط اجمع الدوائر السوداء / الحروف الكبيرة في كل طراز (" +
                  ltr("AABbcc = 3 = aaBBCc") +
                  ")!"
              },
              {
                imagePath: "images/study_ch14_fig14_14.png",
                figureRef: "Figure 14.14 (Nature & Nurture: Hydrangeas & Soil Acidity)",
                captionAr: "الشكل " + ltr("14.14") + ": تأثير البيئة على الطراز الشكلي في نبات " + ltr("Hydrangeas") + " متطابق الجينات.",
                breakdownPointers: [
                  ltr("(a) Basic soil (التربة القاعدية)") + ": تُنتج أزهاراً <strong>زهرية (" + ltr("Pink flowers") + ")</strong>.",
                  ltr("(b) Acidic soil with free aluminum (الحمضية + ألمنيوم حر)") + ": تُنتج أزهاراً <strong>زرقاء-بنفسجية (" + ltr("Blue-violet") + ")</strong> رغم التطابق الجيني التام!"
                ],
                trapsAndHack:
                  "<strong>فخ الامتحان:</strong> اربطها فوراً: " +
                  ltr("Hydrangeas = Environmental impact on phenotype / Nature vs. Nurture") +
                  " | " +
                  ltr("Acidic + Al = Blue") +
                  " | " +
                  ltr("Basic = Pink") +
                  "."
              }
            ],
            questionIds: [
              "ch14_58",
              "ch14_59",
              "ch14_60",
              "ch14_61",
              "ch14_62",
              "ch14_63",
              "ch14_64",
              "ch14_65",
              "ch14_66",
              "ch14_77",
              "ch14_78",
              "ch14_79",
              "ch14_80"
            ]
          }
        ]
      }
    ],

    goldenSummary: {
      titleEn: "Golden Cheat-Sheet Summary — Chapter 14 (Concepts 14.1 – 14.3 Only)",
      titleAr: "الملخص الذهبي للشابتر " + ltr("14") + ": جدول مقارنة جميع أنماط الوراثة، قوانين الاحتمالات، وأخطر 8 فخاخ في " + ltr("JUST"),
      tableHeadersEn: [
        "Inheritance Pattern",
        "Genes / Alleles",
        "Signature Ratio (F2 / Cross)",
        "Classic JUST Example",
        "<15s Exam Keyword Trigger"
      ],
      tableHeadersAr: [
        "Pattern (نمط الوراثة)",
        "Genes / Alleles",
        "Signature Ratio",
        "Classic JUST Example",
        "مفتاح الحل بالنظر"
      ],
      tableRows: [
        [
          "Complete Dominance (Mendelian)",
          "1 gene, 2 alleles (P > p)",
          "3:1 pheno | 1:2:1 geno (Dihybrid 9:3:3:1)",
          "Pea flower color (PP, Pp purple; pp white)",
          "Heterozygote identical to homozygous dominant"
        ],
        [
          "Incomplete Dominance",
          "1 gene, 2 alleles (neither dominant)",
          "1:2:1 BOTH pheno & geno",
          "Snapdragons (Pink), Radishes (Red x White -> Purple)",
          "Intermediate F1 phenotype between parents"
        ],
        [
          "Codominance",
          "1 gene, both alleles expressed separately",
          "1:2:1 (e.g. I^A I^B x I^A I^B)",
          "ABO blood group (I^A I^B), MN blood group (M, N, MN)",
          "Separate, distinguishable expression of both alleles"
        ],
        [
          "Multiple Alleles",
          "1 gene, >= 3 alleles in population",
          "6 genotypes, 4 phenotypes (ABO)",
          "Human ABO blood group (I^A, I^B, i)",
          "More than 2 allelic forms in population"
        ],
        [
          "Pleiotropy",
          "1 gene -> MULTIPLE traits/symptoms",
          "Single gene / pleiotropic alleles",
          "Sickle-cell disease, Cystic fibrosis",
          "ONE gene causes MULTIPLE phenotypic effects"
        ],
        [
          "Epistasis",
          "2 genes (gene 2 masks/alters gene 1)",
          "9 : 3 : 4 (modified 9:3:3:1)",
          "Labrador coat color (BbEe: ee = always yellow)",
          "One locus alters/masks expression of a second locus"
        ],
        [
          "Polygenic Inheritance",
          ">= 2 genes -> 1 quantitative trait",
          "1:6:15:20:15:6:1 (7 skin shades)",
          "Human skin color (378 genes; 3-gene model), Height (>180)",
          "Additive continuum / bell curve; reverse of pleiotropy"
        ],
        {
          isTotal: true,
          cells: [
            "Multifactorial / Nature & Nurture",
            "Multiple genes + Environment",
            "Broadest phenotypic range",
            "Hydrangeas (Basic=Pink, Acidic+Al=Blue); Identical twins",
            "Phenotype = Genotype + Unique environmental history"
          ]
        }
      ],
      ratiosTitleAr: "المعادلات وقواعد الحل السريع للـ 30/30:",
      keyRatiosHtml: [
        "<strong>صيغة الجاميتات:</strong> عدد الجاميتات = <strong>" +
          ltr("2^n") +
          "</strong> (حيث " +
          ltr("n") +
          " = الأزواج الهجينة فقط! مثلاً " +
          ltr("AABBCC = 2^0 = 1") +
          "، و" +
          ltr("AaBBCCDD = 2^1 = 2") +
          ") | والجاميت الصحيح يحوي حرفاً واحداً فقط من كل جين.",
        "<strong>الضرب مقابل الجمع + الشرطي:</strong> أحداث مستقلة <strong>معاً (" +
          ltr("AND") +
          ")</strong> = ضرب | طرق متنافية <strong>(" +
          ltr("OR") +
          ")</strong> = جمع | احتمال " +
          ltr("Pp") +
          " بشرط أن الفرد سائد (" +
          ltr("Purple") +
          ") في " +
          ltr("Pp × Pp") +
          " = <strong>" +
          ltr("2/3") +
          "</strong>.",
        "<strong>مستويات تاي-ساكس الثلاثة (" + ltr("Tay-Sachs") + "):</strong> الكائن = " +
          ltr("Recessive") +
          " | الكيمياء الحيوية (نشاط الإنزيم " +
          ltr("50%") +
          ") = " +
          ltr("Incompletely dominant") +
          " | الجزيئي (نوعا الإنزيم معاً) = " +
          ltr("Codominant") +
          ".",
        "<strong>فصائل الدم (" + ltr("ABO & MN") + "):</strong> " +
          ltr("3 alleles, 6 genotypes, 4 phenotypes") +
          " | " +
          ltr("AB × O -> A or B only") +
          " | " +
          ltr("I^A i × I^B i -> All 4 types (A, B, AB, O)") +
          " | أطفال " +
          ltr("M") +
          " في " +
          ltr("MN") +
          " -> كل أب " +
          ltr("M or MN") +
          ".",
        "<strong>التفوّق ومتعدد الجينات:</strong> كلاب اللابرادور " +
          ltr("9 B_E_ black : 3 bbE_ chocolate : 4 __ee yellow") +
          " | لون الجلد " +
          ltr("AaBbCc × AaBbCc -> 1:6:15:20:15:6:1") +
          " — يتطابق اللون إذا تساوى عدد الحروف الكبيرة (" +
          ltr("AABbcc = aaBBCc") +
          ").",
        "<strong>أحداث مندل وتقنيته:</strong> قانون الانعزال = " +
          ltr("Anaphase I") +
          " ويفصل أليلين لجين واحد | التوزيع المستقل = " +
          ltr("Metaphase I") +
          " للجينات غير المرتبطة | " +
          ltr("Testcross = Unknown dominant × pp") +
          "."
      ],
      trapsTitleAr: "أخطر 8 فخاخ في امتحانات " + ltr("JUST") + " لشابتر " + ltr("14") + ":",
      topTrapsHtml: [
        "<strong>1. فخ " + ltr("AABBCC") + " و" + ltr("TTAACC") + ":</strong> لا يوجد أي زوج هجين (" +
          ltr("n = 0") +
          ") -> الجواب الحتمي <strong>" +
          ltr("1") +
          " نوع جاميت فقط</strong> (وليس 2 أو 8)!",
        "<strong>2. فخ الجاميت غير الصالح:</strong> أي خيار يحتوي على حرفين من نفس الجين (" +
          ltr("Dd, Bb, HH, aa") +
          ") هو فخ ثنائي مرفوض!",
        "<strong>3. فخ الاحتمال الشرطي (" + ltr("Given Purple -> 2/3") + "):</strong> عند إعطائك الصفة السائدة المظهرية في " +
          ltr("Pp × Pp") +
          " يصبح احتمال الهجين " +
          ltr("2/3") +
          " لا " +
          ltr("1/2") +
          "!",
        "<strong>4. فخ مستويات تاي-ساكس الثلاثة:</strong> الترتيب الصارم من الكبير للصغير: " +
          ltr("Organismal (Recessive) -> Biochemical (Incompletely dominant) -> Molecular (Codominant)") +
          ".",
        "<strong>5. فخ السيادة لا تعني الشيوع (" + ltr("Polydactyly") + "):</strong> الأصابع الإضافية سمة <strong>سائدة</strong> لكنها نادرة (" +
          ltr("1 in 400") +
          ") — والسيادة لا تعني أنها أكثر انتشاراً في المجتمع!",
        "<strong>6. فخ قانون الانعزال والتوزيع المستقل:</strong> الانعزال في " +
          ltr("Anaphase I") +
          " (أليلات لا كروموسومات غير متماثلة)، والتوزيع المستقل يشترط كروموسومات مختلفة أو متباعدة جداً على الكروموسوم نفسه.",
        "<strong>7. فخ " + ltr("BBee") + " والفجل البنفسجي:</strong> " +
          ltr("BBee") +
          " في اللابرادور = <strong>أصفر (" +
          ltr("Yellow") +
          ")</strong> بسبب " +
          ltr("ee (Epistasis)") +
          "؛ والفجل الأحمر × الأبيض -> بنفسجي = <strong>سيادة غير تامة (" +
          ltr("Incomplete dominance") +
          ")</strong>.",
        "<strong>8. فخ البذور مقابل القرون والبيئة:</strong> البذور الخضراء <strong>متنحية</strong> والقرون الخضراء <strong>سائدة</strong> | وأزهار " +
          ltr("Hydrangeas") +
          " في تربة حمضية + ألمنيوم = <strong>زرقاء</strong> وفي القاعدية = <strong>زهرية</strong>."
      ]
    }
  };

  root.STUDY_MODULES = root.STUDY_MODULES || {};
  root.STUDY_MODULES[14] = STUDY_CH14;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = STUDY_CH14;
  }
})(typeof window !== "undefined" ? window : globalThis);
