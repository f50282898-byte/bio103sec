(function (root) {
  "use strict";

  function ltr(text) {
    return '<span class="ltr-term" dir="ltr">' + text + "</span>";
  }

  var STUDY_CH12 = {
    chapter: 12,
    titleEn: "Chapter 12: The Cell Cycle & Mitosis",
    titleAr: "الشابتر 12: دورة الخلية والانقسام المتساوي (Concepts 12.1 – 12.3)",
    scopeEn: "ALL Sections: Concepts 12.1, 12.2, and 12.3 (Campbell Biology 12th Ed / JUST 2027 Slides)",
    scopeAr: "جميع مفاهيم الشابتر مطلوبة بالكامل: " + ltr("12.1 – 12.3") + " (مطابق 100% لسلايدات " + ltr("2027") + " وبنك " + ltr("JUST") + ")",
    estimatedMinutes: 60,

    concepts: [
      {
        id: "concept_12_1",
        conceptNumber: "12.1",
        titleEn: "Most Cell Division Results in Genetically Identical Daughter Cells",
        titleAr: "المفهوم " + ltr("12.1") + ": معظم الانقسامات الخلوية تُنتج خلايا بنوية متطابقة وراثياً",
        subsections: [
          {
            id: "sub_12_1_a",
            titleEn: "12.1A — Roles of Cell Division, Genome, Chromatin & Sister Chromatids",
            titleAr: "وظائف الانقسام الخلوي، الجينوم، الكروماتين، والكروماتيدات الشقيقة",
            intuitionHtml:
              "تخيّل الخلية مثل مكتبة تضم كتاب تعليمات ضخم جداً طوله " +
              ltr("~2 meters") +
              " (" +
              ltr("DNA") +
              "). عندما نريد بناء خلية جديدة مطابقة تماماً للأصل، لا يمكننا قصّ الكتاب نصفين! بل يجب أولاً تصوير نسخة طبق الأصل من كل صفحة، ثم ربط النسختين بمشبك مؤقت (" +
              ltr("Centromere + Cohesins") +
              ")، وبعدها فقط نفصل النسختين بالتساوي لتأخذ كل خلية بنوية مكتبة كاملة غير ناقصة حرفاً واحداً.",
            bulletsHtml: [
              "<strong>الفرق بين الكائن الحي وغير الحي واستمرارية الحياة:</strong> القدرة على إنتاج المزيد من النوع نفسه هي إحدى أبرز خصائص الكائنات الحية التي تميّزها عن المادة غير الحية؛ وتستمر الحياة (" +
                ltr("Continuity of life") +
                ") بفضل تكاثر الخلايا عبر <strong>الانقسام الخلوي (" +
                ltr("Cell division") +
                ")</strong>.",
              "<strong>الأدوار الثلاثة الرئيسية للانقسام الخلوي (" + ltr("Figure 12.2") + "):</strong> (1) <strong>التكاثر اللاجنسي (" +
                ltr("Asexual reproduction") +
                ")</strong> في الكائنات وحيدة الخلية (مثل الأميبا " +
                ltr("Amoeba") +
                " التي تنقسم لتُكوّن فردين جديدين)؛ (2) <strong>النمو والتطور (" +
                ltr("Growth and development") +
                ")</strong> في حقيقيات النوى متعددة الخلايا بدءاً من البويضة المخصبة (" +
                ltr("Fertilized egg / Zygote") +
                "، مثل جنين دولار الرمل " +
                ltr("Sand dollar embryo") +
                ")؛ (3) <strong>تجديد الأنسجة وإصلاحها (" +
                ltr("Tissue renewal / repair") +
                ")</strong> لتعويض الخلايا الميتة أو التالفة (مثل انقسام خلايا نخاع العظم لإنتاج خلايا دم جديدة).",
              "<strong>الجينوم (" + ltr("Genome") + "):</strong> هو كامل محتوى الخلية من الـ " +
                ltr("DNA") +
                ". في <strong>بدائيات النوى (" +
                ltr("Prokaryotes") +
                ")</strong> يكون غالباً جزيء " +
                ltr("DNA") +
                " حلقي مفرد (" +
                ltr("Single circular DNA molecule") +
                ")، أما في <strong>حقيقيات النوى (" +
                ltr("Eukaryotes") +
                ")</strong> فيتكوّن من عدة جزيئات " +
                ltr("DNA") +
                " خطية (" +
                ltr("Multiple linear DNA molecules") +
                "). يصل طول الـ " +
                ltr("DNA") +
                " في الخلية البشرية إلى حوالي <strong>" +
                ltr("2 m") +
                "</strong>، ومع ذلك يُوضَّب بدقة داخل نواة لا يتعدى قطرها ميكرومترات!",
              "<strong>الكروموسومات والكروماتين (" + ltr("Chromosomes & Chromatin") + "):</strong> يتكوّن الكروموسوم في حقيقيات النوى من " +
                ltr("DNA") +
                " مرتبط مع بروتينات (مثل الهستونات)، ويُسمّى هذا المعقّد (من " +
                ltr("DNA + Proteins") +
                ") باسم <strong>" +
                ltr("Chromatin") +
                "</strong> الذي يلتف ويتكثف قبل الانقسام. <strong>قاعدة امتحان ذهبية:</strong> كلٌّ من " +
                ltr("Chromatin") +
                " و" +
                ltr("Chromatids") +
                " و" +
                ltr("Chromosomes") +
                " يتكوّن من <strong>" +
                ltr("DNA and proteins") +
                "</strong> (وليس " +
                ltr("DNA") +
                " وحده ولا " +
                ltr("RNA") +
                ").",
              "<strong>الخلايا الجسمية مقابل الجاميتات في الإنسان:</strong> كل نوع حي له عدد مميز من الكروموسومات؛ <strong>الخلايا الجسمية (" +
                ltr("Somatic cells") +
                ")</strong> ثنائية المجموعة الكروموسومية وتحتوي " +
                ltr("2n = 46") +
                " كروموسوماً (" +
                ltr("2 sets of 23") +
                ")، بينما <strong>الجاميتات (" +
                ltr("Gametes: sperm and eggs") +
                ")</strong> أحادية المجموعة الكروموسومية وتحتوي نصف العدد فقط أي " +
                ltr("n = 23") +
                " كروموسوماً.",
              "<strong>تضاعف الكروموسومات والكروماتيدات الشقيقة (" + ltr("Figures 12.4 & 12.5") + "):</strong> عند الاستعداد للانقسام يتضاعف الـ " +
                ltr("DNA") +
                " ويتكثف الكروماتين، فيتكوّن كل كروموسوم متضاعف من نسخةين متطابقتين من الـ " +
                ltr("DNA") +
                " تُسمّيان <strong>الكروماتيدات الشقيقة (" +
                ltr("Sister chromatids") +
                ")</strong>. تبقى الكروماتيدات الشقيقة ملتصقة على طول ذراعيها بواسطة معقّدات بروتينية تسمى <strong>" +
                ltr("Cohesins") +
                "</strong> (تُعرف بـ " +
                ltr("Sister chromatid cohesion") +
                ")، وتلتصق بأقوى صورة عند التخصّر الضيق في الكروموسوم المسمّى <strong>" +
                ltr("Centromere") +
                "</strong> (منطقة " +
                ltr("DNA") +
                " متكررة؛ والجزءان على جانبيه هما ذراعا الكروماتيد " +
                ltr("Chromatid arms") +
                ").",
              "<strong>متى يتغيّر اسم الكروماتيد؟</strong> أثناء الانقسام (في " +
                ltr("Anaphase") +
                ") تنفصل الكروماتيدات الشقيقة عن بعضها؛ وبمجرد انفصالها لا يعود كل جزء يُسمّى كروماتيداً بل يصبح <strong>كروموسوماً بنوياً مستقلاً (" +
                ltr("Individual daughter chromosome") +
                ")</strong>!",
              "<strong>خطوتا الانقسام في حقيقيات النوى والفرق عن المنصف:</strong> يمر انقسام الخلية الحقيقية بخطوتين: (1) <strong>" +
                ltr("Mitosis") +
                "</strong> (انقسام المادة الوراثية في النواة إلى نواتين متطابقتين) يليه (2) <strong>" +
                ltr("Cytokinesis") +
                "</strong> (انقسام السيتوبلازم إلى خليتين). أما إنتاج الجاميتات غير المتطابقة بنصف عدد الكروموسومات فيتم بنوع مختلف يُسمّى <strong>" +
                ltr("Meiosis") +
                "</strong> (موضوع شابتر " +
                ltr("13") +
                ")."
            ],
            figures: [
              {
                imagePath: "images/study_ch12_fig12_2.png",
                figureRef: "Figure 12.2",
                captionAr: "الشكل " + ltr("12.2") + ": الأدوار البيولوجية الثلاثة للانقسام الخلوي (" + ltr("Asexual reproduction, Growth & development, Tissue renewal") + ").",
                breakdownPointers: [
                  ltr("(a) Asexual reproduction") + ": كائن وحيد الخلية (" + ltr("Amoeba") + ") ينقسم لإنتاج كائنين متطابقين تماماً (" + ltr("100 µm") + ").",
                  ltr("(b) Growth and development") + ": جنين متعدد الخلايا ينمو من بويضة مخصبة واحدة عبر انقسامات متساوية متتالية (" + ltr("50 µm") + ").",
                  ltr("(c) Tissue renewal") + ": خلايا نخاع العظم المنقسمة لتعويض خلايا الدم التالفة أو الميتة (" + ltr("20 µm") + ")."
                ],
                trapsAndHack:
                  "<strong>فخ الامتحان:</strong> انقسام خلايا وحيدة الخلية مثل " +
                  ltr("Amoeba") +
                  " أو البكتيريا ينتج <strong>كائنين جديدين</strong> (" +
                  ltr("Asexual reproduction") +
                  ")، بينما انقسام خلايا الجلد أو نخاع العظم عند الإنسان هدفه <strong>" +
                  ltr("Tissue renewal / repair") +
                  "</strong> وليس التكاثر."
              },
              {
                imagePath: "images/ch12_fig12_4.png",
                figureRef: "Figure 12.4 (High-Res SEM — Past Exam Staple)",
                captionAr: "الشكل " + ltr("12.4") + ": صورة مجهرية إلكترونية ماسحة لكروموسوم بشري متضاعف ومتكثف (" + ltr("0.5 µm") + ").",
                breakdownPointers: [
                  ltr("Sister chromatids") + ": الذراعان المتوازيان المتماثلان الملتصقان طولياً ببروتينات " + ltr("Cohesins") + " (كل منهما يحوي نسخة " + ltr("DNA") + " مطابقة).",
                  ltr("Centromere") + ": منطقة التخصّر الضيقة في الوسط حيث يكون الالتصاق أشد ما يمكن (وعددها = عدد الكروموسومات).",
                  ltr("Scale bar = 0.5 µm") + ": يدل على شدة تكثّف الكروماتين لإنتاج كروموسوم قصير وسميك يسهل نقله دون تمزق."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> هذا الشكل يمثّل <strong>كروموسوماً واحداً متضاعفاً (" +
                  ltr("1 duplicated chromosome") +
                  ")</strong> وليس كروموسومين! يحتوي على <strong>" +
                  ltr("1 centromere") +
                  "</strong> و<strong>" +
                  ltr("2 sister chromatids") +
                  "</strong> و<strong>" +
                  ltr("2 DNA molecules") +
                  "</strong>."
              },
              {
                imagePath: "images/study_ch12_fig12_5.png",
                figureRef: "Figure 12.5",
                captionAr: "الشكل " + ltr("12.5") + ": دورة تضاعف الكروموسوم من كروماتيد مفرد (" + ltr("1") + ") إلى كروماتيدين شقيقين (" + ltr("2") + ") ثم انفصالهما إلى كروموسومين مستقلين (" + ltr("3") + ").",
                breakdownPointers: [
                  ltr("Step 1") + ": كروموسوم غير متضاعف (قبل " + ltr("S phase") + ") = جزيء " + ltr("DNA") + " واحد + " + ltr("1 Centromere") + " + " + ltr("Chromosome arm") + ".",
                  ltr("Step 2 (Chromosome duplication)") + ": بعد تضاعف الـ " + ltr("DNA") + " في " + ltr("S phase") + " يتكوّن كروماتيدان شقيقان (" + ltr("Sister chromatids") + ") يجمعهما سنترو مير واحد و" + ltr("Cohesins") + ".",
                  ltr("Step 3 (Separation of sister chromatids)") + ": عند تفكك الـ " + ltr("Cohesins") + " في " + ltr("Anaphase") + " ينفصلان ليصبحا <strong>كروموسومين مستقلين</strong>، لكل منهما جزيء " + ltr("DNA") + " واحد."
                ],
                trapsAndHack:
                  "<strong>فخ الامتحان:</strong> عند الانتقال من الخطوة " +
                  ltr("1") +
                  " إلى " +
                  ltr("2") +
                  " <strong>يتضاعف الـ " +
                  ltr("DNA") +
                  " ولكن عدد الكروموسومات والسنترو ميرات يبقى ثابتاً</strong>؛ أما من " +
                  ltr("2") +
                  " إلى " +
                  ltr("3") +
                  " <strong>يتضاعف عدد الكروموسومات والسنترو ميرات</strong> داخل الخلية قبل الانقسام السيتوبلازمي!"
              }
            ],
            questionIds: [
              "ch12_01",
              "ch12_02",
              "ch12_03",
              "ch12_04",
              "ch12_05",
              "ch12_06",
              "ch12_07",
              "ch12_65",
              "ch12_66",
              "ch12_67",
              "ch12_68"
            ]
          }
        ]
      },
      {
        id: "concept_12_2",
        conceptNumber: "12.2",
        titleEn: "The Mitotic Phase Alternates with Interphase in the Cell Cycle",
        titleAr: "المفهوم " + ltr("12.2") + ": يتناوب الطور الانقسامي (" + ltr("M") + ") مع الطور البيني (" + ltr("Interphase") + ") في دورة الخلية",
        subsections: [
          {
            id: "sub_12_2_a",
            titleEn: "12.2A — Interphase Subphases (G1, S, G2) & Quantitative DNA/Chromosome Tracking",
            titleAr: "مراحل الطور البيني (" + ltr("G1, S, G2") + ")، الحسابات الكمّية للكروموسومات، ومنحنى كمية الـ " + ltr("DNA"),
            intuitionHtml:
              "تخيّل تنظيم حفل زفاف يستغرق " +
              ltr("24 hours") +
              ": تقضي الخلية نحو <strong>" +
              ltr("90%") +
              "</strong> من الوقت في التحضير والتجهيز وتصوير نسخ الطعام (" +
              ltr("Interphase: G1, S, G2") +
              ")، بينما لا يستغرق توزيع الأطباق وتقسيم القاعة (" +
              ltr("M phase") +
              ") سوى <strong>" +
              ltr("10%") +
              "</strong> فقط! ولأن ماكينة تصوير الـ " +
              ltr("DNA") +
              " لا تعمل إلا في " +
              ltr("S phase") +
              "، فإن أي خلية تملك <strong>نصف كمية الـ " +
              ltr("DNA") +
              "</strong> في نسيج نشط انقسامياً هي حتماً في <strong>" +
              ltr("G1") +
              "</strong> قبل التصوير.",
            bulletsHtml: [
              "<strong>لمحة تاريخية وأقسام الدورة:</strong> في عام " +
                ltr("1882") +
                " طوّر العالم <strong>" +
                ltr("Walther Flemming") +
                "</strong> أصباغاً لمراقبة الكروموسومات خلال " +
                ltr("Mitosis") +
                " و" +
                ltr("Cytokinesis") +
                ". تستمر دورة الخلية البشرية النموذجية حوالي <strong>" +
                ltr("24 hours") +
                "</strong> وتتناوب بين طورين: <strong>الطور البيني (" +
                ltr("Interphase ~90%") +
                ")</strong> و<strong>الطور الانقسامي (" +
                ltr("Mitotic / M phase ~10%") +
                ")</strong> وهو أقصر جزء من دورة الخلية.",
              "<strong>الطور البيني (" + ltr("Interphase") + ") ينقسم إلى 3 مراحل فرعية (" + ltr("Figure 12.6") + "):</strong> تنمو الخلية وتنتج البروتينات والعضيات السيتوبلازمية مثل الميتوكوندريا والشبكة الإندوبلازمية في <strong>المراحل الثلاث جميعها</strong>، لكن <strong>تضاعف الكروموسومات (الـ " +
                ltr("DNA") +
                ") يحدث حصراً في " +
                ltr("S phase") +
                " فقط</strong>:",
              "<strong>(1) الطور " + ltr("G1 (First gap, ~5–6 h)") + ":</strong> نمو خلوي نشط وإنتاج بروتينات وعضيات وأداء الوظيفة الطبيعية للخلية. الكروموسومات هنا غير متضاعفة (" +
                ltr("1 DNA molecule / chromosome") +
                "). <strong>فخ JUST المتكرر:</strong> خلية في نسيج ينقسم انقساماً متساوياً (" +
                ltr("Mitotically active tissue") +
                ") وتحتوي <strong>نصف كمية الـ " +
                ltr("DNA") +
                "</strong> مقارنة بخلايا أخرى في النسيج نفسه تقع في طور <strong>" +
                ltr("G1") +
                "</strong> (احذر فخ " +
                ltr("Prophase I") +
                " أو " +
                ltr("G2") +
                "!).",
              "<strong>(2) الطور " + ltr("S (Synthesis)") + ":</strong> المرحلة الوحيدة التي يتم فيها <strong>تضاعف الـ " +
                ltr("DNA") +
                " (" +
                ltr("DNA replication") +
                ")</strong>؛ تتضاعف كمية الـ " +
                ltr("DNA") +
                " من " +
                ltr("2C -> 4C") +
                " (أو من " +
                ltr("4 units -> 8 units") +
                ")، ويتكوّن كل كروموسوم من كروماتيدين شقيقين دون تغيّر عدد الكروموسومات أو السنترو ميرات.",
              "<strong>(3) الطور " + ltr("G2 (Second gap, ~4–6 h)") + ":</strong> آخر مراحل النمو وتجهيز البروتينات والدهون اللازمة للانقسام. صفات الخلية في نهاية " +
                ltr("G2") +
                " مهمّة جداً في أسئلة الصور: (أ) <strong>الغلاف النووي (" +
                ltr("Nuclear envelope") +
                ") سليم ومغلق</strong>؛ (ب) <strong>النوية (" +
                ltr("Nucleolus") +
                ") واضحة</strong> (واحدة أو أكثر)؛ (ج) تم تضاعف الجسيم المركزي إلى <strong>جُسيمين مركزيين (" +
                ltr("2 Centrosomes") +
                ")</strong> (يحوي كل منهما زوجاً من المريكزات " +
                ltr("Centrioles") +
                " في الخلية الحيوانية)؛ (د) الكروموسومات <strong>متضاعفة لكنها ما زالت غير متكثفة</strong> (على شكل " +
                ltr("Chromatin") +
                " مفكك لا يُرى ككروموسومات منفردة بالمجهر الضوئي).",
              "<strong>القواعد الكمّية الأربعة لحسابات الكروموسومات والـ " + ltr("DNA") + ":</strong><br>" +
                "• <strong>القاعدة 1:</strong> " + ltr("Number of Chromosomes = Number of Centromeres") + " دائماً في كل مرحلة!<br>" +
                "• <strong>القاعدة 2:</strong> في " + ltr("G2, Prophase, Prometaphase, Metaphase") + " يكون لكل كروموسوم <strong>كروماتيدان (" + ltr("2 DNA molecules") + ")</strong> — فمثلاً خلية بـ " + ltr("2n = 10") + " تملك " + ltr("10") + " كروموسومات و" + ltr("10") + " سنترو ميرات و<strong>" + ltr("20 sister chromatids") + "</strong> في الطور التمهيدي.<br>" +
                "• <strong>القاعدة 3 (قنبلة " + ltr("Anaphase") + "):</strong> في الطور الانفصالي تنفصل الكروماتيدات الشقيقة، فيتضاعف عدد الكروموسومات والسنترو ميرات مؤقتاً داخل الخلية الواحدة (" + ltr("2n = 4 -> 8 chromosomes & 8 centromeres") + "، أو في الإنسان " + ltr("46 -> 92") + ") بينما تبقى كتلة الـ " + ltr("DNA") + " الإجمالية بالخلية نفسها (" + ltr("8 units") + ") حتى يكتمل انفصال السيتوبلازم وتأخذ كل خلية بنوية النصف (" + ltr("4 chromosomes, 4 DNA, 4 units") + ").<br>" +
                "• <strong>القاعدة 4:</strong> عدد الخلايا الناتجة بعد " + ltr("n") + " انقساماً متساوياً متتالياً من خلية واحدة = <strong>" + ltr("2^n") + "</strong> (مثلاً " + ltr("4 divisions -> 16 cells") + "، و" + ltr("5 divisions -> 32 cells") + ")."
            ],
            figures: [
              {
                imagePath: "images/study_ch12_fig12_6.png",
                figureRef: "Figure 12.6",
                captionAr: "الشكل " + ltr("12.6") + ": عجلة دورة الخلية الكاملة وتوزيع الوقت بين الطور البيني (" + ltr("Interphase: G1, S, G2") + ") والطور الانقسامي (" + ltr("M phase") + ").",
                breakdownPointers: [
                  ltr("Interphase (~90%)") + ": تشمل " + ltr("G1") + " (نمو أول)، ثم " + ltr("S (DNA synthesis)") + " حيث يتضاعف الـ " + ltr("DNA") + " فقط، ثم " + ltr("G2") + " (نمو وتجهيز للانقسام).",
                  ltr("Mitotic (M) phase (~10%)") + ": أقصر مرحلة في الدورة، وتشمل خطوتين متتابعتين: " + ltr("Mitosis") + " (انقسام النواة) ثم " + ltr("Cytokinesis") + " (انقسام السيتوبلازم لتخرج خليتان بنويتان)."
                ],
                trapsAndHack:
                  "<strong>فخ الامتحان:</strong> السؤال الشهير «أين تنمو الخلية؟» — الخلية تنمو وتصنع البروتينات والعضيات في <strong>" +
                  ltr("G1 + S + G2") +
                  " جميعها</strong>، أما تضاعف الـ " +
                  ltr("DNA") +
                  " ففي <strong>" +
                  ltr("S") +
                  " فقط</strong>!"
              },
              {
                imagePath: "images/ch12_dna_curve.png",
                figureRef: "Past-Exam Figure — Relative DNA Amount per Nucleus (Regions I–V)",
                captionAr: "منحنى امتحانات " + ltr("JUST") + " الشهير: تغيّر كمية الـ " + ltr("DNA") + " في النواة خلال دورتَي انقسام متتاليتين (المناطق " + ltr("I – V") + ").",
                breakdownPointers: [
                  ltr("Region I") + ": هضبة منخفضة ومسطحة قبل التضاعف = <strong>" + ltr("G1") + "</strong> (نصف كمية " + ltr("DNA") + ").",
                  ltr("Region II") + ": خط صاعد مائل = <strong>" + ltr("S phase") + "</strong> (تضاعف الـ " + ltr("DNA") + " تدريجياً إلى الضعف).",
                  ltr("Region III") + ": هضبة علوية مضاعفة = <strong>" + ltr("G2 + Prophase + Prometaphase + Metaphase") + "</strong> (هنا يقع طور <strong>" + ltr("Metaphase") + "</strong> وهنا يصل نشاط <strong>" + ltr("MPF") + "</strong> إلى أعلى قمة!).",
                  ltr("Region IV") + ": هبوط حاد سريع للنصف = <strong>" + ltr("Anaphase / Telophase / Cytokinesis") + "</strong> (انقسام الخلية وتوزيع الـ " + ltr("DNA") + " على نواتين).",
                  ltr("Region V") + ": بداية <strong>" + ltr("G1") + "</strong> في الدورة الخلوية الثانية."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> سأل عن <strong>" +
                  ltr("Highest MPF") +
                  "</strong> أو <strong>" +
                  ltr("Metaphase") +
                  "</strong>؟ الجواب فوراً <strong>" +
                  ltr("Region III") +
                  "</strong> (أعلى هضبة مسطحة). سأل عن <strong>" +
                  ltr("DNA replication") +
                  "</strong>؟ <strong>" +
                  ltr("Region II") +
                  "</strong> (الخط الصاعد). سأل عن <strong>" +
                  ltr("G1") +
                  "</strong>؟ <strong>" +
                  ltr("I or V") +
                  "</strong>."
              }
            ],
            questionIds: [
              "ch12_08",
              "ch12_09",
              "ch12_10",
              "ch12_11",
              "ch12_13",
              "ch12_14",
              "ch12_28",
              "ch12_29",
              "ch12_30",
              "ch12_31",
              "ch12_32",
              "ch12_33",
              "ch12_78",
              "ch12_80"
            ]
          },
          {
            id: "sub_12_2_b",
            titleEn: "12.2B — The 5 Stages of Mitosis, Mitotic Spindle & Anaphase Mechanics",
            titleAr: "مراحل الانقسام المتساوي الخمس (" + ltr("Prophase -> Telophase") + ")، المغزل الانقسامي، وآلية الحركة في الطور الانفصالي",
            intuitionHtml:
              "تخيّل نقل " +
              ltr("46") +
              " حزمة من الخيوط المزدوجة إلى طرفي غرفة دون أن تتشابك: أولاً تشدّ وتلفّ كل حزمة بإحكام حتى لا تتمزق (" +
              ltr("Prophase") +
              ")، ثم تهدم جدار الغرفة الوسطى (" +
              ltr("Prometaphase") +
              ")، ثم تصفّ الحزم جميعها في منتصف الغرفة بالمسطرة (" +
              ltr("Metaphase") +
              ")، ثم تقصّ الغراء الذي يربط كل نسختين وتسحبهما بحبال قصيرة إلى الطرفين (" +
              ltr("Anaphase") +
              ")، وأخيراً تبني غرفتين مستقلتين حول كل مجموعة (" +
              ltr("Telophase") +
              ").",
            bulletsHtml: [
              "<strong>(1) الطور التمهيدي (" + ltr("Prophase") + "):</strong> تلتف ألياف الكروماتين بإحكام وتتكثف لتظهر الكروموسومات واضحة تحت المجهر الضوئي؛ <strong>تختفي النويات (" +
                ltr("Nucleoli disappear") +
                ")</strong>؛ يظهر كل كروموسوم متضاعف على شكل كروماتيدين شقيقين متماثلين متصلين عند السنترو مير وبواسطة " +
                ltr("Cohesins") +
                "؛ يبدأ تشكّل <strong>المغزل الانقسامي (" +
                ltr("Mitotic spindle") +
                ")</strong> في السيتوبلازم من الـ " +
                ltr("Centrosomes") +
                " والأنيبيبات الدقيقة (" +
                ltr("Microtubules") +
                ")؛ وتتكوّن حول كل جسيم مركزي أشعة نجمية قصيرة من الأنيبيبات تُسمّى <strong>" +
                ltr("Asters") +
                "</strong>؛ ويبتعد الجسيمان المركزيان عن بعضهما جزئياً بسبب تطاول الأنيبيبات بينهما.",
              "<strong>(2) الطور ما قبل الاستوائي (" + ltr("Prometaphase") + "):</strong> <strong>يتفتت الغلاف النووي (" +
                ltr("Nuclear envelope fragments") +
                ")</strong>؛ تغزو أنيبيبات المغزل منطقة النواة؛ تتكثف الكروموسومات أكثر؛ يتكوّن عند السنترو مير لكل كروماتيد تركيب بروتيني متخصص هو <strong>الـ " +
                ltr("Kinetochore") +
                "</strong> (أي " +
                ltr("2 kinetochores") +
                " لكل كروموسوم متضاعف)؛ ترتبط <strong>" +
                ltr("Kinetochore microtubules") +
                "</strong> بالـ " +
                ltr("Kinetochores") +
                " وتهز الكروموسومات ذهاباً وإياباً؛ بينما تتفاعل <strong>" +
                ltr("Nonkinetochore / polar microtubules") +
                "</strong> مع نظيراتها من القطب المقابل لإطالة الخلية. <em>(ملاحظة مهمّة: في سلايد " +
                ltr("20") +
                " وردت عبارة مضطربة توحي بأن الـ " +
                ltr("Kinetochore MTs") +
                " تطيل الخلية، لكن الحقيقة العلمية المعتمدة في الكتاب وبنك " +
                ltr("JUST") +
                " هي أن <strong>" +
                ltr("Kinetochore MTs") +
                " تقصر لسحب الكروموسومات، أما " +
                ltr("Nonkinetochore MTs") +
                " فهي التي تتطاول لإطالة الخلية</strong>!)</em>",
              "<strong>(3) الطور الاستوائي (" + ltr("Metaphase") + "):</strong> <strong>أطول مرحلة في الانقسام المتساوي (" +
                ltr("~20 minutes") +
                ")</strong>؛ يستقر الجسيمان المركزيان عند القطبين المتقابلين، وتلامس الـ " +
                ltr("Asters") +
                " الغشاء البلازمي؛ تصطف الكروموسومات عند مستوى وهمي في المنتصف يُسمّى <strong>الصفيحة الاستوائية (" +
                ltr("Metaphase plate") +
                ")</strong> على مسافات متساوية من القطبين؛ وتكون الكينيتوكورات الشقيقة لكل كروموسوم متصلة بأنيبيبات قادمة من <strong>قطبين متقابلين</strong>. هنا تبلغ الكروموسومات <strong>أقصى درجات التكثّف</strong> (أفضل مرحلة لتصوير الكاريوتايب؛ وفي الإنسان يوجد " +
                ltr("46 duplicated chromosomes = 92 chromatids") +
                ").",
              "<strong>(4) الطور الانفصالي (" + ltr("Anaphase") + "):</strong> <strong>أقصر مرحلة في الانقسام المتساوي (بضع دقائق فقط)</strong>؛ تبدأ فجأة عندما يقوم إنزيم <strong>" +
                ltr("Separase") +
                "</strong> بتقطيع بروتينات <strong>" +
                ltr("Cohesins") +
                "</strong> فتتحرر الكروماتيدات الشقيقة ليصبح كل واحد <strong>كروموسوماً بنوياً مستقلاً (" +
                ltr("Daughter chromosome") +
                ")</strong> (يتضاعف عدد الكروموسومات والسنترو ميرات مؤقتاً!). تتحرك الكروموسومات نحو القطبين بحيث يتقدم السنترو مير أولاً وتتبع الأذرع خلفه بشكل حرف " +
                ltr("V") +
                " مع <strong>قِصَر " +
                ltr("Kinetochore microtubules") +
                "</strong>، بينما <strong>تتطاول الخلية</strong> بفضل انزلاق وتطاول <strong>" +
                ltr("Nonkinetochore microtubules") +
                "</strong> التي تستهلك طاقة " +
                ltr("ATP") +
                ". في نهايته يحصل كل قطب على مجموعة كاملة ومتكافئة من الكروموسومات.",
              "<strong>آلية حركة الكروموسومات في " + ltr("Anaphase") + " (تجربة " + ltr("Gorbsky, Sammak, & Borisy 1987 — Figure 12.9") + "):</strong> عند تعليم أنيبيبات الـ " +
                ltr("Kinetochore") +
                " بصبغة فلورية ووضع علامة مبيّضة بالليزر في منتصفها، قصر الجزء الواقع <strong>بين الكروموسوم والعلامة</strong> بينما بقي الجزء بين العلامة والقطب ثابت الطول! الاستنتاج: «تمشي» البروتينات الحركية (" +
                ltr("Motor proteins at the kinetochore") +
                ") بالكروموسوم نحو القطب مستهلكةً " +
                ltr("ATP") +
                "، وتتفكك وحدات التوبولين (" +
                ltr("Tubulin disassembly") +
                ") عند <strong>نهاية الـ " +
                ltr("Kinetochore") +
                "</strong> (آلية " +
                ltr("Pac-Man") +
                ")؛ وفي بعض الخلايا يحدث سحب طفيف أيضاً من القطبين.",
              "<strong>(5) الطور النهائي (" + ltr("Telophase") + "):</strong> تتكوّن نواتان بنويتان؛ تتجدد <strong>الأغلفة النووية (" +
                ltr("Nuclear envelopes") +
                ")</strong> من شظايا الغلاف القديم وأجزاء الجهاز الغشائي الداخلي؛ <strong>تظهر النويات من جديد (" +
                ltr("Nucleoli reappear") +
                ")</strong>؛ تتفكك الكروموسومات وتعود أقل تكثفاً (" +
                ltr("Decondense") +
                ")؛ وتتفكك بقايا أنيبيبات المغزل. هنا ينتهي انقسام النواة (" +
                ltr("Mitosis complete") +
                ") لتكوين نواتين متطابقتين وراثياً.",
              "<strong>الجسيم المركزي (" + ltr("Centrosome") + ") مقابل المريكزات (" + ltr("Centrioles") + "):</strong> الـ " +
                ltr("Centrosome") +
                " هو مركز تنظيم الأنيبيبات (" +
                ltr("MTOC") +
                "). في الخلايا الحيوانية يحوي زوجاً من الـ " +
                ltr("Centrioles") +
                "، لكن <strong>المريكزات ليست ضرورية لتكوين المغزل أو الانقسام</strong>: فلو دُمّرت مريكزات خلية حيوانية بالليزر يبقى المغزل يتكوّن طبيعياً، ومعظم <strong>الخلايا النباتية لا تحتوي مريكزات أصلاً</strong> ومع ذلك تكوّن مغزلاً انقسامياً كاملاً!"
            ],
            figures: [
              {
                imagePath: "images/ch12_stages.png",
                figureRef: "Figure 12.7c–e (All Stages — JUST Labels A–F)",
                captionAr: "الشكل " + ltr("12.7") + ": تسلسل مراحل الانقسام المتساوي من " + ltr("G2") + " إلى " + ltr("Telophase & Cytokinesis") + " — أهم لوحة تمييز مراحل في امتحان السكند.",
                breakdownPointers: [
                  ltr("G2 of Interphase") + ": غلاف نووي سليم + نوية واضحة + كروموسومات متضاعفة غير متكثفة + " + ltr("2 Centrosomes") + " متقاربان.",
                  ltr("Prophase") + ": كروموسومات واضحة متكثفة (كل منها كروماتيدان) + نوية اختفت + مغزل مبكر و" + ltr("Asters") + " + غلاف نووي ما يزال ظاهراً.",
                  ltr("Prometaphase") + ": غلاف نووي <strong>متفتت (" + ltr("Fragmented") + ")</strong> + أنيبيبات تغزو النواة وترتبط بالـ " + ltr("Kinetochores") + ".",
                  ltr("Metaphase") + ": جميع الكروموسومات مصطفة على خط الوسط (" + ltr("Metaphase plate") + ").",
                  ltr("Anaphase") + ": الكروموسومات البنوية المفردة تنفصل بشكل حرف " + ltr("V") + " متجهة نحو القطبين.",
                  ltr("Telophase and Cytokinesis") + ": نواتان جديدتان + تجدد الغلاف النووي والنوية + أخدود الانقسام (" + ltr("Cleavage furrow") + ")."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية لتمييز الصور:</strong> خطوط رفيعة غير مرئية = " +
                  ltr("G2") +
                  " | كروموسومات سميكة داخل دائرة نواة سليمة = " +
                  ltr("Prophase") +
                  " | غلاف منقط متقطع = " +
                  ltr("Prometaphase") +
                  " | صف واحد بالوسط = " +
                  ltr("Metaphase") +
                  " | حروف " +
                  ltr("V") +
                  " مبتعدة = " +
                  ltr("Anaphase") +
                  " | خصر منقبض بين نواتين = " +
                  ltr("Telophase") +
                  "."
              },
              {
                imagePath: "images/ch12_spindle.png",
                figureRef: "Figure 12.7c–d Close-Up (Repeated 6x in JUST Past Exams)",
                captionAr: "تشريح المغزل الانقسامي (" + ltr("Mitotic Spindle") + "): التمييز الدقيق بين " + ltr("Aster, Centromere, Centrosome, Kinetochore MTs, Nonkinetochore MTs") + ".",
                breakdownPointers: [
                  ltr("Aster") + ": الأشعة النجمية القصيرة الخارجة حول الجسيم المركزي باتجاه الغشاء البلازمي.",
                  ltr("Centrosome at spindle pole") + ": القطب المنظّم للأنيبيبات (" + ltr("MTOC") + ") ويحوي زوجي مريكزات بالخلية الحيوانية.",
                  ltr("Centromere vs. Kinetochore") + ": السنترو مير هو التخصّر في الكروموسوم؛ والـ " + ltr("Kinetochore") + " هو القرص البروتيني المثبت على السنترو مير لربط الخيوط.",
                  ltr("Kinetochore microtubules") + ": أنيبيبات تمسك بالكروموسوم عند الـ " + ltr("Kinetochore") + " و<strong>تقصر</strong> في " + ltr("Anaphase") + " لتحريك الكروموسومات.",
                  ltr("Nonkinetochore microtubules") + ": أنيبيبات تمتد من القطبين وتتشابك بالوسط دون لمس الكروموسومات، وتعمل على <strong>إطالة الخلية</strong>."
                ],
                trapsAndHack:
                  "<strong>فخ الامتحان المكرر 6 مرات:</strong> انظر بدقة إلى نهاية السهم على الرسم! إذا وقف السهم عند <strong>تخصّر الكروموسوم</strong> فهو " +
                  ltr("Centromere") +
                  " (أو " +
                  ltr("Kinetochore") +
                  " في الطور ما قبل الاستوائي)؛ إذا أشار إلى <strong>خيط متشابك في الخلفية لا يلمس كروموسوماً</strong> فهو " +
                  ltr("Nonkinetochore microtubule") +
                  "؛ وإذا أشار للأشعة القصيرة حول القطب فهو <strong>" +
                  ltr("Aster") +
                  "</strong>."
              },
              {
                imagePath: "images/study_ch12_fig12_9.png",
                figureRef: "Figure 12.9b (Gorbsky, Sammak & Borisy Experiment)",
                captionAr: "الشكل " + ltr("12.9b") + ": تجربة الليزر وإثبات آلية الـ " + ltr("Pac-Man") + " لحركة الكروموسومات في الطور الانفصالي.",
                breakdownPointers: [
                  ltr("Upper panel (Results)") + ": العلامة الرمادية المبيّضة على الخيوط بقيت ثابتة بالنسبة للقطب، بينما اقتربت الكروموسومات من العلامة -> قصر الأنيبيب يحدث عند طرف الكروموسوم!",
                  ltr("Lower panel (Conclusion)") + ": بروتينات حركية (" + ltr("Motor proteins") + ") داخل الـ " + ltr("Kinetochore") + " تسير بالكروموسوم باتجاه القطب وتتفكك وحدات الـ " + ltr("Tubulin subunits") + " خلفها مباشرة."
                ],
                trapsAndHack:
                  "<strong>فخ الامتحان:</strong> لو سُئلت «أين يحدث قِصَر/تفكك الأنيبيبات الدقيقة في الطور الانفصالي؟» — الجواب: عند <strong>نهاية الـ " +
                  ltr("Kinetochore") +
                  "</strong> بمساعدة البروتينات الحركية (وليس انكماشاً مطاطياً في القطب فقط)."
              }
            ],
            questionIds: [
              "ch12_15",
              "ch12_16",
              "ch12_17",
              "ch12_18",
              "ch12_19",
              "ch12_20",
              "ch12_21",
              "ch12_34",
              "ch12_35",
              "ch12_36",
              "ch12_37",
              "ch12_38",
              "ch12_64",
              "ch12_69",
              "ch12_70",
              "ch12_71",
              "ch12_72",
              "ch12_73",
              "ch12_74",
              "ch12_75",
              "ch12_76",
              "ch12_77"
            ]
          },
          {
            id: "sub_12_2_c",
            titleEn: "12.2C — Cytokinesis (Animal vs. Plant), Bacterial Binary Fission & Evolution of Mitosis",
            titleAr: "الانقسام السيتوبلازمي في الحيوان والنبات، الانشطار الثنائي في البكتيريا، وتطوّر الانقسام المتساوي",
            intuitionHtml:
              "الخلية الحيوانية تشبه بالوناً مرناً: نربط حول خصره حبلاً ونشدّه في المنتصف لينقسم قسمين (" +
              ltr("Cleavage furrow") +
              "). أما الخلية النباتية فمحبوسة داخل صندوق خشبي قاسٍ (" +
              ltr("Cell wall") +
              ") لا يمكن عصره بالخيط! لذا ترسل حويصلات من جهاز غولجي محمّلة بمواد الجدار إلى المنتصف لبناء جدار جديد يفصل الغرفتين (" +
              ltr("Cell plate") +
              "). أما البكتيريا فلديها كروموسوم حلقي واحد بلا نواة، لذلك تنقسم بالانشطار الثنائي دون بناء أي مغزل أصلاً.",
            bulletsHtml: [
              "<strong>توقيت " + ltr("Cytokinesis") + " وفخّه الامتحاني الشهير:</strong> يكون الانقسام السيتوبلازمي قد بدأ فعلياً بحلول أواخر الطور النهائي (" +
                ltr("Late telophase") +
                " — يبدأ في أواخر " +
                ltr("Anaphase / Telophase") +
                ") بحيث تظهر الخليتان البنويتان بعد انتهاء " +
                ltr("Mitosis") +
                " بوقت قصير. <strong>فخ JUST (" +
                ltr("ch12_23") +
                "):</strong> إذا جاء السؤال: «متى يبدأ " +
                ltr("Cytokinesis") +
                "؟» وكانت الخيارات هي " +
                ltr("Interphase / Prophase / G2 / None of these") +
                "، فالجواب الصحيح حتماً هو <strong>" +
                ltr("None of these") +
                "</strong>! <strong>فخ آخر:</strong> إذا حدث " +
                ltr("Mitosis") +
                " <strong>بدون " +
                ltr("Cytokinesis") +
                "</strong> تنتج خلية واحدة كبيرة <strong>متعددة الأنوية (" +
                ltr("Multinucleated cell") +
                ")</strong>.",
              "<strong>الخلية الحيوانية — التفلّج (" + ltr("Cleavage") + " — " + ltr("Figure 12.10a") + "):</strong> يظهر أخدود سطحي يُسمّى <strong>" +
                ltr("Cleavage furrow") +
                "</strong> قرب موقع الصفيحة الاستوائية القديمة. على الجانب السيتوبلازمي من الأخدود توجد <strong>حلقة منقبضة (" +
                ltr("Contractile ring") +
                ")</strong> مكونة من <strong>خيوط الأكتين الدقيقة (" +
                ltr("Actin microfilaments") +
                ")</strong> المرتبطة بجزيئات بروتين <strong>" +
                ltr("Myosin") +
                "</strong>؛ يؤدي تفاعل الأكتين والميوسين إلى انقباض الحلقة وتضييق الخلية حتى تنفصل إلى خليتين.",
              "<strong>الخلية النباتية — الصفيحة الخلوية (" + ltr("Cell plate") + " — " + ltr("Figure 12.10b") + "):</strong> تمنع الجدران الخلوية الصلبة حدوث أي تفلّج أو تخصّر؛ لذا تتجه <strong>حويصلات مشتقة من جهاز غولجي (" +
                ltr("Vesicles from Golgi apparatus") +
                ")</strong> على طول الأنيبيبات الدقيقة نحو منتصف الخلية وتندمج معاً مكونةً <strong>الصفيحة الخلوية (" +
                ltr("Cell plate") +
                ")</strong>. تنمو الصفيحة وتضيف مواد الجدار الخلوي حتى تندمج حواف غشائها مع الغشاء البلازمي الأصلي، فينتج غشاء بلازمي وجدار خلوي جديد يفصل الخليتين.",
              "<strong>الانشطار الثنائي في بدائيات النوى (" + ltr("Binary fission — Figure 12.12") + "):</strong> هو طريقة التكاثر اللاجنسي في البكتيريا والعتائق (" +
                ltr("Bacteria & Archaea") +
                ") ويعني «الانقسام إلى نصفين». تمتلك معظم البدائيات <strong>كروموسوماً حلقياً واحداً</strong> أصغر بكثير من جينوم حقيقيات النوى، و<strong>لا يتكوّن فيها مغزل انقسامي أبداً (" +
                ltr("NO mitotic spindle") +
                ")</strong>. المراحل الأربع:<br>" +
                "(1) يبدأ تضاعف الـ " + ltr("DNA") + " عند نقطة محددة هي <strong>" + ltr("Origin of replication") + "</strong> فينتج أصلان؛<br>" +
                "(2) مع استمرار التضاعف يتحرك أحد الأصلين بسرعة نحو القطب المقابل بمساعدة بروتينات شبيهة بالأكتين (" + ltr("Actin-like proteins") + ")؛<br>" +
                "(3) يكتمل تضاعف الكروموسوم ويبدأ الغشاء البلازمي بالانغماس للداخل (تساعد فيه بروتينات شبيهة بالتوبولين " + ltr("Tubulin-like proteins") + ") مع ترسيب جدار خلوي جديد؛<br>" +
                "(4) تنفصل الخلية إلى <strong>خليتين بنويتين متطابقتين</strong>.",
              "<strong>تطوّر الانقسام المتساوي (" + ltr("Evolution of mitosis — Figure 12.13") + "):</strong> بما أن بدائيات النوى سبقت حقيقيات النوى بمليارات السنين، فقد تطور " +
                ltr("Mitosis") +
                " تدريجياً من آليات البكتيريا عبر مراحل وسيطة ما زالت تُرى في بعض الطلائعيات والفطريات اليوم:<br>" +
                "• <strong>" + ltr("Bacteria") + ":</strong> بدون نواة وبدون مغزل؛ الأصول تتحرك وتنقسم الخلية بالانشطار الثنائي.<br>" +
                "• <strong>" + ltr("Dinoflagellates") + ":</strong> <strong>الغلاف النووي يبقى سليماً (" + ltr("Intact nuclear envelope") + ")</strong>؛ تتصل الكروموسومات بالغلاف النووي وتمر أنيبيبات سيتوبلازمية عبر أنفاق داخل النواة لتوجيه الفصل.<br>" +
                "• <strong>" + ltr("Diatoms and some yeasts") + ":</strong> <strong>الغلاف النووي يبقى سليماً أيضاً</strong>، لكن المغزل الانقسامي يتكوّن <strong>داخل النواة</strong> (" + ltr("Spindle forms inside intact nucleus") + ").<br>" +
                "• <strong>" + ltr("Most eukaryotes") + ":</strong> يتفتت الغلاف النووي في " + ltr("Prometaphase") + " وتغزو خيوط المغزل النواة."
            ],
            figures: [
              {
                imagePath: "images/study_ch12_fig12_10.png",
                figureRef: "Figure 12.10",
                captionAr: "الشكل " + ltr("12.10") + ": مقارنة الانقسام السيتوبلازمي في الخلية الحيوانية (" + ltr("Cleavage furrow") + ") والنباتية (" + ltr("Cell plate") + ").",
                breakdownPointers: [
                  ltr("(a) Cleavage of an animal cell") + ": حلقة منقبضة من " + ltr("Actin microfilaments + Myosin") + " تعصر الخلية للداخل مكونةً " + ltr("Cleavage furrow") + ".",
                  ltr("(b) Cell plate formation in a plant cell") + ": حويصلات " + ltr("Golgi apparatus") + " تسير على " + ltr("Microtubules") + " وتتجمع بالوسط لبناء " + ltr("Cell plate") + " -> " + ltr("New cell wall") + "."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> حيوان = " +
                  ltr("Cleavage furrow + Microfilaments (Actin)") +
                  " | نبات = " +
                  ltr("Cell plate + Golgi vesicles + Microtubules") +
                  " (بسبب وجود " +
                  ltr("Cell wall") +
                  ")."
              },
              {
                imagePath: "images/study_ch12_fig12_12.png",
                figureRef: "Figure 12.12",
                captionAr: "الشكل " + ltr("12.12") + ": خطوات الانشطار الثنائي (" + ltr("Binary fission") + ") في البكتيريا من " + ltr("1") + " إلى " + ltr("4") + ".",
                breakdownPointers: [
                  ltr("Step 1") + ": بدء تضاعف الكروموسوم الحلقي عند " + ltr("Origin of replication") + " لتكوين نسختين من نقطة الأصل.",
                  ltr("Steps 2 & 3") + ": تحرّك أحد الأصلين للقطب المقابل واستطالة الخلية ثم انغماس الغشاء البلازمي والجدار الخلوي.",
                  ltr("Step 4") + ": خليتان بكتيريتان متطابقتان — لاحظ انعدام وجود نواة أو " + ltr("Mitotic spindle") + " بالكامل!"
                ],
                trapsAndHack:
                  "<strong>فخ JUST:</strong> أي سؤال يذكر " +
                  ltr("Binary fission") +
                  " مع خيار «تكوّن المغزل الانقسامي» (" +
                  ltr("Spindle formation") +
                  ") أو «الاختصار إلى نصف الكروموسومات»: كلاهما خطأ! الانشطار الثنائي <strong>لا يستخدم مغزلاً</strong> وينتج نسختين متطابقتين."
              },
              {
                imagePath: "images/study_ch12_fig12_13.png",
                figureRef: "Figure 12.13",
                captionAr: "الشكل " + ltr("12.13") + ": الفرضية التطورية للانقسام المتساوي من البكتيريا إلى حقيقيات النوى.",
                breakdownPointers: [
                  ltr("(a) Bacteria") + ": لا نواة ولا مغزل.",
                  ltr("(b) Dinoflagellates") + ": غلاف نووي سليم + أنيبيبات تمر في أنفاق خارج النواة.",
                  ltr("(c) Diatoms and some yeasts") + ": غلاف نووي سليم + مغزل يتكوّن <strong>داخل النواة</strong>.",
                  ltr("(d) Most eukaryotes") + ": يتفتت الغلاف النووي وتندمج أنيبيبات المغزل بالكروموسومات."
                ],
                trapsAndHack:
                  "<strong>فخ الامتحان:</strong> المجموعتان اللتان <strong>لا يتفتت فيهما الغلاف النووي</strong> أثناء الانقسام هما <strong>" +
                  ltr("Dinoflagellates") +
                  "</strong> و<strong>" +
                  ltr("Diatoms and some yeasts") +
                  "</strong>؛ والفرق أن المغزل <strong>داخل النواة</strong> في الدياتومات والخمائر."
              }
            ],
            questionIds: [
              "ch12_22",
              "ch12_23",
              "ch12_24",
              "ch12_25",
              "ch12_26",
              "ch12_27",
              "ch12_39",
              "ch12_40",
              "ch12_41",
              "ch12_81",
              "ch12_82",
              "ch12_83"
            ]
          }
        ]
      },
      {
        id: "concept_12_3",
        conceptNumber: "12.3",
        titleEn: "The Eukaryotic Cell Cycle Is Regulated by a Molecular Control System",
        titleAr: "المفهوم " + ltr("12.3") + ": تُنظَّم دورة الخلية حقيقية النوى بواسطة نظام تحكم جزيئي",
        subsections: [
          {
            id: "sub_12_3_a",
            titleEn: "12.3A — Cytoplasmic Signals, Checkpoints, G0 Phase & the Cyclin-Cdk-MPF Clock",
            titleAr: "الإشارات السيتوبلازمية، نقاط التفتيش، الطور " + ltr("G0") + "، وساعة " + ltr("Cyclin / Cdk / MPF"),
            intuitionHtml:
              "تخيّل دورة الخلية مثل غسالة أوتوماتيكية مزوّدة بحساسات أمان (" +
              ltr("Checkpoints") +
              "): لن تنتقل إلى مرحلة العصر (" +
              ltr("M phase") +
              ") إلا إذا أُغلق الباب واكتمل الماء (" +
              ltr("G2 checkpoint") +
              "). ومفتاح تشغيل الغسالة مكون من قطعتين: محرك موجود دائماً بالخلية لكنه نائم واسمه <strong>" +
              ltr("Cdk") +
              "</strong>، ومفتاح وقود يزيد ثم يُكسر في كل دورة واسمه <strong>" +
              ltr("Cyclin") +
              "</strong>؛ عندما يركب الاثنان معاً يتشكل معقد <strong>" +
              ltr("MPF") +
              "</strong> الذي يفتح أبواب الانقسام، ثم يدمّر مفتاح الـ " +
              ltr("Cyclin") +
              " بنفسه لكي تتوقف المرحلة بنظام!",
            bulletsHtml: [
              "<strong>تفاوت وتيرة الانقسام بين خلايا الجسم:</strong> خلايا الجلد تنقسم باستمرار طول الحياة؛ خلايا الكبد تحتفظ بالقدرة على الانقسام لكنها لا تنقسم إلا عند الحاجة (مثلاً لإصلاح جرح)؛ أما الخلايا العصبية الناضجة (" +
                ltr("Mature nerve cells") +
                ") وخلايا العضلات القلبية والهيكلية (" +
                ltr("Muscle cells") +
                ") <strong>فلا تنقسم إطلاقاً في البالغين</strong> لأن عوامل النمو الخاصة بها لا تُصنع في الجسم البالغ. هذا الاختلاف تحكمه إشارات تنظيمية جزيئية (تفلت منها الخلايا السرطانية).",
              "<strong>دليل الإشارات الكيميائية السيتوبلازمية — تجارب دمج الخلايا (" + ltr("Figure 12.14") + "):</strong><br>" +
                "• <strong>التجربة 1 (" + ltr("S + G1") + "):</strong> عند دمج خلية في طور " + ltr("S") + " مع خلية في طور " + ltr("G1") + "، تدخل نواة " + ltr("G1") + " فوراً في طور <strong>" + ltr("S") + "</strong> وتبدأ تصنيع الـ " + ltr("DNA") + ".<br>" +
                "• <strong>التجربة 2 (" + ltr("M + G1") + "):</strong> عند دمج خلية في طور " + ltr("M") + " مع خلية في طور " + ltr("G1") + "، تدخل نواة " + ltr("G1") + " فوراً في طور <strong>" + ltr("M (Mitosis)") + "</strong> وتتكثف كروموسوماتها ويتكسر غلافها النووي <strong>حتى مع أن كروموسوماتها لم تتضاعف بعد</strong>!<br>" +
                "• <strong>الاستنتاج:</strong> أحداث دورة الخلية تديرها جزيئات إشارة كيميائية موجودة في <strong>السيتوبلازم (" + ltr("Cytoplasm") + ")</strong>.",
              "<strong>نقاط التفتيش الثلاث في نظام التحكم (" + ltr("Checkpoints — Figures 12.15 & 12.17") + "):</strong> تخضع الدورة لإشارات داخلية وخارجية عند ثلاث نقاط رئيسية:<br>" +
                "• <strong>(1) نقطة تفتيش " + ltr("G1") + " (تُسمّى " + ltr("Restriction point") + " في خلايا الثدييات — وهي الأهم!):</strong> تتحقق من حجم الخلية والمغذيات وسلامة الـ " + ltr("DNA") + ". إذا استلمت إشارة استمرار (" + ltr("Go-ahead signal") + ") تكمل غالباً " + ltr("S, G2, M") + " وتنقسم؛ وإذا لم تستلمها تخرج من الدورة إلى طور السكون <strong>" + ltr("G0 phase") + "</strong>. <strong>قواعد ذهبية:</strong> معظم خلايا الإنسان في " + ltr("G0") + "؛ تخرج الخلية إلى " + ltr("G0") + " <strong>فقط من " + ltr("G1") + "</strong> (مستحيل من " + ltr("S") + " أو " + ltr("G2") + ")؛ ويمكن استدعاء خلايا مثل الكبد للعودة من " + ltr("G0") + " إلى الدورة بإشارات خارجية، بينما الخلايا العصبية والعضلية تبقى في " + ltr("G0") + " للأبد.<br>" +
                "• <strong>(2) نقطة تفتيش " + ltr("G2") + ":</strong> تتأكد من اكتمال تضاعف الـ " + ltr("DNA") + " وسلامته قبل السماح بدخول " + ltr("M phase") + " عبر " + ltr("MPF") + ".<br>" +
                "• <strong>(3) نقطة تفتيش " + ltr("M") + " (نقطة تفتيش المغزل — إشارة داخلية " + ltr("Internal signal") + "):</strong> تتأكد أن جميع الكروموسومات مرتبطة بشكل صحيح بخيوط المغزل عند " + ltr("Metaphase plate") + " قبل السماح ببدء " + ltr("Anaphase") + ". إذا وُجد كينيتوكور واحد غير مرتبط يرسل «إشارة توقف» تثبط إنزيم <strong>" + ltr("Separase") + "</strong>؛ وفور ارتباط جميع الكينيتوكورات تتوقف إشارة المنع -> ينشط " + ltr("Separase") + " -> يقطع الـ " + ltr("Cohesins") + " -> تنفصل الكروماتيدات الشقيقة بالتساوي (منعاً لزيادة أو نقص الكروموسومات).",
              "<strong>ساعة الخلية الجزيئية: " + ltr("Cyclins, Cdks & MPF") + " (" + ltr("Figure 12.16") + "):</strong><br>" +
                "• <strong>" + ltr("Cdk (Cyclin-dependent kinase)") + ":</strong> إنزيم كيناز يضيف مجموعات فوسفات لبروتينات الهدف لتنشيطها أو تثبيطها. <strong>تركيز الـ " + ltr("Cdk") + " ثابت نسبياً (" + ltr("Constant") + ")</strong> طوال دورة الخلية، لكنه <strong>خامل وحده</strong> ولا ينشط إلا عند ارتباطه بالـ " + ltr("Cyclin") + ".<br>" +
                "• <strong>" + ltr("Cyclin") + ":</strong> بروتين <strong>يتذبذب تركيزه (" + ltr("Fluctuates") + ")</strong> دورياً: يبدأ تصنيعه في <strong>أواخر طور " + ltr("S") + "</strong> ويتراكم طوال " + ltr("G2") + " محمياً من التحلل.<br>" +
                "• <strong>" + ltr("MPF (Maturation-Promoting Factor)") + ":</strong> هو معقّد <strong>" + ltr("Cyclin-Cdk") + "</strong> (" + ltr("M-phase-promoting factor") + "). عندما يتراكم قدر كافٍ منه يدفع الخلية عبر نقطة تفتيش " + ltr("G2") + " إلى " + ltr("M phase") + " بآليتين: (أ) <strong>فسفرة بروتينات الصفيحة النووية (" + ltr("Nuclear lamina") + ") مباشرةً</strong> مما يؤدي لتفتت الغلاف النووي في " + ltr("Prometaphase") + "؛ (ب) تنشيط إنزيمات أخرى مسؤولة عن تكثف الكروموسومات وبناء المغزل.<br>" +
                "• <strong>قمة الـ " + ltr("MPF") + " ونهايته:</strong> يصل نشاط " + ltr("MPF") + " إلى ذروته في <strong>" + ltr("Metaphase") + "</strong> (المنطقة " + ltr("III") + " على منحنى الـ " + ltr("DNA") + "). وخلال <strong>" + ltr("Anaphase (M phase)") + "</strong> يحفّز الـ " + ltr("MPF") + " تحطيم جزيء الـ <strong>" + ltr("Cyclin") + "</strong> الخاص به فتنتهي المرحلة " + ltr("M") + " وتدخل الخلية إلى " + ltr("G1") + "، بينما يُعاد تدوير الـ <strong>" + ltr("Cdk") + "</strong> (يبقى خاملاً حتى يصنع سيكلين جديد)."
            ],
            figures: [
              {
                imagePath: "images/study_ch12_fig12_14.png",
                figureRef: "Figure 12.14",
                captionAr: "الشكل " + ltr("12.14") + ": تجارب دمج الخلايا وإثبات وجود جزيئات تنظيمية سيتوبلازمية تتحكم بانتقال النواة إلى " + ltr("S") + " و" + ltr("M") + ".",
                breakdownPointers: [
                  ltr("Experiment 1 (S + G1)") + ": إشارات سيتوبلازم خلية " + ltr("S") + " أجبرت نواة " + ltr("G1") + " على بدء تضاعف الـ " + ltr("DNA") + " فوراً.",
                  ltr("Experiment 2 (M + G1)") + ": إشارات سيتوبلازم خلية " + ltr("M") + " دفعت نواة " + ltr("G1") + " لدخول الانقسام فوراً وتكثيف كروموسوماتها غير المتضاعفة (" + ltr("Unduplicated") + ")!"
                ],
                trapsAndHack:
                  "<strong>فخ الامتحان:</strong> لا تشترط نواة " +
                  ltr("G1") +
                  " في التجربة " +
                  ltr("2") +
                  " تضاعف الـ " +
                  ltr("DNA") +
                  " أولاً! بل تدخل " +
                  ltr("Mitosis") +
                  " مباشرةً بأمر الإشارات السيتوبلازمية من الخلية " +
                  ltr("M") +
                  "."
              },
              {
                imagePath: "images/study_ch12_fig12_15.png",
                figureRef: "Figure 12.15",
                captionAr: "الشكل " + ltr("12.15") + ": التشبيه الميكانيكي لنظام التحكم الدوري ونقاط التفتيش الثلاث (" + ltr("G1, G2, M") + ").",
                breakdownPointers: [
                  ltr("G1 checkpoint") + ": عند نهاية " + ltr("G1") + " — إذا فُتحت البوابة تستمر الدورة نحو " + ltr("S") + "؛ وإذا أُغلقت تخرج الخلية إلى " + ltr("G0") + ".",
                  ltr("G2 checkpoint") + ": عند نهاية " + ltr("G2") + " — يتحقق من تضاعف الـ " + ltr("DNA") + " عبر تراكم " + ltr("MPF") + ".",
                  ltr("M checkpoint") + ": داخل طور " + ltr("M") + " (بين الاستوائي والانفصالي) — يتحقق من ارتباط جميع الكينيتوكورات بالمغزل."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> " +
                  ltr("3 checkpoints = G1 (Restriction point, most important), G2 (MPF), M (Kinetochore attachment)") +
                  ". لا توجد نقطة تفتيش في منتصف " +
                  ltr("S") +
                  " ضمن المنهج."
              },
              {
                imagePath: "images/ch12_mpf_cycle.png",
                figureRef: "Figure 12.16a & 12.16b (MPF Clock — High-Yield Past Exam)",
                captionAr: "الشكل " + ltr("12.16") + ": تذبذب نشاط " + ltr("MPF") + " وتركيز " + ltr("Cyclin") + " مع ثبات " + ltr("Cdk") + "، والخطوات الجزيئية " + ltr("1–5") + ".",
                breakdownPointers: [
                  ltr("Graph (top)") + ": منحنى " + ltr("Cyclin") + " (البنفسجي) يرتفع تدريجياً من " + ltr("late S -> G2") + " ثم ينهار فجأة في " + ltr("M (Anaphase)") + "؛ ويتبعه نشاط " + ltr("MPF") + " (البرتقالي) الذي يبلغ ذروته في منتصف " + ltr("M (Metaphase)") + ".",
                  ltr("Step 1") + ": بدء تصنيع " + ltr("Cyclin") + " في أواخر " + ltr("S") + " وتراكمه في " + ltr("G2") + " (محمياً من التحلل).",
                  ltr("Steps 2 & 3") + ": ارتباط " + ltr("Cyclin + Cdk = MPF") + " -> اجتياز نقطة " + ltr("G2") + " -> فسفرة " + ltr("Nuclear lamina") + " -> ذروة في " + ltr("Metaphase") + ".",
                  ltr("Steps 4 & 5") + ": في " + ltr("Anaphase") + " يُفكَّك الـ " + ltr("Cyclin") + " لتتوقف " + ltr("M phase") + " وتدخل الخلية " + ltr("G1") + "، بينما يبقى " + ltr("Cdk") + " سليماً لإعادة استخدامه."
                ],
                trapsAndHack:
                  "<strong>أشهر فخ في الشابتر:</strong> من تركيزه <strong>ثابت</strong>؟ <strong>" +
                  ltr("Cdk") +
                  "</strong>! من تركيزه <strong>يتغير/يتذبذب</strong>؟ <strong>" +
                  ltr("Cyclin") +
                  "</strong>! من يحفز تدمير السيكلين في الطور الانفصالي؟ <strong>" +
                  ltr("MPF") +
                  " نفسه</strong>!"
              },
              {
                imagePath: "images/study_ch12_fig12_17.png",
                figureRef: "Figure 12.17",
                captionAr: "الشكل " + ltr("12.17") + ": آلية نقطتَي تفتيش " + ltr("G1 -> G0") + " (إشارات خارجية) و" + ltr("M") + " (إشارة داخلية لارتباط الكروموسومات).",
                breakdownPointers: [
                  ltr("(a) G1 checkpoint") + ": غياب إشارة الاستمرار (ضوء أحمر) يُخرج الخلية فوراً إلى طور السكون " + ltr("G0") + "؛ وجود إشارة استمرار (ضوء أخضر) يكمل الدورة.",
                  ltr("(b) M checkpoint") + ": في " + ltr("Prometaphase") + " وجود كينيتوكورات غير مرتبطة يرسل إشارة توقف تثبط " + ltr("Separase") + "؛ وفي " + ltr("Metaphase") + " ارتباط جميع الكروموسومات يطلق إشارة الانتقال إلى " + ltr("Anaphase") + "."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> لو فقدت الخلية البروتين الحساس عند نقطة " +
                  ltr("M") +
                  " (" +
                  ltr("M checkpoint failure") +
                  ") أو استمر " +
                  ltr("Separase") +
                  " نشطاً قبل الاكتمال -> تنفصل الكروماتيدات عشوائياً فتنتج خلايا بنوية بعدد كروموسومات ناقص أو زائد!"
              }
            ],
            questionIds: [
              "ch12_12",
              "ch12_42",
              "ch12_43",
              "ch12_44",
              "ch12_45",
              "ch12_46",
              "ch12_47",
              "ch12_48",
              "ch12_49",
              "ch12_79",
              "ch12_84",
              "ch12_85"
            ]
          },
          {
            id: "sub_12_3_b",
            titleEn: "12.3B — External Signals (PDGF, Density & Anchorage), Cancer Cells & Treatments",
            titleAr: "الإشارات الخارجية (" + ltr("PDGF") + "، التثبيط بالكثافة، والاعتماد على الارتكاز)، فقدان التحكم في السرطان، والعلاجات",
            intuitionHtml:
              "الخلايا الطبيعية جيران مهذبون يحترمون ثلاث قواعد صارمة: (1) لا تنقسم إلا بدعوة كيميائية رسمية (" +
              ltr("Growth factor / PDGF") +
              ")؛ (2) لا تنقسم وهي طافية في الهواء بل يجب أن تلتصق بسطح صلب (" +
              ltr("Anchorage dependence") +
              ")؛ (3) تتوقف عن الانقسام بمجرد امتلاء السطح بطبقة واحدة (" +
              ltr("Density-dependent inhibition") +
              "). أما الخلية السرطانية فتكسر القواعد الثلاث كلها: تصنع دعواتها لنفسها، تتكدس فوق بعضها في كتل متعددة الطبقات (" +
              ltr("Tumors") +
              ")، ويمكنها الهجرة عبر الدم واللمف إلى أعضاء بعيدة (" +
              ltr("Metastasis") +
              ")!",
            bulletsHtml: [
              "<strong>الإشارات الكيميائية الخارجية — عوامل النمو (" + ltr("Growth factors — Figure 12.18") + "):</strong> بروتينات تفرزها خلايا معينة لتحفيز خلايا أخرى على الانقسام (اكتُشف أكثر من " +
                ltr("50 growth factors") +
                "، ويستجيب كل نوع خلايا لتوليفة خاصة). المثال الكلاسيكي: <strong>" +
                ltr("PDGF (Platelet-Derived Growth Factor)") +
                "</strong> الذي تصنعه الصفائح الدموية (" +
                ltr("Platelets") +
                "): عند الجرح تفرز الصفائح " +
                ltr("PDGF") +
                " فيرتبط بمستقبلاته (من نوع كيناز التيروزين) على خلايا النسيج الضام <strong>" +
                ltr("Fibroblasts") +
                "</strong> -> يطلق مسار توصيل إشارة يجعل الخلية تجتاز نقطة " +
                ltr("G1") +
                " وتنقسم لالتئام الجرح (في المزرعة المخبرية بدون " +
                ltr("PDGF") +
                " لا تنقسم الـ " +
                ltr("Fibroblasts") +
                "؛ وعند إضافته تنقسم بكثافة).",
              "<strong>الإشارات الفيزيائية الخارجية (" + ltr("Figure 12.19a") + "):</strong><br>" +
                "• <strong>التثبيط المعتمد على الكثافة (" + ltr("Density-dependent inhibition") + "):</strong> تتوقف الخلايا الطبيعية المزدحمة عن الانقسام بمجرد تكوين طبقة واحدة متلاصقة (" + ltr("Single layer") + ") نتيجة ارتباط بروتينات السطح ونفاد المغذيات/عوامل النمو؛ وإذا كشطنا جزءاً من الطبقة تعاود الخلايا المجاورة الانقسام حتى تسد الفجوة ثم تتوقف.<br>" +
                "• <strong>الاعتماد على الارتكاز (" + ltr("Anchorage dependence") + "):</strong> لكي تنقسم الخلية الحيوانية الطبيعية يجب أن تكون ملتصقة بركيزة صلبة (" + ltr("Substratum") + " مثل قاع طبق الزراعة مخبرياً، أو النسيج البيني خارج الخلوي " + ltr("Extracellular matrix / ECM") + " داخل الجسم) عبر بروتينات غشائية مرتبطة بالهيكل الخلوي.",
              "<strong>الخلايا السرطانية وفقدان السيطرة (" + ltr("Figure 12.19b") + "):</strong><br>" +
                "• <strong>لا تحتاج عوامل نمو (" + ltr("Growth factors") + ")</strong> للانقسام: فقد تصنع عامل نموها بنفسها، أو تنقل إشارة الانقسام داخلياً دون وجود عامل نمو، أو تحمل خللاً دائماً في نظام التحكم.<br>" +
                "• لا تظهر فيها <strong>لا " + ltr("Density-dependent inhibition") + " ولا " + ltr("Anchorage dependence") + "</strong> فتستمر في التكدس بطبقات متراكبة.<br>" +
                "• <strong>عمر الانقسام ونقطة التوقف (فخام JUST القاتلان):</strong> تنقسم الخلايا الثديية الطبيعية فقط حوالي <strong>" + ltr("20–50") + " مرة</strong> في المزرعة قبل أن تشيخ وتموت (أو تنتحر بـ " + ltr("Apoptosis") + " عند التلف)؛ أما الخلايا السرطانية فـ«خالدة» (" + ltr("Immortal") + ") تنقسم إلى ما لا نهاية إذا توفرت المغذيات (مثل خلايا <strong>" + ltr("HeLa cells") + "</strong> المعزولة عام <strong>" + ltr("1951") + "</strong> من ورم بعنق الرحم وما زالت حية حتى اليوم!). وإذا توقفت الخلية السرطانية عن الانقسام فإنها تتوقف عند <strong>نقاط عشوائية (" + ltr("Random points") + ")</strong> في دورة الخلية، <strong>وليس عند نقاط التفتيش أو " + ltr("G0") + "</strong>!",
              "<strong>التحوّل والورم الحميد مقابل الخبيث والانتشار (" + ltr("Transformation & Metastasis — Figure 12.20") + "):</strong><br>" +
                "• <strong>" + ltr("Transformation") + ":</strong> العملية التي تحوّل خلية طبيعية إلى خلية سرطانية. عادةً يكتشفها جهاز المناعة ويدمرها، فإن أفلتت تشكّل كتلة اسمها <strong>" + ltr("Tumor") + "</strong>.<br>" +
                "• <strong>الورم الحميد (" + ltr("Benign tumor") + "):</strong> تبقى الخلايا الشاذة محصورةً <strong>في موقعها الأصلي فقط</strong> (" + ltr("Original site") + ") وغالباً يمكن استئصاله جراحياً.<br>" +
                "• <strong>الورم الخبيث (" + ltr("Malignant tumor / Cancer") + "):</strong> يغزو الأنسجة المحيطة ويعطل وظائف الأعضاء؛ وتتميز خلاياه بتكاثر مفرط، وأعداد كروموسومات شاذة غالباً، واضطراب في الأيض، وفقدان الارتباط بالخلايا المجاورة والـ " + ltr("ECM") + "، وإفراز إشارات تجذب نمو الأوعية الدموية نحو الورم.<br>" +
                "• <strong>النقيلة / الانتشار (" + ltr("Metastasis") + "):</strong> انتقال الخلايا السرطانية عبر <strong>الأوعية اللمفاوية والدموية (" + ltr("Lymph & Blood vessels") + ")</strong> إلى أجزاء أخرى من الجسم لتأسيس أورام ثانوية.",
              "<strong>علاجات السرطان الحديثة:</strong><br>" +
                "• <strong>الأورام الموضعية (" + ltr("Localized") + "):</strong> تُعالج بـ<strong>الإشعاع عالي الطاقة (" + ltr("High-energy radiation") + ")</strong> الذي يُتلف " + ltr("DNA") + " الخلايا السرطانية بصورة أكبر لعجزها عن إصلاح الـ " + ltr("DNA") + " مقارنة بالخلايا الطبيعية.<br>" +
                "• <strong>الأورام المنتشرة (" + ltr("Metastatic") + "):</strong> تُعالج بـ<strong>العلاج الكيميائي (" + ltr("Chemotherapy") + ")</strong> بأدوية تستهدف الخلايا سريعة الانقسام — مثل دواء <strong>" + ltr("Taxol") + "</strong> الذي يجمّد المغزل الانقسامي بمنع تفكك الأنيبيبات الدقيقة (" + ltr("Prevents microtubule depolymerization") + ") فيوقف الخلية في " + ltr("Metaphase/Anaphase") + "! وسبب الأعراض الجانبية للعلاج الكيميائي (تساقط الشعر، غثيان الأمعاء، ضعف المناعة) هو تضرر الخلايا الطبيعية سريعة الانقسام.<br>" +
                "• <strong>العلاجات الشخصية (" + ltr("Personalized treatments") + "):</strong> تسلسل " + ltr("DNA") + " الورم يتيح تصميم أدوية موجهة بدقة لطفرات ذلك المريض بأعراض جانبية أقل."
            ],
            figures: [
              {
                imagePath: "images/study_ch12_fig12_18.png",
                figureRef: "Figure 12.18",
                captionAr: "الشكل " + ltr("12.18") + ": تجربة عامل النمو " + ltr("PDGF") + " على خلايا الـ " + ltr("Fibroblasts") + " البشرية في المزرعة المخبرية.",
                breakdownPointers: [
                  ltr("Without PDGF") + ": الخلايا ملتصقة بقاع الطبق لكنها تتوقف في " + ltr("G1/G0") + " ولا تنقسم.",
                  ltr("With PDGF") + ": ارتباط " + ltr("PDGF") + " بالمستقبلات يدفع الخلايا لاجتياز نقطة تفتيش " + ltr("G1") + " والانقسام السريع لإغلاق الجروح."
                ],
                trapsAndHack:
                  "<strong>فخ الامتحان:</strong> من يفرز " +
                  ltr("PDGF") +
                  "؟ <strong>الصفائح الدموية (" +
                  ltr("Platelets") +
                  ")</strong>! ومن يستجيب له وينقسم لإغلاق الجرح؟ خلايا <strong>" +
                  ltr("Fibroblasts") +
                  "</strong>!"
              },
              {
                imagePath: "images/study_ch12_fig12_19.png",
                figureRef: "Figure 12.19",
                captionAr: "الشكل " + ltr("12.19") + ": مقارنة استجابة الخلايا الطبيعية (" + ltr("a") + ") والخلايا السرطانية (" + ltr("b") + ") للارتكاز والكثافة.",
                breakdownPointers: [
                  ltr("(a) Normal mammalian cells") + ": تخضع لـ " + ltr("Anchorage dependence") + " (تحتاج " + ltr("Substratum") + ") ولـ " + ltr("Density-dependent inhibition") + " (طبقة واحدة، وتمتلئ الفجوة عند الكشط ثم تتوقف، مع مقياس " + ltr("20 µm") + ").",
                  ltr("(b) Cancer cells") + ": تفقد القاعدتين معاً، فتستمر بالانقسام والتكدس فوق بعضها البعض في كتل غير منتظمة (" + ltr("20 µm") + ")."
                ],
                trapsAndHack:
                  "<strong>أشهر فخين:</strong> (1) إذا توقفت الخلية السرطانية عن الانقسام فإنها تتوقف في <strong>" +
                  ltr("Random points") +
                  "</strong> وليس " +
                  ltr("G0") +
                  "؛ (2) الخلايا الطبيعية تنقسم " +
                  ltr("20–50") +
                  " مرة فقط بينما " +
                  ltr("HeLa (1951)") +
                  " لا تتوقف."
              },
              {
                imagePath: "images/study_ch12_fig12_20.png",
                figureRef: "Figure 12.20",
                captionAr: "الشكل " + ltr("12.20") + ": مراحل تطور ونمو وانتشار (" + ltr("Metastasis") + ") سرطان الثدي.",
                breakdownPointers: [
                  ltr("1. Tumor grows from a single cancer cell") + ": خلية متحوّلة تنقسم بلا رقابة مكوّنةً ورماً غدّياً موضعياً.",
                  ltr("2. Cancer cells invade neighboring tissue") + ": اختراق الغشاء القاعدي والأنسجة المجاورة (أصبح ورماً خبيثاً " + ltr("Malignant") + ").",
                  ltr("3 & 4. Metastasis") + ": دخول الخلايا عبر <strong>" + ltr("Lymph vessel") + "</strong> و<strong>" + ltr("Blood vessel") + "</strong> لتكوين أورام ثانوية (" + ltr("Metastatic tumors") + ") في أعضاء بعيدة."
                ],
                trapsAndHack:
                  "<strong>اختصار &lt;15 ثانية:</strong> بقي بمكانه = " +
                  ltr("Benign") +
                  " (جراحة) | غزا الجوار = " +
                  ltr("Malignant") +
                  " | سافر بالدم أو اللمف لموقع بعيد = " +
                  ltr("Metastasis") +
                  " (يحتاج " +
                  ltr("Chemotherapy") +
                  " مثل " +
                  ltr("Taxol") +
                  ")."
              }
            ],
            questionIds: [
              "ch12_50",
              "ch12_51",
              "ch12_52",
              "ch12_53",
              "ch12_54",
              "ch12_55",
              "ch12_56",
              "ch12_57",
              "ch12_58",
              "ch12_59",
              "ch12_60",
              "ch12_61",
              "ch12_62",
              "ch12_63"
            ]
          }
        ]
      }
    ],

    goldenSummary: {
      titleEn: "Golden Summary — Chapter 12 (1-Hour Pen & Paper Cheat Sheet)",
      titleAr: "الملخص الذهبي للشابتر " + ltr("12") + ": جدول تتبّع الكروموسومات والـ " + ltr("DNA") + " والمقارنات الحاسمة وفخاخ " + ltr("JUST"),
      tableHeadersEn: [
        "Cell Cycle Stage",
        "Chromosomes (2n=4)",
        "Centromeres",
        "Chromatids / DNA Molecules",
        "DNA Mass (Units)",
        "Key Visual & Molecular Event"
      ],
      tableHeadersAr: [
        "Stage (المرحلة)",
        "Chromosomes (2n=4)",
        "Centromeres",
        "Chromatids / DNA",
        "DNA Mass",
        "الحدث المفتاحي بالامتحان"
      ],
      tableRows: [
        [
          "G1 (Interphase)",
          "4 (unduplicated)",
          "4",
          "4 DNA molecules",
          "4 units (Half DNA)",
          "Cell growth; Restriction point; exit to G0 ONLY here"
        ],
        [
          "S (Interphase)",
          "4 (duplicating)",
          "4",
          "4 -> 8 DNA molecules",
          "4 -> 8 units",
          "DNA replication ONLY here; sister chromatids + cohesins form"
        ],
        [
          "G2 (Interphase)",
          "4 (duplicated)",
          "4",
          "8 chromatids",
          "8 units",
          "2 centrosomes; intact nuclear envelope & nucleolus; uncondensed chromatin"
        ],
        [
          "Prophase -> Metaphase",
          "4 (duplicated)",
          "4",
          "8 chromatids",
          "8 units",
          "Condensation -> Prometa envelope fragments -> Meta equator (longest; peak MPF)"
        ],
        [
          "Anaphase (Whole Cell)",
          "8 (DOUBLED!)",
          "8 (DOUBLED!)",
          "8 daughter chromosomes",
          "8 units (total)",
          "Shortest stage; separase cleaves cohesins; kinetochore MT Pac-Man"
        ],
        [
          "Telophase / Post-Cytokinesis (Each Daughter)",
          "4 (unduplicated)",
          "4",
          "4 DNA molecules",
          "4 units",
          "2 identical nuclei; furrow (animal actin) / cell plate (plant Golgi)"
        ],
        {
          isTotal: true,
          cells: [
            "Human Cell Rule (2n = 46)",
            "G1–Meta: 46 | Anaphase: 92",
            "G1–Meta: 46 | Anaphase: 92",
            "G1: 46 | G2–Meta: 92",
            "G1: 1x | G2–Meta: 2x",
            "n divisions -> 2^n cells | Gametes n = 23"
          ]
        }
      ],
      ratiosTitleAr: "المعادلات والمقارنات الحاسمة (حفظ فوري):",
      keyRatiosHtml: [
        "<strong>الحسابات الذهبية:</strong> " +
          ltr("Chromosomes = Centromeres") +
          " دائماً | في " +
          ltr("Anaphase") +
          " يتضاعف عدد الكروموسومات والسنترو ميرات مؤقتاً | " +
          ltr("2n = 10 -> 20 sister chromatids") +
          " في " +
          ltr("Prophase") +
          " | بعد " +
          ltr("n") +
          " انقساماً متساوياً = <strong>" +
          ltr("2^n") +
          "</strong> خلية.",
        "<strong>ساعة التنظيم:</strong> " +
          ltr("Cdk = constant (inactive alone)") +
          " | " +
          ltr("Cyclin = fluctuates (late S -> G2)") +
          " | " +
          ltr("MPF (Cyclin + Cdk)") +
          " يدفع الخلية عبر " +
          ltr("G2") +
          "، يفسفر " +
          ltr("Nuclear lamina") +
          "، يبلغ ذروته في " +
          ltr("Metaphase (Region III)") +
          "، ثم يحطم السيكلين في " +
          ltr("Anaphase") +
          ".",
        "<strong>الانقسام السيتوبلازمي والانشطار:</strong> الحيوان (" +
          ltr("Cleavage furrow + Actin microfilaments + Myosin") +
          ") | النبات (" +
          ltr("Cell plate + Golgi vesicles + Microtubules") +
          "، بلا مريكزات) | البكتيريا (" +
          ltr("Binary fission, circular DNA, Origin of replication, Actin-like, NO spindle") +
          ").",
        "<strong>مناطق منحنى الـ " + ltr("DNA") + ":</strong> " +
          ltr("Region I = G1") +
          " | " +
          ltr("Region II = S") +
          " | " +
          ltr("Region III = G2 + Pro + Prometa + Meta (Highest MPF!)") +
          " | " +
          ltr("Region IV = Ana / Telo / Cytokinesis") +
          " | " +
          ltr("Region V = G1 (2nd cycle)") +
          ".",
        "<strong>الخلية الطبيعية مقابل السرطانية:</strong> الطبيعية تحتاج " +
          ltr("PDGF / Growth factors, Anchorage dependence, Density-dependent inhibition") +
          " وتنقسم " +
          ltr("20–50") +
          " مرة وتتوقف عند " +
          ltr("G1 / G0") +
          "؛ السرطانية تكسر الثلاثة، خالدة (" +
          ltr("HeLa 1951") +
          ")، وتتوقف عند " +
          ltr("Random points") +
          "."
      ],
      trapsTitleAr: "أشهر فخاخ امتحانات " + ltr("JUST") + " في شابتر " + ltr("12") + ":",
      topTrapsHtml: [
        "<strong>فخ نصف كمية الـ " + ltr("DNA") + ":</strong> أي خلية في نسيج نشط انقسامياً تحوي نصف كمية الـ " +
          ltr("DNA") +
          " تكون في <strong>" +
          ltr("G1") +
          "</strong> (احذر فخ " +
          ltr("Prophase I") +
          " أو " +
          ltr("G2") +
          ").",
        "<strong>فخ " + ltr("Cytokinesis") + ":</strong> يبدأ في أواخر " +
          ltr("Anaphase / Telophase") +
          " — إذا جاءت الخيارات " +
          ltr("Interphase / Prophase / G2") +
          " فاختر <strong>" +
          ltr("None of these") +
          "</strong>!",
        "<strong>فخ مكونات الكروموسوم والمغزل:</strong> " +
          ltr("Chromatin / Chromatids / Chromosomes") +
          " كلها مكوّنة من " +
          ltr("DNA + Proteins") +
          " | والـ <strong>" +
          ltr("Centrioles") +
          "</strong> ليست ضرورية لتكوين المغزل!",
        "<strong>فخ أنواع الأنيبيبات الدقيقة:</strong> " +
          ltr("Kinetochore MTs") +
          " <strong>تقصر</strong> عند نهاية الكينيتوكور لسحب الكروماتيدات؛ أما " +
          ltr("Nonkinetochore MTs") +
          " <strong>فتطيل الخلية</strong>.",
        "<strong>فخ البدائيات وتطور الانقسام:</strong> " +
          ltr("Binary fission") +
          " يحدث <strong>بلا مغزل انقسامي</strong>؛ وفي " +
          ltr("Dinoflagellates + Diatoms/yeasts") +
          " يبقى الغلاف النووي سليماً.",
        "<strong>فخ السرطان و" + ltr("Taxol") + ":</strong> الخلية السرطانية تتوقف في <strong>" +
          ltr("Random points") +
          "</strong> (لا " +
          ltr("G0") +
          ")، ودواء " +
          ltr("Taxol") +
          " يمنع تفكك الأنيبيبات فيوقف الانقسام عند الطور الاستوائي/الانفصالي."
      ]
    }
  };

  root.STUDY_MODULES = root.STUDY_MODULES || {};
  root.STUDY_MODULES[12] = STUDY_CH12;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = STUDY_CH12;
  }
})(typeof window !== "undefined" ? window : globalThis);
