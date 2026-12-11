(function (root) {
  "use strict";

  function ltr(text) {
    return '<span class="ltr-term" dir="ltr">' + text + "</span>";
  }

  var STUDY_CH13 = {
    chapter: 13,
    titleEn: "Chapter 13: Sexual Life Cycles & Meiosis",
    titleAr: "الشابتر 13: دورات الحياة الجنسية والانقسام المنصّف (Concepts 13.1 – 13.4)",
    scopeEn: "ALL Sections: Concepts 13.1, 13.2, 13.3, and 13.4 (Campbell Biology 12th Ed / JUST 2027 Slides)",
    scopeAr: "جميع مفاهيم الشابتر مطلوبة بالكامل: " + ltr("13.1 – 13.4") + " (مطابق 100% لسلايدات " + ltr("2027") + " وملخصات وبنك " + ltr("JUST") + ")",
    estimatedMinutes: 60,

    concepts: [
      {
        id: "concept_13_1",
        conceptNumber: "13.1",
        titleEn: "Offspring Acquire Genes from Parents by Inheriting Chromosomes",
        titleAr: "المفهوم " + ltr("13.1") + ": يرث الأبناء الجينات من آبائهم عبر توارث الكروموسومات",
        subsections: [
          {
            id: "sub_13_1_a",
            titleEn: "13.1A — Heredity, Variation, Genes, Loci & Asexual vs. Sexual Reproduction",
            titleAr: "الوراثة والتباين، الجينات والمواقع الجينية (" + ltr("Loci") + ")، والتكاثر اللاجنسي مقابل الجنسي",
            intuitionKicker: "الطبقة 1 — القصة والمنطق من الصفر (Intuition):",
            intuitionHtml:
              "تخيّل أن الأبوين طاهيان محترفان؛ الطفل لا يرث طبق الكعكة جاهزاً (" +
              ltr("Physical trait") +
              ")، بل يرث <strong>كتاب الوصفات المكتوب بالحبر الجزيئي (" +
              ltr("Genes / DNA") +
              ")</strong>! كل كتاب ضخم هو كروموسوم، وكل صفحة مرقّمة داخل الكتاب هي عنوان ثابت للوصفة يُسمّى <strong>الموقع الجيني (" +
              ltr("Locus") +
              ")</strong>. في <strong>التكاثر اللاجنسي (" +
              ltr("Asexual reproduction") +
              ")</strong> يقوم فرد واحد بتصوير كتابه على آلة نسخ ليُنتج نسخاً طبق الأصل (" +
              ltr("Clones") +
              ") بلا أي تنوّع، بينما في <strong>التكاثر الجنسي (" +
              ltr("Sexual reproduction") +
              ")</strong> يمزج أبوان وصفاتهم معاً لتخرج توليفات فريدة لا تتكرر!",
            bulletsKicker: "الطبقة 2 — التفصيل الجامعي الكامل (Campbell 12th Ed / JUST 2027 Slides):",
            bulletsHtml: [
              "<strong>تعريفات التأسيس الثلاثة:</strong> يُشبه الأبناء آباءهم أكثر من غيرهم، وتُسمّى عملية انتقال الصفات من جيل إلى آخر <strong>الوراثة (" +
                ltr("Heredity") +
                ")</strong>، بينما يُسمّى الاختلاف في المظهر والصفات الذي يُظهره الأبناء مقارنة بالآباء والإخوة <strong>التباين الوراثي (" +
                ltr("Variation") +
                ")</strong>، والعلم الذي يدرس الوراثة والتباين معاً هو <strong>علم الوراثة (" +
                ltr("Genetics") +
                ")</strong>.",
              "<strong>ماذا يرث الأبناء حرفياً من آبائهم؟</strong> بالمعنى الحرفي الدقيق، لا يرث الأبناء صفة جسدية ملموسة جاهزة (كأنفٍ أو لون عينين)، بل يرثون <strong>الجينات (" +
                ltr("Genes") +
                ")</strong> التي تُوجّه الخلية لصنع البروتينات والصفات. <strong>" +
                ltr("Genes") +
                "</strong> هي وحدات الوراثة المكوّنة من مقاطع محددة من الـ " +
                ltr("DNA") +
                ".",
              "<strong>تعبئة الـ " + ltr("DNA") + " وعنوان الجين (" + ltr("Locus / Loci") + "):</strong> يُعبّأ معظم الـ " +
                ltr("DNA") +
                " في <strong>الكروموسومات (" +
                ltr("Chromosomes") +
                ")</strong>. الموقع المحدد لوجود جين معيّن على طول الكروموسوم يُسمّى <strong>الموقع الجيني (" +
                ltr("Locus") +
                "، وجمعها " +
                ltr("Loci") +
                ")</strong>. تنتقل الجينات عبر الخلايا التناسلية المسماة <strong>الجاميتات (" +
                ltr("Gametes: sperm and eggs") +
                ")</strong>، بينما جميع خلايا الجسم الأخرى (ما عدا الجاميتات وخلاياها السليفة " +
                ltr("Precursors") +
                ") تُسمّى <strong>الخلايا الجسمية (" +
                ltr("Somatic cells") +
                ")</strong>.",
              "<strong>التكاثر اللاجنسي (" + ltr("Asexual reproduction") + ") والنسيلة (" + ltr("Clone") + "):</strong> نمط تكاثر ينتج فيه <strong>أب واحد (" +
                ltr("Single parent") +
                ")</strong> نسلاً بنقل جميع جيناته دون اندماج جاميتات (مثل التبرعم في الهيدرا والخميرة أو الانقسام في الأميبا والبكتيريا). الأفراد الناتجون متطابقون وراثياً وجسدياً مع بعضهم ومع الأب الأصلي ويُسمَّون <strong>نسيلة (" +
                ltr("Clones") +
                ")</strong>. لذلك <strong>لا يُعدّ التكاثر اللاجنسي مصدراً للتنوع الوراثي</strong> (لا ينشأ التغير فيه إلا عبر الطفرات " +
                ltr("Mutations") +
                " النادرة).",
              "<strong>التكاثر الجنسي (" + ltr("Sexual reproduction") + "):</strong> يشترك فيه <strong>أبوان (" +
                ltr("Two parents") +
                ")</strong> يمنحان نسلهما توليفات فريدة من الجينات (" +
                ltr("Unique combinations of genes") +
                ") عبر <strong>إعادة التركيب الوراثي (" +
                ltr("Genetic recombination") +
                ")</strong> وتوليد تركيبات أليلية جديدة، وهو ما يحقق هدف الانقسام المنصّف: إنتاج الجاميتات للتكاثر الجنسي."
            ],
            ploidyHtml:
              "• الخلية الجسمية البشرية (" +
              ltr("Somatic cell") +
              "): تحتوي <strong>" +
              ltr("2n = 46") +
              " كروموسوماً</strong> = مجموعتان (" +
              ltr("23") +
              " من الأب + " +
              ltr("23") +
              " من الأم).<br>" +
              "• الخلية الجنسية / الجاميت (" +
              ltr("Gamete: Sperm or Egg/Ovum") +
              "): تحتوي <strong>" +
              ltr("1n = 23") +
              " كروموسوماً</strong>.<br>" +
              "• التكاثر اللاجنسي: " +
              ltr("1 Parent -> 100% Genetically Identical Clones") +
              " | التكاثر الجنسي: " +
              ltr("2 Parents -> Unique Recombined Offspring") +
              ".",
            examDnaHtml:
              "• <strong>فخ #1 (مصدر التنوع):</strong> أي سؤال «" +
              ltr("Which is NOT a source of genetic variation among offspring?") +
              "» -> اختر فوراً <strong>" +
              ltr("Asexual reproduction") +
              "</strong>!<br>" +
              "• <strong>فخ #2 (ماذا نورّث حرفياً؟):</strong> الإجابة الصحيحة دائماً <strong>" +
              ltr("Genes (segments of DNA)") +
              "</strong> وليس «الصفات الجسدية جاهزة»!<br>" +
              "• <strong>كلمة السر (&lt;15 ثانية):</strong> " +
              ltr("Specific position on chromosome = Locus (Loci)") +
              " | " +
              ltr("Transmission = Heredity") +
              " | " +
              ltr("Differences = Variation") +
              " | " +
              ltr("Single parent identical group = Clone") +
              ".",
            figures: [
              {
                imagePath: "images/study_ch13_fig13_1.png",
                figureRef: "Chapter 13 Intro Diagram — Heredity, Meiosis & Fertilization Overview",
                captionAr: "مخطط التأسيس لبداية الشابتر: كيف تنقل الأبوة والأمومة الكروموسومات (" + ltr("Paternal Blue & Maternal Red") + ") لتكوين نسل يحمل صفات الوالدين؟",
                breakdownPointers: [
                  ltr("Left blue box (Father's testes)") + ": خلية جنسية أبوية (" + ltr("Blue homologs") + ") تدخل " + ltr("Meiosis I") + " (فصل المتماثلة) ثم " + ltr("Meiosis II") + " (فصل الكروماتيدات) لإنتاج حيوانات منوية أحادية.",
                  ltr("Right red box (Mother's ovaries)") + ": خلية جنسية أموية (" + ltr("Red homologs") + ") تمر بالانقسام نفسه لإنتاج بويضات أحادية.",
                  ltr("Bottom (Fertilization)") + ": اتحاد الحيوان المنوي والأبوي (" + ltr("Paternal blue") + ") مع البويضة (" + ltr("Maternal red") + ") يُعيد أزواج الكروموسومات المتماثلة في الزيجوت."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> لاحظ نظام الألوان الثابت في الشابتر كاملاً: <strong>الأزرق = من الأب (" +
                  ltr("Paternal") +
                  ")</strong> و<strong>الأحمر = من الأم (" +
                  ltr("Maternal") +
                  ")</strong>! وأي خلية في خصية أو مبيض ليست هي نفسها الـ " +
                  ltr("Somatic cell") +
                  " التي تنقسم ميتوزياً."
              }
            ],
            questionIds: ["ch13_01", "ch13_02", "ch13_03", "ch13_04", "ch13_05"]
          }
        ]
      },
      {
        id: "concept_13_2",
        conceptNumber: "13.2",
        titleEn: "Fertilization and Meiosis Alternate in Sexual Life Cycles",
        titleAr: "المفهوم " + ltr("13.2") + ": تتناوب عمليتا الإخصاب والانقسام المنصّف في دورات الحياة الجنسية",
        subsections: [
          {
            id: "sub_13_2_a",
            titleEn: "13.2A — Karyotype, Homologous Chromosomes, Autosomes vs. Sex Chromosomes & Chromosome Math",
            titleAr: "النمط النووي (" + ltr("Karyotype") + ")، الكروموسومات المتماثلة، الكروموسومات الجسمية مقابل الجنسية، وحسابات الأزواج",
            intuitionKicker: "الطبقة 1 — القصة والمنطق من الصفر (Intuition):",
            intuitionHtml:
              "تخيّل خزانتك فيها <strong>" +
              ltr("23 pairs") +
              " من الأحذية الرياضية المتطابقة</strong>: الفردة اليسرى حمراء من الأم، والفردة اليمنى زرقاء من الأب. الفردتان معاً تُسمّيان <strong>زوجاً متماثلاً (" +
              ltr("Homologous pair") +
              ")</strong> لأن لهما نفس المقاس والشكل ونفس أماكن فتحات الرباط (" +
              ltr("Genes") +
              ")، لكن قد تكون إحدى الفردتين برباط أبيض والأخرى برباط أسود (" +
              ltr("Different alleles") +
              " مثل فصيلة دم " +
              ltr("A") +
              " مقابل " +
              ltr("B") +
              "). وإذا صوّرنا كل الأحذية وهي مشدودة في أقوى حالة تنظيم لها داخل الخلية فإن تلك الصورة المرتبة هي الـ <strong>" +
              ltr("Karyotype") +
              "</strong>! لكن انتبه: الحذاء رقم " +
              ltr("23") +
              " عند الذكر استثناء عجيب: فردة طويلة (" +
              ltr("X") +
              ") وفردة صغيرة جداً (" +
              ltr("Y") +
              ")!",
            bulletsKicker: "الطبقة 2 — التفصيل الجامعي الكامل (Campbell 12th Ed / JUST 2027 Slides):",
            bulletsHtml: [
              "<strong>تقنية تحضير النمط النووي (" + ltr("Karyotype — Figure 13.3") + "):</strong> هو عرض مرتّب لأزواج الكروموسومات في الخلية الجسمية مرتّبةً حسب الطول وموضع السنترو مير ونمط الصبغ. خطواته: تُوقف خلية جسمية في <strong>الطور الاستوائي من الانقسام المتساوي (" +
                ltr("Metaphase of mitosis") +
                ")</strong> لأن الكروموسومات تكون في <strong>أقصى درجات التكثف</strong>، ثم تُصبغ، وتُصوَّر بالمجهر، وتُرتب رقمياً في أزواج متماثلة. انتبه: كل كروموسوم ظاهر في الكاريوتايب هو <strong>كروموسوم متضاعف مكون من كروماتيدين شقيقين</strong>!",
              "<strong>الكروموسومات المتماثلة (" + ltr("Homologous chromosomes / Homologs — Figure 13.4") + "):</strong> هما الكروموسومان في كل زوج (أحدهما أبوي " +
                ltr("Paternal") +
                " والآخر أموي " +
                ltr("Maternal") +
                "). صفاتهما الأربعة: (1) نفس الطول والشكل؛ (2) نفس موضع الـ " +
                ltr("Centromere") +
                "؛ (3) نفس أنماط التلوين (" +
                ltr("Staining bands") +
                ")؛ (4) يحملان <strong>الجينات نفسها بالترتيب نفسه</strong> للتحكم في الصفات الوراثية نفسها — لكنهما <strong>قد يحملان أشكالاً مختلفة لتلك الجينات تُسمّى أليلات (" +
                ltr("Alleles") +
                ")</strong>، مثل أليل فصيلة الدم " +
                ltr("A") +
                " على كروموسوم وأليل " +
                ltr("B") +
                " على نظيره.",
              "<strong>التمييز الذهبي الثلاثي (مهم جداً قبل التعمق في الانقسام!):</strong><br>" +
                "• <strong>" + ltr("Sister chromatids") + ":</strong> نسختان متطابقتان للكروموسوم نفسه (كلاهما أزرق أو كلاهما أحمر) متصلتان عند السنترو مير الواحد.<br>" +
                "• <strong>" + ltr("Homologous chromosomes (Homologs)") + ":</strong> كروموسوم أبوي أزرق + كروموسوم أموي أحمر يحملان نفس الجينات في نفس الـ " + ltr("Loci") + ".<br>" +
                "• <strong>" + ltr("Nonsister chromatids") + ":</strong> كروماتيد واحد من الكروموسوم الأبوي (الأزرق) + كروماتيد واحد من الكروموسوم الأموي (الأحمر) داخل الزوج المتماثل — وهما اللذان يتبادلان القطع في " + ltr("Crossing over") + "!",
              "<strong>الكروموسومات الجنسية مقابل الجسمية (" + ltr("Sex chromosomes vs. Autosomes") + "):</strong> عند الإنسان: <strong>" +
                ltr("22 pairs of Autosomes (44 chromosomes)") +
                "</strong> متماثلة لدى الجنسين، بالإضافة إلى <strong>" +
                ltr("1 pair of Sex chromosomes (X & Y)") +
                "</strong> تحدد الجنس (وتحمل أيضاً جينات لصفات أخرى!). تمتلك الأنثى زوجاً متماثلاً <strong>" +
                ltr("XX") +
                "</strong>، بينما يمتلك الذكر <strong>" +
                ltr("XY") +
                "</strong>؛ وبما أن " +
                ltr("Y") +
                " أصغر حجماً ويحمل جينات مختلفة عن " +
                ltr("X") +
                "، فإن <strong>" +
                ltr("X & Y") +
                " في الذكر هما استثناء (" +
                ltr("Exception") +
                ") لقاعدة الكروموسومات المتماثلة</strong> (لا يتماثلان إلا في أجزاء صغيرة جداً عند الأطراف للتمكّن من الاقتران).",
              "<strong>الثنائي " + ltr("Diploid (2n)") + " مقابل الأحادي " + ltr("Haploid (n)") + ":</strong> الخلية الجسمية البشرية ثنائية المجموعة تحتوي مجموعتين (" +
                ltr("2n = 46 = 44 autosomes + XX or XY") +
                "). الجاميت خلية أحادية (" +
                ltr("n = 23 = 22 autosomes + 1 sex chromosome") +
                "): كل بويضة غير مخصبة (" +
                ltr("Egg / Ovum") +
                ") تحتوي <strong>" +
                ltr("22 autosomes + X") +
                "</strong> فقط، بينما الحيوان المنوي (" +
                ltr("Sperm") +
                ") يحتوي إما <strong>" +
                ltr("22 autosomes + X") +
                "</strong> أو <strong>" +
                ltr("22 autosomes + Y") +
                "</strong>!"
            ],
            ploidyHtml:
              "• معادلة الإنسان: " +
              ltr("2n = 46 -> 23 homologous pairs") +
              " (" +
              ltr("44 autosomes + XX or XY") +
              ") | " +
              ltr("n = 23") +
              " (" +
              ltr("22 autosomes + X or Y") +
              ").<br>" +
              "• حسابات أنواع أخرى (أسئلة " +
              ltr("JUST") +
              "):<br>" +
              "&nbsp;&nbsp;- نوع فيه " +
              ltr("2n = 12") +
              " -> عدد الأزواج المتماثلة = <strong>" +
              ltr("6 pairs") +
              "</strong>، والجاميت " +
              ltr("n = 6") +
              " (مثال دودة الإسكارس/الديدان الأسطوانية " +
              ltr("Roundworms") +
              ": الخلية الجسمية " +
              ltr("12") +
              " -> البويضة " +
              ltr("6") +
              ").<br>" +
              "&nbsp;&nbsp;- إذا احتوى الحيوان المنوي على " +
              ltr("n = 8") +
              " كروموسومات -> فإن الخلية الجسمية " +
              ltr("2n = 16") +
              " والزيجوت " +
              ltr("2n = 16") +
              ".",
            examDnaHtml:
              "• <strong>سؤال البصمة في التكنو (" + ltr("ch13_11") + "):</strong> «" +
              ltr("A human cell containing 22 autosomes and a Y chromosome is:") +
              "» -> الجواب الحتمي <strong>" +
              ltr("A sperm") +
              "</strong> (مستحيل يكون خلية جسمية لأنها " +
              ltr("44 + XY") +
              "، ومستحيل بويضة لأن البويضة لا تحمل " +
              ltr("Y") +
              ").<br>" +
              "• <strong>فخ ترتيب الفراغات (" + ltr("ch13_09 vs ch13_10") + "):</strong> اقرأ أيهما سبق: " +
              ltr("Somatic -> Gametes = 46; 23") +
              " | " +
              ltr("Gametes -> Somatic = 23; 46") +
              "!<br>" +
              "• <strong>فخ الكاريوتايب:</strong> المرحلة الملتقطة = <strong>" +
              ltr("Metaphase") +
              "</strong>، وحالة كل كروموسوم فيها = <strong>متضاعف من كروماتيدين شقيقين</strong>، والزوج #23 إن ظهر مختلف الحجم (" +
              ltr("Large X + Small Y") +
              ") فالمتبرع <strong>ذكر (" +
              ltr("Human male") +
              ")</strong>.",
            figures: [
              {
                imagePath: "images/ch13_fig13_3.png",
                figureRef: "Figure 13.3 (Human Karyotype Preparation & Metaphase Chromosome)",
                captionAr: "الشكل " + ltr("13.3") + ": تحضير النمط النووي البشري (" + ltr("Karyotype") + ") في طور " + ltr("Metaphase") + " وعرض الأزواج الـ " + ltr("23") + " بمقياس " + ltr("5 µm") + ".",
                breakdownPointers: [
                  ltr("Pair of homologous duplicated chromosomes") + ": الزوج المتماثل رقم 1 مكوّن من كروموسومين متساويي الطول، كل منهما مكون من كروماتيدين شقيقين (" + ltr("Sister chromatids") + ") متصلين بـ " + ltr("Centromeres") + ".",
                  ltr("Pair #23 (bottom right corner)") + ": لاحظ كروموسوم " + ltr("X") + " طويل مع كروموسوم " + ltr("Y") + " قصير جداً -> إذن هذا النمط يعود إلى <strong>ذكر بشري (" + ltr("Human male, 44 + XY") + ")</strong>."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> سُئلت «ما حالة كل كروموسوم منفرد في الكاريوتايب؟» الجواب: <strong>" +
                  ltr("A duplicated chromosome of two sister chromatids arrested at Metaphase") +
                  "</strong>!"
              },
              {
                imagePath: "images/study_ch13_fig13_4.png",
                figureRef: "Figure 13.4 (Color-Coded 2n = 6: Maternal Red vs. Paternal Blue)",
                captionAr: "الشكل " + ltr("13.4") + ": التمثيل اللوني للخلية ثنائية المجموعة (" + ltr("2n = 6") + ") — التمييز الحاسم بين الكروماتيدات الشقيقة وغير الشقيقة والأزواج المتماثلة.",
                breakdownPointers: [
                  ltr("Maternal set (red, n = 3)") + ": 3 كروموسومات بأحجام مختلفة من الأم (كبير، متوسط، صغير).",
                  ltr("Paternal set (blue, n = 3)") + ": 3 كروموسومات مقابلة من الأب بنفس الأحجام ومواضع الـ " + ltr("Centromere") + ".",
                  ltr("Sister chromatids of one duplicated chromosome") + ": ذراعان من <strong>اللون نفسه</strong> ملتصقان عند سنترو مير واحد.",
                  ltr("Two nonsister chromatids in a homologous pair") + ": كروماتيد أحمر + كروماتيد أزرق ضمن نفس الزوج المتماثل — هنا فقط يقع " + ltr("Crossing over") + "!"
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> " +
                  ltr("Same color + Same centromere = Sister chromatids") +
                  " | " +
                  ltr("One red + One blue of same size = Nonsister chromatids / Homologous pair") +
                  "."
              }
            ],
            questionIds: [
              "ch13_06",
              "ch13_07",
              "ch13_08",
              "ch13_09",
              "ch13_10",
              "ch13_11",
              "ch13_12",
              "ch13_13",
              "ch13_14",
              "ch13_15",
              "ch13_53",
              "ch13_62",
              "ch13_70",
              "ch13_71"
            ]
          },
          {
            id: "sub_13_2_b",
            titleEn: "13.2B — Fertilization, Human Life Cycle & The Three Sexual Life Cycles",
            titleAr: "الإخصاب، دورة حياة الإنسان، ومقارنة دورات الحياة الجنسية الثلاث (" + ltr("Animals / Plants / Fungi") + ")",
            intuitionKicker: "الطبقة 1 — القصة والمنطق من الصفر (Intuition):",
            intuitionHtml:
              "لو اتحد حيوان منوي فيه " +
              ltr("46") +
              " كروموسوماً مع بويضة فيها " +
              ltr("46") +
              " كروموسوماً لتضاعفت الكروموسومات كل جيل (" +
              ltr("46 -> 92 -> 184!") +
              ") حتى تنفجر الخلايا! لذلك اخترعت الطبيعة مصعداً ذكياً يحفظ الرقم ثابتاً: <strong>" +
              ltr("Meiosis") +
              "</strong> ينزل بالعدد للنصف (" +
              ltr("2n -> n") +
              ") و<strong>" +
              ltr("Fertilization") +
              "</strong> يعيده للأصل (" +
              ltr("n + n -> 2n") +
              "). ولمعرفة الفرق بين الحيوان والنبات والفطريات، اسأل سؤالاً واحداً فقط: <strong>«من الذي ينقسم ميتوزياً ليبني جسماً متعدد الخلايا؟»</strong><br>" +
              "• في <strong>الحيوان</strong>: الـ " + ltr("2n") + " فقط يبني جسماً، والـ " + ltr("n") + " جاميتات صامتة!<br>" +
              "• في <strong>النبات</strong>: الاثنان معاً (" + ltr("2n Sporophyte") + " و" + ltr("n Gametophyte") + ") يبنيان أجساماً متعددة الخلايا!<br>" +
              "• في <strong>الفطريات</strong>: الـ " + ltr("n") + " هو الذي يبني الجسم، والزيجوت " + ltr("2n") + " خلية وحيدة تنقسم منصّفاً فوراً!",
            bulletsKicker: "الطبقة 2 — التفصيل الجامعي الكامل (Campbell 12th Ed / JUST 2027 Slides):",
            bulletsHtml: [
              "<strong>الإخصاب (" + ltr("Fertilization / Syngamy") + ") والزيجوت (" + ltr("Zygote") + "):</strong> دورة الحياة (" +
                ltr("Life cycle") +
                ") هي تسلسل المراحل التناسلية من جيل لآخر. عند اتحاد الجاميتين (" +
                ltr("Sperm n + Egg n") +
                ") تتكوّن البويضة المخصبة وتُسمّى <strong>" +
                ltr("Zygote (2n)") +
                "</strong>؛ <strong>تنبيه حاسم: الزيجوت دائماً " +
                ltr("Diploid (2n)") +
                " ومستحيل أن يكون " +
                ltr("Haploid (n)") +
                "</strong>! ينمو الزيجوت بإنتاج الخلايا الجسمية عبر <strong>" +
                ltr("Mitosis") +
                "</strong>. وعند البلوغ الجنسي عند الإنسان، تقوم <strong>المبايض (" +
                ltr("Ovaries") +
                ") والخصى (" +
                ltr("Testes") +
                ")</strong> بإنتاج الجاميتات عبر <strong>" +
                ltr("Meiosis") +
                "</strong> (والجاميتات هي الخلايا البشرية الوحيدة الناتجة عن " +
                ltr("Meiosis") +
                ").",
              "<strong>تتشابه دورات الحياة الجنسية الثلاث في الهدف وتختلف فقط في توقيت " + ltr("Meiosis") + " و" + ltr("Fertilization") + ":</strong><br>" +
                "<strong>1) الحيوانات (" + ltr("Animals — Figure 13.6a") + "):</strong> الجاميتات (" +
                ltr("n") +
                ") هي <strong>الخلايا الأحادية الوحيدة (" +
                ltr("ONLY haploid cells") +
                ")</strong>؛ <strong>ينتج " +
                ltr("Meiosis") +
                " الجاميتات مباشرة</strong> (لا تنقسم الخلايا الأحادية ميتوزياً ولا توجد مرحلة أحادية متعددة الخلايا!)؛ والزيجوت (" +
                ltr("2n") +
                ") ينقسم بـ " +
                ltr("Mitosis") +
                " ليبني البالغ الثنائي (" +
                ltr("2n") +
                ").",
              "<strong>2) النباتات وبعض الطحالب — تبادل الأجيال (" + ltr("Alternation of generations — Figure 13.6b") + "):</strong> تتميز بوجود <strong>مرحلتين متعددتي الخلايا</strong>: <strong>البوغي الثنائي (" +
                ltr("Diploid multicellular Sporophyte, 2n") +
                ")</strong> و<strong>المشيجي الأحادي (" +
                ltr("Haploid multicellular Gametophyte, n") +
                " — موجود في النباتات وليس في الحيوانات!)</strong>. تسلسل التحولات الدقيق 100%:<br>" +
                "• " + ltr("Sporophyte (2n)") + " --[<strong>" + ltr("Meiosis") + "</strong>]--> " + ltr("Haploid Spores (n)") + "<br>" +
                "• " + ltr("Spore (n)") + " --[<strong>" + ltr("Mitosis") + "</strong>]--> " + ltr("Gametophyte (n)") + " (لاحظ الفرق عن الجاميت: البوغ " + ltr("Spore") + " ينقسم ميتوزياً دون اندماج، أما الجاميت فلا بد من اندماجه!)<br>" +
                "• " + ltr("Gametophyte (n)") + " --[<strong>" + ltr("Mitosis — NEVER Meiosis!") + "</strong>]--> " + ltr("Gametes (n)") + "<br>" +
                "• " + ltr("Gametes (n + n)") + " --[<strong>" + ltr("Fertilization") + "</strong>]--> " + ltr("Zygote (2n)") + " --[<strong>" + ltr("Mitosis") + "</strong>]--> " + ltr("Sporophyte (2n)") + ".",
              "<strong>3) معظم الفطريات وبعض الطلائعيات (" + ltr("Most fungi and some protists — Figure 13.6c") + "):</strong> الـ <strong>" +
                ltr("Zygote (2n)") +
                "</strong> وحيد الخلية هو <strong>المرحلة الثنائية الوحيدة (" +
                ltr("ONLY diploid stage") +
                ")</strong> في الدورة! بعد تكونه يخضع فوراً لـ <strong>" +
                ltr("Meiosis") +
                "</strong> دون أن ينقسم ميتوزياً (لا يوجد كائن ثنائي متعدد الخلايا!) فينتج خلايا أحادية (" +
                ltr("n") +
                ") تنقسم بـ " +
                ltr("Mitosis") +
                " لتعطي كائناً أحادياً وحيد أو متعدد الخلايا (" +
                ltr("n") +
                ")، ثم يصنع البالغ الأحادي جاميتاته بـ <strong>" +
                ltr("Mitosis") +
                "</strong>.",
              "<strong>القاعدة الذهبية الكونية (Slide 15):</strong> أي خلية <strong>أحادية (" +
                ltr("n") +
                ") أو ثنائية (" +
                ltr("2n") +
                ")</strong> يمكنها أن تنقسم بـ <strong>" +
                ltr("Mitosis") +
                "</strong> (بحسب دورة الحياة)، ولكن <strong>الخلايا الثنائية (" +
                ltr("Diploid 2n") +
                ") فقط هي التي تستطيع الخضوع لـ " +
                ltr("Meiosis") +
                "</strong> (لأن الـ " +
                ltr("1n") +
                " لا تملك أزواجاً لتنصيفها!)."
            ],
            ploidyHtml:
              "• <strong>" + ltr("Animals:") + "</strong> " + ltr("Adult (2n) -[Meiosis]-> Gametes (n) -[Fertilization]-> Zygote (2n) -[Mitosis]-> Adult (2n)") + "<br>" +
              "• <strong>" + ltr("Plants & Algae:") + "</strong> " + ltr("Sporophyte (2n) -[Meiosis]-> Spores (n) -[Mitosis]-> Gametophyte (n) -[Mitosis]-> Gametes (n) -[Fertilization]-> Zygote (2n) -[Mitosis]-> Sporophyte (2n)") + "<br>" +
              "• <strong>" + ltr("Fungi & Protists:") + "</strong> " + ltr("Adult (n) -[Mitosis]-> Gametes (n) -[Fertilization]-> Zygote (2n) -[Meiosis]-> Haploid cells (n) -[Mitosis]-> Adult (n)") + ".",
            examDnaHtml:
              "• <strong>فخ النبات القاتل (مكرر 6 مرات في JUST!):</strong> «كيف يصنع الـ " +
              ltr("Gametophyte") +
              " الجاميتات؟» -> الجواب: بـ <strong>" +
              ltr("MITOSIS") +
              "</strong> (لأنه أصلاً " +
              ltr("1n") +
              " ومستحيل الـ " +
              ltr("1n") +
              " يعمل " +
              ltr("Meiosis") +
              "!). وماذا يصنع الـ " +
              ltr("Meiosis") +
              " في النبات؟ يصنع <strong>" +
              ltr("Spores") +
              "</strong> من الـ " +
              ltr("Sporophyte (2n)") +
              "!<br>" +
              "• <strong>فخ الحيوان مقابل النبات:</strong> المرحلة الموجودة في النباتات وليس الحيوانات = <strong>" +
              ltr("Multicellular haploid stage (Gametophyte)") +
              "</strong>.<br>" +
              "• <strong>اختصار الشكل " + ltr("13.6") + " (&lt;10 ثوانٍ):</strong> انظر لحجم اللون السماوي (" + ltr("n") + ") مقابل الوردي (" + ltr("2n") + "): غلبة الـ " + ltr("2n") + " وجاميتات " + ltr("n") + " فقط = <strong>" + ltr("Animals") + "</strong> | دائرتان متوازنتان من " + ltr("n") + " متعدد و" + ltr("2n") + " متعدد = <strong>" + ltr("Plants") + "</strong> | غلبة الـ " + ltr("n") + " وزيجوت " + ltr("2n") + " وحيد = <strong>" + ltr("Fungi") + "</strong>.",
            figures: [
              {
                imagePath: "images/study_ch13_fig13_5.png",
                figureRef: "Figure 13.5 (The Human Sexual Life Cycle)",
                captionAr: "الشكل " + ltr("13.5") + ": دورة حياة الإنسان — تناوب الانقسام المنصّف (" + ltr("Meiosis") + ") والإخصاب (" + ltr("Fertilization") + ") للحفاظ على " + ltr("2n = 46") + ".",
                breakdownPointers: [
                  ltr("Ovary & Testis (pink 2n -> blue n)") + ": الأعضاء التناسلية البالغة تستخدم " + ltr("Meiosis") + " لخفض العدد من " + ltr("2n = 46") + " إلى جاميتات " + ltr("n = 23 (Egg & Sperm)") + ".",
                  ltr("Fertilization") + ": اندماج النطفة والبويضة لإنتاج " + ltr("Diploid zygote (2n = 46)") + ".",
                  ltr("Mitosis and development (pink 2n)") + ": الزيجوت يتطور إلى بالغ ثنائي متعدد الخلايا عبر " + ltr("Mitosis") + "."
                ],
                trapsAndHack:
                  "<strong>فخ JUST:</strong> أي عبارة تقول «" +
                  ltr("The human zygote is haploid (n)") +
                  "» فهي <strong>خاطئة تماماً (" +
                  ltr("FALSE") +
                  ")</strong>! وأي سؤال «كيف يعطي الزيجوت خلايا الجسم؟» -> بـ <strong>" +
                  ltr("Mitosis") +
                  "</strong>."
              },
              {
                imagePath: "images/ch13_fig13_6.png",
                figureRef: "Figure 13.6 (Three Sexual Life Cycles — Repeated 6x in JUST Past Exams)",
                captionAr: "الشكل " + ltr("13.6") + ": مقارنة دورات الحياة الجنسية الثلاث بين الحيوانات (" + ltr("a") + ")، النباتات والطحالب (" + ltr("b") + ")، والفطريات والطلائعيات (" + ltr("c") + ").",
                breakdownPointers: [
                  ltr("(a) Animals") + ": " + ltr("Gametes (n)") + " هي الخلايا الأحادية الوحيدة؛ " + ltr("MEIOSIS") + " يصنع " + ltr("Gametes") + " مباشرة ولا يوجد قسم " + ltr("Mitosis") + " في النصف السماوي (" + ltr("n") + ").",
                  ltr("(b) Plants and some algae (Alternation of generations)") + ": يظهر " + ltr("Mitosis") + " في النصف السماوي (" + ltr("Spores -> Gametophyte -> Gametes") + ") وفي النصف الوردي (" + ltr("Zygote -> Sporophyte") + ")! لاحظ أن سهم " + ltr("MEIOSIS") + " يخرج منه <strong>" + ltr("Spores") + "</strong>.",
                  ltr("(c) Most fungi and some protists") + ": " + ltr("Zygote (2n)") + " يخضع لـ " + ltr("MEIOSIS") + " مباشرة؛ الكائن البالغ " + ltr("n") + " يصنع " + ltr("Gametes") + " عبر <strong>" + ltr("Mitosis") + "</strong>."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> هل يصنع " +
                  ltr("Mitosis") +
                  " الجاميتات؟ <strong>نعم في النبات والفطريات، لا في الحيوان</strong>! وهل يوجد كائن متعدد الخلايا في الـ " +
                  ltr("n") +
                  " عند الحيوان؟ <strong>لا أبداً</strong>!"
              }
            ],
            questionIds: [
              "ch13_16",
              "ch13_17",
              "ch13_18",
              "ch13_19",
              "ch13_20",
              "ch13_21",
              "ch13_22",
              "ch13_54",
              "ch13_59",
              "ch13_65",
              "ch13_66",
              "ch13_67",
              "ch13_68",
              "ch13_69"
            ]
          }
        ]
      },
      {
        id: "concept_13_3",
        conceptNumber: "13.3",
        titleEn: "Meiosis Reduces the Number of Chromosome Sets from Diploid to Haploid",
        titleAr: "المفهوم " + ltr("13.3") + ": يختزل الانقسام المنصّف عدد مجموعات الكروموسومات من الثنائي (" + ltr("2n") + ") إلى الأحادي (" + ltr("n") + ")",
        subsections: [
          {
            id: "sub_13_3_a",
            titleEn: "13.3A — Meiosis Overview & Prophase I Mastery: Synapsis, Synaptonemal Complex, Crossing Over & Chiasmata",
            titleAr: "نظرة شاملة للانقسام المنصّف وإتقان الطور التمهيدي الأول (" + ltr("Prophase I") + "): التشابك، المعقد السينابتونيمي، العبور، والكيازماتا",
            intuitionKicker: "الطبقة 1 — القصة والمنطق من الصفر (Intuition):",
            intuitionHtml:
              "تخيّل شريكين في رقصة وراثية: كروموسوم الأب الأزرق (حاملاً توأمه الملتصق) وكروموسوم الأم الأحمر (حاملاً توأمه الملتصق). قبل أن ينقسما في الجولة الأولى، يدخلان غرفة التحضير الأطول والأهم (<strong>" +
              ltr("Prophase I — 90%") +
              " من وقت الانقسام المنصف</strong>): يغلقان سحّاباً بروتينياً بينهما اسمه <strong>" +
              ltr("Synaptonemal complex") +
              "</strong> ليلتصقا جيناً مقابل جين (" +
              ltr("Synapsis") +
              ") فيشكلان رباعية من " +
              ltr("4") +
              " كروماتيدات (" +
              ltr("Tetrad") +
              ")، ثم يقصّان ويبادلان الأكمام بين ذراع أزرق وذراع أحمر (<strong>" +
              ltr("Crossing over") +
              " بين " +
              ltr("Nonsister chromatids") +
              "</strong>) لتبقى مصافحة متصالبة على شكل حرف " +
              ltr("X") +
              " اسمها <strong>" +
              ltr("Chiasmata") +
              "</strong> تمسك الزوجين معاً حتى لحظة الفصل!",
            bulletsKicker: "الطبقة 2 — التفصيل الجامعي الكامل (Campbell 12th Ed / JUST 2027 Slides):",
            bulletsHtml: [
              "<strong>البنية العامة للانقسام المنصّف (" + ltr("Figure 13.7") + "):</strong> يسبقه طور بيني (" +
                ltr("G1, S, G2") +
                ") يحدث فيه <strong>تضاعف واحد فقط للـ " +
                ltr("DNA") +
                " في " +
                ltr("S phase") +
                "</strong> (تتضاعف الكروموسومات إلى كروماتيدات شقيقة مربوطة بالـ " +
                ltr("Cohesins") +
                "، وتتضاعف الجسيمات المركزية " +
                ltr("Centrosomes") +
                "). ثم يتبع ذلك <strong>انقسامان متتاليان دون أي تضاعف " +
                ltr("DNA") +
                " بينهما</strong>:<br>" +
                "• <strong>" + ltr("Meiosis I (Reductional division)") + ":</strong> يختزل الصبغية من " + ltr("2n -> n") + " ويفصل <strong>الكروموسومات المتماثلة (" + ltr("Homologous chromosomes") + ")</strong>.<br>" +
                "• <strong>" + ltr("Meiosis II (Equational division)") + ":</strong> يفصل <strong>الكروماتيدات الشقيقة (" + ltr("Sister chromatids") + ")</strong> ليعطي <strong>4 خلايا بنوية أحادية (" + ltr("n") + ") متباينة وراثياً</strong> تحتوي كروموسومات غير متضاعفة.",
              "<strong>الطور التمهيدي الأول (" + ltr("Prophase I") + ") — أطول مرحلة (> " + ltr("90%") + " من زمن " + ltr("Meiosis") + ") والأغنى بالأحداث:</strong><br>" +
                "<strong>(أ) الأحداث العامة:</strong> تتكثف الكروموسومات تدريجياً، تختفي النوية، يتفتت الغلاف النووي، تتحرك الـ " + ltr("Centrosomes") + "، ويتشكل المغزل وترتبط أنيبيباته بالكينيتوكور لكل كروموسوم.<br>" +
                "<strong>(ب) التشابك / الاقتران (" + ltr("Synapsis") + "):</strong> يقترن كل كروموسوم متضاعف مع نظيره المتماثل جيناً مقابل جين على طولهما لتشكيل بنية من أربعة كروماتيدات تُسمّى <strong>الرباعية (" + ltr("Tetrad / Bivalent") + ")</strong>.<br>" +
                "<strong>(ج) المعقّد السينابتونيمي (" + ltr("Synaptonemal complex — Figure 13.9") + "):</strong> بنية بروتينية تشبه السحّاب (" + ltr("Zipper-like protein structure") + ") تمسك المتماثلين معاً بإحكام في بدايات " + ltr("Prophase I") + ". تقطع بروتينات محددة جزيئات الـ " + ltr("DNA") + " للكروماتيدات غير الشقيقة في نقاط متقابلة بدقة، وتُغلق الكسور بوصل كل طرف بالقطعة المقابلة من الكروماتيد غير الشقيق.",
              "<strong>(د) العبور الوراثي (" + ltr("Crossing over") + ") والتصالبات (" + ltr("Chiasmata") + "):</strong> التبادل الفيزيائي للمادة الوراثية بين <strong>الكروماتيدات غير الشقيقة (" + ltr("Nonsister chromatids") + ")</strong> ينتج <strong>كروماتيدات معادة التركيب (" + ltr("Recombinant chromatids") + ")</strong> وتوليفات أليلية جديدة (معدّل الحدوث عند الإنسان: <strong>" +
                ltr("1 to 3 crossovers per chromosome") +
                "</strong>، ويجب حدوث عبور واحد على الأقل لكي يبقى الزوج المتماثل متماسكاً!). المناطق المرئية على شكل حرف " +
                ltr("X") +
                " حيث وقع التبادل تُسمّى <strong>" +
                ltr("Chiasmata") +
                " (مفردها " +
                ltr("Chiasma") +
                ")</strong>.",
              "<strong>ما الذي يُبقي المتماثلين معاً بعد تفكك السحّاب؟</strong> في منتصف/أواخر " +
                ltr("Prophase I") +
                " يتفكك المعقد السينابتونيمي (" +
                ltr("End of synapsis") +
                ") وتبتعد المتماثلات قليلاً، لكنها <strong>تبقى متصلة في مواقع الـ " +
                ltr("Chiasmata") +
                " بفضل التحام الكروماتيدات الشقيقة على طول الأذرع بواسطة بروتينات " +
                ltr("Cohesins") +
                " (" +
                ltr("Sister chromatid cohesion along chromosome arms") +
                ")</strong> حتى يتم تقطيعها في " +
                ltr("Anaphase I") +
                "!"
            ],
            ploidyHtml:
              "• معادلة الرباعيات الذهبية: <strong>" +
              ltr("Number of Tetrads = Number of Homologous Pairs = n = (2n) / 2") +
              "</strong><br>" +
              "• تطبيقات رقمية مباشرة:<br>" +
              "&nbsp;&nbsp;- الإنسان (" +
              ltr("2n = 46") +
              "): عدد الرباعيات في " +
              ltr("Prophase I / Metaphase I") +
              " = <strong>" +
              ltr("23 tetrads") +
              "</strong> (إجمالي الكروماتيدات = " +
              ltr("92 chromatids") +
              ").<br>" +
              "&nbsp;&nbsp;- خلية " +
              ltr("2n = 16") +
              ": في " +
              ltr("Prophase I") +
              " يوجد <strong>" +
              ltr("8 tetrads") +
              "</strong> و<strong>" +
              ltr("32 total chromatids") +
              "</strong>.<br>" +
              "&nbsp;&nbsp;- خلية " +
              ltr("2n = 6") +
              ": يوجد <strong>" +
              ltr("3 tetrads") +
              "</strong> و<strong>" +
              ltr("12 chromatids") +
              "</strong> | معدّل العبور البشري = <strong>" +
              ltr("1–3 crossovers / chromosome") +
              "</strong>.",
            examDnaHtml:
              "• <strong>فخ من يتبادل مع من؟</strong> الـ " +
              ltr("Crossing over") +
              " يحدث حصراً بين <strong>" +
              ltr("Nonsister chromatids of homologous chromosomes") +
              "</strong> (لو وضع في الخيارات " +
              ltr("Sister chromatids") +
              " فهو فخ مرفوض لأن الشقيقة متطابقة فلا ينتج تنوعاً!).<br>" +
              "• <strong>فخ الفرق بين المصطلحات الثلاثة:</strong><br>" +
              "&nbsp;&nbsp;1) العملية = <strong>" + ltr("Synapsis / Crossing over") + "</strong> |<br>" +
              "&nbsp;&nbsp;2) البنية السحّابية البروتينية = <strong>" + ltr("Synaptonemal complex") + "</strong> |<br>" +
              "&nbsp;&nbsp;3) المنطقة على شكل X = <strong>" + ltr("Chiasmata (singular: Chiasma)") + "</strong>!<br>" +
              "• <strong>سؤال التفصيل العميق (" + ltr("ch13_74") + "):</strong> ماذا يُبقي المتماثلين متصلين بعد تفكك الـ " + ltr("Synaptonemal complex") + "؟ الجواب: <strong>" + ltr("Sister chromatid cohesion (cohesins) along the arms + chiasmata") + "</strong>.",
            figures: [
              {
                imagePath: "images/study_ch13_fig13_7.png",
                figureRef: "Figure 13.7 (Meiosis I & II Ploidy Overview)",
                captionAr: "الشكل " + ltr("13.7") + ": الخريطة الشاملة لاختزال المجموعة الكروموسومية من " + ltr("2n") + " متضاعفة إلى " + ltr("n") + " متضاعفة (" + ltr("Meiosis I") + ") ثم إلى " + ltr("n") + " غير متضاعفة (" + ltr("Meiosis II") + ").",
                breakdownPointers: [
                  ltr("Interphase") + ": كروموسوم أبوي أزرق + كروموسوم أموي أحمر يتضاعفان ليصبح كل منهما مكوّناً من كروماتيدين شقيقين (" + ltr("Diploid 2n duplicated chromosomes") + ").",
                  ltr("Meiosis I (Step 1)") + ": تنفصل الكروموسومات المتماثلة فقط -> خليتان <strong>أحاديتان (" + ltr("Haploid cells with duplicated chromosomes") + ")</strong>.",
                  ltr("Meiosis II (Step 2)") + ": تنفصل الكروماتيدات الشقيقة دون أي تضاعف إضافي -> <strong>4 خلايا أحادية بكروموسومات غير متضاعفة</strong>."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> متى يختزل العدد من " +
                  ltr("2n -> n") +
                  "؟ في <strong>" +
                  ltr("Meiosis I") +
                  "</strong> فوراً! ولكن في نهاية " +
                  ltr("Meiosis I") +
                  " ما زال كل كروموسوم على شكل حرف " +
                  ltr("X") +
                  " (أي " +
                  ltr("2 sister chromatids") +
                  ")."
              },
              {
                imagePath: "images/ch13_prophase1.png",
                figureRef: "Figure 13.9a & 13.9b (Prophase I Molecular Close-Up — Pointers A–D)",
                captionAr: "الشكل " + ltr("13.9") + ": المراحل الجزيئية الأربع (" + ltr("1–4") + ") داخل " + ltr("Prophase I") + ": السحّاب البروتيني، الكسور، الكوهيسين، العبور، والكيازماتا.",
                breakdownPointers: [
                  ltr("Step 1 (Pointer A: Cohesins & DNA breaks)") + ": كروماتيدان أبويان (أزرق) وكروماتيدان أمويان (أحمر) مربوط كل زوج منهما بالـ " + ltr("Cohesins") + "، مع حدوث كسور متقابلة بالـ " + ltr("DNA breaks") + ".",
                  ltr("Step 2 (Pointer B: Synaptonemal complex forming)") + ": تشكّل المعقّد البروتيني الشبيه بالسحّاب الأخضر الذي يربط الكروموسومين المتماثلين معاً (" + ltr("Synapsis") + ").",
                  ltr("Step 3 (Pointer C: Crossovers)") + ": التحام الأذرع وتبادل القطع بين الكروماتيد الأزرق والأحمر (الدائرة المكبّرة توضح ارتباط خيط أزرق مع خيط أحمر!).",
                  ltr("Step 4 (Pointer D: Chiasmata)") + ": تفكّك المعقّد السينابتونيمي وبقاء نقاط التقاطع " + ltr("Chiasmata") + " متماسكة بفضل الكوهيسين."
                ],
                trapsAndHack:
                  "<strong>فخ JUST:</strong> لا تخلط بين الـ " +
                  ltr("Cohesins") +
                  " (الأقواس البنفسجية الصغيرة التي تربط الكروماتيدين الشقيقين <strong>من نفس اللون</strong>) وبين الـ " +
                  ltr("Synaptonemal complex") +
                  " (الأسنان الخضراء بالوسط التي تربط <strong>الأزرق بالأحمر</strong>)."
              }
            ],
            questionIds: [
              "ch13_23",
              "ch13_24",
              "ch13_27",
              "ch13_28",
              "ch13_29",
              "ch13_30",
              "ch13_31",
              "ch13_32",
              "ch13_56",
              "ch13_72",
              "ch13_73",
              "ch13_74"
            ]
          },
          {
            id: "sub_13_3_b",
            titleEn: "13.3B — Metaphase I through Telophase I, Complete Meiosis II & Full Ploidy/Chromatid Tracker",
            titleAr: "من " + ltr("Metaphase I") + " إلى " + ltr("Telophase II") + " بالتفصيل مع التتبع الكامل للأرقام في " + ltr("Meiosis I & II"),
            intuitionKicker: "الطبقة 1 — القصة والمنطق من الصفر (Intuition):",
            intuitionHtml:
              "السر الهندسي المذهل في الانقسام المنصّف هو <strong>«مقصّ على مرحلتين»</strong>! كل كروموسوم متضاعف ممسوك بغراء في الأذرع وغراء في الخصر (" +
              ltr("Centromere") +
              "). في الجولة الأولى (" +
              ltr("Anaphase I") +
              ") يقص المقصّ <strong>غراء الأذرع فقط</strong> ويترك غراء الخصر محمياً، فتتسابق الحروف " +
              ltr("X") +
              " الكاملة يميناً ويساراً بينما التوأم الشقيق ما زال يمسك بيد توأمه! وفي الجولة الثانية (بدون أي إعادة تصوير " +
              ltr("DNA") +
              "!) تصطف الحروف " +
              ltr("X") +
              " في صف مفرد داخل خليتين بنصف العدد (" +
              ltr("Metaphase II, 1n") +
              ")، وعندها يقص المقصّ الثاني <strong>غراء الخصر (" +
              ltr("Centromere cohesins") +
              ")</strong> في " +
              ltr("Anaphase II") +
              " لتنطلق الأذرع المفردة في أربع خلايا مختلفة تماماً.",
            bulletsKicker: "الطبقة 2 — التفصيل الجامعي الكامل (Campbell 12th Ed / JUST 2027 Slides):",
            bulletsHtml: [
              "<strong>الطور الاستوائي الأول (" + ltr("Metaphase I — الخلية ما زالت 2n!") + "):</strong> تصطف <strong>أزواج الكروموسومات المتماثلة (" +
                ltr("Tetrads / Homologous pairs") +
                ")</strong> جنباً إلى جنب عند الـ " +
                ltr("Metaphase plate") +
                " بحيث يواجه أحد المتماثلين قطباً والآخر القطب المقابل. <strong>التصاق خيوط المغزل:</strong> يرتبط كلا الكروماتيدين الشقيقين للكروموسوم الواحد بـ " +
                ltr("Kinetochore microtubules") +
                " قادمة من <strong>قطب واحد فقط</strong>، بينما يرتبط نظيره المتماثل بأنيبيبات القطب المقابل! تصطف كل رباعية بعشوائية مستقلة عن غيرها (أساس " +
                ltr("Independent assortment") +
                ").",
              "<strong>الطور الانفصالي الأول (" + ltr("Anaphase I") + "):</strong> تتحلل بروتينات <strong>" +
                ltr("Cohesins along chromosome arms") +
                "</strong> مما يسمح لـ <strong>الكروموسومات المتماثلة بالانفصال (" +
                ltr("Homologous chromosomes separate") +
                ")</strong> والتحرك نحو قطبين متقابلين، بينما <strong>تبقى الكروماتيدات الشقيقة ملتصقة عند السنترو مير</strong> وتتحرك كوحدة واحدة (" +
                ltr("X-shaped") +
                ") نحو القطب نفسه! (هذا الحدث هو الأساس الفيزيائي لقانون مندل الأول: الانعزال " +
                ltr("Law of Segregation") +
                ").",
              "<strong>الطور النهائي الأول والانقسام السيتوبلازمي (" + ltr("Telophase I & Cytokinesis") + "):</strong> يصل إلى كل نصف خلية مجموعة <strong>أحادية (" +
                ltr("Haploid n") +
                ")</strong> من الكروموسومات المتضاعفة، أي أن <strong>كل كروموسوم ما يزال مكوّناً من كروماتيدين شقيقين</strong>! يحدث الانقسام السيتوبلازمي غالباً بالتزامن (" +
                ltr("Cleavage furrow") +
                " في الحيوان و" +
                ltr("Cell plate") +
                " في النبات) منتجاً خليتين " +
                ltr("1n") +
                ". قد يختفي تكثف الكروموسومات ويتجدد الغلاف النووي مؤقتاً في بعض الأنواع، لكن <strong>لا يحدث أي تضاعف للـ " +
                ltr("DNA / Chromosomes") +
                " أبداً بين " +
                ltr("Meiosis I") +
                " و" +
                ltr("Meiosis II") +
                "</strong>!",
              "<strong>" + ltr("Prophase II") + " و" + ltr("Metaphase II (1n)") + ":</strong> في " +
                ltr("Prophase II") +
                " يتكوّن المغزل في كل من الخليتين الأحاديتين وتتحرك الكروموسومات (بكروماتيدين لكل منها) نحو الصفيحة الاستوائية. في <strong>" +
                ltr("Metaphase II") +
                "</strong> تصطف الكروموسومات <strong>منفردة في صف واحد</strong> داخل خلية <strong>أحادية (" +
                ltr("1n") +
                ")</strong>، وترتبط كينيتوكورات الكروماتيدين الشقيقين بأنيبيبات قادمة من <strong>قطبين متقابلين</strong>. <strong>حقيقة جوهرية:</strong> بسبب الـ " +
                ltr("Crossing over") +
                " في " +
                ltr("Meiosis I") +
                "، <strong>لم يعد الكروماتيدان الشقيقان متطابقين وراثياً</strong> في " +
                ltr("Metaphase II") +
                "!",
              "<strong>" + ltr("Anaphase II") + " و" + ltr("Telophase II & Cytokinesis") + ":</strong> في " +
                ltr("Anaphase II") +
                " تتحلل بروتينات <strong>" +
                ltr("Cohesins at the centromeres") +
                "</strong> فتتفكك الـ " +
                ltr("Sister chromatids") +
                " وتتحرك ككروموسومات بنوية مستقلة (" +
                ltr("V-shaped") +
                ") نحو القطبين المتقابلين. في <strong>" +
                ltr("Telophase II & Cytokinesis") +
                "</strong> تتشكّل الأنوية الأربعة، وتفك الكروموسومات تكثفها، وينقسم السيتوبلازم لينتج في النهاية <strong>" +
                ltr("4") +
                " خلايا بنوية أحادية (" +
                ltr("n") +
                ") بكروموسومات غير متضاعفة (" +
                ltr("Unreplicated / 1 chromatid") +
                ") ومختلفة وراثياً</strong> عن بعضها البعض وعن الخلية الأم."
            ],
            ploidyHtml:
              "• <strong>مثال تتبع الوزن الكمي (سؤال " + ltr("ch13_39") + " — " + ltr("2n = 4, 4 ng in G1") + "):</strong><br>" +
              "&nbsp;&nbsp;1) " + ltr("G1") + ": " + ltr("4 chr, 4 DNA, 4 ng") + " -> بعد " + ltr("S / G2 / Metaphase I / Anaphase I") + " (خلية كاملة): <strong>" + ltr("4 chr, 8 DNA, 8 ng") + "</strong>.<br>" +
              "&nbsp;&nbsp;2) نهاية " + ltr("Meiosis I / Metaphase II") + " (كل خلية): <strong>" + ltr("2 chr, 4 DNA, 4 ng") + "</strong> (" + ltr("n = 2") + " بكروماتيدين لكل كروموسوم).<br>" +
              "&nbsp;&nbsp;3) " + ltr("Anaphase II") + " (خلية واحدة قبل الانفصال السيتوبلازمي): <strong>" + ltr("4 chr, 4 DNA, 4 ng") + "</strong>.<br>" +
              "&nbsp;&nbsp;4) نهاية " + ltr("Meiosis II") + " (كل من الخلايا الأربع): <strong>" + ltr("2 chr, 2 DNA, 2 ng") + "</strong>.<br>" +
              "• <strong>مثال الإنسان (" + ltr("2n = 46") + " — سؤال " + ltr("ch13_40") + "):</strong> في نهاية " + ltr("Meiosis I") + " تحتوي كل خلية بنوية <strong>" + ltr("23 chromosomes and 46 chromatids") + "</strong> (ولو توقفت الخلية ولم تكمل " + ltr("Meiosis II") + " تبقى خليتين " + ltr("n") + " بكروموسومات متضاعفة من كروماتيدين!).",
            examDnaHtml:
              "• <strong>بصمة التمييز القاطعة في " + ltr("Figure 13.8") + " (" + ltr("ch13_75 – ch13_82") + "):</strong><br>" +
              "&nbsp;&nbsp;1) <strong>صفّان متقابلان (أزواج من حرف X) في المنتصف = " + ltr("Metaphase I (2n)") + "</strong> | <strong>صفّ واحد مفرد بنصف عدد الكروموسومات (حروف X منفردة) = " + ltr("Metaphase II (1n)") + "</strong>!<br>" +
              "&nbsp;&nbsp;2) <strong>انفصال حروف X كاملة (ملونة بأذرع متبادلة، كروماتيدان معاً) = " + ltr("Anaphase I") + "</strong> | <strong>انفصال أذرع مفردة على شكل حرف V = " + ltr("Anaphase II") + "</strong>!<br>" +
              "&nbsp;&nbsp;3) <strong>السؤال المشترك الكلاسيكي (" + ltr("ch13_79") + "):</strong> " + ltr("Panel A") + " حروف X تبتعد عن بعضها و" + ltr("Panel B") + " أزواج متلاصقة مع تفتت غلاف نووي -> الجواب: <strong>" + ltr("A: Anaphase I; B: Prophase I") + "</strong>!<br>" +
              "• <strong>فخ الكوهيسين:</strong> يُقطع في الأذرع في <strong>" + ltr("Anaphase I") + "</strong>، وفي السنترو مير في <strong>" + ltr("Anaphase II") + "</strong>.",
            figures: [
              {
                imagePath: "images/ch13_meiosis_stages.png",
                figureRef: "Figure 13.8a & 13.8b (All 8 Stages of Meiosis I & II — JUST Panels A–H)",
                captionAr: "الشكل " + ltr("13.8") + ": المراحل الثماني الكاملة للانقسام المنصّف (" + ltr("2n = 6") + ") — دليل الحل الفوري لأكثر أسئلة الصور تكراراً في " + ltr("JUST") + ".",
                breakdownPointers: [
                  ltr("Panel A — Prophase I (2n = 6)") + ": غلاف نووي متفتت + " + ltr("3 pairs (tetrads)") + " مقترنة مع ظهور علامات الـ " + ltr("Chiasmata") + " وتبادل ألوان أزرق/أحمر.",
                  ltr("Panel B — Metaphase I (2n)") + ": الأزواج المتماثلة مصطفة في صفّين مزدوجين عند الـ " + ltr("Metaphase plate") + "؛ لاحظ أن كل قطب متصل بكروموسوم واحد من كل زوج.",
                  ltr("Panel C — Anaphase I") + ": انفصال الكروموسومات المتماثلة (" + ltr("X-shaped") + " كاملة بأذرع هجينة!) نحو القطبين بينما تبقى " + ltr("Sister chromatids") + " متصلة.",
                  ltr("Panel D — Telophase I & Cytokinesis") + ": خليتان " + ltr("n = 3") + " عبر " + ltr("Cleavage furrow") + "، كل كروموسوم ما زال مكوناً من كروماتيدين!",
                  ltr("Panels E–H — Meiosis II (Prophase II, Metaphase II [1n], Anaphase II, Telophase II)") + ": لا تضاعف للـ " + ltr("DNA") + "؛ في " + ltr("Metaphase II") + " تصطف الـ " + ltr("3") + " كروموسومات منفردة في خلية " + ltr("1n") + "؛ في " + ltr("Anaphase II") + " تنفصل الـ " + ltr("Sister chromatids") + " كأشكال " + ltr("V") + "؛ وفي " + ltr("Telophase II") + " تتشكّل " + ltr("4") + " خلايا " + ltr("n = 3") + " غير متطابقة."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية (أهم قاعدة للصور في شابتر 13):</strong> اسأل نفسك سؤالين بالترتيب: (1) هل الكروموسومات مزدوجة " +
                  ltr("X") +
                  " أم مفردة " +
                  ltr("V") +
                  "؟ (2) هل توجد في أزواج (" +
                  ltr("2n") +
                  ") أم منفردة (" +
                  ltr("1n") +
                  ")؟ أزواج عند خط الوسط = " +
                  ltr("Metaphase I (2n)") +
                  " | مفردة على خط الوسط = " +
                  ltr("Metaphase II (1n)") +
                  " | حرف " +
                  ltr("X") +
                  " يتحرك = " +
                  ltr("Anaphase I") +
                  " | حرف " +
                  ltr("V") +
                  " يتحرك = " +
                  ltr("Anaphase II") +
                  "."
              }
            ],
            questionIds: [
              "ch13_25",
              "ch13_26",
              "ch13_33",
              "ch13_34",
              "ch13_35",
              "ch13_36",
              "ch13_37",
              "ch13_38",
              "ch13_39",
              "ch13_40",
              "ch13_55",
              "ch13_57",
              "ch13_58",
              "ch13_61",
              "ch13_75",
              "ch13_76",
              "ch13_77",
              "ch13_78",
              "ch13_79",
              "ch13_80",
              "ch13_81",
              "ch13_82"
            ]
          },
          {
            id: "sub_13_3_c",
            titleEn: "13.3C — Complete Mitosis vs. Meiosis Comparison & The 3 Unique Events of Meiosis I",
            titleAr: "المقارنة الشاملة بين الانقسام المتساوي والمنصّف (" + ltr("Mitosis vs. Meiosis") + ") والأحداث الثلاثة الحصرية بالمنصّف الأول",
            intuitionKicker: "الطبقة 1 — القصة والمنطق من الصفر (Intuition):",
            intuitionHtml:
              "<strong>" +
              ltr("Mitosis") +
              "</strong> هي ماكينة تصوير مكتبية فائقة الدقة: تأخذ ملفاً ثنائياً (" +
              ltr("2n = 6") +
              ") وتطبعه مرة واحدة لتعطيك نسختين متطابقتين (" +
              ltr("2n = 6") +
              ") لبناء الجسم وإصلاح الجروح. أما <strong>" +
              ltr("Meiosis") +
              "</strong> فهي مطبعة بطاقات وراثية مبتكرة: تنسخ مرة واحدة ثم تقسم مرتين لتنتج 4 حزم بنصف العدد (" +
              ltr("n = 3") +
              ") كل منها مختلف! ولاحظ أن <strong>كل الأسرار الحصرية التي تميز المنصف عن المتساوي تقع في الجولة الأولى (" +
              ltr("Meiosis I") +
              ") فقط</strong>، لأن الجولة الثانية ما هي إلا نسخة شبيهة بالمتساوي داخل خلية أحادية.",
            bulletsKicker: "الطبقة 2 — التفصيل الجامعي الكامل (Campbell 12th Ed / JUST 2027 Slides):",
            bulletsHtml: [
              "<strong>وجه التشابه الأساسي (سؤال امتحان خادع!):</strong> كلا الانقسامين — " +
                ltr("Mitosis") +
                " و" +
                ltr("Meiosis") +
                " — تسبقهما <strong>جولة واحدة فقط من تضاعف الـ " +
                ltr("DNA") +
                " خلال الطور البيني (" +
                ltr("Interphase S-phase") +
                ")</strong>!",
              "<strong>المقارنة الكاملة بين " + ltr("Mitosis") + " و" + ltr("Meiosis") + " (" + ltr("Figure 13.10a & 13.10b") + "):</strong><br>" +
                "• <strong>عدد الانقسامات:</strong> واحد في " + ltr("Mitosis") + " (تمهيدي، استوائي، انفصالي، نهائي) مقابل <strong>اثنين</strong> في " + ltr("Meiosis") + " (" + ltr("I & II") + ").<br>" +
                "• <strong>التشابك والعبور (" + ltr("Synapsis & Crossing over") + "):</strong> لا يحدثان أبداً في " + ltr("Mitosis") + " مقابل حدوثهما في <strong>" + ltr("Prophase I") + "</strong> بالمنصف.<br>" +
                "• <strong>الاصطفاف الاستوائي:</strong> في " + ltr("Metaphase") + " المتساوي تصطف الكروموسومات المتضاعفة <strong>منفردة</strong> على خط واحد (" + ltr("6 individual chromosomes") + " لخلية " + ltr("2n = 6") + ")؛ في " + ltr("Metaphase I") + " تصطف <strong>أزواج المتماثلة/الرباعيات</strong> (" + ltr("3 homologous pairs") + ")؛ وفي " + ltr("Metaphase II") + " تصطف كروموسومات منفردة (" + ltr("3") + ") في خلية " + ltr("1n") + " غير متطابقة الشقيقة!<br>" +
                "• <strong>الانفصال وتقطيع الكوهيسين:</strong> في " + ltr("Mitosis") + " يُقطع الـ " + ltr("Cohesin") + " في نهاية الطور الاستوائي فتنفصل الكروماتيدات الشقيقة؛ في " + ltr("Meiosis") + " يُقطع كوهيسين <strong>الأذرع في " + ltr("Anaphase I") + "</strong> (فصل المتماثلة) وكوهيسين <strong>السنترو ميرات في " + ltr("Anaphase II") + "</strong> (فصل الشقيقة).<br>" +
                "• <strong>الناتج النهائي:</strong> المتساوي = <strong>خليتان " + ltr("2n") + " متطابقتان وراثياً</strong> مع الأم؛ المنصّف = <strong>" + ltr("4") + " خلايا " + ltr("n") + " متباينة وراثياً</strong>.<br>" +
                "• <strong>الدور البيولوجي:</strong> المتساوي يسمح للحيوان والفطر والنبات بالنمو والإصلاح (ويصنع الجاميتات في المشيجي النباتي!)؛ المنصّف يصنع <strong>" + ltr("Gametes") + " في الحيوانات</strong>، بينما يصنع <strong>" + ltr("Spores / haploid cells") + " في النباتات والفطريات</strong>.",
              "<strong>الأحداث الثلاثة الحصرية بالانقسام المنصّف (تحدث جميعها في " + ltr("Meiosis I") + " ولا تقع أبداً في " + ltr("Mitosis") + "):</strong><br>" +
                "1) <strong>" + ltr("Synapsis and crossing over in Prophase I") + ":</strong> اقتران المتماثلة فيزيائياً وتبادل القطع الجينية.<br>" +
                "2) <strong>" + ltr("Homologous pairs (tetrads) at the Metaphase I plate") + ":</strong> اصطفاف المتماثلة كأزواج وليس فرادى.<br>" +
                "3) <strong>" + ltr("Separation of homologous chromosomes during Anaphase I") + ":</strong> انفصال المتماثلة مع بقاء الشقيقة ملتصقة عند السنترو مير."
            ],
            ploidyHtml:
              "• خلية أم " +
              ltr("2n = 6") +
              " (" +
              ltr("Figure 13.10a") +
              "):<br>" +
              "&nbsp;&nbsp;- في " +
              ltr("Mitosis") +
              ": في " +
              ltr("Metaphase") +
              " يوجد <strong>" +
              ltr("6 individual chromosomes") +
              "</strong> على الصف -> الناتج <strong>خليتان في كل منهما " +
              ltr("6 chromosomes (2n)") +
              "</strong>.<br>" +
              "&nbsp;&nbsp;- في " +
              ltr("Meiosis") +
              ": في " +
              ltr("Metaphase I") +
              " يوجد <strong>" +
              ltr("3 pairs of homologs") +
              "</strong> -> بعد " +
              ltr("Meiosis I") +
              " خليتان (" +
              ltr("n = 3") +
              " متضاعفة) -> بعد " +
              ltr("Meiosis II") +
              " الناتج <strong>" +
              ltr("4 cells with 3 chromosomes each (n = 3)") +
              "</strong>.",
            examDnaHtml:
              "• <strong>فخ المقارنة بين " + ltr("Metaphase of Mitosis") + " و" + ltr("Metaphase II") + " (" + ltr("ch13_42") + "):</strong> في كليهما تصطف كروموسومات منفردة على خط الوسط، ولكن الفرق القاطع أن خلية " + ltr("Metaphase II") + " هي <strong>أحادية (" + ltr("1n") + ")</strong>، وكروماتيداها الشقيقان <strong>غير متطابقين وراثياً</strong> بسبب العبور!<br>" +
              "• <strong>فخ الوظيفة حسب المملكة (" + ltr("ch13_64") + "):</strong> ينتج " + ltr("Meiosis") + " في الحيوان جاميتات، أما في النبات فينتج <strong>أبواغاً (" + ltr("Spores") + ")</strong>.<br>" +
              "• <strong>اختصار &lt;15 ثانية:</strong> سُئلت «ما الأحداث الفريدة في المنصّف؟» -> ابحث عن الخيارات الثلاثة التابعة لـ <strong>" + ltr("Meiosis I") + "</strong> فقط (" + ltr("Synapsis/Crossing over, Pairs at plate, Homolog separation") + ").",
            figures: [
              {
                imagePath: "images/ch13_mitosis_vs_meiosis.png",
                figureRef: "Figure 13.10a & 13.10b (Mitosis vs. Meiosis Comparison + Official Table)",
                captionAr: "الشكل " + ltr("13.10") + ": المقارنة التوضيحية بين الانقسام المتساوي (اليسار، برتقالي) والانقسام المنصّف (اليمين، أزرق) لخلية أم " + ltr("2n = 6") + " مع جدول المقارنة الرسمي.",
                breakdownPointers: [
                  ltr("Left side (MITOSIS)") + ": في " + ltr("Metaphase") + " تصطف الـ " + ltr("6") + " كروموسومات منفردة (" + ltr("Individual chromosomes line up") + ")، وتنفصل " + ltr("Sister chromatids") + " لتُنتج خليتين " + ltr("2n = 6") + ".",
                  ltr("Right side (MEIOSIS I & II)") + ": في " + ltr("Prophase I") + " يظهر " + ltr("Chiasma") + "؛ في " + ltr("Metaphase I") + " تصطف 3 أزواج (" + ltr("Pairs of homologs") + ")؛ ينفصل " + ltr("Homologs") + " أولاً ثم " + ltr("Sister chromatids") + " لإنتاج " + ltr("4") + " خلايا " + ltr("n = 3") + ".",
                  ltr("Bottom SUMMARY Table") + ": يثبت رسمياً أن " + ltr("DNA replication") + " يحدث في الطور البيني قبل البداية فقط في كليهما، وأن " + ltr("Mitosis") + " يقع في الخلايا الـ " + ltr("2n") + " والـ " + ltr("1n") + " معاً بينما " + ltr("Meiosis") + " في الـ " + ltr("2n") + " فقط."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> راقب خلية " +
                  ltr("2n = 6") +
                  " عند خط الوسط: رأيت <strong>6 كروموسومات منفردة</strong> = " +
                  ltr("Mitosis") +
                  " | رأيت <strong>3 أزواج مزدوجة</strong> = " +
                  ltr("Meiosis I") +
                  " | رأيت <strong>3 كروموسومات منفردة</strong> = " +
                  ltr("Meiosis II") +
                  "."
              }
            ],
            questionIds: ["ch13_41", "ch13_42", "ch13_60", "ch13_64", "ch13_83", "ch13_84", "ch13_85"]
          }
        ]
      },
      {
        id: "concept_13_4",
        conceptNumber: "13.4",
        titleEn: "Genetic Variation Produced in Sexual Life Cycles Contributes to Evolution",
        titleAr: "المفهوم " + ltr("13.4") + ": التباين الوراثي الناتج في دورات الحياة الجنسية يُسهم في التطور",
        subsections: [
          {
            id: "sub_13_4_a",
            titleEn: "13.4A — Three Mechanisms of Genetic Variation, Recombinant Chromosomes & Evolutionary Significance",
            titleAr: "الآليات الثلاث للتنوع الوراثي، الكروموسومات معادة التركيب، والأهمية التطورية للانتخاب الطبيعي",
            intuitionKicker: "الطبقة 1 — القصة والمنطق من الصفر (Intuition):",
            intuitionHtml:
              "لماذا يختلف الشقيقان من الأب والأم نفسيهما تماماً في الشكل والصفات (ما لم يكونا توأماً متطابقاً)؟ لأن التكاثر الجنسي يخلط أوراق اللعب الوراثية <strong>ثلاث مرات متتالية</strong>:<br>" +
              "1) <strong>الرمي العشوائي في " + ltr("Metaphase I") + " (" + ltr("Independent assortment") + "):</strong> لكل زوج كروموسومات احتمالان (أزرق يسار/أحمر يمين أو العكس)، أي كأنك ترمي " + ltr("23") + " قطعة نقد فتخرج " + ltr("8.4 million") + " تشكيلة جاميت!<br>" +
              "2) <strong>قص ولصق الكروت في " + ltr("Prophase I") + " (" + ltr("Crossing over") + "):</strong> تخلط قطعة من كارت الأب مع قطعة من كارت الأم داخل الكروموسوم الواحد (" + ltr("Recombinant chromosomes") + ")!<br>" +
              "3) <strong>السحب العشوائي عند الإخصاب (" + ltr("Random fertilization") + "):</strong> حيوان منوي واحد عشوائي (" + ltr("1") + " من " + ltr("8.4M") + ") يلتقي ببويضة واحدة عشوائية (" + ltr("1") + " من " + ltr("8.4M") + ") لينتج زيجوتاً واحداً من أصل <strong>" + ltr("70 trillion") + " احتمال</strong> (قبل حتى احتساب العبور الوراثي)!",
            bulletsKicker: "الطبقة 2 — التفصيل الجامعي الكامل (Campbell 12th Ed / JUST 2027 Slides):",
            bulletsHtml: [
              "<strong>المصدر الأصلي النهائي لكل تنوع وراثي (" + ltr("Mutations") + "):</strong> <strong>الطفرات (" +
                ltr("Mutations") +
                ")</strong> — وهي تغيّرات في تسلسل الـ " +
                ltr("DNA") +
                " للكائن الحي — هي <strong>المصدر الأصلي الأولي (" +
                ltr("Original source") +
                ")</strong> للتنوع الوراثي لأنها تُنشئ نسخاً مختلفة من الجينات تُسمّى <strong>الأليلات (" +
                ltr("Alleles") +
                ")</strong>. ثم يقوم التكاثر الجنسي بإعادة خلط (" +
                ltr("Reshuffling") +
                ") هذه الأليلات الموجودة لإنتاج توليفات جديدة في كل جيل.",
              "<strong>الآليات الثلاث التي تصنع التنوع الوراثي بين الأبناء في التكاثر الجنسي:</strong><br>" +
                "<strong>(1) التوزيع المستقل للكروموسومات (" + ltr("Independent assortment of chromosomes — Figure 13.11") + "):</strong> يحدث في <strong>" +
                ltr("Metaphase I") +
                "</strong> عندما تصطف أزواج الكروموسومات المتماثلة عشوائياً على الصفيحة الاستوائية؛ يوزّع كل زوج كروموسومه الأبوي والأموي إلى الخلايا البنوية <strong>باستقلال تام</strong> عن بقية الأزواج. عدد التوليفات الممكنة في الجاميتات بهذه الآلية وحدها = <strong>" +
                ltr("2^n") +
                "</strong> حيث " +
                ltr("n") +
                " هو العدد الأحادي للكروموسومات.<br>" +
                "<strong>(2) العبور الوراثي (" + ltr("Crossing over — Figure 13.12") + "):</strong> يحدث في <strong>" +
                ltr("Prophase I") +
                "</strong> وينتج <strong>كروموسومات معادة التركيب (" +
                ltr("Recombinant chromosomes") +
                ")</strong> تجمع في الكروموسوم الواحد " +
                ltr("DNA") +
                " موروثاً من كلا الوالدين (مقابل الكروماتيدات غير المعادة التركيب). في الإنسان يقع بالمتوسط <strong>" +
                ltr("1 to 3 crossover events per chromosome") +
                "</strong>.<br>" +
                "<strong>(3) الإخصاب العشوائي (" + ltr("Random fertilization") + "):</strong> يزيد التباين بصورة هائلة لأن أي حيوان منوي (من بين " +
                ltr("~8.4 million") +
                ") قد يخصب أي بويضة (من بين " +
                ltr("~8.4 million") +
                ")؛ وبإضافة أثر الـ " +
                ltr("Crossing over") +
                " تصبح الاحتمالات فلكية لا تُحصى، فيحمل كل زيجوت هوية وراثية فريدة.",
              "<strong>الأهمية التطورية للتباين الوراثي في الجماعات (Slide 46):</strong> يفسّر داروين التطور بـ<strong>الانتخاب الطبيعي (" +
                ltr("Natural selection") +
                ")</strong>: الأفراد أصحاب التوليفات الوراثية الأنسب للبيئة المحلية هم الأقدر على البقاء والتكاثر، فتتراكم الصفات المفضّلة عبر الأجيال. التكاثر الجنسي يزيد هذا التباين عند تغيّر البيئة. الحيوانات التي تتكاثر لاجنسياً فقط نادرة جداً في الطبيعة — ومن أمثلتها المجهرية المائية <strong>" +
                ltr("Bdelloid rotifers") +
                "</strong> التي تزيد تنوعها الوراثي عبر الطفرات وعبر <strong>دمج " +
                ltr("DNA") +
                " خارجي (" +
                ltr("Foreign DNA") +
                ") من البيئة</strong> (من روتيفرات أو أنواع أخرى) داخل جينومها!"
            ],
            ploidyHtml:
              "• صيغة التوزيع المستقل: <strong>" +
              ltr("Possible gamete combinations = 2^n") +
              "</strong><br>" +
              "&nbsp;&nbsp;- إذا كانت " +
              ltr("n = 2") +
              " (" +
              ltr("Figure 13.11") +
              "): " +
              ltr("2^2 = 4") +
              " توليفات جاميتية (" +
              ltr("Combinations 1–4") +
              ").<br>" +
              "&nbsp;&nbsp;- إذا كانت " +
              ltr("n = 3") +
              " (سؤال " +
              ltr("ch13_48") +
              "): <strong>" +
              ltr("2^3 = 8") +
              "</strong> توليفات.<br>" +
              "&nbsp;&nbsp;- في الإنسان (" +
              ltr("n = 23") +
              " — سؤال " +
              ltr("ch13_49") +
              "): <strong>" +
              ltr("2^23 ≈ 8.4 million") +
              "</strong> (> 8 ملايين) توليفة في الجاميت الواحد.<br>" +
              "• معادلة الإخصاب العشوائي في الإنسان (سؤال " +
              ltr("ch13_50") +
              "): " +
              ltr("2^23 × 2^23 ≈ 70 trillion (7 × 10^13)") +
              " توليفة زيجوت ثنائي ممكنة بدون حساب العبور الوراثي!",
            examDnaHtml:
              "• <strong>الفخ القاتل رقم 1 في الشابتر كله (" + ltr("ch13_43 vs ch13_44 vs ch13_45") + "):</strong><br>" +
              "&nbsp;&nbsp;1) سأل عن التنوع <strong>داخل الجاميتات أو بسبب الـ " + ltr("Meiosis") + " نفسه</strong>؟ -> اختَر <strong>اثنتين فقط: " + ltr("Crossing over + Independent assortment") + "</strong> (واحذف " + ltr("Random fertilization") + " لأنه يحدث <em>بعد</em> الجاميتات!).<br>" +
              "&nbsp;&nbsp;2) سأل عن التنوع <strong>بين الأبناء / في التكاثر الجنسي عامة</strong>؟ -> اختَر <strong>الثلاث معاً</strong> (" + ltr("Independent assortment + Crossing over + Random fertilization") + ").<br>" +
              "• <strong>فخ المصدر الأصلي (" + ltr("ch13_47") + "):</strong> «ما المصدر الأصلي الأولي للأليلات والتنوع الوراثي؟» -> الجواب: <strong>" + ltr("Mutations") + "</strong> (وليس الـ " + ltr("Meiosis") + ").<br>" +
              "• <strong>كلمة السر (&lt;15 ثانية):</strong> " +
              ltr("Single chromosome with mom+dad DNA = Recombinant chromosome") +
              " | " +
              ltr("1–3 crossovers per human chromosome") +
              " | " +
              ltr("Metaphase I orientation = Independent assortment") +
              ".",
            figures: [
              {
                imagePath: "images/study_ch13_fig13_11.png",
                figureRef: "Figure 13.11 (Independent Assortment of Chromosomes at Metaphase I)",
                captionAr: "الشكل " + ltr("13.11") + ": احتمالان متساويان لترتيب الأزواج المتماثلة عند " + ltr("Metaphase I") + " لخلية " + ltr("n = 2") + " ينتج عنهما " + ltr("4") + " توليفات جاميتية (" + ltr("2^2 = 4") + ").",
                breakdownPointers: [
                  ltr("Possibility 1 (left)") + ": الكروموسومان الأبويان الأزرقان في جهة واحدة والأمويان الأحمران في الجهة المقابلة -> " + ltr("Metaphase II") + " -> ينتج جاميتات أزرق-أزرق (" + ltr("Combination 1") + ") وأحمر-أحمر (" + ltr("Combination 2") + ").",
                  ltr("Possibility 2 (right)") + ": تبادل موضع الزوج السفلي (أزرق+أحمر في كل قطب) -> " + ltr("Metaphase II") + " -> ينتج جاميتات مختلطة (" + ltr("Combination 3 & Combination 4") + ")."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> سُئلت عن مرحلة حدوث التوزيع المستقل = <strong>" +
                  ltr("Metaphase I") +
                  "</strong>، وصيغته = <strong>" +
                  ltr("2^n") +
                  "</strong>!"
              },
              {
                imagePath: "images/study_ch13_fig13_12.png",
                figureRef: "Figure 13.12 (Crossing Over & Recombinant Chromosomes Across Meiosis)",
                captionAr: "الشكل " + ltr("13.12") + ": تتبع " + ltr("Crossing over") + " من " + ltr("Prophase I") + " إلى " + ltr("Daughter cells") + " وإنتاج الكروموسومات معادة التركيب (" + ltr("Recombinant chromosomes") + ").",
                breakdownPointers: [
                  ltr("Step 1 (Prophase I)") + ": اقتران الزوج المتماثل (" + ltr("Nonsister chromatids held together during synapsis") + ") وحدوث العبور.",
                  ltr("Step 2 & TEM (Metaphase I)") + ": ظهور الـ " + ltr("Chiasma") + " بوضوح في صورة المجهر الإلكتروني النافذ (" + ltr("TEM") + ") وبقاء الـ " + ltr("Centromere") + " رابطاً للشقيقين.",
                  ltr("Step 3 & Anaphase II -> Daughter cells") + ": من أصل 4 خلايا بنوية تنتج خلية واحدة أزرق خالص، واثنتان هجينتان تحملان <strong>" + ltr("Recombinant chromosomes") + "</strong> (مزيج أزرق + أحمر)، وواحدة أحمر خالص!"
                ],
                trapsAndHack:
                  "<strong>فخ الامتحان:</strong> عند حدوث عبور بين كروماتيدين فقط من أصل الأربعة في الرباعية، تكون النتيجة في الخلايا الأربع: <strong>" +
                  ltr("2 Non-recombinant") +
                  " + " +
                  ltr("2 Recombinant chromosomes") +
                  "</strong>!"
              },
              {
                imagePath: "images/study_ch13_fig13_recomb.png",
                figureRef: "Slide 44 Summary — Recombinant vs. Non-recombinant Chromatids",
                captionAr: "ملخص إعادة التركيب الوراثي (سلايد " + ltr("44") + "): الفرق المرئي الدقيق بين " + ltr("Recombinant chromatids") + " والـ " + ltr("Non-recombinant chromatids") + ".",
                breakdownPointers: [
                  ltr("Aligned -> Crossover") + ": تلامس ذراعي الكروماتيدين الداخليين غير الشقيقين (أزرق + أحمر) وتبادلهما للطرف السفلي.",
                  ltr("Recombinant chromatids (inner two)") + ": الكروماتيدان اللذان يحملان لونين معاً (أزرق بطرف أحمر، وأحمر بطرف أزرق).",
                  ltr("Non-recombinant chromatids (outer two)") + ": الكروماتيدان الخارجيان اللذان بقيا بلون أبوي خالص لم يشاركا في العبور."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;10 ثوانٍ:</strong> أي كروماتيد ملون بلونين (أزرق + أحمر) = <strong>" +
                  ltr("Recombinant") +
                  "</strong>؛ ذو اللون الواحد الخالص = <strong>" +
                  ltr("Non-recombinant / Parental") +
                  "</strong>!"
              }
            ],
            questionIds: [
              "ch13_43",
              "ch13_44",
              "ch13_45",
              "ch13_46",
              "ch13_47",
              "ch13_48",
              "ch13_49",
              "ch13_50",
              "ch13_51",
              "ch13_52",
              "ch13_63"
            ]
          }
        ]
      }
    ],

    goldenSummary: {
      titleEn: "Golden Cheat-Sheet Summary — Chapter 13 (1-Hour Pen & Paper Mastery)",
      titleAr: "الملخص الذهبي للشابتر " + ltr("13") + ": خريطة الكروموسومات والـ " + ltr("Ploidy") + "، الدورات الثلاث، وأخطر 8 فخاخ في " + ltr("JUST"),
      tableHeadersEn: [
        "Stage of Meiosis",
        "Ploidy",
        "Chromosomes (2n=4 / 2n=6)",
        "DNA Molecules (2n=4)",
        "DNA Mass (ng, G1=4)",
        "Key Mechanical & Exam Milestone"
      ],
      tableHeadersAr: [
        "Stage (المرحلة)",
        "Ploidy",
        "Chromosomes (2n=4 / 2n=6)",
        "DNA Molecules (2n=4)",
        "DNA Mass (ng)",
        "الحدث المفتاحي بالامتحان"
      ],
      tableRows: [
        [
          "G1 (Interphase)",
          "2n",
          "4  (or 6)",
          "4",
          "4 ng",
          "Before DNA replication; unduplicated homologs"
        ],
        [
          "S / G2 (Interphase)",
          "2n",
          "4  (or 6)",
          "8",
          "8 ng",
          "ONE round of DNA replication; sister chromatids + cohesins"
        ],
        [
          "Prophase I (Longest: ~90%)",
          "2n",
          "4 / 2 tetrads  (6 / 3 tetrads)",
          "8",
          "8 ng",
          "Synapsis (synaptonemal complex), crossing over (nonsister), chiasmata"
        ],
        [
          "Metaphase I",
          "2n",
          "4 / 2 tetrads  (6 / 3 tetrads)",
          "8",
          "8 ng",
          "Homologous pairs align at plate; independent assortment (2^n)"
        ],
        [
          "Anaphase I",
          "2n (cell)",
          "4  (or 6)",
          "8",
          "8 ng",
          "Arm cohesins cleave -> HOMOLOGS separate; centromeres stay intact (X-shape)"
        ],
        [
          "Telophase I / Prophase II / Metaphase II",
          "1n (n)",
          "2 each cell  (or 3)",
          "4",
          "4 ng",
          "Reduction complete (n), NO DNA replication; chromosomes align singly in Metaphase II"
        ],
        [
          "Anaphase II",
          "2n (temp)",
          "4 in splitting cell  (or 6)",
          "4",
          "4 ng",
          "Centromere cohesins cleave -> SISTER CHROMATIDS separate (V-shape)"
        ],
        {
          isTotal: true,
          cells: [
            "Telophase II + Cytokinesis (4 Final Cells)",
            "1n (n)",
            "2 each  (Human: n = 23)",
            "2  (unduplicated)",
            "2 ng",
            "4 genetically distinct haploid cells (vs Mitosis: 2 identical 2n cells)"
          ]
        }
      ],
      ratiosTitleAr: "المعادلات والمقارنات الحاسمة (حفظ فوري للـ 30/30):",
      keyRatiosHtml: [
        "<strong>دورات الحياة الثلاث (" + ltr("Fig 13.6") + "):</strong> " +
          ltr("Animals:") +
          " " +
          ltr("Gametes") +
          " هي الـ " +
          ltr("n") +
          " الوحيدة وتُصنع بـ " +
          ltr("Meiosis") +
          " | " +
          ltr("Plants:") +
          " مرحلتان متعددتا الخلايا (" +
          ltr("2n Sporophyte -[Meiosis]-> n Spores -[Mitosis]-> n Gametophyte -[Mitosis]-> n Gametes") +
          ") | " +
          ltr("Fungi:") +
          " " +
          ltr("Zygote (2n)") +
          " هو الـ " +
          ltr("2n") +
          " الوحيد وينقسم منصّفاً فوراً، والجاميتات بـ " +
          ltr("Mitosis") +
          ".",
        "<strong>المتساوي مقابل المنصّف (" + ltr("Fig 13.10") + "):</strong> كلاهما تضاعف " +
          ltr("DNA") +
          " مرة واحدة في " +
          ltr("S phase") +
          " | المتساوي = " +
          ltr("1 division -> 2 identical 2n cells") +
          " (يحدث في " +
          ltr("n") +
          " أو " +
          ltr("2n") +
          ") | المنصّف = " +
          ltr("2 divisions -> 4 distinct n cells") +
          " (يحدث في " +
          ltr("2n") +
          " فقط!).",
        "<strong>الأحداث الثلاثة الحصرية بالمنصف الأول (" + ltr("Meiosis I") + "):</strong> (1) " +
          ltr("Synapsis & Crossing over (Prophase I)") +
          "؛ (2) " +
          ltr("Tetrads / Homologous pairs at Metaphase I plate") +
          "؛ (3) " +
          ltr("Separation of homologs (Anaphase I)") +
          ".",
        "<strong>العبور والكوهيسين:</strong> " +
          ltr("Nonsister chromatids") +
          " عبر " +
          ltr("Synaptonemal complex") +
          " -> مواقع " +
          ltr("Chiasmata") +
          " (" +
          ltr("1–3") +
          " في الإنسان) -> كوهيسين الأذرع يُقطع في " +
          ltr("Anaphase I") +
          " وكوهيسين السنترو مير في " +
          ltr("Anaphase II") +
          ".",
        "<strong>حسابات الكروموسومات والتنوع:</strong> " +
          ltr("Tetrads = n") +
          " | الإنسان: " +
          ltr("2n = 46 (44 + XX/XY)") +
          "، " +
          ltr("n = 23 (22 + X or Y)") +
          " | " +
          ltr("Independent assortment = 2^n (2^23 ≈ 8.4M)") +
          " | " +
          ltr("Random fertilization = 2^23 × 2^23 ≈ 70 trillion") +
          "."
      ],
      trapsTitleAr: "أخطر 8 فخاخ في امتحانات " + ltr("JUST") + " لشابتر " + ltr("13") + ":",
      topTrapsHtml: [
        "<strong>1. فخ التنوع داخل الجاميتات (" + ltr("Gametes") + "):</strong> يسببه <strong>" +
          ltr("Crossing over + Independent assortment") +
          " فقط</strong> — احذف " +
          ltr("Random fertilization") +
          " لأنه يحدث بعد تكوّن الجاميتات!",
        "<strong>2. فخ النبات (" + ltr("Gametophyte") + "):</strong> المشيجي النباتي أحادي (" +
          ltr("n") +
          ") لذا ينتج الجاميتات بـ <strong>" +
          ltr("MITOSIS") +
          "</strong> وليس " +
          ltr("Meiosis") +
          "! والـ " +
          ltr("Meiosis") +
          " في النبات ينتج " +
          ltr("Spores") +
          ".",
        "<strong>3. فخ الزيجوت (" + ltr("Zygote") + "):</strong> الزيجوت دائماً ثنائي (" +
          ltr("2n") +
          ") ومستحيل أن يكون " +
          ltr("Haploid (n)") +
          "، ويعطي الخلايا الجسمية بـ " +
          ltr("Mitosis") +
          ".",
        "<strong>4. فخ الـ " + ltr("22 autosomes + Y") + ":</strong> هذه الخلية ليست خلية جسمية ولا بويضة بل هي <strong>حيوان منوي (" +
          ltr("A sperm") +
          ")</strong> فقط!",
        "<strong>5. فخ الصور " + ltr("Metaphase I (2n)") + " vs " + ltr("Metaphase II (1n)") + ":</strong> أزواج عند خط الوسط = " +
          ltr("Metaphase I, 2n") +
          " | كروموسومات منفردة بنصف العدد = " +
          ltr("Metaphase II, 1n") +
          " وكروماتيداتها غير متطابقة!",
        "<strong>6. فخ الصور " + ltr("Anaphase I") + " vs " + ltr("Anaphase II") + ":</strong> حروف " +
          ltr("X") +
          " كاملة تبتعد = " +
          ltr("Anaphase I") +
          " | حروف " +
          ltr("V") +
          " مفردة تبتعد = " +
          ltr("Anaphase II") +
          ".",
        "<strong>7. فخ عدم التضاعف (" + ltr("No DNA replication") + "):</strong> لا يوجد أي تضاعف للـ " +
          ltr("DNA") +
          " بين " +
          ltr("Meiosis I") +
          " و" +
          ltr("Meiosis II") +
          "؛ وفي نهاية " +
          ltr("Meiosis I") +
          " تكون الخلايا " +
          ltr("n") +
          " لكن بكروماتيدين لكل كروموسوم!",
        "<strong>8. فخ من يدخل " + ltr("Meiosis") + ":</strong> كلٌّ من " +
          ltr("n") +
          " و" +
          ltr("2n") +
          " يدخل " +
          ltr("Mitosis") +
          "، أما <strong>" +
          ltr("Meiosis") +
          " فتدخله الخلايا الثنائية (" +
          ltr("2n") +
          ") فقط</strong> | والـ " +
          ltr("Karyotype") +
          " يُصوّر في " +
          ltr("Metaphase") +
          " حيث الكروموسومات بأعلى تكثف."
      ]
    }
  };

  root.STUDY_MODULES = root.STUDY_MODULES || {};
  root.STUDY_MODULES[13] = STUDY_CH13;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = STUDY_CH13;
  }
})(typeof window !== "undefined" ? window : globalThis);
