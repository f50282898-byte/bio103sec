(function (root) {
  "use strict";

  function ltr(text) {
    return '<span class="ltr-term" dir="ltr">' + text + "</span>";
  }

  var CAMPBELL_GAP60_QUESTIONS = [
    /* ======================================================================
     * CHAPTER 10 (Concepts 10.1–10.5 ONLY) — 15 Questions
     * ==================================================================== */
    {
      id: "gap_ch10_01",
      chapter: 10,
      concept: "10.4",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "A brown fat cell in a hibernating mammal expresses an uncoupling protein (UCP1) that forms a proton channel across the inner mitochondrial membrane, allowing H⁺ to flow back into the matrix without passing through ATP synthase. What happens to O₂ consumption, ATP synthesis, and heat production?",
      options: [
        "O₂ consumption increases, ATP synthesis decreases, and heat production increases",
        "O₂ consumption decreases, ATP synthesis increases, and heat production decreases",
        "Both O₂ consumption and ATP synthesis halt immediately while lactate accumulates",
        "H⁺ accumulates indefinitely in the intermembrane space until the membrane ruptures"
      ],
      correctAnswerText: "O₂ consumption increases, ATP synthesis decreases, and heat production increases",
      wrongReason: "الفخ هو الظن أن توقف تصنيع " + ltr("ATP") + " يوقف استهلاك " + ltr("O₂") + "؛ بل بالعكس، زوال التدرج يزيل الكبح عن السلسلة فتتسارع وتستهلك " + ltr("O₂") + " أكثر!",
      explanation: "قناة فصل الاقتران (" + ltr("uncoupling protein") + ") تسمح بتسرب " + ltr("H⁺") + " إلى الـ " + ltr("matrix") + " متجاوزاً " + ltr("ATP synthase") + "، فتتحرر طاقة التدرج الكيميائي الكهربائي على شكل حرارة (" + ltr("Heat") + ") وينخفض إنتاج " + ltr("ATP") + "، وتتسارع سلسلة نقل الإلكترون لتعويض التدرج فيزداد استهلاك " + ltr("O₂") + ".",
      shortcut: ltr("<15s: Uncoupler / Brown fat → bypasses ATP synthase → ATP ↓ | O₂ ↑ | Heat ↑.")
    },
    {
      id: "gap_ch10_02",
      chapter: 10,
      concept: "10.4",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "In a classic chemiosmosis experiment, isolated mitochondria are first equilibrated in an alkaline pH 8.0 buffer, then rapidly transferred into an acidic pH 4.0 buffer containing ADP and Pᵢ, WITHOUT any NADH, FADH₂, or O₂ present. What is observed immediately after transfer?",
      options: [
        "ATP is synthesized transiently because the artificial pH gradient drives H⁺ through ATP synthase",
        "No ATP is made because the electron transport chain must pump protons first",
        "Pyruvate oxidation accelerates and releases CO₂ inside the buffer",
        "Mitochondria switch to lactic acid fermentation inside the intermembrane space"
      ],
      correctAnswerText: "ATP is synthesized transiently because the artificial pH gradient drives H⁺ through ATP synthase",
      wrongReason: "المشتت الأشهر يربط عمل " + ltr("ATP synthase") + " إجبارياً بوجود " + ltr("O₂") + " و " + ltr("NADH") + "، لكن " + ltr("ATP synthase") + " يستجيب لـ " + ltr("H⁺ gradient") + " وحده!",
      explanation: "نقل الميتوكوندريا من وسط قاعدي (" + ltr("pH 8.0") + " داخل الـ " + ltr("matrix") + ") إلى وسط حامضي (" + ltr("pH 4.0") + " في الحيز بين الغشائي) يخلق مباشرة تدرج بروتونات (" + ltr("proton-motive force") + ") يدفع " + ltr("H⁺") + " عبر " + ltr("ATP synthase") + " لتكوين " + ltr("ATP") + " لحظياً دون الحاجة لـ " + ltr("ETC") + ".",
      shortcut: ltr("<15s: Matrix pH 8 + external pH 4 = artificial H⁺ gradient → transient ATP synthesis without O₂/NADH.")
    },
    {
      id: "gap_ch10_03",
      chapter: 10,
      concept: "10.4",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "During active aerobic respiration in an animal cell, how does the pH of the mitochondrial intermembrane space compare with the pH of the mitochondrial matrix?",
      options: [
        "The intermembrane space has a lower pH (more acidic) than the matrix because ETC complexes pump H⁺ into it",
        "The matrix has a lower pH (more acidic) because the citric acid cycle pumps H⁺ inward",
        "Both compartments maintain identical neutral pH 7.0 throughout oxidative phosphorylation",
        "The intermembrane space has a higher pH (more alkaline) because ATP synthase pumps H⁺ outward"
      ],
      correctAnswerText: "The intermembrane space has a lower pH (more acidic) than the matrix because ETC complexes pump H⁺ into it",
      wrongReason: "العكس الرياضي لـ " + ltr("pH") + " يوقع الطلاب: زيادة تركيز " + ltr("[H⁺]") + " تعني رقم " + ltr("pH") + " أقل (أكثر حموضة) وليس أعلى!",
      explanation: "تقوم معقدات " + ltr("ETC (I, III, IV)") + " بضخ " + ltr("H⁺") + " من الـ " + ltr("matrix") + " إلى الـ " + ltr("intermembrane space") + "؛ لذلك يرتفع تركيز " + ltr("H⁺") + " في الحيز بين الغشائي فيصبح ذا " + ltr("pH") + " أقل (أكثر حموضة) مقارنة بالـ " + ltr("matrix") + ".",
      shortcut: ltr("<15s: High [H⁺] in Intermembrane space = LOWER pH (more acidic) | Matrix = HIGHER pH.")
    },
    {
      id: "gap_ch10_04",
      chapter: 10,
      concept: "10.4",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "Why is the maximum ATP yield from complete aerobic respiration of one glucose molecule listed in Campbell Biology as 30 or 32 ATP rather than a single exact value?",
      options: [
        "Different cell types use different electron shuttles to transfer cytosolic NADH electrons to mitochondrial NAD⁺ or FAD",
        "Glycolysis yields 4 net ATP in liver cells and only 1 net ATP in skeletal muscle cells",
        "Substrate-level phosphorylation in the citric acid cycle uses different numbers of turns in heart vs. brain",
        "The inner mitochondrial membrane is impermeable to water, forcing ATP synthase to hydrolyze GTP"
      ],
      correctAnswerText: "Different cell types use different electron shuttles to transfer cytosolic NADH electrons to mitochondrial NAD⁺ or FAD",
      wrongReason: "الاشتباه بتغيّر ناتج " + ltr("Glycolysis") + " أو عدد دورات كريبس، بينما السبب الأول هو اختلاف ناقل الإلكترونات السيتوسولية (" + ltr("shuttles") + ") عبر الغشاء الداخلي.",
      explanation: "غشاء الميتوكوندريا الداخلي لا يُنفذ " + ltr("NADH") + " السيتوسولي الناتج من " + ltr("Glycolysis") + "؛ فتسلم بعض الخلايا إلكتروناته إلى " + ltr("NAD⁺") + " (محصلة " + ltr("32 ATP") + ") وتسلمها خلايا أخرى إلى " + ltr("FAD") + " (محصلة " + ltr("30 ATP") + ").",
      shortcut: ltr("<15s: 30 vs 32 ATP = Cytosolic NADH shuttles pass electrons to NAD⁺ (→32) or FAD (→30).")
    },
    {
      id: "gap_ch10_05",
      chapter: 10,
      concept: "10.4",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "Beyond differences in cytosolic NADH shuttles, what two additional reasons explain why oxidative phosphorylation yields fractional averages (~2.5 ATP per NADH and ~1.5 ATP per FADH₂)?",
      options: [
        "Non-whole-number H⁺-to-ATP stoichiometry (~10 H⁺ pumped per NADH vs. ~4 H⁺ per ATP) and use of the proton-motive force for pyruvate/Pᵢ transport",
        "Spontaneous conversion of oxygen into CO₂ inside the matrix and random loss of acetyl CoA through nuclear pores",
        "Alternating use of ATP synthase in reverse to pump NADH into the cytosol",
        "Direct oxidation of FADH₂ by Complex I coupled to substrate-level phosphorylation"
      ],
      correctAnswerText: "Non-whole-number H⁺-to-ATP stoichiometry (~10 H⁺ pumped per NADH vs. ~4 H⁺ per ATP) and use of the proton-motive force for pyruvate/Pᵢ transport",
      wrongReason: "الاعتقاد بأن كل بروتون واحد يصنع " + ltr("ATP") + " واحداً؛ في الحقيقة النسب غير صحيحة ووظيفة التدرج لا تقتصر على تصنيع " + ltr("ATP") + ".",
      explanation: "يضخ كل " + ltr("NADH") + " نحو " + ltr("10 H⁺") + "، بينما يلزم نحو " + ltr("4 H⁺") + " لتصنيع وتصدير كل " + ltr("ATP") + " (" + ltr("10 ÷ 4 = 2.5") + ")، كما يُستهلك جزء من " + ltr("proton-motive force") + " في نقل البيروفيت والفوسفات (" + ltr("Pᵢ") + ") إلى الميتوكوندريا.",
      shortcut: ltr("<15s: Fractional 2.5/1.5 = non-integer H⁺/ATP ratio (10/4) + proton gradient powers transport.")
    },
    {
      id: "gap_ch10_06",
      chapter: 10,
      concept: "10.4",
      category: "calculation",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "Roughly what percentage of the total chemical energy in a glucose molecule is captured in ATP by complete aerobic cellular respiration, and what happens to the remaining energy?",
      options: [
        "Approximately 34% is transferred to ATP, and the rest is lost as heat",
        "Approximately 95% is transferred to ATP, and 5% is stored permanently as pyruvate",
        "Approximately 2% is transferred to ATP, and 98% escapes as light energy",
        "Exactly 100% is captured in ATP during coupled oxidative phosphorylation"
      ],
      correctAnswerText: "Approximately 34% is transferred to ATP, and the rest is lost as heat",
      wrongReason: "المبالغة في كفاءة الخلية (مثل " + ltr("95%") + " أو " + ltr("100%") + ") مخالفة للقانون الثاني للديناميكا الحرارية وشرائح التكنو.",
      explanation: "تحفظ الخلية حوالي " + ltr("34%") + " من الطاقة الكامنة في الغلوكوز على شكل روابط " + ltr("ATP") + " (تكفي لـ " + ltr("~32 ATP × 7.3 kcal/mol") + " من أصل " + ltr("686 kcal/mol") + ")، بينما يتحرر الباقي كـ " + ltr("heat") + " تحافظ على حرارة الجسم.",
      shortcut: ltr("<15s: Aerobic cellular respiration efficiency ≈ 34% in ATP; remainder released as heat.")
    },
    {
      id: "gap_ch10_07",
      chapter: 10,
      concept: "10.2",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "Which enzyme catalyzes the key committed, allosterically regulated step of glycolysis (Step 3), and which molecule traps glucose inside the cell via phosphorylation in Step 1?",
      options: [
        "Phosphofructokinase catalyzes Step 3 (inhibited by ATP/citrate, stimulated by AMP); hexokinase phosphorylates glucose in Step 1",
        "Pyruvate kinase catalyzes Step 1; aldolase is allosterically inhibited by oxygen in Step 3",
        "Hexokinase catalyzes Step 10; ATP synthase catalyzes Step 3 inside the cytosol",
        "Aldolase phosphorylates glucose in Step 1; phosphofructokinase releases CO₂ in Step 3"
      ],
      correctAnswerText: "Phosphofructokinase catalyzes Step 3 (inhibited by ATP/citrate, stimulated by AMP); hexokinase phosphorylates glucose in Step 1",
      wrongReason: "الخلط بين وظيفة " + ltr("Hexokinase") + " (الخطوة 1 لحبس الغلوكوز) وإنزيم الضبط الرئيسي " + ltr("Phosphofructokinase") + " (الخطوة 3).",
      explanation: "في الخطوة 1 يفسفر إنزيم " + ltr("Hexokinase") + " الغلوكوز إلى " + ltr("glucose 6-phosphate") + " ليمنع خروجه؛ وفي الخطوة 3 ينظّم إنزيم " + ltr("Phosphofructokinase (PFK)") + " سرعة المسار كاملاً (يثبطه " + ltr("ATP") + " و " + ltr("citrate") + " وينشطه " + ltr("AMP") + ").",
      shortcut: ltr("<15s: Step 1 trap = Hexokinase | Step 3 pacemaker = Phosphofructokinase (PFK).")
    },
    {
      id: "gap_ch10_08",
      chapter: 10,
      concept: "10.2",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "At the end of the energy investment phase of glycolysis (Steps 4 and 5), fructose 1,6-bisphosphate is cleaved by aldolase and converted into how many molecules that enter the energy payoff phase?",
      options: [
        "Two molecules of glyceraldehyde 3-phosphate (G3P), after isomerase converts DHAP into a second G3P",
        "Two molecules of acetyl CoA and two molecules of CO₂",
        "One molecule of oxaloacetate and one molecule of citrate",
        "Four molecules of pyruvate directly inside the mitochondrial matrix"
      ],
      correctAnswerText: "Two molecules of glyceraldehyde 3-phosphate (G3P), after isomerase converts DHAP into a second G3P",
      wrongReason: "الظن بأن " + ltr("DHAP") + " يُطرح كفضلات أو يدخل كريبس مباشرة؛ بل يتحول بالـ " + ltr("isomerase") + " إلى " + ltr("G3P") + " ثانٍ.",
      explanation: "يقسم إنزيم " + ltr("Aldolase") + " السكر السداسي المفسفر إلى ثلاثيَّين هما " + ltr("G3P") + " و " + ltr("DHAP") + "، ثم يحول " + ltr("Isomerase") + " جزيء " + ltr("DHAP") + " إلى " + ltr("G3P") + "، فتدخل جزيئتان من " + ltr("G3P") + " مرحلة الحصاد (" + ltr("Payoff phase") + ").",
      shortcut: ltr("<15s: Step 4 Aldolase → G3P + DHAP | Step 5 Isomerase → 2 G3P enter Payoff phase.")
    },
    {
      id: "gap_ch10_09",
      chapter: 10,
      concept: "10.2",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "During Step 9 and Step 10 of glycolysis (per glucose molecule), which events occur in sequence?",
      options: [
        "Enolase removes 2 H₂O to form phosphoenolpyruvate (PEP), and then pyruvate kinase transfers phosphate to ADP forming 2 ATP and 2 pyruvate",
        "Pyruvate dehydrogenase removes 2 CO₂, and then ATP synthase generates 26 ATP",
        "Hexokinase consumes 2 ATP, and citrate is isomerized into isocitrate",
        "Acetaldehyde oxidizes 2 NADH to regenerate NAD⁺ and produce 2 ethanol"
      ],
      correctAnswerText: "Enolase removes 2 H₂O to form phosphoenolpyruvate (PEP), and then pyruvate kinase transfers phosphate to ADP forming 2 ATP and 2 pyruvate",
      wrongReason: "نسيان مصدر جزيئي " + ltr("2 H₂O") + " في " + ltr("Glycolysis") + " (تُنتج في الخطوة 9 بواسطة " + ltr("Enolase") + ")، أو نسبة البيروفيت لإنزيمات الميتوكوندريا.",
      explanation: "في الخطوة 9 ينزع إنزيم " + ltr("Enolase") + " جزيئي ماء (" + ltr("2 H₂O") + ") مكوناً " + ltr("PEP") + " عالي الطاقة، ثم في الخطوة 10 ينقل إنزيم " + ltr("Pyruvate kinase") + " الفوسفات إلى " + ltr("ADP") + " لصنع " + ltr("2 ATP") + " و " + ltr("2 Pyruvate") + ".",
      shortcut: ltr("<15s: Glycolysis Step 9 (Enolase) → 2 H₂O + PEP | Step 10 (Pyruvate kinase) → ATP + Pyruvate.")
    },
    {
      id: "gap_ch10_10",
      chapter: 10,
      concept: "10.5",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "Which evidence best supports Campbell's conclusion that glycolysis is an ancient metabolic pathway that evolved in early prokaryotes long before mitochondria or significant atmospheric O₂ existed?",
      options: [
        "Glycolysis occurs in the cytosol without membrane-enclosed organelles, does not require O₂, and is shared by virtually all organisms",
        "Glycolysis operates exclusively inside mitochondrial cristae and uses O₂ as its terminal electron acceptor",
        "Glycolysis evolved only in multicellular eukaryotes alongside alternation of generations",
        "Glycolysis yields 32 ATP per glucose only when chloroplasts are exposed to sunlight"
      ],
      correctAnswerText: "Glycolysis occurs in the cytosol without membrane-enclosed organelles, does not require O₂, and is shared by virtually all organisms",
      wrongReason: "الخلط بين بساطة " + ltr("Glycolysis") + " ومتطلبات الميتوكوندريا والأكسجين في المراحل اللاحقة.",
      explanation: "تعمل " + ltr("Glycolysis") + " في " + ltr("Cytosol") + " دون عضيات غشائية ودون الحاجة إلى " + ltr("O₂") + "، وتوجد في جميع أشكال الحياة تقريباً، مما يثبت أنها أقدم استقلاب طاقي تطور قبل ظهور " + ltr("O₂") + " في الغلاف الجوي.",
      shortcut: ltr("<15s: Ancient Glycolysis proof = Cytosol + NO O₂ + NO organelles + universal in life.")
    },
    {
      id: "gap_ch10_11",
      chapter: 10,
      concept: "10.3",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "A strictly aerobic bacterium carries out complete cellular respiration from glucose to CO₂ and H₂O. Where do pyruvate oxidation and the citric acid cycle take place inside this bacterium?",
      options: [
        "Both take place in the bacterial cytosol, while the electron transport chain is embedded in the plasma membrane",
        "Pyruvate oxidation occurs in the cytosol, and the citric acid cycle occurs inside mitochondrial matrix",
        "Both occur inside the bacterial nuclear envelope alongside ATP synthase",
        "Both occur across the outer cell wall using peptidoglycan as an electron carrier"
      ],
      correctAnswerText: "Both take place in the bacterial cytosol, while the electron transport chain is embedded in the plasma membrane",
      wrongReason: "تعميم وجود " + ltr("Mitochondrial matrix") + " على البكتيريا؛ بدائيات النوى تفتقر تماماً للميتوكوندريا!",
      explanation: "في بدائيات النوى (" + ltr("Prokaryotes") + "): تجري مراحل " + ltr("Glycolysis + Pyruvate oxidation + Citric acid cycle") + " جميعها في " + ltr("Cytosol") + "، بينما يقع " + ltr("ETC + ATP synthase") + " في الغشاء البلازمي (" + ltr("Plasma membrane") + ").",
      shortcut: ltr("<15s: Prokaryote = Cytosol (Glycolysis + Pyr Ox + Krebs) | Plasma membrane (ETC + Chemiosmosis).")
    },
    {
      id: "gap_ch10_12",
      chapter: 10,
      concept: "10.4",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "In the mitochondrial electron transport chain (Figure 10.13), which mobile carrier is the ONLY non-protein component, moving hydrophobically within the lipid bilayer from Complexes I and II to Complex III?",
      options: [
        "Ubiquinone (Coenzyme Q)",
        "Cytochrome c (Cyt c)",
        "Cytochrome a₃ in Complex IV",
        "Flavin mononucleotide (FMN) inside Complex I"
      ],
      correctAnswerText: "Ubiquinone (Coenzyme Q)",
      wrongReason: "الخلط بين " + ltr("Ubiquinone (Q)") + " (جزيء كاره للماء غير بروتيني داخل الغشاء) و " + ltr("Cytochrome c") + " (بروتين سطحي).",
      explanation: "تذكر شرائح التكنو وكامبل صراحة أن " + ltr("Ubiquinone (Q)") + " هو جزيء دهني صغير كاره للماء وليس بروتيناً، وهو الناقل المتحرك الوحيد غير البروتيني داخل " + ltr("ETC") + "، بينما بقية السلسلة (بما فيها " + ltr("Cyt c") + ") بروتينات.",
      shortcut: ltr("<15s: ONLY non-protein mobile carrier in ETC = Ubiquinone (Q) | Surface protein carrier = Cyt c.")
    },
    {
      id: "gap_ch10_13",
      chapter: 10,
      concept: "10.4",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "Why does one molecule of mitochondrial NADH yield more ATP (~2.5) during oxidative phosphorylation than one molecule of FADH₂ (~1.5)?",
      options: [
        "FADH₂ donates electrons to Complex II (lower energy level), which does NOT pump protons, bypassing Complex I",
        "FADH₂ donates electrons directly to ATP synthase without entering the electron transport chain",
        "NADH donates electrons directly to O₂ at Complex I while FADH₂ stops at Ubiquinone",
        "Each FADH₂ molecule carries only one electron instead of two electrons"
      ],
      correctAnswerText: "FADH₂ donates electrons to Complex II (lower energy level), which does NOT pump protons, bypassing Complex I",
      wrongReason: "الاعتقاد بأن " + ltr("FADH₂") + " يحمل إلكتروناً واحداً أو يتجاوز " + ltr("ETC") + "؛ في الواقع يمر بـ " + ltr("Complex II") + " ثم III و IV لكن " + ltr("Complex II") + " لا يضخ بروتونات!",
      explanation: "يسلّم " + ltr("NADH") + " إلكتروناته إلى " + ltr("Complex I") + " فتُضخ البروتونات عند المعقدات " + ltr("I, III, IV") + "؛ أما " + ltr("FADH₂") + " فيسلّمها إلى " + ltr("Complex II") + " (الذي لا يضخ " + ltr("H⁺") + ")، فتمر فقط عبر " + ltr("III") + " و " + ltr("IV") + " فينخفض الضخ وينخفض " + ltr("ATP") + ".",
      shortcut: ltr("<15s: NADH pumps at I, III, IV (~2.5 ATP) | FADH₂ starts at Complex II (NO H⁺ pump) → III, IV (~1.5 ATP).")
    },
    {
      id: "gap_ch10_14",
      chapter: 10,
      concept: "10.5",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "In fermentation pathways (Figure 10.17), what are the immediate oxidizing agents (final electron acceptors for NADH) in alcohol fermentation and lactic acid fermentation, respectively?",
      options: [
        "Acetaldehyde in alcohol fermentation (after CO₂ release); Pyruvate in lactic acid fermentation (no CO₂ released)",
        "Ethanol in alcohol fermentation; Lactate in lactic acid fermentation",
        "Oxygen (O₂) in alcohol fermentation; Sulfate (SO₄²⁻) in lactic acid fermentation",
        "Pyruvate in alcohol fermentation; Acetaldehyde in lactic acid fermentation"
      ],
      correctAnswerText: "Acetaldehyde in alcohol fermentation (after CO₂ release); Pyruvate in lactic acid fermentation (no CO₂ released)",
      wrongReason: "اختيار الناتج النهائي (" + ltr("Ethanol / Lactate") + ") بدلاً من المادة المستقبِلة للإلكترون (" + ltr("Acetaldehyde / Pyruvate") + ").",
      explanation: "في التخمر الكحولي يُنزع " + ltr("CO₂") + " أولاً من " + ltr("Pyruvate") + " ليصبح " + ltr("Acetaldehyde") + "، ثم يختزله " + ltr("NADH") + " إلى " + ltr("Ethanol") + ". وفي التخمر اللبني يقبل " + ltr("Pyruvate") + " نفسه إلكترونات " + ltr("NADH") + " مباشرة ليصبح " + ltr("Lactate") + " دون خروج " + ltr("CO₂") + ".",
      shortcut: ltr("<15s: Alcohol e⁻ acceptor = Acetaldehyde (after CO₂ out) | Lactic acid e⁻ acceptor = Pyruvate (0 CO₂).")
    },
    {
      id: "gap_ch10_15",
      chapter: 10,
      concept: "10.5",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "A facultative anaerobe (such as yeast or many bacteria) is transferred from an anaerobic glucose medium to an aerobic glucose medium while maintaining the same ATP production rate. What happens to its rate of glucose consumption?",
      options: [
        "Glucose consumption drops sharply because aerobic respiration yields ~15–16 times more ATP per glucose than fermentation",
        "Glucose consumption increases 16-fold because O₂ inhibits glycolysis enzymes",
        "The organism dies immediately because facultative anaerobes are poisoned by O₂",
        "Glucose consumption remains unchanged because fermentation and aerobic respiration yield equal ATP"
      ],
      correctAnswerText: "Glucose consumption drops sharply because aerobic respiration yields ~15–16 times more ATP per glucose than fermentation",
      wrongReason: "الخلط بين " + ltr("Obligate anaerobes") + " (تُسمم بالـ " + ltr("O₂") + ") و " + ltr("Facultative anaerobes") + " (تبدّل مسارها بكفاءة أعلى بوجود " + ltr("O₂") + ").",
      explanation: "الكائن اختياري اللاهوائية (" + ltr("Facultative anaerobe") + ") ينتج " + ltr("~30–32 ATP") + " هوائياً مقابل " + ltr("2 ATP") + " فقط بالتخمر؛ لذا لتحقيق نفس القدر من الـ " + ltr("ATP") + " يستهلك كمية غلوكوز أقل بكثير في وجود " + ltr("O₂") + " (عكس " + ltr("Obligate anaerobe") + " الذي يقتله " + ltr("O₂") + ").",
      shortcut: ltr("<15s: Facultative anaerobe + O₂ → ~32 ATP/glucose → needs ~16× LESS glucose (Pasteur effect)!")
    },

    /* ======================================================================
     * CHAPTER 12 (Concepts 12.1–12.3) — 15 Questions
     * ==================================================================== */
    {
      id: "gap_ch12_01",
      chapter: 12,
      concept: "12.3",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "How does activated MPF (Maturation-Promoting Factor, a cyclin-Cdk complex) molecularly trigger the fragmentation of the nuclear envelope at the G₂/M transition?",
      options: [
        "MPF acts as a kinase that directly and indirectly phosphorylates nuclear lamina proteins, causing the nuclear envelope to disassemble",
        "MPF digests nuclear membrane phospholipids using lysosomal lipases",
        "MPF activates separase in G₂ to cleave cohesins along chromosome arms before prophase",
        "MPF inhibits Cdk synthesis so the cell exits permanently into G₀"
      ],
      correctAnswerText: "MPF acts as a kinase that directly and indirectly phosphorylates nuclear lamina proteins, causing the nuclear envelope to disassemble",
      wrongReason: "الظن أن " + ltr("MPF") + " إنزيم هاضم للغشاء أو منشّط لـ " + ltr("separase") + "؛ بل هو " + ltr("protein kinase") + " يفسفر بروتينات الدعامة النووية!",
      explanation: "يُسمى الـ " + ltr("MPF") + " عامل تنضيج الطور الانقسامي وهو معقد " + ltr("Cyclin-Cdk") + "؛ عندما يرتفع نشاطه عند حدود " + ltr("G₂/M") + " يفسفر مباشرة وغير مباشرة بروتينات الـ " + ltr("nuclear lamina") + " فتتفكك الصفيحة ويتجزأ الغلاف النووي في " + ltr("Prometaphase") + ".",
      shortcut: ltr("<15s: MPF = Cyclin-Cdk kinase → phosphorylates NUCLEAR LAMINA → nuclear envelope fragments.")
    },
    {
      id: "gap_ch12_02",
      chapter: 12,
      concept: "12.3",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "In Rao and Johnson's cytoplasmic-signal experiment, a cell actively in mitosis (M phase) is fused with an interphase cell still in G₁. Why do the chromosomes of the G₁ nucleus appear condensed yet SINGLE-stranded (unduplicated)?",
      options: [
        "Cytoplasmic MPF from the M-phase cell forces immediate premature chromatin condensation before the G₁ nucleus ever undergoes S phase",
        "M-phase cytoplasm immediately degrades half of the G₁ DNA by apoptosis",
        "The G₁ nucleus undergoes Meiosis II immediately upon cytoplasmic mixing",
        "Mitosis in mammalian cells normally begins without DNA replication in S phase"
      ],
      correctAnswerText: "Cytoplasmic MPF from the M-phase cell forces immediate premature chromatin condensation before the G₁ nucleus ever undergoes S phase",
      wrongReason: "نسيان أن خلية " + ltr("G₁") + " لم تمر بطور " + ltr("S") + " بعد، فتظهر كروموسوماتها عند التكثف القسري مفردة الكروماتيد لا مضاعفة!",
      explanation: "احتوت سيتوبلازما خلية " + ltr("M") + " على " + ltr("MPF") + " نشط دفع نواة " + ltr("G₁") + " مباشرة إلى تكثيف الكروماتين (" + ltr("premature chromosome condensation") + ") دون المرور بطور " + ltr("S") + "؛ لذا ظهرت الكروموسومات متكثفة ولكن بكروماتيد واحد مفرد.",
      shortcut: ltr("<15s: M + G₁ fusion → MPF triggers premature condensation BEFORE S phase → condensed single chromatids.")
    },
    {
      id: "gap_ch12_03",
      chapter: 12,
      concept: "12.2",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "In Gary Gorbsky's classic photobleaching experiment (Figure 12.9) tracking chromosomes moving poleward during anaphase, the marked segment on kinetochore microtubules stayed stationary relative to the poles while chromosomes approached it. What did this prove?",
      options: [
        "Chromosomes are 'walked' poleward by kinetochore motor proteins as microtubules disassemble at their kinetochore ends",
        "Microtubules disassemble exclusively at the centrosome (spindle pole) end, reeling chromosomes in like a fishing line",
        "Microtubules elongate during anaphase without depolymerizing anywhere",
        "Actin microfilaments inside the centromere pull chromatids independently of microtubules"
      ],
      correctAnswerText: "Chromosomes are 'walked' poleward by kinetochore motor proteins as microtubules disassemble at their kinetochore ends",
      wrongReason: "التخيل الشائع لصنارة الصيد (" + ltr("reeling in at centrosome") + ") أثبته غوربسكي خطأً؛ التفكك يحدث عند الـ " + ltr("kinetochore end") + "!",
      explanation: "بقيت العلامة المبيَّضة ثابتة مكانها ولم تقترب من القطب، بل اقتربت الكروموسومات منها حتى اختفى الجزء بين الكروموسوم والعلامة؛ وهذا يثبت أن أنابيب الـ " + ltr("kinetochore") + " تتفكك عند طرف الـ " + ltr("kinetochore") + " أثناء سير البروتينات الحركية عليها (آلية الـ " + ltr("Pacman") + ").",
      shortcut: ltr("<15s: Gorbsky experiment → bleach mark stationary → MTs shorten at KINETOCHORE end (motor proteins walk).")
    },
    {
      id: "gap_ch12_04",
      chapter: 12,
      concept: "12.2",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "A researcher treats dividing human cells with Taxol, a drug that stabilizes microtubules and completely prevents their depolymerization. In which mitotic stage will the cells become arrested?",
      options: [
        "Metaphase (cells reach metaphase alignment, or fail M checkpoint/anaphase poleward movement)",
        "Telophase (cytokinesis completes normally without chromosome separation)",
        "S phase (DNA replication requires microtubule disassembly)",
        "G₀ phase (cells exit the cell cycle permanently)"
      ],
      correctAnswerText: "Metaphase (cells reach metaphase alignment, or fail M checkpoint/anaphase poleward movement)",
      wrongReason: "الاعتقاد بأن عدم تفكك الأنيبيبات يوقف الطور التمهيدي أو " + ltr("S") + "؛ بل يتجمع المغزل وتصطف الكروموسومات ثم تعجز عن الانفصال في " + ltr("Metaphase/Anaphase") + "!",
      explanation: "أدوية تثبيت الأنيبيبات الدقيقة مثل " + ltr("Taxol") + " تمنع تقصير أنابيب الـ " + ltr("kinetochore") + " اللازم لـ " + ltr("Anaphase") + "، كما أن أدوية منع تجمع المغزل توقف الخلايا قبل الانفصال، فتتراكم الخلايا موقوفة عند " + ltr("Metaphase") + ".",
      shortcut: ltr("<15s: Taxol (blocks MT disassembly) or Colchicine → arrests dividing cells at METAPHASE.")
    },
    {
      id: "gap_ch12_05",
      chapter: 12,
      concept: "12.2",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "Cytochalasin B is a drug that disrupts actin microfilament polymerization and therefore blocks formation of the contractile ring in animal cells. If dividing animal cells undergo mitosis in the presence of Cytochalasin B, what is the outcome?",
      options: [
        "Mitosis (nuclear division) completes normally, producing a large cell containing two (or multiple) nuclei",
        "The mitotic spindle fails to assemble and cells arrest in prophase",
        "Cohesins cannot be cleaved at anaphase, preventing chromatid separation",
        "A rigid plant-like cell plate forms instead of a cleavage furrow"
      ],
      correctAnswerText: "Mitosis (nuclear division) completes normally, producing a large cell containing two (or multiple) nuclei",
      wrongReason: "الخلط بين وظيفة الأنيبيبات الدقيقة (" + ltr("Microtubules") + " = المغزل والانقسام النووي) وخيوط الأكتين (" + ltr("Actin microfilaments") + " = الـ " + ltr("Cytokinesis") + " في الحيوان).",
      explanation: "تعتمد حركة الكروموسومات (المغزل) على " + ltr("microtubules") + " فلا تتأثر بـ " + ltr("Cytochalasin B") + "، بينما يعتمد التخصر السيتوبلازمي الحيواني (" + ltr("cleavage furrow") + ") على الأكتين (" + ltr("actin microfilaments") + ")؛ فيكتمل الانقسام النووي بلا انقسام سيتوبلازمي وتنتج خلية كبيرة متعددة النوى!",
      shortcut: ltr("<15s: Cytochalasin B blocks actin → blocks cytokinesis (NOT mitosis) → large multinucleated cell.")
    },
    {
      id: "gap_ch12_06",
      chapter: 12,
      concept: "12.2",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "If a chemical inhibitor specifically blocks the fusion of Golgi-derived vesicles along the equator of a dividing plant cell during telophase, what process fails?",
      options: [
        "Cell plate formation during plant cytokinesis, leaving a binucleated plant cell",
        "Cleavage furrow ingression by an actin-myosin contractile ring",
        "Replication of DNA during the preceding S phase",
        "Kinetochore attachment during prometaphase"
      ],
      correctAnswerText: "Cell plate formation during plant cytokinesis, leaving a binucleated plant cell",
      wrongReason: "الخلط بين " + ltr("Cleavage furrow") + " الحيواني و " + ltr("Cell plate") + " النباتي المبني من حويصلات غولجي.",
      explanation: "في الخلية النباتية (التي تملك جداراً خلوياً صلباً) تتجمع حويصلات غولجي (" + ltr("Golgi-derived vesicles") + ") في المنتصف لتندمج وتكوّن صفيحة خلوية (" + ltr("cell plate") + ")، ومنع اندماجها يعطل " + ltr("cytokinesis") + " النباتي.",
      shortcut: ltr("<15s: Golgi vesicles blocked in plant telophase → NO cell plate → binucleated cell.")
    },
    {
      id: "gap_ch12_07",
      chapter: 12,
      concept: "12.2",
      category: "calculation",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "A diploid animal cell (2n = 8) contains 4 ng of DNA in G₁ phase. At metaphase of mitosis, how many chromosomes, sister chromatids, and ng of DNA does this cell contain?",
      options: [
        "8 chromosomes, 16 sister chromatids, and 8 ng of DNA",
        "16 chromosomes, 16 sister chromatids, and 8 ng of DNA",
        "8 chromosomes, 8 sister chromatids, and 4 ng of DNA",
        "4 chromosomes, 8 sister chromatids, and 8 ng of DNA"
      ],
      correctAnswerText: "8 chromosomes, 16 sister chromatids, and 8 ng of DNA",
      wrongReason: "الظن أن تضاعف الـ " + ltr("DNA") + " في طور " + ltr("S") + " يضاعف عدد الكروموسومات؛ العدد الكروموسومي يظل " + ltr("8") + " حتى ينفصل السنترومير في " + ltr("Anaphase") + "!",
      explanation: "بعد طور " + ltr("S") + " وحتى " + ltr("Metaphase") + ": تتضاعف كمية الـ " + ltr("DNA") + " من " + ltr("4 ng → 8 ng") + "، ويتكون كل كروموسوم من كروماتيدين شقيقين (" + ltr("8 × 2 = 16 sister chromatids") + ")، لكن عدد الكروموسومات يظل " + ltr("8") + " لأن الشقيقين مرتبطان بالسنترومير نفسه.",
      shortcut: ltr("<15s: G₁ (8 chrom, 4 ng) → S/G₂/Metaphase = STILL 8 chrom | 16 chromatids | 8 ng DNA.")
    },
    {
      id: "gap_ch12_08",
      chapter: 12,
      concept: "12.2",
      category: "calculation",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "Consider the same diploid cell (2n = 8, with 4 ng of DNA in G₁) once sister chromatids have separated during anaphase of mitosis (prior to cytokinesis). How many chromosomes, centromeres, and ng of DNA are inside this single cell?",
      options: [
        "16 chromosomes, 16 centromeres, and 8 ng of DNA",
        "8 chromosomes, 8 centromeres, and 8 ng of DNA",
        "8 chromosomes, 16 centromeres, and 4 ng of DNA",
        "16 chromosomes, 8 centromeres, and 16 ng of DNA"
      ],
      correctAnswerText: "16 chromosomes, 16 centromeres, and 8 ng of DNA",
      wrongReason: "نسيان أن كل كروماتيد شقيق يصبح كروموسوماً مستقلاً بذاته فور انفصاله في " + ltr("Anaphase") + "!",
      explanation: "بمجرد قطع الـ " + ltr("Cohesins") + " في " + ltr("Anaphase") + " يصبح كل كروماتيد سابق كروموسوماً بنوياً (" + ltr("daughter chromosome") + ") له سنتروميره الخاص، فيقفز العدد داخل الخلية الواحدة مؤقتاً من " + ltr("8 → 16 chromosomes") + " و " + ltr("16 centromeres") + " مع بقاء كتلة الـ " + ltr("DNA = 8 ng") + " قبل انقسام السيتوبلازم.",
      shortcut: ltr("<15s: Anaphase (before cytokinesis) DOUBLES chromosome & centromere count: 8 → 16, DNA still 8 ng.")
    },
    {
      id: "gap_ch12_09",
      chapter: 12,
      concept: "12.2",
      category: "calculation",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "A single diploid cell (2n = 8, 4 ng DNA in G₁) undergoes 4 consecutive rounds of normal mitosis and cytokinesis. How many daughter cells are present at the end, and what is the chromosome count and DNA mass per cell?",
      options: [
        "16 cells, each with 8 chromosomes and 4 ng of DNA",
        "8 cells, each with 8 chromosomes and 4 ng of DNA",
        "16 cells, each with 4 chromosomes and 2 ng of DNA",
        "32 cells, each with 16 chromosomes and 8 ng of DNA"
      ],
      correctAnswerText: "16 cells, each with 8 chromosomes and 4 ng of DNA",
      wrongReason: "الضرب الخطأ " + ltr("4 × 2 = 8") + " بدل الأسس " + ltr("2⁴ = 16") + "، أو الخلط مع المنصف بتنصيف الكروموسومات.",
      explanation: "الميتوزي يحافظ على المطابقة الجينية (" + ltr("2n = 8") + " و " + ltr("4 ng DNA") + ") في كل جيل، وعدد الخلايا بعد " + ltr("n") + " انقسام ميتوزي من خلية واحدة يساوي " + ltr("2ⁿ") + "، أي " + ltr("2⁴ = 16") + " خلية.",
      shortcut: ltr("<15s: n mitotic divisions → 2ⁿ cells (2⁴ = 16), identical 2n = 8 & 4 ng DNA.")
    },
    {
      id: "gap_ch12_10",
      chapter: 12,
      concept: "12.3",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "What is the internal molecular mechanism of the M checkpoint that prevents premature entry into anaphase if even a single chromosome is not attached to kinetochore microtubules from both poles?",
      options: [
        "Unattached kinetochores keep an internal regulatory complex inactive, keeping separase inhibited until all kinetochores attach",
        "Unattached kinetochores stimulate MPF to synthesize extra cyclin inside the Golgi apparatus",
        "Attached kinetochores secrete PDGF into the extracellular matrix to trigger cytokinesis",
        "Unattached kinetochores permanently move the cell back into G₀ phase"
      ],
      correctAnswerText: "Unattached kinetochores keep an internal regulatory complex inactive, keeping separase inhibited until all kinetochores attach",
      wrongReason: "الخلط بين الإشارة الداخلية لنقطة " + ltr("M") + " (عبر الكينيتوكور و " + ltr("separase") + ") والإشارات الخارجية مثل " + ltr("PDGF") + ".",
      explanation: "طالما بقيت أي " + ltr("kinetochore") + " غير مرتبطة بأنيبيبات المغزل، فإنها ترسل إشارة توقف داخلية تبقي إنزيم " + ltr("separase") + " مثبَّطاً؛ وعندما ترتبط جميعها تنشط بروتينات لتفعيل " + ltr("separase") + " فيقطع الـ " + ltr("cohesins") + " وتبدأ " + ltr("Anaphase") + ".",
      shortcut: ltr("<15s: M checkpoint internal signal = unattached kinetochores keep SEPARASE inhibited.")
    },
    {
      id: "gap_ch12_11",
      chapter: 12,
      concept: "12.3",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "Which contrast correctly distinguishes mature human nerve/muscle cells from human liver cells regarding the G₀ nondividing phase?",
      options: [
        "Mature nerve and muscle cells stay permanently in G₀, whereas liver cells remain in G₀ unless called back into the cell cycle by external growth factors",
        "Liver cells are permanently locked in G₀, whereas mature nerve cells divide continuously without growth factors",
        "Both nerve and muscle cells bypass G₁ and remain arrested permanently at the M checkpoint",
        "Cancer cells enter G₀ whenever their telomeres shorten or nutrients run low"
      ],
      correctAnswerText: "Mature nerve and muscle cells stay permanently in G₀, whereas liver cells remain in G₀ unless called back into the cell cycle by external growth factors",
      wrongReason: "الظن أن كل خلايا " + ltr("G₀") + " لا تعود للانقسام أبداً؛ خلايا الكبد (" + ltr("liver cells") + ") مثال كامبل الشهير للعودة من " + ltr("G₀") + "!",
      explanation: "معظم خلايا الجسم تكون في " + ltr("G₀") + ": خلايا الأعصاب والعضلات الناضجة لا تعود للانقسام إطلاقاً، بينما خلايا الكبد تبقى في " + ltr("G₀") + " ويمكن استدعاؤها للانقسام (" + ltr("G₀ → G₁ → S") + ") عند الحاجة بتأثير إشارات بيئية/عوامل نمو.",
      shortcut: ltr("<15s: Nerve/muscle = permanent G₀ | Liver = reversible G₀ (called back by growth factors) | Cancer = NEVER G₀.")
    },
    {
      id: "gap_ch12_12",
      chapter: 12,
      concept: "12.3",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "In the textbook growth-factor experiment with human fibroblasts (Figure 12.18), cells cultured in basic medium lacking platelet-derived growth factor (PDGF) remain arrested in G₁. What allows fibroblasts to pass the G₁ checkpoint when PDGF is added?",
      options: [
        "PDGF binds to specific receptor tyrosine kinase proteins on the fibroblast plasma membrane, triggering an intracellular signal transduction pathway",
        "PDGF diffuses across the nuclear membrane and cuts cohesins directly without Cdk",
        "PDGF dissolves the extracellular matrix so cells detach and float freely in suspension",
        "PDGF converts normal fibroblasts into immortal HeLa cells lacking anchorage dependence"
      ],
      correctAnswerText: "PDGF binds to specific receptor tyrosine kinase proteins on the fibroblast plasma membrane, triggering an intracellular signal transduction pathway",
      wrongReason: "التخيل بأن " + ltr("PDGF") + " يدخل النواة أو يفك ارتباط الخلايا بالسطح؛ بل هي تحتاج للالتصاق (" + ltr("anchorage") + ") ولمستقبلات السطح!",
      explanation: "ترتبط جزيئات " + ltr("PDGF") + " بمستقبلات غشائية خاصة على الـ " + ltr("fibroblasts") + "، فتطلق سلسلة إشارات خلوية داخلية تسمح بتجاوز نقطة " + ltr("G₁") + " والانقسام لالتئام الجروح.",
      shortcut: ltr("<15s: PDGF + plasma membrane receptor → intracellular signal → passes G₁ checkpoint.")
    },
    {
      id: "gap_ch12_13",
      chapter: 12,
      concept: "12.3",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "HeLa cells (established in 1951) are an immortalized human cancer cell line. Which set of properties distinguishes cancer cells like HeLa from normal somatic cells in culture?",
      options: [
        "They do not require external growth factors, ignore both density-dependent inhibition and anchorage dependence, and arrest at random points if stopped",
        "They require double concentrations of PDGF, stop strictly in G₀ when crowded, and require firm substrate attachment",
        "They undergo binary fission without spindle microtubules and form benign capsules at every site",
        "They obey density-dependent inhibition in single layers unless exposed to acidic soil"
      ],
      correctAnswerText: "They do not require external growth factors, ignore both density-dependent inhibition and anchorage dependence, and arrest at random points if stopped",
      wrongReason: "نسيان نقطة التكنو الحساسة: إذا توقفت الخلايا السرطانية عن الانقسام فإنها تتوقف عند " + ltr("random points") + " وليس في " + ltr("G₀") + "!",
      explanation: "الخلايا السرطانية (" + ltr("HeLa 1951") + ") تصنع عوامل نموها بنفسها أو تمرر الإشارة دونها، تتكدس بطبقات متعدّيةً " + ltr("density-dependent inhibition") + " و " + ltr("anchorage dependence") + "، وتتوقف عند " + ltr("random points") + " إن توقفت.",
      shortcut: ltr("<15s: Cancer/HeLa = NO growth factor needed | NO density/anchorage control | stops at RANDOM points.")
    },
    {
      id: "gap_ch12_14",
      chapter: 12,
      concept: "12.2",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "According to Campbell's evolutionary comparison of mitosis (Figure 12.13), how do dinoflagellates differ from diatoms and some yeasts during nuclear division?",
      options: [
        "Both keep the nuclear envelope intact, but in dinoflagellates cytoplasmic microtubules pass through tunnels in the envelope, whereas in diatoms and yeasts the spindle forms inside the intact nucleus",
        "Dinoflagellates dissolve the nuclear envelope like humans, whereas bacteria build an internal nuclear spindle",
        "Dinoflagellates divide strictly by binary fission without microtubules, whereas diatoms use cleavage furrows",
        "Diatoms and yeasts undergo meiosis during every somatic division"
      ],
      correctAnswerText: "Both keep the nuclear envelope intact, but in dinoflagellates cytoplasmic microtubules pass through tunnels in the envelope, whereas in diatoms and yeasts the spindle forms inside the intact nucleus",
      wrongReason: "عدم التمييز بين نوعي الانقسام ذي الغلاف النووي السليم (" + ltr("intact nuclear envelope") + ") في السوطيات الدوارة مقابل المشطورات والخمائر.",
      explanation: "في السوطيات الدوارة (" + ltr("Dinoflagellates") + ") يبقى الغلاف النووي سليماً وتمر أنابيب المغزل السيتوبلازمية عبر أنفاق داخله؛ أما في المشطورات وبعض الخمائر (" + ltr("Diatoms & some yeasts") + ") فيبقى الغلاف سليماً ويتشكل المغزل داخل النواة نفسها.",
      shortcut: ltr("<15s: Evolution of mitosis: Bacteria (NO spindle) → Dinoflagellates (MT tunnels) → Diatoms/Yeasts (spindle INSIDE intact nucleus).")
    },
    {
      id: "gap_ch12_15",
      chapter: 12,
      concept: "12.2",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "What is the primary mechanical function of nonkinetochore (polar) microtubules overlapping near the center of the mitotic spindle during anaphase?",
      options: [
        "They slide past one another using motor proteins as they lengthen, elongating the entire dividing cell",
        "They attach directly to centromeres to cleave cohesin proteins",
        "They contract like actin rings to pinch the plasma membrane inward at the cleavage furrow",
        "They transport Golgi vesicles to build the plant cell plate before metaphase"
      ],
      correctAnswerText: "They slide past one another using motor proteins as they lengthen, elongating the entire dividing cell",
      wrongReason: "الخلط بين وظيفة " + ltr("kinetochore MTs") + " (شدّ الكروموسومات نحو القطبين) ووظيفة " + ltr("nonkinetochore MTs") + " (إطالة الخلية).",
      explanation: "تنزلق أنابيب " + ltr("nonkinetochore") + " المتقابلة عن بعضها عبر بروتينات حركية (دافعة القطبين بعيداً) مع تطاولها، مما يطيل الخلية أثناء الطور الانفصالي.",
      shortcut: ltr("<15s: Kinetochore MTs pull chromosomes | Nonkinetochore MTs slide & ELONGATE the cell.")
    },

    /* ======================================================================
     * CHAPTER 13 (Concepts 13.1–13.4) — 15 Questions
     * ==================================================================== */
    {
      id: "gap_ch13_01",
      chapter: 13,
      concept: "13.3",
      category: "calculation",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "A diploid organism has 2n = 16 chromosomes and 8 pg (picograms) of DNA in its G₁ somatic cells. For a germ-line cell undergoing meiosis, what are the chromosome count, chromatid count, and DNA mass at Metaphase I?",
      options: [
        "16 chromosomes (8 tetrads), 32 sister chromatids, and 16 pg of DNA",
        "8 chromosomes, 16 sister chromatids, and 8 pg of DNA",
        "32 chromosomes, 32 sister chromatids, and 16 pg of DNA",
        "16 chromosomes, 16 sister chromatids, and 8 pg of DNA"
      ],
      correctAnswerText: "16 chromosomes (8 tetrads), 32 sister chromatids, and 16 pg of DNA",
      wrongReason: "الظن بأن الخلية في " + ltr("Metaphase I") + " أصبحت " + ltr("n = 8") + "؛ في " + ltr("Metaphase I") + " ما زالت الخلية ثنائية المجموعة " + ltr("2n = 16") + "!",
      explanation: "بعد تضاعف طور " + ltr("S") + " تصبح كتلة الـ " + ltr("DNA = 16 pg") + "، وكل من الكروموسومات الـ " + ltr("16") + " يتكون من كروماتيدين شقيقين (" + ltr("32 chromatids") + ") مرتبة في " + ltr("8 tetrads") + " في الطور الاستوائي الأول (" + ltr("Metaphase I, 2n") + ").",
      shortcut: ltr("<15s: G₁ (2n=16, 8 pg) → Metaphase I = STILL 2n=16 chrom (8 tetrads), 32 chromatids, 16 pg.")
    },
    {
      id: "gap_ch13_02",
      chapter: 13,
      concept: "13.3",
      category: "calculation",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "For the same diploid organism (2n = 16, 8 pg DNA in G₁), what are the chromosome count, chromatid count, and DNA mass in EACH daughter cell at the end of Meiosis I (Telophase I / Prophase II)?",
      options: [
        "8 chromosomes (n = 8), 16 chromatids (2 per chromosome), and 8 pg of DNA",
        "8 chromosomes (n = 8), 8 chromatids (1 per chromosome), and 4 pg of DNA",
        "16 chromosomes (2n = 16), 16 chromatids, and 8 pg of DNA",
        "4 chromosomes, 8 chromatids, and 4 pg of DNA"
      ],
      correctAnswerText: "8 chromosomes (n = 8), 16 chromatids (2 per chromosome), and 8 pg of DNA",
      wrongReason: "الفخ الأشهر: بما أن " + ltr("Telophase I") + " تحتوي " + ltr("8 pg") + " (مثل " + ltr("G₁") + ")، يظن البعض أنها أصبحت " + ltr("2n") + " أو أن الكروموسوم ذو كروماتيد واحد؛ في الواقع " + ltr("n = 8") + " وكل كروموسوم ما زال متضاعفاً (كروماتيدين)!",
      explanation: "في " + ltr("Meiosis I") + " تنفصل المتماثلات، فيكون في كل خلية بنوية نصف عدد الكروموسومات (" + ltr("n = 8") + ") ونصف كمية الـ " + ltr("16 pg → 8 pg") + "، لكن كل كروموسوم ما زال يتكون من كروماتيدين شقيقين (" + ltr("8 × 2 = 16 chromatids") + ").",
      shortcut: ltr("<15s: End of Meiosis I = Haploid n=8, STILL 2 chromatids/chrom (16 total), same DNA mass as G₁ (8 pg)!")
    },
    {
      id: "gap_ch13_03",
      chapter: 13,
      concept: "13.3",
      category: "calculation",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "Continuing with the same organism (2n = 16, 8 pg DNA in G₁), what is the content of EACH of the four haploid gametes formed at the end of Meiosis II (Telophase II)?",
      options: [
        "8 unduplicated chromosomes (n = 8), 8 chromatids/DNA molecules, and 4 pg of DNA",
        "8 duplicated chromosomes, 16 chromatids, and 8 pg of DNA",
        "16 unduplicated chromosomes, 16 chromatids, and 8 pg of DNA",
        "4 unduplicated chromosomes, 4 chromatids, and 2 pg of DNA"
      ],
      correctAnswerText: "8 unduplicated chromosomes (n = 8), 8 chromatids/DNA molecules, and 4 pg of DNA",
      wrongReason: "الوقوف عند أرقام نهاية " + ltr("Meiosis I (8 pg)") + " دون استكمال قسمة الكروماتيدات الشقيقة في " + ltr("Meiosis II") + " لتصبح " + ltr("4 pg") + ".",
      explanation: "في " + ltr("Anaphase II") + " تنفصل الكروماتيدات الشقيقة، فتحتوي كل خلية من الخلايا الأربع النهائية على " + ltr("n = 8") + " كروموسوم مفرد (غير متضاعف) و " + ltr("4 pg") + " من الـ " + ltr("DNA") + " (نصف كمية " + ltr("G₁") + ").",
      shortcut: ltr("<15s: End of Meiosis II (gamete) = n=8 unduplicated chrom | 1/2 of G₁ DNA mass (4 pg).")
    },
    {
      id: "gap_ch13_04",
      chapter: 13,
      concept: "13.3",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "Why do sister chromatids stay attached to one another during Anaphase I of meiosis, whereas homologous chromosomes separate?",
      options: [
        "Cohesin proteins along chromosome arms are cleaved in Anaphase I, while cohesins at the centromeres are protected until Anaphase II",
        "Centromeric cohesins are cleaved first in Anaphase I, while arm cohesins remain intact until fertilization",
        "Kinetochore microtubules do not attach to chromosomes until Meiosis II",
        "DNA replication between Meiosis I and Meiosis II immediately re-attaches separated chromatids"
      ],
      correctAnswerText: "Cohesin proteins along chromosome arms are cleaved in Anaphase I, while cohesins at the centromeres are protected until Anaphase II",
      wrongReason: "نسيان التوقيت الدقيق لتفكك الـ " + ltr("Cohesins") + " على مرحلتين: الأذرع أولاً ثم السنترومير ثانياً.",
      explanation: "تتمسك الكروماتيدات الشقيقة بفضل " + ltr("cohesins") + "؛ في " + ltr("Anaphase I") + " تتحلل بروتينات " + ltr("cohesins") + " على طول الأذرع فقط فينفصل المتماثلان، بينما تُحمى الـ " + ltr("cohesins") + " عند السنترومير فلا تتحلل إلا في " + ltr("Anaphase II") + ".",
      shortcut: ltr("<15s: Anaphase I = ARM cohesins cleave (homologs separate) | Anaphase II = CENTROMERE cohesins cleave (sisters separate).")
    },
    {
      id: "gap_ch13_05",
      chapter: 13,
      concept: "13.4",
      category: "calculation",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "If a single crossover event occurs between two nonsister chromatids of one homologous chromosome pair during Prophase I, how many recombinant vs. non-recombinant chromatids exist in that tetrad after crossing over?",
      options: [
        "2 recombinant chromatids and 2 parental (non-recombinant) chromatids",
        "4 recombinant chromatids and 0 parental chromatids",
        "1 recombinant chromatid and 3 parental chromatids",
        "0 recombinant chromatids because crossing over exchanges whole chromosomes without cutting DNA"
      ],
      correctAnswerText: "2 recombinant chromatids and 2 parental (non-recombinant) chromatids",
      wrongReason: "الظن بأن الـ 4 كروماتيدات كلها تتبادل الأجزاء في عبور واحد؛ في الواقع يحدث القطع واللصق بين كروماتيدين غير شقيقين فقط من أصل الأربعة!",
      explanation: "الرباعية (" + ltr("Tetrad") + ") تضم 4 كروماتيدات: العبور الواحد يبادل أجزاءً بين كروماتيدين غير شقيقين (" + ltr("nonsister chromatids") + ") فيصبحان " + ltr("2 recombinant chromatids") + "، بينما يبقى الشقيقان الخارجيان دون تغيير (" + ltr("2 non-recombinant") + ").",
      shortcut: ltr("<15s: Single crossover in a tetrad (4 chromatids) → 2 recombinant + 2 non-recombinant.")
    },
    {
      id: "gap_ch13_06",
      chapter: 13,
      concept: "13.3",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "During sexual gametogenesis, at which stage does a meiotic cell first transition from diploid (2n) to haploid (n), and at which stage do its chromosomes first become unduplicated (single chromatid each)?",
      options: [
        "2n → n reduction finishes at Telophase I / Cytokinesis I; chromosomes first become unduplicated during Anaphase II / Telophase II",
        "2n → n reduction finishes at Metaphase I; chromosomes become unduplicated at Telophase I",
        "2n → n reduction finishes at Anaphase II; chromosomes become unduplicated at Prophase I",
        "Both ploidy reduction and sister chromatid separation occur simultaneously in Telophase II"
      ],
      correctAnswerText: "2n → n reduction finishes at Telophase I / Cytokinesis I; chromosomes first become unduplicated during Anaphase II / Telophase II",
      wrongReason: "نسيان أن الخلية في " + ltr("Metaphase I") + " ما زالت " + ltr("2n") + "، وأن بنات " + ltr("Meiosis I") + " رغم أنها " + ltr("n") + " لكنها ما زالت بكروموسومات متضاعفة!",
      explanation: "انفصال المتماثلين في " + ltr("Anaphase I") + " وانقسام السيتوبلازم في " + ltr("Telophase I") + " يخفضان المجموعة إلى " + ltr("n") + " (خليتان أحاديتان لكن بكروموسومات ذات كروماتيدين)، ولا تصبح الكروموسومات مفردة (غير متضاعفة) إلا بانفصال الشقيقات في " + ltr("Anaphase II / Telophase II") + ".",
      shortcut: ltr("<15s: 2n→n = Telophase I (Meiosis I) | Duplicated→Unduplicated = Anaphase II / Telophase II (Meiosis II).")
    },
    {
      id: "gap_ch13_07",
      chapter: 13,
      concept: "13.2",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "In most fungi (Figure 13.6), multicellular haploid mycelia cannot divide by meiosis to produce spores directly; instead, only the diploid zygote undergoes meiosis. Why is a haploid cell fundamentally unable to undergo meiosis?",
      options: [
        "Haploid cells possess only one set of chromosomes (n) and therefore lack homologous pairs required to synapse and separate in Meiosis I",
        "Haploid cells lack centromeres and kinetochores needed to attach to spindle microtubules",
        "Fungal cells lack mitochondria and must divide strictly by bacterial binary fission",
        "Haploid DNA cannot replicate during S phase before mitosis or meiosis"
      ],
      correctAnswerText: "Haploid cells possess only one set of chromosomes (n) and therefore lack homologous pairs required to synapse and separate in Meiosis I",
      wrongReason: "التخيل بأن الخلية الأحادية لا تنقسم أصلاً؛ هي تنقسم جيداً بـ " + ltr("Mitosis") + "، لكنها تعجز عن " + ltr("Meiosis") + " لغياب الأزواج المتماثلة.",
      explanation: "جوهر " + ltr("Meiosis I") + " هو اقتران وفصل الكروموسومات المتماثلة (" + ltr("homologous pairs") + ") لتنصيف المجموعة؛ والخلية الأحادية (" + ltr("n") + ") تملك نسخة واحدة فقط من كل كروموسوم فلا تستطيع عمل " + ltr("meiosis") + " (عكس " + ltr("mitosis") + " الممكنة في " + ltr("n") + " و " + ltr("2n") + ").",
      shortcut: ltr("<15s: Haploid (n) CANNOT do Meiosis (no homolog pairs); BOTH n & 2n CAN do Mitosis.")
    },
    {
      id: "gap_ch13_08",
      chapter: 13,
      concept: "13.2",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "A green protist (Chlamydomonas) exists predominantly as a single-celled haploid organism (n). When stressed, two haploid cells fuse to form a diploid zygote (2n) that immediately undergoes meiosis to release four haploid cells. Which division builds its haploid population, and which life-cycle group does it match?",
      options: [
        "Mitosis builds the haploid population (and makes gametes); it matches the 'most fungi and some protists' sexual life cycle",
        "Meiosis directly converts haploid cells into gametes; it matches the animal sexual life cycle",
        "Mitosis of the diploid zygote builds a multicellular sporophyte; it matches the plant alternation-of-generations cycle",
        "Binary fission replaces both fertilization and meiosis in this protist"
      ],
      correctAnswerText: "Mitosis builds the haploid population (and makes gametes); it matches the 'most fungi and some protists' sexual life cycle",
      wrongReason: "الاعتقاد بأن وجود مرحلة واحدة " + ltr("2n") + " يجعلها حيوانية، أو نسيان أن الكائنات في هذه الدورة تصنع خلاياها وجاميتاتها بالـ " + ltr("Mitosis") + "!",
      explanation: "عندما يكون الزيجوت (" + ltr("2n") + ") هو المرحلة ثنائية المجموعة الوحيدة ويدخل " + ltr("Meiosis") + " فوراً دون نمو كائن " + ltr("2n") + " متعدد الخلايا، فهذه هي دورة معظم الفطريات وبعض الطلائعيات (" + ltr("Fig 13.6 right") + ")، وتنمو الخلايا الأحادية وتتضاعف بـ " + ltr("Mitosis") + ".",
      shortcut: ltr("<15s: Zygote (2n) ONLY diploid stage + immediate meiosis = Fungi & some protists; haploid grows via Mitosis.")
    },
    {
      id: "gap_ch13_09",
      chapter: 13,
      concept: "13.4",
      category: "calculation",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "A diploid plant species has 2n = 10 chromosomes. Ignoring crossing over, how many genetically different gamete combinations can one individual produce by independent assortment alone, and how many unique zygote combinations could result from mating two unrelated individuals of this species?",
      options: [
        "32 gamete combinations (2⁵), and 1,024 possible zygote combinations (32 × 32)",
        "10 gamete combinations, and 100 possible zygote combinations",
        "1,024 gamete combinations (2¹⁰), and 1,048,576 zygote combinations",
        "5 gamete combinations, and 25 zygote combinations"
      ],
      correctAnswerText: "32 gamete combinations (2⁵), and 1,024 possible zygote combinations (32 × 32)",
      wrongReason: "تعويض " + ltr("2n = 10") + " مباشرة مكان " + ltr("n") + " (" + ltr("2¹⁰ = 1024") + ") بدل القسمة على 2 أولاً (" + ltr("n = 5") + ")!",
      explanation: "بما أن " + ltr("2n = 10 ⇒ n = 5") + " أزواج متماثلة؛ فعدد تراكيب الجاميتات من " + ltr("Independent assortment") + " هو " + ltr("2ⁿ = 2⁵ = 32") + "، ومع الإخصاب العشوائي تصبح تراكيب الزيجوت الممكنة = " + ltr("32 × 32 = 1,024") + ".",
      shortcut: ltr("<15s: 2n = 10 → n = 5 → Gametes = 2⁵ = 32 | Zygotes = 32 × 32 = 1,024.")
    },
    {
      id: "gap_ch13_10",
      chapter: 13,
      concept: "13.2",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "Which statement accurately contrasts homologous chromosomes with sister chromatids in a diploid G₂ cell?",
      options: [
        "Sister chromatids are identical DNA copies joined at one centromere, whereas homologous chromosomes are a maternal/paternal pair with the same gene loci that may carry different alleles",
        "Homologous chromosomes are identical copies formed in S phase, whereas sister chromatids originate from two different parents",
        "Both homologous chromosomes and sister chromatids remain fused at one shared centromere until Telophase II",
        "Sister chromatids carry completely different genes, whereas homologous chromosomes always carry identical alleles"
      ],
      correctAnswerText: "Sister chromatids are identical DNA copies joined at one centromere, whereas homologous chromosomes are a maternal/paternal pair with the same gene loci that may carry different alleles",
      wrongReason: "الخلط بين تطابق الكروماتيدين الشقيقين (نسخ متطابقة من الـ " + ltr("S phase") + ") وتماثل الكروموسومين (أبوي وأمومي قد تختلف أليلاتهما).",
      explanation: "الكروماتيدان الشقيقان (" + ltr("Sister chromatids") + ") نسختان متطابقتان للكروموسوم نفسه (قبل العبور) مرتبطتان عند سنترومير واحد؛ أما الكروموسومان المتماثلان (" + ltr("Homologous chromosomes") + ") فأحدهما من الأم والآخر من الأب ولهما نفس مواقع الجينات (" + ltr("loci") + ") وقد يختلفان في الأليلات.",
      shortcut: ltr("<15s: Sister chromatids = exact copies on 1 centromere | Homologs = maternal + paternal pair (may differ in alleles).")
    },
    {
      id: "gap_ch13_11",
      chapter: 13,
      concept: "13.2",
      category: "calculation",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "A diploid mammal species has 2n = 38 chromosomes (with XY sex determination). What is the exact chromosomal composition of (a) a female somatic liver cell, and (b) a normal sperm cell?",
      options: [
        "(a) 18 pairs of autosomes + XX; (b) 18 single autosomes + either X or Y",
        "(a) 36 pairs of autosomes + XX; (b) 18 pairs of autosomes + Y",
        "(a) 19 pairs of autosomes + XX; (b) 19 single autosomes + Y",
        "(a) 18 single autosomes + XY; (b) 18 pairs of autosomes + X"
      ],
      correctAnswerText: "(a) 18 pairs of autosomes + XX; (b) 18 single autosomes + either X or Y",
      wrongReason: "نسيان طرح الزوج الجنسي قبل القسمة (" + ltr("38 - 2 = 36 = 18 pairs") + " جسمية، وليس " + ltr("19") + " زوجاً جسمياً!).",
      explanation: "من أصل " + ltr("2n = 38") + " (أي " + ltr("19 pairs") + "): يوجد " + ltr("18 pairs autosomes + 1 pair sex chromosomes") + " في الخلية الجسدية، وفي الجاميت الأحادي (" + ltr("n = 19") + ") يوجد " + ltr("18 autosomes + 1 sex chromosome (X or Y)") + ".",
      shortcut: ltr("<15s: 2n = 38 → 19 pairs total = 18 pairs autosomes + XX/XY | Gamete (n=19) = 18 autosomes + X/Y.")
    },
    {
      id: "gap_ch13_12",
      chapter: 13,
      concept: "13.1",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "Which statement accurately explains why asexual reproduction produces clones quickly while sexual reproduction confers an evolutionary advantage in changing environments?",
      options: [
        "Asexual reproduction relies on mitosis from a single parent (clones unless mutated), whereas sexual reproduction generates novel genetic combinations fueling natural selection",
        "Asexual reproduction uses crossing over and random fertilization to eliminate all mutations",
        "Sexual reproduction always produces 100% genetically identical clones with double the chromosome number each generation",
        "Sexual reproduction requires only one parent and no meiosis in multicellular animals"
      ],
      correctAnswerText: "Asexual reproduction relies on mitosis from a single parent (clones unless mutated), whereas sexual reproduction generates novel genetic combinations fueling natural selection",
      wrongReason: "الاعتقاد بأن التكاثر اللاجنسي يخلق تنوعاً وراثياً عبر الانقسام، بينما التكاثر اللاجنسي ينتج نسخاً مطابقة (" + ltr("clones") + ").",
      explanation: "في التكاثر اللاجنسي يمرّر أب واحد كامل جيناته بـ " + ltr("mitosis") + " منتجاً " + ltr("clones") + "؛ بينما يمزج التكاثر الجنسي التنوع عبر " + ltr("crossing over + independent assortment + random fertilization") + " مما يوفر تنوعاً للانتخاب الطبيعي (" + ltr("natural selection") + ").",
      shortcut: ltr("<15s: Asexual = 1 parent, mitosis, clones | Sexual = variation fuel for natural selection.")
    },
    {
      id: "gap_ch13_13",
      chapter: 13,
      concept: "13.3",
      category: "calculation",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "In a human secondary spermatocyte at Metaphase II, there are 23 duplicated chromosomes (n = 23). Moments later during Anaphase II (after centromere cleavage but before cytokinesis completes), how many individual chromosomes are present inside that single dividing cell?",
      options: [
        "46 individual chromosomes (23 moving toward each pole)",
        "23 individual chromosomes total",
        "92 individual chromosomes",
        "11.5 chromosomes per pole"
      ],
      correctAnswerText: "46 individual chromosomes (23 moving toward each pole)",
      wrongReason: "التوقف عند تصنيف الخلية كأحادية (" + ltr("n = 23") + ") دون ملاحظة أن انقسام السنترومير في " + ltr("Anaphase II") + " يحوّل الـ 46 كروماتيداً إلى 46 كروموسوماً منفصلاً لحظياً!",
      explanation: "مثلما يتضاعف عدد الكروموسومات مؤقتاً في " + ltr("Anaphase") + " الميتوزي، عندما تنفصل الكروماتيدات الشقيقة للكروموسومات الـ " + ltr("23") + " في " + ltr("Anaphase II") + " يصبح في الخلية الواحدة مؤقتاً " + ltr("46") + " كروموسوماً منفرداً تتجه " + ltr("23") + " نحو كل قطب.",
      shortcut: ltr("<15s: Anaphase II splits 23 duplicated chroms → transiently 46 single chromosomes until cytokinesis → 23 each.")
    },
    {
      id: "gap_ch13_14",
      chapter: 13,
      concept: "13.3",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "Why is there NO round of DNA replication (S phase) between Meiosis I and Meiosis II?",
      options: [
        "Each chromosome entering Meiosis II is already duplicated (composed of two sister chromatids); a second S phase would prevent reduction to haploid unduplicated gametes",
        "Because DNA polymerase is permanently degraded during Prophase I",
        "Because homologous chromosomes already separated into single unduplicated chromatids during Anaphase I",
        "Because the nuclear envelope never reforms until fertilization occurs"
      ],
      correctAnswerText: "Each chromosome entering Meiosis II is already duplicated (composed of two sister chromatids); a second S phase would prevent reduction to haploid unduplicated gametes",
      wrongReason: "الظن بأن الخلية تبدأ " + ltr("Meiosis II") + " بكروموسومات أحادية الكروماتيد؛ هي ما زالت مكونة من كروماتيدين شقيقين!",
      explanation: "بما أن كل كروموسوم بعد " + ltr("Meiosis I") + " ما زال يحمل نسختين (" + ltr("2 sister chromatids") + ")، فلا توجد حاجة لمضاعفة جديدة؛ بل تتوزع الكروماتيدات الشقيقة في " + ltr("Meiosis II") + " لتكوين خلايا " + ltr("n") + " غير متضاعفة.",
      shortcut: ltr("<15s: NO S phase between Meiosis I & II because chromosomes are STILL duplicated (2 sister chromatids each).")
    },
    {
      id: "gap_ch13_15",
      chapter: 13,
      concept: "13.4",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "What specifically defines a 'recombinant chromosome' formed during sexual reproduction, and which single event creates it?",
      options: [
        "A single chromosome carrying DNA segments derived from both parents, created ONLY by crossing over during Prophase I",
        "Any chromosome found in a zygote after random fertilization combines an egg and a sperm",
        "An entire intact maternal chromosome sorting alongside an intact paternal chromosome via independent assortment",
        "Two sister chromatids generated during S phase before meiosis"
      ],
      correctAnswerText: "A single chromosome carrying DNA segments derived from both parents, created ONLY by crossing over during Prophase I",
      wrongReason: "الخلط بين " + ltr("Independent assortment") + " (يخلط كروموسومات كاملة أمومية مع أبوية في الجاميت) و " + ltr("Crossing over") + " (يدمج DNA الأم والأب على كروموسوم واحد).",
      explanation: "الكروموسوم المؤتلف (" + ltr("Recombinant chromosome") + ") هو كروموسوم واحد يجمع قطع " + ltr("DNA") + " أمومية وأبوية معاً في السلسلة نفسها، ولا ينشأ إلا عبر " + ltr("Crossing over") + " في " + ltr("Prophase I") + ".",
      shortcut: ltr("<15s: Recombinant chromosome (both parents' DNA on ONE chromosome) = Crossing over (Prophase I) ONLY.")
    },

    /* ======================================================================
     * CHAPTER 14 (STRICTLY Concepts 14.1–14.3 ONLY) — 15 Questions
     * ==================================================================== */
    {
      id: "gap_ch14_01",
      chapter: 14,
      concept: "14.1",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "In Mendel's monohybrid cross of true-breeding purple-flowered and white-flowered pea plants, all F₁ plants had purple flowers, and white flowers reappeared in the F₂ generation (705 purple : 224 white). What did this result directly falsify?",
      options: [
        "The 'blending' hypothesis, proving that heritable factors (genes) remain discrete and particulate across generations",
        "The Law of Segregation, showing that alleles do not separate during gamete formation",
        "The existence of dominant and recessive alleles at the same chromosome locus",
        "The concept of true-breeding parental lines in Pisum sativum"
      ],
      correctAnswerText: "The 'blending' hypothesis, proving that heritable factors (genes) remain discrete and particulate across generations",
      wrongReason: "الظن بأن اختفاء الأبيض في " + ltr("F₁") + " أو إعادة ظهوره ينفي " + ltr("Particulate") + "؛ بل عودة الأبيض سليماً بنسبة " + ltr("3:1") + " هي ما أسقط فرضية الخلط (" + ltr("Blending") + ").",
      explanation: "لو كانت الوراثة خلطاً (" + ltr("Blending") + " كخلط دهان أبيض وأرجواني) لضاع الأليل الأبيض للأبد أو ظهرت ألوان باهتة متوسطة؛ لكن ظهور الأبيض النقي من جديد في " + ltr("F₂ (705:224 ≈ 3:1)") + " أثبت نموذج الوحدات المنفصلة (" + ltr("Particulate hypothesis") + ").",
      shortcut: ltr("<15s: White flowers reappearing intact in F₂ disproved BLENDING hypothesis → proved PARTICULATE genes.")
    },
    {
      id: "gap_ch14_02",
      chapter: 14,
      concept: "14.3",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "In Mendel's pea seed-shape locus (R/r), a homozygous RR plant has 100% starch-branching enzyme activity and round seeds, while a heterozygous Rr plant has only ~50% enzyme activity yet STILL produces smooth round seeds. What does this reveal about the molecular mechanism of complete dominance?",
      options: [
        "A dominant allele does NOT silence or suppress the recessive allele; one R allele simply supplies enough functional enzyme to yield the round phenotype",
        "The R allele physically deletes the r allele from the chromosome during interphase",
        "The r allele overproduces branched amylopectin that cancels out the R enzyme",
        "Dominance occurs because Rr plants transcribe the R allele at 200% speed to silence r"
      ],
      correctAnswerText: "A dominant allele does NOT silence or suppress the recessive allele; one R allele simply supplies enough functional enzyme to yield the round phenotype",
      wrongReason: "الخرافة الأشهر في الوراثة هي أن الأليل السائد يهاجم أو يثبّط الأليل المتنحي؛ في الواقع الأليلان يعبران بشكل مستقل!",
      explanation: "توضح شرائح " + ltr("14.3") + " أن الأليل السائد لا يُسكت المتنحي (" + ltr("does NOT subdue a recessive allele") + ")؛ كل ما في الأمر أن نسخة واحدة من " + ltr("R") + " في الخليط (" + ltr("Rr") + ") تنتج " + ltr("50%") + " من الإنزيم وهي كافية لتحويل النشا ومنع التجعد، فتظهر البذرة مستديرة بالكامل.",
      shortcut: ltr("<15s: Dominant allele NEVER silences recessive allele — 1 functional copy (~50% enzyme) is enough for normal phenotype.")
    },
    {
      id: "gap_ch14_03",
      chapter: 14,
      concept: "14.3",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "A carrier (heterozygote) for Tay-Sachs disease produces 50% normal lysosomal lipid-digesting enzyme and 50% dysfunctional enzyme (in equal molecular amounts) and shows NO disease symptoms. How is the Tay-Sachs allele classified at the organismal, biochemical, and molecular levels, respectively?",
      options: [
        "Organismal: recessive; Biochemical (enzyme activity): incompletely dominant; Molecular: codominant",
        "Organismal: completely dominant; Biochemical: codominant; Molecular: recessive",
        "Organismal: codominant; Biochemical: recessive; Molecular: incompletely dominant",
        "Organismal: epistatic; Biochemical: polygenic; Molecular: pleiotropic"
      ],
      correctAnswerText: "Organismal: recessive; Biochemical (enzyme activity): incompletely dominant; Molecular: codominant",
      wrongReason: "تبديل المستوى الكيميائي الحيوي (وسطي " + ltr("50%") + " = سيادة غير تامة) مع المستوى الجزيئي (وجود البروتينين معاً = سيادة مشتركة).",
      explanation: "سؤال كامبل المرجعي: على مستوى الفرد (" + ltr("Organismal") + ") = متنحٍ لأن الـ " + ltr("50%") + " تمنع المرض؛ على مستوى النشاط الإنزيمي (" + ltr("Biochemical") + ") = " + ltr("incompletely dominant") + " لأن " + ltr("50%") + " قيمة وسطى؛ على مستوى البروتين (" + ltr("Molecular") + ") = " + ltr("codominant") + " لإنتاج كلا النوعين معاً.",
      shortcut: ltr("<15s: Tay-Sachs 3 levels: Organismal=Recessive | Biochemical(50%)=Incomplete | Molecular(both proteins)=Codominant.")
    },
    {
      id: "gap_ch14_04",
      chapter: 14,
      concept: "14.3",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "In humans, polydactyly (having extra fingers or toes) is caused by a dominant allele, yet only about 1 in 400 babies in the United States is born with the trait. What crucial genetic principle does polydactyly illustrate?",
      options: [
        "Dominance of an allele in heterozygotes does NOT mean that the dominant allele is more common or widespread in a population",
        "Dominant alleles always increase in frequency until recessive alleles vanish completely",
        "Any dominant allele with a frequency below 1% switches to incomplete dominance",
        "Polydactyly is caused by multiple polygenic loci influenced exclusively by acidic soil"
      ],
      correctAnswerText: "Dominance of an allele in heterozygotes does NOT mean that the dominant allele is more common or widespread in a population",
      wrongReason: "الخطأ المفاهيمي الشائع بأن كلمة " + ltr("Dominant") + " تعني الأكثر انتشاراً في المجتمع؛ السيادة خاصة بتأثير الأليل داخل الفرد الخليط فقط!",
      explanation: "رغم أن وجود نسخة واحدة من أليل " + ltr("Polydactyly") + " يظهر الصفة (فهو " + ltr("dominant") + ")، فإن الأليل نفسه نادر في المجتمع (" + ltr("1 in 400") + ") بينما الأليل المتنحي (5 أصابع) يمتلكه " + ltr("399/400") + "!",
      shortcut: ltr("<15s: Polydactyly (1/400) proves DOMINANT allele ≠ most common allele in population.")
    },
    {
      id: "gap_ch14_05",
      chapter: 14,
      concept: "14.3",
      category: "calculation",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "In Labrador retrievers, coat color exhibits epistasis (B = black pigment, b = chocolate/brown pigment; E = pigment deposited, e = no pigment deposited → yellow). In a testcross BbEe × bbee, what phenotypic ratio of puppies is expected?",
      options: [
        "1/4 black : 1/4 chocolate : 1/2 yellow (1 : 1 : 2)",
        "9/16 black : 3/16 chocolate : 4/16 yellow (9 : 3 : 4)",
        "1/2 black : 1/2 yellow",
        "1/4 black : 1/2 chocolate : 1/4 yellow"
      ],
      correctAnswerText: "1/4 black : 1/4 chocolate : 1/2 yellow (1 : 1 : 2)",
      wrongReason: "تطبيق النسبة المحفوظة " + ltr("9:3:4") + " تلقائياً دون الانتباه أن التزاوج هو " + ltr("Testcross (BbEe × bbee)") + " وليس " + ltr("BbEe × BbEe") + "!",
      explanation: "نفصل الجينين: " + ltr("Bb × bb → 1/2 B_ + 1/2 bb") + "، و " + ltr("Ee × ee → 1/2 Ee + 1/2 ee") + ". من يحمل " + ltr("ee") + " يكون أصفر مهما كان جين " + ltr("B") + " (" + ltr("1/2 yellow") + ")؛ ومن يحمل " + ltr("Ee") + " يتوزع إلى " + ltr("1/2×1/2 = 1/4 black (BbEe)") + " و " + ltr("1/2×1/2 = 1/4 chocolate (bbEe)") + ".",
      shortcut: ltr("<15s: BbEe × bbee → P(ee)=1/2 Yellow | P(B_Ee)=1/4 Black | P(bbEe)=1/4 Chocolate → 1:1:2.")
    },
    {
      id: "gap_ch14_06",
      chapter: 14,
      concept: "14.3",
      category: "calculation",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "Using the same Labrador coat-color epistasis system (B/b, E/e), a chocolate Labrador (bbEe) is crossed with a yellow Labrador (Bbee). What fraction of their offspring is expected to have BLACK coats?",
      options: [
        "1/4 (25%)",
        "9/16 (56.25%)",
        "0% (impossible to produce black puppies)",
        "1/2 (50%)"
      ],
      correctAnswerText: "1/4 (25%)",
      wrongReason: "الظن بأن كلب الشوكولاتة مع الأصفر لا يمكن أن ينتج أسود؛ الكلب الأصفر هنا يحمل الأليل السائد " + ltr("B") + " مخفياً بفضل " + ltr("ee") + "!",
      explanation: "لكي يكون الجرو أسود اللون يحتاج طراز " + ltr("B_ E_") + ": من " + ltr("bb × Bb → P(Bb) = 1/2") + "، ومن " + ltr("Ee × ee → P(Ee) = 1/2") + ". إذن احتمال الأسود = " + ltr("1/2 × 1/2 = 1/4") + "!",
      shortcut: ltr("<15s: bbEe × Bbee → Black needs B_E_ → P(Bb)=1/2 × P(Ee)=1/2 = 1/4 (and 1/4 chocolate, 1/2 yellow).")
    },
    {
      id: "gap_ch14_07",
      chapter: 14,
      concept: "14.3",
      category: "calculation",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "In the simplified 3-gene polygenic model for human skin pigmentation (Figure 14.13: AaBbCc × AaBbCc, where each capital allele adds 1 unit of dark pigment), what fraction of offspring is expected to inherit EXACTLY 3 dark-skin alleles (e.g., AaBbCc or AABbcc)?",
      options: [
        "20/64 (5/16)",
        "15/64",
        "6/64",
        "1/64"
      ],
      correctAnswerText: "20/64 (5/16)",
      wrongReason: "الخلط بين قيم المنحنى الجرسي " + ltr("1 : 6 : 15 : 20 : 15 : 6 : 1") + " لتوزيع الجينات الثلاثة.",
      explanation: "يتوزع الأبناء على 7 درجات من 0 إلى 6 أليلات داكنة حسب مثلث باسكال: " + ltr("0→1/64, 1→6/64, 2→15/64, 3→20/64, 4→15/64, 5→6/64, 6→1/64") + ". الدرجة الوسطى (3 أليلات داكنة) هي القمة = " + ltr("20/64") + ".",
      shortcut: ltr("<15s: AaBbCc × AaBbCc bell curve = 1, 6, 15, [20], 15, 6, 1 out of 64 → 3 dark alleles = 20/64.")
    },
    {
      id: "gap_ch14_08",
      chapter: 14,
      concept: "14.3",
      category: "calculation",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "In the same polygenic skin-color cross (AaBbCc × AaBbCc, Figure 14.13), what fraction of offspring will have EXACTLY 2 dark-skin alleles, and how do the capital vs. lowercase alleles interact?",
      options: [
        "15/64; capital and lowercase alleles contribute additively (incomplete/additive effect), NOT via complete dominance",
        "6/64; capital alleles are completely dominant over lowercase alleles at each locus",
        "20/64; capital alleles are epistatic and block lowercase alleles",
        "1/64; only AABBcc produces 2 dark alleles"
      ],
      correctAnswerText: "15/64; capital and lowercase alleles contribute additively (incomplete/additive effect), NOT via complete dominance",
      wrongReason: "الوقوع في فخ الاعتقاد بأن الأحرف الكبيرة في " + ltr("AaBbCc") + " تسود سيادة تامة، مما يؤدي لاختلال فهم الطراز المتدرج!",
      explanation: "من توزيع " + ltr("1, 6, 15, 20, 15, 6, 1") + " على 64: يوافق وجود أليلين داكنين (أو 4 أليلات داكنة) احتمال " + ltr("15/64") + ". وتؤكد الشرائح أن الحرف الكبير هنا يرمز لأليل صبغة داكنة بتأثير تراكمي (" + ltr("additive") + ") لا بسيادة مندل التامة.",
      shortcut: ltr("<15s: 2 dark alleles (or 4 dark alleles) = 15/64 | Capital alleles = additive pigment (NOT dominant).")
    },
    {
      id: "gap_ch14_09",
      chapter: 14,
      concept: "14.2",
      category: "calculation",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "For the Campbell trihybrid cross PpYyRr × Ppyyrr (purple/white P/p; yellow/green Y/y; round/wrinkled R/r), what fraction of offspring is predicted to exhibit AT LEAST TWO RECESSIVE PHENOTYPES (using Multiplication and Addition rules)?",
      options: [
        "6/16 (3/8)",
        "1/16",
        "2/16 (1/8)",
        "9/16"
      ],
      correctAnswerText: "6/16 (3/8)",
      wrongReason: "حساب حالة المتنحي الثلاثي فقط (" + ltr("1/16") + ") ونسيان جمع الحالات المتنافية التي تحقق متنحيين اثنين أو ثلاثة!",
      explanation: "سؤال كامبل الكلاسيكي (شريحة " + ltr("14.2") + "): احتمالات الجينات المفردة هي " + ltr("pp=1/4, P_=3/4") + " و " + ltr("yy=1/2, Y_=1/2") + " و " + ltr("rr=1/2, R_=1/2") + ". الحالات ذات متنحيين فأكثر متنافية ونجمعها: " + ltr("ppyyR_ (1/4×1/2×1/2=1/16) + ppY_rr (1/16) + P_yyrr (3/16) + ppyyrr (1/16) = 6/16 = 3/8") + ".",
      shortcut: ltr("<15s: PpYyRr × Ppyyrr ('at least 2 recessive') = sum 4 mutually exclusive genotypes = 6/16 = 3/8.")
    },
    {
      id: "gap_ch14_10",
      chapter: 14,
      concept: "14.2",
      category: "calculation",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "In the monohybrid cross Rr × Rr (Figure 14.9), how does the probability of obtaining a heterozygous offspring (Rr = 1/2) illustrate BOTH the Multiplication rule and the Addition rule?",
      options: [
        "Multiplication calculates each mutually exclusive path—P(R sperm × r egg) = 1/4 and P(r sperm × R egg) = 1/4—and Addition sums them (1/4 + 1/4 = 1/2)",
        "Addition multiplies 1/2 × 1/2 = 1/4, and Multiplication sums 1/4 + 1/4 = 1/2",
        "Both Rr and RR must occur simultaneously in the same zygote via the Multiplication rule",
        "The Addition rule applies only when genes are linked closely on the same chromosome"
      ],
      correctAnswerText: "Multiplication calculates each mutually exclusive path—P(R sperm × r egg) = 1/4 and P(r sperm × R egg) = 1/4—and Addition sums them (1/4 + 1/4 = 1/2)",
      wrongReason: "الخلط بين قاعدة الضرب (أحداث مستقلة تحدث معاً مثل التقاء بويضة + حيوان منوي) وقاعدة الجمع (أحداث بديلة متنافية مثل طريقتي تكوين " + ltr("Rr") + ").",
      explanation: "تتكون " + ltr("Rr") + " بطريقتين متنافيتين: بويضة " + ltr("R") + " مع حيوان منوي " + ltr("r") + " (" + ltr("1/2 × 1/2 = 1/4") + " بالضرب)، أو بويضة " + ltr("r") + " مع حيوان منوي " + ltr("R") + " (" + ltr("1/4") + " بالضرب)، ثم نجمعهما بـ " + ltr("Addition rule") + " لنحصل على " + ltr("1/4 + 1/4 = 1/2") + ".",
      shortcut: ltr("<15s: Multiply independent events together (AND) | Add mutually exclusive ways (OR): 1/4 + 1/4 = 1/2.")
    },
    {
      id: "gap_ch14_11",
      chapter: 14,
      concept: "14.1",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "Mendel's Law of Independent Assortment accurately predicts a 9:3:3:1 dihybrid F₂ ratio ONLY under which chromosomal condition?",
      options: [
        "The two genes are located on different (nonhomologous) chromosomes or are very far apart on the same chromosome",
        "The two genes are located right next to each other (closely linked) on the same chromosome",
        "Both genes encode enzymes in the same biochemical pathway showing epistasis",
        "Each parent is homozygous for both traits being tested"
      ],
      correctAnswerText: "The two genes are located on different (nonhomologous) chromosomes or are very far apart on the same chromosome",
      wrongReason: "تعلم التوزيع المستقل كقاعدة مطلقة لكل جينين في الجينوم؛ الجينات المتجاورة على الكروموسوم نفسه تميل للانتقال معاً!",
      explanation: "تنص ملاحظة المفهوم " + ltr("14.1") + " بدقة على أن قانون التوزيع المستقل ينطبق فقط على الجينات المحمولة على كروموسومات مختلفة غير متماثلة (" + ltr("different, nonhomologous chromosomes") + ") أو البعيدة جداً على الكروموسوم نفسه.",
      shortcut: ltr("<15s: Independent Assortment works ONLY for genes on DIFFERENT chromosomes or FAR APART on same chromosome.")
    },
    {
      id: "gap_ch14_12",
      chapter: 14,
      concept: "14.1",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "In Mendel's dihybrid experiment (Figure 14.8: YYRR × yyrr → F₁ YyRr → F₂), why did Mendel conclude that seed color (Y/y) and seed shape (R/r) assort independently rather than dependently?",
      options: [
        "Dependent assortment predicted a 3:1 F₂ ratio (only parental yellow-round and green-wrinkled phenotypes), whereas Mendel observed a 9:3:3:1 F₂ ratio including novel recombinant phenotypes",
        "Dependent assortment predicted a 1:2:1 genotypic ratio in the F₁ generation",
        "Independent assortment predicted 100% white flowers in F₂",
        "Dependent assortment required crossing over between nonhomologous chromosomes in G₁"
      ],
      correctAnswerText: "Dependent assortment predicted a 3:1 F₂ ratio (only parental yellow-round and green-wrinkled phenotypes), whereas Mendel observed a 9:3:3:1 F₂ ratio including novel recombinant phenotypes",
      wrongReason: "الاعتقاد بأن التوريث المرتبط يعطي 1:1 في الجيل الثاني؛ وفق فرضية الارتباط التام (" + ltr("YR") + " و " + ltr("yr") + " فقط) تتوقع نسبة " + ltr("3:1") + " كالأحادي!",
      explanation: "لو انتقلت أليلات الأبوين مرتبطة معاً (" + ltr("YR") + " و " + ltr("yr") + " فقط)، لنتج في " + ltr("F₂") + " نسبة " + ltr("3") + " أصفر أملس : " + ltr("1") + " أخضر مجعد فقط؛ لكن ظهور التراكيب الجديدة (أصفر مجعد وأخضر أملس) بنسبة " + ltr("9:3:3:1") + " أثبت التوزيع المستقل.",
      shortcut: ltr("<15s: Fig 14.8: Dependent assortment predicted 3:1 | Observed 9:3:3:1 proved Independent Assortment.")
    },
    {
      id: "gap_ch14_13",
      chapter: 14,
      concept: "14.3",
      category: "calculation",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "In snapdragon flower color (incomplete dominance: C^R C^R = red, C^R C^W = pink, C^W C^W = white), a pink plant is crossed with a true-breeding red plant. What phenotypic ratio is expected in the offspring?",
      options: [
        "1 red : 1 pink (0% white)",
        "1 red : 2 pink : 1 white",
        "3 red : 1 white",
        "100% pink"
      ],
      correctAnswerText: "1 red : 1 pink (0% white)",
      wrongReason: "حفظ نسبة " + ltr("1:2:1") + " (الخاصة بتزاوج وردي × وردي) وتطبيقها تلقائياً على تزاوج وردي × أحمر!",
      explanation: "التزاوج هو " + ltr("C^R C^W × C^R C^R") + "؛ يأخذ جميع الأبناء " + ltr("C^R") + " من الأب الأحمر مع " + ltr("1/2 C^R") + " أو " + ltr("1/2 C^W") + " من الأب الوردي، فتنتج نسبة " + ltr("1/2 C^R C^R (red) : 1/2 C^R C^W (pink)") + "، ولا يظهر أي أبيض.",
      shortcut: ltr("<15s: Pink (C^RC^W) × Red (C^RC^R) → 50% Red : 50% Pink (1:1, 0 white).")
    },
    {
      id: "gap_ch14_14",
      chapter: 14,
      concept: "14.3",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "Why do genetically identical hydrangea cuttings produce pink flowers in basic soil and blue-violet flowers in acidic soil containing free aluminum (Figure 14.14), and for which category of genetic traits is environmental influence widest in humans?",
      options: [
        "Phenotype reflects both genotype and environmental history (norm of reaction); the phenotypic range is broadest for polygenic (multifactorial) characters like height and skin color",
        "Soil pH permanently mutates the hydrangea genome from homozygous dominant to homozygous recessive",
        "Environmental conditions affect only single-gene complete-dominance traits like ABO blood group",
        "Identical twins always display 100% identical phenotypes regardless of nutrition, sun exposure, or lifestyle"
      ],
      correctAnswerText: "Phenotype reflects both genotype and environmental history (norm of reaction); the phenotypic range is broadest for polygenic (multifactorial) characters like height and skin color",
      wrongReason: "الاعتقاد بأن البيئة تغير الـ " + ltr("Genotype") + "، أو أن الصفات متعددة الجينات (" + ltr("Polygenic") + ") محصنة ضد البيئة؛ بل مداها البيئي هو الأوسع!",
      explanation: "لا يتغير الـ " + ltr("Genotype") + " في الهيدرانجيا، بل يتغير الـ " + ltr("Phenotype") + " بتفاعل الجينات مع البيئة (تربة قاعدية = وردي؛ حامضية + ألمنيوم حر = أزرق)، ويكون هذا التأثير البيئي أوسع ما يكون في الصفات متعددة الجينات (" + ltr("Polygenic / multifactorial") + ").",
      shortcut: ltr("<15s: Hydrangea: basic=pink, acidic+Al=blue | Broadest environmental range = POLYGENIC traits.")
    },
    {
      id: "gap_ch14_15",
      chapter: 14,
      concept: "14.3",
      category: "conceptual_trap",
      isPastExam: false,
      isGap60: true,
      isRichHtml: true,
      question: "Which pairing correctly matches ALL THREE extended Mendelian inheritance phenomena to their textbook human examples?",
      options: [
        "Multiple alleles + Codominance: ABO blood group (3 alleles, 6 genotypes, 4 phenotypes); Pleiotropy: Cystic fibrosis (1 gene → salty sweat, thick mucus, lung infections); Polygenic: Human height (>180 genes)",
        "Pleiotropy: ABO blood group; Epistasis: Cystic fibrosis; Incomplete dominance: Human height",
        "Multiple alleles: Sickle-cell disease; Pleiotropy: Human skin color; Codominance: Hydrangea soil color",
        "Polygenic: Tay-Sachs organismal phenotype; Pleiotropy: Labrador coat 9:3:4; Epistasis: Polydactyly"
      ],
      correctAnswerText: "Multiple alleles + Codominance: ABO blood group (3 alleles, 6 genotypes, 4 phenotypes); Pleiotropy: Cystic fibrosis (1 gene → salty sweat, thick mucus, lung infections); Polygenic: Human height (>180 genes)",
      wrongReason: "الخلط بين مثال التليف الكيسي (" + ltr("Cystic fibrosis") + " كـ " + ltr("Pleiotropy") + " مثل فقر الدم المنجلي) والطول (" + ltr("Polygenic >180 genes") + ") وفصائل الدم (" + ltr("ABO: 3 alleles, 6 genotypes, 4 phenotypes") + ").",
      explanation: "مراجعة شاملة لمفاهيم " + ltr("14.3") + ": نظام " + ltr("ABO") + " يجمع الأليلات المتعددة (" + ltr("3") + ") والسيادة المشتركة (" + ltr("IAIB") + ") بـ " + ltr("6 genotypes, 4 phenotypes") + "؛ التليف الكيسي (" + ltr("Cystic fibrosis") + ") وفقر الدم المنجلي أمثلة " + ltr("Pleiotropy") + "؛ والطول ولون البشرة أمثلة " + ltr("Polygenic") + ".",
      shortcut: ltr("<15s: ABO = Multiple alleles + Codominance (3/6/4) | CF & Sickle = Pleiotropy | Height & Skin = Polygenic.")
    }
  ];

  var CAMPBELL_GAP60_DATA = {
    id: "gap60",
    titleAr: "مكمّل التست بانك والكتاب المعتمد — 60 سؤالاً للعلامة الكاملة (Campbell 12th Ed Gap-Filler)",
    titleEn: "Campbell 12th Ed Test Bank & Textbook Gap-Filler — 60 High-Yield Questions",
    subtitleAr: "60 سؤالاً جديداً غير مكرر تغطي الفجوات التجريبية والتحليلية الدقيقة لكتاب كامبل وبنك الأسئلة الرسمي (15 سؤالاً لكل شابتر) مع تصحيح فوري ومزامنة كاملة لبنك الأخطاء.",
    subtitleEn: "60 brand-new, non-duplicate analytical & experimental Campbell 12th Ed Test Bank questions (15 per chapter) with instant <15s explanations and full Mistakes Bank sync.",
    totalQuestions: 60,
    blueprint: { "10": 15, "12": 15, "13": 15, "14": 15 },
    questions: CAMPBELL_GAP60_QUESTIONS
  };

  root.CAMPBELL_GAP60_DATA = CAMPBELL_GAP60_DATA;
  root.CAMPBELL_GAP60_QUESTIONS = CAMPBELL_GAP60_QUESTIONS;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = CAMPBELL_GAP60_DATA;
  }
})(typeof globalThis !== "undefined" ? globalThis : window);
