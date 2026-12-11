(function (root) {
  "use strict";

  function ltr(text) {
    return '<span class="ltr-term" dir="ltr">' + text + "</span>";
  }

  var SVG_FIG_10_6 = [
    '<svg viewBox="0 0 640 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Figure 10.6 Overview of Cellular Respiration">',
    '<rect width="640" height="270" fill="#FFFFFF" stroke="#D6D9DC" stroke-width="1"/>',
    '<rect x="14" y="14" width="612" height="242" fill="#F9FAFB" stroke="#CBD5E1" stroke-width="1.2"/>',
    '<text x="26" y="34" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#1B365D">Cytosol</text>',
    '<rect x="195" y="28" width="415" height="214" rx="4" fill="#FFFFFF" stroke="#1B365D" stroke-width="2"/>',
    '<rect x="205" y="38" width="395" height="194" rx="3" fill="#F8FAFC" stroke="#475569" stroke-width="1.4" stroke-dasharray="5 3"/>',
    '<text x="216" y="56" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#1B365D">Mitochondrion (Matrix &amp; Inner Membrane)</text>',
    '<rect x="30" y="92" width="136" height="62" fill="#FFFFFF" stroke="#1B365D" stroke-width="1.5"/>',
    '<text x="98" y="114" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#1B365D">Glucose → 2 Pyruvate</text>',
    '<text x="98" y="132" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#4A5568">2 Net ATP (SLP) + 2 NADH</text>',
    '<circle cx="42" cy="88" r="12" fill="#1B365D"/>',
    '<text x="42" y="92" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF">A</text>',
    '<line x1="166" y1="123" x2="216" y2="123" stroke="#1B365D" stroke-width="2"/>',
    '<polygon points="216,123 208,118 208,128" fill="#1B365D"/>',
    '<rect x="218" y="92" width="118" height="62" fill="#FFFFFF" stroke="#1B365D" stroke-width="1.5"/>',
    '<text x="277" y="114" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#1B365D">2 Acetyl-CoA</text>',
    '<text x="277" y="132" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" fill="#4A5568">2 CO₂ + 2 NADH (0 ATP)</text>',
    '<circle cx="230" cy="88" r="12" fill="#1B365D"/>',
    '<text x="230" y="92" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF">B</text>',
    '<line x1="336" y1="123" x2="354" y2="123" stroke="#1B365D" stroke-width="2"/>',
    '<polygon points="354,123 347,118 347,128" fill="#1B365D"/>',
    '<circle cx="406" cy="123" r="46" fill="#FFFFFF" stroke="#1B365D" stroke-width="1.6"/>',
    '<text x="406" y="116" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700" fill="#1B365D">4 CO₂, 2 ATP</text>',
    '<text x="406" y="132" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" fill="#4A5568">6 NADH, 2 FADH₂</text>',
    '<circle cx="372" cy="76" r="12" fill="#1B365D"/>',
    '<text x="372" y="80" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF">C</text>',
    '<line x1="452" y1="123" x2="474" y2="123" stroke="#1D4ED8" stroke-width="2"/>',
    '<polygon points="474,123 466,118 466,128" fill="#1D4ED8"/>',
    '<rect x="476" y="82" width="114" height="84" fill="#FFFFFF" stroke="#1E6B3A" stroke-width="1.8"/>',
    '<text x="533" y="106" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#1E6B3A">ETC + Chemiosmosis</text>',
    '<text x="533" y="124" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#4A5568">O₂ → H₂O</text>',
    '<text x="533" y="142" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#1B365D">~26–28 ATP</text>',
    '<circle cx="488" cy="78" r="12" fill="#9B1C1C"/>',
    '<text x="488" y="82" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF">D</text>',
    '<path d="M98,154 L98,196 L474,196" fill="none" stroke="#1D4ED8" stroke-width="1.4" stroke-dasharray="4 3"/>',
    '<text x="275" y="212" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#1D4ED8">Electrons carried via NADH &amp; FADH₂ to Stage D</text>',
    '</svg>'
  ].join("");

  var SVG_FIG_10_10 = [
    '<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Figure 10.10 Pyruvate Oxidation">',
    '<rect width="640" height="240" fill="#FFFFFF" stroke="#D6D9DC" stroke-width="1"/>',
    '<text x="320" y="24" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" font-weight="700" fill="#1B365D">Pyruvate Oxidation (Transport Protein into Mitochondrial Matrix)</text>',
    '<rect x="24" y="68" width="112" height="72" fill="#F8FAFC" stroke="#1B365D" stroke-width="1.5"/>',
    '<text x="80" y="96" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#1B365D">Pyruvate (3C)</text>',
    '<text x="80" y="116" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#4A5568">CH₃–CO–COO⁻</text>',
    '<line x1="136" y1="104" x2="210" y2="104" stroke="#1B365D" stroke-width="2"/>',
    '<polygon points="210,104 202,99 202,109" fill="#1B365D"/>',
    '<path d="M170,104 L170,164" stroke="#9B1C1C" stroke-width="1.8"/>',
    '<polygon points="170,170 165,161 175,161" fill="#9B1C1C"/>',
    '<text x="170" y="186" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#9B1C1C">CO₂</text>',
    '<circle cx="170" cy="70" r="12" fill="#1B365D"/>',
    '<text x="170" y="74" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF">A</text>',
    '<rect x="212" y="76" width="116" height="56" fill="#FFFFFF" stroke="#475569" stroke-width="1.4"/>',
    '<text x="270" y="102" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700" fill="#1B365D">2C Hydroxyethyl</text>',
    '<text x="270" y="118" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" fill="#4A5568">Acetate intermediate</text>',
    '<line x1="328" y1="104" x2="404" y2="104" stroke="#1B365D" stroke-width="2"/>',
    '<polygon points="404,104 396,99 396,109" fill="#1B365D"/>',
    '<path d="M366,104 L366,162" stroke="#1D4ED8" stroke-width="1.8"/>',
    '<polygon points="366,168 361,159 371,159" fill="#1D4ED8"/>',
    '<text x="366" y="186" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700" fill="#1D4ED8">NAD⁺ → NADH + H⁺</text>',
    '<circle cx="366" cy="70" r="12" fill="#1B365D"/>',
    '<text x="366" y="74" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF">B</text>',
    '<line x1="404" y1="104" x2="478" y2="104" stroke="#1B365D" stroke-width="2"/>',
    '<polygon points="478,104 470,99 470,109" fill="#1B365D"/>',
    '<path d="M442,162 L442,104" stroke="#1E6B3A" stroke-width="1.8"/>',
    '<polygon points="442,104 437,113 447,113" fill="#1E6B3A"/>',
    '<text x="442" y="180" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700" fill="#1E6B3A">Coenzyme A (CoA–SH)</text>',
    '<circle cx="442" cy="70" r="12" fill="#9B1C1C"/>',
    '<text x="442" y="74" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF">C</text>',
    '<rect x="480" y="68" width="136" height="72" fill="#F1F8F3" stroke="#1E6B3A" stroke-width="1.6"/>',
    '<text x="548" y="96" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#1E6B3A">Acetyl-CoA (2C)</text>',
    '<text x="548" y="116" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#4A5568">High-energy thioester</text>',
    '<text x="320" y="218" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#4A5568">Notice: Step A = Decarboxylation | Step B = Oxidation / NAD⁺ Reduction | Step C = CoA Attachment</text>',
    '</svg>'
  ].join("");

  var SVG_FIG_10_15 = [
    '<svg viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Figure 10.15 Chemiosmosis and ETC">',
    '<rect width="640" height="250" fill="#FFFFFF" stroke="#D6D9DC" stroke-width="1"/>',
    '<rect x="16" y="14" width="608" height="46" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="1"/>',
    '<text x="320" y="41" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#1D4ED8">Intermembrane Space (High [H⁺] — Low pH)</text>',
    '<rect x="16" y="60" width="608" height="84" fill="#F1F5F9" stroke="#94A3B8" stroke-width="1.2"/>',
    '<rect x="46" y="66" width="54" height="72" fill="#1B365D"/>',
    '<text x="73" y="106" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF">I</text>',
    '<rect x="128" y="88" width="44" height="46" fill="#334155"/>',
    '<text x="150" y="115" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700" fill="#FFFFFF">II</text>',
    '<circle cx="198" cy="102" r="14" fill="#475569"/>',
    '<text x="198" y="106" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700" fill="#FFFFFF">Q</text>',
    '<rect x="234" y="66" width="54" height="72" fill="#1B365D"/>',
    '<text x="261" y="106" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF">III</text>',
    '<circle cx="314" cy="72" r="14" fill="#475569"/>',
    '<text x="314" y="76" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#FFFFFF">Cyt c</text>',
    '<rect x="348" y="66" width="56" height="72" fill="#1B365D"/>',
    '<text x="376" y="106" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF">IV</text>',
    '<path d="M73,166 L73,144 M261,166 L261,144 M376,166 L376,144" stroke="#1D4ED8" stroke-width="1.6"/>',
    '<polygon points="73,38 69,46 77,46" fill="#1D4ED8"/>',
    '<line x1="73" y1="66" x2="73" y2="44" stroke="#1D4ED8" stroke-width="1.8"/>',
    '<line x1="261" y1="66" x2="261" y2="44" stroke="#1D4ED8" stroke-width="1.8"/>',
    '<polygon points="261,38 257,46 265,46" fill="#1D4ED8"/>',
    '<line x1="376" y1="66" x2="376" y2="44" stroke="#1D4ED8" stroke-width="1.8"/>',
    '<polygon points="376,38 372,46 380,46" fill="#1D4ED8"/>',
    '<text x="376" y="180" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700" fill="#9B1C1C">2e⁻ + 2H⁺ + ½O₂ → H₂O [Label A]</text>',
    '<rect x="466" y="54" width="110" height="106" rx="4" fill="#FFFFFF" stroke="#1E6B3A" stroke-width="2"/>',
    '<text x="521" y="96" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#1E6B3A">ATP Synthase</text>',
    '<text x="521" y="114" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" fill="#4A5568">H⁺ flows ↓ to Matrix</text>',
    '<text x="521" y="142" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700" fill="#1B365D">ADP + Pᵢ → ATP</text>',
    '<circle cx="480" cy="48" r="12" fill="#1E6B3A"/>',
    '<text x="480" y="52" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF">B</text>',
    '<rect x="16" y="194" width="608" height="42" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>',
    '<text x="320" y="219" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#1B365D">Mitochondrial Matrix (Low [H⁺] — High pH)</text>',
    '</svg>'
  ].join("");

  var SVG_FIG_10_17 = [
    '<svg viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Figure 10.17 Fermentation Pathways">',
    '<rect width="640" height="250" fill="#FFFFFF" stroke="#D6D9DC" stroke-width="1"/>',
    '<rect x="20" y="16" width="286" height="218" fill="#F9FAFB" stroke="#1B365D" stroke-width="1.5"/>',
    '<text x="163" y="38" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" font-weight="700" fill="#1B365D">Pathway A</text>',
    '<text x="163" y="64" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" fill="#1B365D">Glucose → 2 Pyruvate (+ 2 Net ATP)</text>',
    '<line x1="163" y1="74" x2="163" y2="104" stroke="#1B365D" stroke-width="1.8"/>',
    '<polygon points="163,110 158,101 168,101" fill="#1B365D"/>',
    '<text x="236" y="96" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700" fill="#9B1C1C">→ 2 CO₂ released</text>',
    '<rect x="92" y="112" width="142" height="32" fill="#FFFFFF" stroke="#475569" stroke-width="1.2"/>',
    '<text x="163" y="132" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700" fill="#1B365D">2 Acetaldehyde</text>',
    '<line x1="163" y1="144" x2="163" y2="176" stroke="#1B365D" stroke-width="1.8"/>',
    '<polygon points="163,182 158,173 168,173" fill="#1B365D"/>',
    '<text x="90" y="166" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#1D4ED8">2 NADH → 2 NAD⁺</text>',
    '<rect x="92" y="184" width="142" height="34" fill="#F1F8F3" stroke="#1E6B3A" stroke-width="1.4"/>',
    '<text x="163" y="205" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#1E6B3A">2 Ethanol</text>',
    '<rect x="334" y="16" width="286" height="218" fill="#F9FAFB" stroke="#1B365D" stroke-width="1.5"/>',
    '<text x="477" y="38" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" font-weight="700" fill="#1B365D">Pathway B</text>',
    '<text x="477" y="64" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" fill="#1B365D">Glucose → 2 Pyruvate (+ 2 Net ATP)</text>',
    '<line x1="477" y1="74" x2="477" y2="176" stroke="#1B365D" stroke-width="1.8"/>',
    '<polygon points="477,182 472,173 482,173" fill="#1B365D"/>',
    '<text x="415" y="128" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#1D4ED8">2 NADH → 2 NAD⁺</text>',
    '<text x="546" y="128" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#9B1C1C">(NO CO₂ released)</text>',
    '<rect x="406" y="184" width="142" height="34" fill="#F1F8F3" stroke="#1E6B3A" stroke-width="1.4"/>',
    '<text x="477" y="205" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#1E6B3A">2 Lactate</text>',
    '</svg>'
  ].join("");

  var SVG_SPINDLE_12 = [
    '<svg viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Figure 12.8 Mitotic Spindle Pointers">',
    '<rect width="640" height="250" fill="#FFFFFF" stroke="#D6D9DC" stroke-width="1"/>',
    '<circle cx="72" cy="125" r="10" fill="#1B365D"/>',
    '<circle cx="568" cy="125" r="10" fill="#1B365D"/>',
    '<line x1="72" y1="125" x2="36" y2="96" stroke="#475569" stroke-width="1.5"/>',
    '<line x1="72" y1="125" x2="30" y2="125" stroke="#475569" stroke-width="1.5"/>',
    '<line x1="72" y1="125" x2="36" y2="154" stroke="#475569" stroke-width="1.5"/>',
    '<line x1="72" y1="125" x2="62" y2="82" stroke="#475569" stroke-width="1.5"/>',
    '<line x1="72" y1="125" x2="62" y2="168" stroke="#475569" stroke-width="1.5"/>',
    '<line x1="72" y1="125" x2="568" y2="56" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="5 3"/>',
    '<path d="M72,125 Q320,38 568,125" fill="none" stroke="#94A3B8" stroke-width="1.6"/>',
    '<path d="M72,125 Q320,212 568,125" fill="none" stroke="#94A3B8" stroke-width="1.6"/>',
    '<line x1="82" y1="125" x2="308" y2="105" stroke="#1D4ED8" stroke-width="2.2"/>',
    '<line x1="558" y1="125" x2="332" y2="105" stroke="#1D4ED8" stroke-width="2.2"/>',
    '<line x1="82" y1="125" x2="308" y2="155" stroke="#1D4ED8" stroke-width="2.2"/>',
    '<line x1="558" y1="125" x2="332" y2="155" stroke="#1D4ED8" stroke-width="2.2"/>',
    '<rect x="308" y="84" width="10" height="42" rx="3" fill="#B91C1C"/>',
    '<rect x="322" y="84" width="10" height="42" rx="3" fill="#B91C1C"/>',
    '<circle cx="320" cy="105" r="5" fill="#1B365D"/>',
    '<rect x="308" y="134" width="10" height="42" rx="3" fill="#B91C1C"/>',
    '<rect x="322" y="134" width="10" height="42" rx="3" fill="#B91C1C"/>',
    '<circle cx="320" cy="155" r="5" fill="#1B365D"/>',
    '<circle cx="52" cy="70" r="12" fill="#1B365D"/>',
    '<text x="52" y="74" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF">A</text>',
    '<circle cx="195" cy="96" r="12" fill="#1D4ED8"/>',
    '<text x="195" y="100" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF">B</text>',
    '<circle cx="320" cy="54" r="12" fill="#475569"/>',
    '<text x="320" y="58" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF">C</text>',
    '<circle cx="358" cy="155" r="12" fill="#9B1C1C"/>',
    '<text x="358" y="159" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF">D</text>',
    '<text x="320" y="232" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" fill="#4A5568">Mitotic Spindle at Metaphase — Identify structures A, B, C, and D</text>',
    '</svg>'
  ].join("");

  var SVG_CHROM_12_4 = [
    '<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Figure 12.4 Duplicated Chromosome and Mitosis Stage">',
    '<rect width="640" height="240" fill="#FFFFFF" stroke="#D6D9DC" stroke-width="1"/>',
    '<rect x="24" y="20" width="276" height="200" fill="#F9FAFB" stroke="#D6D9DC" stroke-width="1.2"/>',
    '<text x="162" y="42" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#1B365D">Duplicated Chromosome</text>',
    '<path d="M135,66 Q146,120 132,178" fill="none" stroke="#1D4ED8" stroke-width="14" stroke-linecap="round"/>',
    '<path d="M189,66 Q178,120 192,178" fill="none" stroke="#1D4ED8" stroke-width="14" stroke-linecap="round"/>',
    '<ellipse cx="162" cy="120" rx="22" ry="9" fill="#9B1C1C"/>',
    '<circle cx="110" cy="84" r="12" fill="#1B365D"/>',
    '<text x="110" y="88" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF">A</text>',
    '<circle cx="226" cy="120" r="12" fill="#9B1C1C"/>',
    '<text x="226" y="124" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF">B</text>',
    '<text x="162" y="206" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#4A5568">A = Sister chromatid | B = Centromere</text>',
    '<rect x="328" y="20" width="288" height="200" fill="#F9FAFB" stroke="#D6D9DC" stroke-width="1.2"/>',
    '<text x="472" y="42" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#1B365D">Cell Stage C (Separating Daughter Chromosomes)</text>',
    '<circle cx="472" cy="126" r="68" fill="#FFFFFF" stroke="#1B365D" stroke-width="2"/>',
    '<circle cx="422" cy="126" r="6" fill="#1B365D"/>',
    '<circle cx="522" cy="126" r="6" fill="#1B365D"/>',
    '<path d="M446,96 L456,102 L446,108" fill="none" stroke="#1D4ED8" stroke-width="4" stroke-linecap="round"/>',
    '<path d="M446,144 L456,150 L446,156" fill="none" stroke="#1D4ED8" stroke-width="4" stroke-linecap="round"/>',
    '<path d="M498,96 L488,102 L498,108" fill="none" stroke="#B91C1C" stroke-width="4" stroke-linecap="round"/>',
    '<path d="M498,144 L488,150 L498,156" fill="none" stroke="#B91C1C" stroke-width="4" stroke-linecap="round"/>',
    '<text x="472" y="206" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#4A5568">Cohesins cleaved by separase; chromosomes move to poles</text>',
    '</svg>'
  ].join("");

  var SVG_DNA_MPF_GRAPH = [
    '<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DNA Content and MPF Curve Across Cell Cycles">',
    '<rect width="640" height="240" fill="#FFFFFF" stroke="#D6D9DC" stroke-width="1"/>',
    '<line x1="70" y1="30" x2="70" y2="195" stroke="#1B365D" stroke-width="2"/>',
    '<line x1="70" y1="195" x2="600" y2="195" stroke="#1B365D" stroke-width="2"/>',
    '<text x="36" y="114" text-anchor="middle" transform="rotate(-90 36 114)" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#1B365D">DNA Amount / Cell</text>',
    '<text x="58" y="152" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="11" fill="#4A5568">2C</text>',
    '<text x="58" y="72" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="11" fill="#4A5568">4C</text>',
    '<polyline points="78,148 160,148 240,68 355,68 355,148 445,148 525,68 585,68" fill="none" stroke="#1D4ED8" stroke-width="3"/>',
    '<text x="118" y="175" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#1B365D">I (G₁)</text>',
    '<text x="202" y="128" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#1B365D">II (S)</text>',
    '<text x="275" y="54" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#9B1C1C">III (G₂→M)</text>',
    '<text x="335" y="54" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#1E6B3A">IV (Mitosis)</text>',
    '<text x="372" y="120" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#1B365D">V (Cytokinesis)</text>',
    '<text x="335" y="222" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" fill="#4A5568">Time across two consecutive somatic cell cycles (Regions I–V)</text>',
    '</svg>'
  ].join("");

  var SVG_FIG_13_6 = [
    '<svg viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Figure 13.6 Three Sexual Life Cycles">',
    '<rect width="640" height="250" fill="#FFFFFF" stroke="#D6D9DC" stroke-width="1"/>',
    '<rect x="16" y="16" width="194" height="218" fill="#F9FAFB" stroke="#1B365D" stroke-width="1.4"/>',
    '<text x="113" y="38" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" font-weight="700" fill="#1B365D">Life Cycle A</text>',
    '<text x="113" y="64" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700" fill="#1D4ED8">Gametes (n) ONLY haploid</text>',
    '<text x="113" y="92" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#4A5568">Fertilization → Zygote (2n)</text>',
    '<text x="113" y="122" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#1E6B3A">Mitosis → Diploid organism (2n)</text>',
    '<text x="113" y="154" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#9B1C1C">Meiosis → Gametes (n)</text>',
    '<text x="113" y="198" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" fill="#4A5568">NO multicellular haploid stage</text>',
    '<rect x="223" y="16" width="194" height="218" fill="#F9FAFB" stroke="#1E6B3A" stroke-width="1.6"/>',
    '<text x="320" y="38" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" font-weight="700" fill="#1E6B3A">Life Cycle B</text>',
    '<text x="320" y="64" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700" fill="#1B365D">Sporophyte (2n)</text>',
    '<text x="320" y="90" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#9B1C1C">Meiosis → Spores (n)</text>',
    '<text x="320" y="118" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#1E6B3A">Mitosis → Gametophyte (n)</text>',
    '<text x="320" y="146" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#1E6B3A">Mitosis → Gametes (n)</text>',
    '<text x="320" y="176" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#4A5568">Fertilization → Zygote (2n)</text>',
    '<text x="320" y="204" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" fill="#4A5568">BOTH 2n &amp; n multicellular</text>',
    '<rect x="430" y="16" width="194" height="218" fill="#F9FAFB" stroke="#9B1C1C" stroke-width="1.4"/>',
    '<text x="527" y="38" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" font-weight="700" fill="#9B1C1C">Life Cycle C</text>',
    '<text x="527" y="64" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700" fill="#9B1C1C">Zygote (2n) ONLY diploid</text>',
    '<text x="527" y="92" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#9B1C1C">Immediate Meiosis → Spores (n)</text>',
    '<text x="527" y="122" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#1E6B3A">Mitosis → Haploid organism (n)</text>',
    '<text x="527" y="154" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#1E6B3A">Mitosis → Gametes (n)</text>',
    '<text x="527" y="198" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" fill="#4A5568">NO multicellular diploid stage</text>',
    '</svg>'
  ].join("");

  var SVG_FIG_13_8 = [
    '<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Figure 13.8 Meiosis I and II Stage Comparison">',
    '<rect width="640" height="240" fill="#FFFFFF" stroke="#D6D9DC" stroke-width="1"/>',
    '<rect x="20" y="18" width="286" height="204" fill="#F9FAFB" stroke="#1B365D" stroke-width="1.5"/>',
    '<text x="163" y="40" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" font-weight="700" fill="#1B365D">Cell A (2n = 4)</text>',
    '<circle cx="163" cy="126" r="72" fill="#FFFFFF" stroke="#1B365D" stroke-width="1.8"/>',
    '<line x1="163" y1="54" x2="163" y2="198" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 3"/>',
    '<rect x="136" y="84" width="8" height="28" rx="3" fill="#1D4ED8"/>',
    '<rect x="147" y="84" width="8" height="28" rx="3" fill="#1D4ED8"/>',
    '<rect x="171" y="84" width="8" height="28" rx="3" fill="#B91C1C"/>',
    '<rect x="182" y="84" width="8" height="28" rx="3" fill="#B91C1C"/>',
    '<rect x="140" y="138" width="7" height="22" rx="3" fill="#B91C1C"/>',
    '<rect x="149" y="138" width="7" height="22" rx="3" fill="#B91C1C"/>',
    '<rect x="171" y="138" width="7" height="22" rx="3" fill="#1D4ED8"/>',
    '<rect x="180" y="138" width="7" height="22" rx="3" fill="#1D4ED8"/>',
    '<text x="163" y="212" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#4A5568">Homologous pairs aligned as tetrads</text>',
    '<rect x="334" y="18" width="286" height="204" fill="#F9FAFB" stroke="#1E6B3A" stroke-width="1.5"/>',
    '<text x="477" y="40" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" font-weight="700" fill="#1E6B3A">Cell B (1n = 2)</text>',
    '<circle cx="477" cy="126" r="72" fill="#FFFFFF" stroke="#1E6B3A" stroke-width="1.8"/>',
    '<line x1="477" y1="54" x2="477" y2="198" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 3"/>',
    '<rect x="466" y="84" width="8" height="28" rx="3" fill="#1D4ED8"/>',
    '<rect x="479" y="84" width="8" height="28" rx="3" fill="#1D4ED8"/>',
    '<rect x="479" y="102" width="8" height="10" rx="2" fill="#B91C1C"/>',
    '<rect x="468" y="138" width="7" height="22" rx="3" fill="#B91C1C"/>',
    '<rect x="479" y="138" width="7" height="22" rx="3" fill="#B91C1C"/>',
    '<rect x="479" y="152" width="7" height="8" rx="2" fill="#1D4ED8"/>',
    '<text x="477" y="212" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#4A5568">Single recombinant chromosomes aligned individually</text>',
    '</svg>'
  ].join("");

  var SVG_FIG_13_9 = [
    '<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Figure 13.9 Prophase I Synapsis and Crossing Over">',
    '<rect width="640" height="240" fill="#FFFFFF" stroke="#D6D9DC" stroke-width="1"/>',
    '<text x="320" y="24" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" font-weight="700" fill="#1B365D">Prophase I Close-Up: Homologous Pair (Tetrad)</text>',
    '<rect x="80" y="54" width="480" height="130" fill="#F9FAFB" stroke="#CBD5E1" stroke-width="1.2"/>',
    '<line x1="120" y1="86" x2="520" y2="86" stroke="#1D4ED8" stroke-width="7" stroke-linecap="round"/>',
    '<line x1="120" y1="104" x2="310" y2="104" stroke="#1D4ED8" stroke-width="7" stroke-linecap="round"/>',
    '<line x1="310" y1="104" x2="520" y2="136" stroke="#1D4ED8" stroke-width="7" stroke-linecap="round"/>',
    '<line x1="120" y1="136" x2="310" y2="136" stroke="#B91C1C" stroke-width="7" stroke-linecap="round"/>',
    '<line x1="310" y1="136" x2="520" y2="104" stroke="#B91C1C" stroke-width="7" stroke-linecap="round"/>',
    '<line x1="120" y1="154" x2="520" y2="154" stroke="#B91C1C" stroke-width="7" stroke-linecap="round"/>',
    '<rect x="195" y="109" width="84" height="22" fill="#E2E8F0" stroke="#475569" stroke-width="1.2" stroke-dasharray="3 2"/>',
    '<circle cx="150" cy="95" r="7" fill="#1B365D"/>',
    '<circle cx="150" cy="145" r="7" fill="#1B365D"/>',
    '<circle cx="236" cy="120" r="12" fill="#475569"/>',
    '<text x="236" y="124" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF">A</text>',
    '<circle cx="310" cy="120" r="13" fill="#9B1C1C"/>',
    '<text x="310" y="124" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF">B</text>',
    '<circle cx="430" cy="104" r="12" fill="#1D4ED8"/>',
    '<text x="430" y="108" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF">C</text>',
    '<text x="320" y="210" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" fill="#4A5568">A = Zipper protein complex | B = X-shaped crossover site | C = Recombinant chromatid</text>',
    '</svg>'
  ].join("");

  var SNIPER_EXAM_DATA = {
    id: "sniper",
    titleAr: "امتحان التوقعات الحاسم — JUST Second Sniper Exam",
    titleEn: "JUST Second Exam — 30-Question High-Probability Sniper Exam",
    descriptionAr: "30 سؤالاً مصمماً بمطابقة دقيقة لتوزيع وبصمة امتحان التكنو الثاني (10 شابتر 10 + 7 شابتر 12 + 7 شابتر 13 + 6 شابتر 14 [14.1–14.3 فقط]) مع 10 رسومات مؤشَّرة، بدون كشف الإجابات أثناء الحل، ومزامنة تلقائية للأخطاء.",
    descriptionEn: "30 MCQs engineered to mirror the official JUST Second Exam distribution (10 Ch 10 + 7 Ch 12 + 7 Ch 13 + 6 Ch 14 [14.1–14.3 ONLY]) with 10 labeled inline SVG figures and full Mistakes Bank sync.",
    blueprint: { "10": 10, "12": 7, "13": 7, "14": 6 },
    totalQuestions: 30,
    durationMinutes: 40,
    questions: [
      {
        id: "sniper_01",
        chapter: 10,
        topic: "10.1–10.4 Overview",
        type: "figure",
        figureRef: "Figure 10.6",
        svgDiagram: SVG_FIG_10_6,
        question: "In the diagram of cellular respiration above, which labeled stages produce ATP directly by substrate-level phosphorylation, and which stage does NOT produce any direct ATP?",
        options: [
          "Stages A and C use substrate-level phosphorylation; Stage B produces 0 direct ATP",
          "Stages B and C use substrate-level phosphorylation; Stage A produces 0 direct ATP",
          "Stages A and D use substrate-level phosphorylation; Stage C produces 0 direct ATP",
          "Stages C and D use substrate-level phosphorylation; Stage B produces 2 direct ATP"
        ],
        answer: "Stages A and C use substrate-level phosphorylation; Stage B produces 0 direct ATP",
        explanation: "المراحل الأربع في الصورة هي: " + ltr("A = Glycolysis") + "، و " + ltr("B = Pyruvate oxidation") + "، و " + ltr("C = Citric acid cycle") + "، و " + ltr("D = Oxidative phosphorylation") + ". المرحلة " + ltr("A") + " و " + ltr("C") + " فقط تصنعان " + ltr("ATP") + " مباشرة عبر " + ltr("substrate-level phosphorylation") + "، بينما " + ltr("B") + " تنتج " + ltr("0 direct ATP") + "، و " + ltr("D") + " تستخدم " + ltr("oxidative phosphorylation") + ".",
        wrongReason: "الخلط بين ناتج " + ltr("Pyruvate oxidation (0 ATP)") + " وناتج " + ltr("Glycolysis (2 Net ATP)") + " أو عدّ " + ltr("Stage D") + " ضمن " + ltr("SLP") + ".",
        shortcut: ltr("<15s: Fig 10.6 → A & C = SLP | B = 0 ATP | D = Oxidative phosphorylation.")
      },
      {
        id: "sniper_02",
        chapter: 10,
        topic: "10.3 Pyruvate Oxidation",
        type: "figure",
        figureRef: "Figure 10.10",
        svgDiagram: SVG_FIG_10_10,
        question: "Referring to the diagram of pyruvate oxidation in the mitochondrial matrix, what correctly identifies steps A, B, and C in order?",
        options: [
          "A: CO₂ removal (decarboxylation); B: NAD⁺ reduction to NADH; C: Coenzyme A attachment forming Acetyl-CoA",
          "A: Substrate-level phosphorylation; B: FAD reduction to FADH₂; C: CO₂ removal",
          "A: NAD⁺ reduction to NADH; B: CO₂ removal; C: Oxygen reduction to H₂O",
          "A: Coenzyme A attachment; B: ATP synthesis; C: NAD⁺ oxidation"
        ],
        answer: "A: CO₂ removal (decarboxylation); B: NAD⁺ reduction to NADH; C: Coenzyme A attachment forming Acetyl-CoA",
        explanation: "في " + ltr("Figure 10.10") + ": الخطوة الأولى (" + ltr("A") + ") تنزع مجموعة كربوكسيل كـ " + ltr("CO₂") + "؛ الخطوة الثانية (" + ltr("B") + ") تؤكسد الجزء المتبقي وتختزل " + ltr("NAD⁺ → NADH + H⁺") + "؛ الخطوة الثالثة (" + ltr("C") + ") تربط " + ltr("Coenzyme A") + " لتكوين " + ltr("Acetyl-CoA") + ".",
        wrongReason: "عكس ترتيب الخطوات 1 و 2 و 3 أو إقحام " + ltr("ATP") + " أو " + ltr("FADH₂") + " غير الموجودين في هذه المرحلة.",
        shortcut: ltr("<15s: Pyruvate Ox 1-2-3 = 1: CO₂ out | 2: NADH made | 3: CoA in.")
      },
      {
        id: "sniper_03",
        chapter: 10,
        topic: "10.4 Oxidative Phosphorylation",
        type: "figure",
        figureRef: "Figure 10.15",
        svgDiagram: SVG_FIG_10_15,
        question: "In the mitochondrial chemiosmosis diagram above, what are the correct roles of arrow A and structure B?",
        options: [
          "A is O₂ acting as the final electron acceptor to form H₂O; B is ATP synthase using the proton-motive force to phosphorylate ADP",
          "A is CO₂ leaving the matrix; B is ubiquinone (Q) pumping electrons to the cytosol",
          "A is NAD⁺ accepting protons in glycolysis; B is cytochrome c hydrolyzing ATP",
          "A is O₂ driving fermentation; B is an enzyme performing substrate-level phosphorylation"
        ],
        answer: "A is O₂ acting as the final electron acceptor to form H₂O; B is ATP synthase using the proton-motive force to phosphorylate ADP",
        explanation: "المؤشر " + ltr("A") + " عند " + ltr("Complex IV") + " يوضح استقبال الأكسجين (" + ltr("O₂") + ") للإلكترونات والبروتونات لتكوين " + ltr("H₂O") + "، بينما البنية " + ltr("B") + " هي " + ltr("ATP synthase") + " الذي يستغل تدفق البروتونات (" + ltr("proton-motive force") + ") في " + ltr("chemiosmosis") + " لصنع " + ltr("ATP") + ".",
        wrongReason: "الاشتباه بأن " + ltr("ATP synthase") + " يقوم بـ " + ltr("substrate-level phosphorylation") + " أو الخلط بين " + ltr("O₂") + " و " + ltr("CO₂") + ".",
        shortcut: ltr("<15s: Complex IV terminal acceptor = O₂ → H₂O | Proton turbine = ATP synthase.")
      },
      {
        id: "sniper_04",
        chapter: 10,
        topic: "10.5 Fermentation",
        type: "figure",
        figureRef: "Figure 10.17",
        svgDiagram: SVG_FIG_10_17,
        question: "Compare Pathway A and Pathway B shown in the diagram above. Which statement accurately describes both pathways?",
        options: [
          "Pathway A is alcohol fermentation (releases CO₂ via acetaldehyde), Pathway B is lactic acid fermentation (0 CO₂), and both regenerate NAD⁺ so glycolysis continues",
          "Pathway A is lactic acid fermentation in human muscle cells, while Pathway B occurs in yeast and produces CO₂",
          "Both pathways use an electron transport chain with sulfate as the final electron acceptor",
          "Pathway A yields 32 ATP per glucose, whereas Pathway B yields 2 ATP per glucose"
        ],
        answer: "Pathway A is alcohol fermentation (releases CO₂ via acetaldehyde), Pathway B is lactic acid fermentation (0 CO₂), and both regenerate NAD⁺ so glycolysis continues",
        explanation: "في الصورة، المسار " + ltr("A") + " يطرح " + ltr("2 CO₂") + " ليكوّن " + ltr("acetaldehyde") + " ثم " + ltr("ethanol") + " (تخمر كحولي)، بينما المسار " + ltr("B") + " يحوّل البيروفيت مباشرة إلى " + ltr("lactate") + " دون إطلاق " + ltr("CO₂") + " (تخمر لبني). كلاهما يجدد " + ltr("NAD⁺") + " ليستمر " + ltr("glycolysis") + " بإنتاج " + ltr("2 Net ATP") + ".",
        wrongReason: "عكس الكحولي واللبني أو افتراض وجود " + ltr("ETC") + " في التخمر.",
        shortcut: ltr("<15s: Fermentation with CO₂ = Alcohol | No CO₂ = Lactic acid | Goal = regenerate NAD⁺.")
      },
      {
        id: "sniper_05",
        chapter: 10,
        topic: "10.3 Reverse Calculation",
        type: "calc",
        question: "Complete aerobic respiration of a certain number of glucose molecules produced 14 CO₂ molecules strictly during pyruvate oxidation. How many total NADH molecules are produced from those same glucose molecules during the citric acid cycle?",
        options: [
          "42 NADH",
          "14 NADH",
          "21 NADH",
          "84 NADH"
        ],
        answer: "42 NADH",
        explanation: "في أكسدة البيروفيت ينتج " + ltr("2 CO₂") + " لكل " + ltr("1 Glucose") + "، إذن عدد جزيئات الغلوكوز = " + ltr("14 ÷ 2 = 7 Glucose") + ". وبما أن دورة كريبس تنتج " + ltr("6 NADH") + " لكل غلوكوز (عبر دورتين)، فالناتج = " + ltr("7 × 6 = 42 NADH") + ".",
        wrongReason: "نسيان قسمة " + ltr("14") + " على " + ltr("2") + " أولاً، أو الضرب في " + ltr("3") + " بدل " + ltr("6") + " لأن كريبس تدور مرتين لكل غلوكوز.",
        shortcut: ltr("<15s: Pyruvate Ox CO₂ ÷ 2 = Glucose (7) → Krebs NADH = 7 × 6 = 42.")
      },
      {
        id: "sniper_06",
        chapter: 10,
        topic: "10.3 Reverse Calculation",
        type: "calc",
        question: "During cellular respiration, the citric acid cycle (alone) yielded 10 direct ATP molecules by substrate-level phosphorylation. How many total CO₂ molecules were released overall by the complete aerobic breakdown of those same glucose molecules (Pyruvate oxidation + Citric acid cycle)?",
        options: [
          "30 CO₂",
          "20 CO₂",
          "10 CO₂",
          "60 CO₂"
        ],
        answer: "30 CO₂",
        explanation: "ينتج " + ltr("2 direct ATP") + " في كريبس لكل " + ltr("1 Glucose") + "، إذن عدد جزيئات الغلوكوز = " + ltr("10 ÷ 2 = 5 Glucose") + ". وكل غلوكوز يطلق إجمالاً " + ltr("6 CO₂") + " (" + ltr("2") + " في أكسدة البيروفيت + " + ltr("4") + " في كريبس)، فيكون المجموع = " + ltr("5 × 6 = 30 CO₂") + ".",
        wrongReason: "الاكتفاء بـ " + ltr("CO₂") + " كريبس فقط (" + ltr("5 × 4 = 20") + ") ونسيان الـ " + ltr("2 CO₂") + " في أكسدة البيروفيت، أو الضرب في " + ltr("10") + ".",
        shortcut: ltr("<15s: Krebs ATP ÷ 2 = Glucose (5) → Total CO₂ = Glucose × 6 = 30.")
      },
      {
        id: "sniper_07",
        chapter: 10,
        topic: "10.4 Oxidative Yield Calculation",
        type: "calc",
        question: "If 12 NADH and 4 FADH₂ deliver their electrons to the mitochondrial electron transport chain under standard cellular efficiency (1 NADH ≈ 2.5 ATP; 1 FADH₂ ≈ 1.5 ATP), approximately how many ATP molecules are generated by oxidative phosphorylation?",
        options: [
          "36 ATP",
          "30 ATP",
          "48 ATP",
          "24 ATP"
        ],
        answer: "36 ATP",
        explanation: "الحساب الدقيق حسب شرائح التكنو: " + ltr("(12 × 2.5) + (4 × 1.5) = 30 + 6 = 36 ATP") + ".",
        wrongReason: "استخدام معامل قديم مثل " + ltr("3") + " أو " + ltr("2") + "، أو نسيان ضرب الـ " + ltr("FADH₂") + " في " + ltr("1.5") + ".",
        shortcut: ltr("<15s: (12 × 2.5) + (4 × 1.5) = 30 + 6 = 36 ATP.")
      },
      {
        id: "sniper_08",
        chapter: 10,
        topic: "10.1 Redox Chemistry",
        type: "past_exam",
        question: "In the overall cellular respiration equation C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + Energy, which statement is TRUE?",
        options: [
          "C₆H₁₂O₆ is oxidized (acts as the reducing agent) to CO₂, while O₂ is reduced (acts as the oxidizing agent) to H₂O",
          "O₂ is oxidized to CO₂, while C₆H₁₂O₆ is reduced to H₂O",
          "C₆H₁₂O₆ is the oxidizing agent because it gains electrons from NADH",
          "Both C₆H₁₂O₆ and O₂ are reduced during oxidative phosphorylation"
        ],
        answer: "C₆H₁₂O₆ is oxidized (acts as the reducing agent) to CO₂, while O₂ is reduced (acts as the oxidizing agent) to H₂O",
        explanation: "الغلوكوز يفقد الإلكترونات (على شكل ذرات هيدروجين) فهو يتأكسد (" + ltr("oxidized") + ") إلى " + ltr("CO₂") + " ويعمل كـ " + ltr("reducing agent") + "؛ بينما " + ltr("O₂") + " يكتسب الإلكترونات ليصبح " + ltr("H₂O") + " فهو يُختزل (" + ltr("reduced") + ") ويعمل كـ " + ltr("oxidizing agent") + ".",
        wrongReason: "الخلط اللغوي بين العامل المؤكسد (" + ltr("oxidizing agent") + ") والمادة التي تتأكسد (" + ltr("oxidized") + ").",
        shortcut: ltr("<15s: OIL RIG → Glucose loses e⁻ = oxidized (reducing agent); O₂ gains e⁻ = reduced (oxidizing agent).")
      },
      {
        id: "sniper_09",
        chapter: 10,
        topic: "10.4 Prokaryotes vs Eukaryotes",
        type: "conceptual",
        question: "A strictly aerobic prokaryote breaks down glucose completely using oxygen. Where does its electron transport chain and chemiosmosis take place?",
        options: [
          "Across the plasma membrane, generating a proton gradient in the periplasmic/external space",
          "Across the inner mitochondrial membrane (cristae)",
          "Inside the nuclear envelope",
          "Exclusively inside lysosomes"
        ],
        answer: "Across the plasma membrane, generating a proton gradient in the periplasmic/external space",
        explanation: "بدائيات النوى (" + ltr("prokaryotes") + ") لا تحتوي على ميتوكوندريا أصلاً؛ لذلك تستخدم الـ " + ltr("plasma membrane") + " لبناء تدرج البروتونات وصنع " + ltr("ATP") + " عبر " + ltr("chemiosmosis") + ".",
        wrongReason: "تعميم موقع حقيقيات النوى (" + ltr("cristae / inner mitochondrial membrane") + ") على البكتيريا.",
        shortcut: ltr("<15s: Prokaryotes have NO mitochondria → ETC & Chemiosmosis on Plasma membrane.")
      },
      {
        id: "sniper_10",
        chapter: 10,
        topic: "10.2 Glycolysis",
        type: "past_exam",
        question: "All of the following are direct products of glycolysis per molecule of glucose EXCEPT:",
        options: [
          "2 CO₂",
          "2 Pyruvate",
          "2 Net ATP",
          "2 NADH"
        ],
        answer: "2 CO₂",
        explanation: "في " + ltr("Glycolysis") + " يتحول السكر سداسي الكربون إلى جزيئي بيروفيت ثلاثي الكربون (" + ltr("6C → 2 × 3C") + ")، لذا ينتج " + ltr("0 CO₂") + " و " + ltr("0 FADH₂") + "!",
        wrongReason: "نسيان أن الكربون الستة كلها بقيت في جزيئي " + ltr("Pyruvate (2 × 3C)") + " ولم يفقد أي " + ltr("CO₂") + " بعد.",
        shortcut: ltr("<15s: Glycolysis = 0 CO₂ & 0 FADH₂ (6C splits into 2 × 3C).")
      },
      {
        id: "sniper_11",
        chapter: 12,
        topic: "12.2 Mitotic Spindle",
        type: "figure",
        figureRef: "Figure 12.8",
        svgDiagram: SVG_SPINDLE_12,
        question: "In the mitotic spindle diagram above, what are the structures indicated by A, B, C, and D in exact order?",
        options: [
          "A: Aster; B: Kinetochore microtubule; C: Nonkinetochore microtubule; D: Centromere",
          "A: Centromere; B: Nonkinetochore microtubule; C: Aster; D: Kinetochore microtubule",
          "A: Centrosome; B: Cleavage furrow; C: Kinetochore; D: Nuclear lamina",
          "A: Aster; B: Nonkinetochore microtubule; C: Kinetochore microtubule; D: Cohesin ring"
        ],
        answer: "A: Aster; B: Kinetochore microtubule; C: Nonkinetochore microtubule; D: Centromere",
        explanation: "الشكل " + ltr("12.8") + " (تكرر 6 مرات في الامتحانات): " + ltr("A") + " هي الأشعة القصيرة النجمية حول الجسيم المركزي (" + ltr("Aster") + ")؛ " + ltr("B") + " خيوط تتصل بـ " + ltr("kinetochore") + " الكروموسوم؛ " + ltr("C") + " خيوط تمتد وتتشابك دون لمس الكروموسوم (" + ltr("Nonkinetochore MT") + ") لإطالة الخلية؛ و " + ltr("D") + " هو خصر الكروموسوم (" + ltr("Centromere") + ").",
        wrongReason: "الخلط بين " + ltr("kinetochore MT") + " (المتصلة بالكروموسوم) و " + ltr("nonkinetochore MT") + " (المتداخلة بين القطبين).",
        shortcut: ltr("<15s: Star = Aster (A) | Touches chrom = Kinetochore MT (B) | Pole-pole = Nonkinetochore MT (C) | Waist = Centromere (D).")
      },
      {
        id: "sniper_12",
        chapter: 12,
        topic: "12.1–12.2 Chromosome & Mitosis Stage",
        type: "figure",
        figureRef: "Figures 12.4 & 12.7",
        svgDiagram: SVG_CHROM_12_4,
        question: "In the two-panel diagram above, identify A, B, and the mitotic stage shown in C:",
        options: [
          "A: Sister chromatid; B: Centromere; C: Anaphase",
          "A: Homologous chromosome; B: Kinetochore microtubule; C: Metaphase",
          "A: Nonkinetochore fiber; B: Cell plate; C: Telophase",
          "A: Chromatin fiber; B: Centrosome; C: Prometaphase"
        ],
        answer: "A: Sister chromatid; B: Centromere; C: Anaphase",
        explanation: "على اليسار: " + ltr("A") + " يشير إلى أحد الـ " + ltr("sister chromatids") + " في الكروموسوم المتضاعف، و " + ltr("B") + " إلى الـ " + ltr("centromere") + ". وعلى اليمين (" + ltr("C") + ") نرى الكروموسومات البنوية المفردة تنفصل وتتحرك نحو القطبين = طور " + ltr("Anaphase") + ".",
        wrongReason: "وصف الكروماتيد الشقيق بأنه " + ltr("homologous chromosome") + " أو الخلط بين " + ltr("Anaphase") + " و " + ltr("Metaphase") + ".",
        shortcut: ltr("<15s: Single arm = Sister chromatid | Narrow waist = Centromere | Pulling to poles = Anaphase.")
      },
      {
        id: "sniper_13",
        chapter: 12,
        topic: "12.2–12.3 DNA & MPF Curve",
        type: "figure",
        figureRef: "DNA/MPF Graph",
        svgDiagram: SVG_DNA_MPF_GRAPH,
        question: "The graph above shows DNA content per cell across two mitotic cycles (Regions I–V). During which region is MPF (Maturation-Promoting Factor) activity highest, and which region represents the S phase?",
        options: [
          "MPF is highest at Region III–IV (G₂/M boundary into mitosis); Region II represents S phase",
          "MPF is highest at Region I (G₁); Region V represents S phase",
          "MPF is highest at Region II (S phase); Region I represents M phase",
          "MPF remains constant across all five regions while Cdk peaks at Region III"
        ],
        answer: "MPF is highest at Region III–IV (G₂/M boundary into mitosis); Region II represents S phase",
        explanation: "الصعود المائل في المنطقة " + ltr("II") + " من " + ltr("2C → 4C") + " هو تضاعف الـ " + ltr("DNA") + " في طور " + ltr("S") + ". وتبلغ فعالية " + ltr("MPF") + " ذروتها عند عبور نقطة " + ltr("G₂/M") + " والدخول في " + ltr("Metaphase") + " (المنطقة " + ltr("III–IV") + ") قبل أن يبدأ بتكسير الـ " + ltr("Cyclin") + " في " + ltr("Anaphase") + ".",
        wrongReason: "الوقوع في فخ أن " + ltr("MPF") + " أو " + ltr("Cyclin") + " ثابت وأن " + ltr("Cdk") + " يتذبذب (العكس هو الصحيح!).",
        shortcut: ltr("<15s: Ramp II = S phase | High plateau III–IV = G₂/M & peak MPF | Drop V = Cytokinesis.")
      },
      {
        id: "sniper_14",
        chapter: 12,
        topic: "12.3 Cell Cycle Clock",
        type: "past_exam",
        question: "Which statement accurately contrasts Cyclin, Cdk, and MPF during the eukaryotic cell cycle?",
        options: [
          "Cdk concentration remains steady throughout the cycle, Cyclin fluctuates, and MPF triggers passage past G₂ and initiates cyclin degradation during M phase",
          "Cyclin concentration remains steady, while Cdk is synthesized only in G₂ and degraded in anaphase",
          "MPF inhibits passage through the G₂ checkpoint until cells permanently exit into G₀",
          "Cyclin activates DNA replication directly at the M checkpoint without binding Cdk"
        ],
        answer: "Cdk concentration remains steady throughout the cycle, Cyclin fluctuates, and MPF triggers passage past G₂ and initiates cyclin degradation during M phase",
        explanation: "تركيز " + ltr("Cdk") + " ثابت لكنه خامل وحده؛ يرتفع " + ltr("Cyclin") + " في أواخر " + ltr("S") + " و " + ltr("G₂") + " ليشكلا " + ltr("MPF") + " الذي يدفع الخلية عبر " + ltr("G₂ checkpoint") + " نحو " + ltr("M phase") + " ثم ينشّط بنفسه هدم " + ltr("Cyclin") + " في الطور الانفصالي.",
        wrongReason: "عكس خصائص " + ltr("Cdk") + " (الثابت) و " + ltr("Cyclin") + " (المتذبذب).",
        shortcut: ltr("<15s: Cdk = Constant | Cyclin = Cycles | MPF = G₂→M + destroys own cyclin.")
      },
      {
        id: "sniper_15",
        chapter: 12,
        topic: "12.2 DNA Quantification",
        type: "past_exam",
        question: "A particular eukaryotic cell in a mitotically active tissue has HALF as much DNA as most of the other cells in the same tissue sample. This cell is most likely in:",
        options: [
          "G₁ phase",
          "G₂ phase",
          "Metaphase of mitosis",
          "Prophase of mitosis"
        ],
        answer: "G₁ phase",
        explanation: "في النسيج النشط بالانقسام تكون أغلب الخلايا التي تستعد للانقسام أو تمر به (" + ltr("G₂ / Prophase / Metaphase") + ") محتوية على " + ltr("2× DNA (4C)") + "، لذا فإن الخلية التي تحوي نصف هذه الكمية (" + ltr("2C") + ") لم تمر بطور " + ltr("S") + " بعد، أي أنها في " + ltr("G₁") + ".",
        wrongReason: "التفكير بـ " + ltr("Meiosis") + " أو " + ltr("Prophase") + "، مع أن النص يذكر صراحةً نسيجاً ميتوزياً (" + ltr("mitotically active tissue") + ").",
        shortcut: ltr("<15s: Half DNA in mitotically active tissue = ALWAYS G₁.")
      },
      {
        id: "sniper_16",
        chapter: 12,
        topic: "12.2 Cytokinesis & Binary Fission",
        type: "past_exam",
        question: "Which of the following pairs correctly contrasts cytokinesis in animal cells, plant cells, and bacterial binary fission?",
        options: [
          "Animals form an actin cleavage furrow; plants build a cell plate from Golgi vesicles; bacterial binary fission occurs with NO spindle formation",
          "Animals form a cell plate from Golgi vesicles; plants form a cleavage furrow; bacteria use a kinetochore spindle",
          "Cytokinesis begins during interphase in plants and during prophase in animals",
          "Bacterial binary fission relies on MPF and centrioles to divide circular chromosomes"
        ],
        answer: "Animals form an actin cleavage furrow; plants build a cell plate from Golgi vesicles; bacterial binary fission occurs with NO spindle formation",
        explanation: "الخلية الحيوانية تنقسم بحلقة أكتين منقبضة (" + ltr("cleavage furrow") + ")، والنباتية بـ " + ltr("cell plate") + " من حويصلات غولجي (" + ltr("Golgi vesicles") + ")، أما " + ltr("binary fission") + " في البكتيريا فلا يستخدم مغزلاً (" + ltr("NO spindle formation") + ")، ويبدأ السيتوكينيسيز في حقيقيات النوى عادة أثناء " + ltr("late anaphase / telophase") + ".",
        wrongReason: "الخلط بين " + ltr("cleavage furrow") + " و " + ltr("cell plate") + " أو افتراض وجود مغزل في البكتيريا.",
        shortcut: ltr("<15s: Animal = Cleavage furrow (actin) | Plant = Cell plate (Golgi) | Bacteria = NO spindle.")
      },
      {
        id: "sniper_17",
        chapter: 12,
        topic: "12.3 Checkpoints & Cancer",
        type: "conceptual",
        question: "Which statement is TRUE regarding cell cycle checkpoints and cancer cells?",
        options: [
          "At the M checkpoint, unattached kinetochores inhibit separase; cancer cells ignore density-dependent inhibition and stop at random points if arrested",
          "Cancer cells permanently arrest in G₀ phase when deprived of PDGF growth factor",
          "A benign tumor spreads to distant organs via lymph and blood vessels in a process called metastasis",
          "Anchorage dependence requires animal cells to divide only while suspended freely in fluid"
        ],
        answer: "At the M checkpoint, unattached kinetochores inhibit separase; cancer cells ignore density-dependent inhibition and stop at random points if arrested",
        explanation: "عند " + ltr("M checkpoint") + " ترسل الـ " + ltr("kinetochores") + " غير المرتبطة إشارة توقف تثبط إنزيم " + ltr("separase") + " لحماية الانقسام. أما الخلايا السرطانية فلا تلتزم بـ " + ltr("density-dependent inhibition") + " ولا بـ " + ltr("anchorage dependence") + "، وإذا توقفت عن الانقسام تتوقف عند " + ltr("random points") + " وليس في " + ltr("G₀") + "؛ والانتشار عبر الدم والليمف يخص الورم الخبيث (" + ltr("malignant / metastasis") + ") لا الحميد.",
        wrongReason: "ظنّ أن الخلايا السرطانية تدخل " + ltr("G₀") + " أو أن الورم الحميد يقوم بـ " + ltr("metastasis") + ".",
        shortcut: ltr("<15s: M checkpoint → unattached kinetochores block separase | Cancer stops at RANDOM points (never G₀).")
      },
      {
        id: "sniper_18",
        chapter: 13,
        topic: "13.2 Sexual Life Cycles",
        type: "figure",
        figureRef: "Figure 13.6",
        svgDiagram: SVG_FIG_13_6,
        question: "The three generalized sexual life cycles are summarized above as A, B, and C. Which organisms correspond to A, B, and C respectively?",
        options: [
          "A: Animals; B: Plants and some algae; C: Most fungi and some protists",
          "A: Most fungi and some protists; B: Animals; C: Plants and some algae",
          "A: Plants and some algae; B: Most fungi and some protists; C: Animals",
          "A: Animals; B: Most fungi and some protists; C: Plants and some algae"
        ],
        answer: "A: Animals; B: Plants and some algae; C: Most fungi and some protists",
        explanation: "في " + ltr("Figure 13.6") + ": الدورة " + ltr("A") + " خلاياها الأحادية الوحيدة هي الجاميتات (" + ltr("Animals") + ")؛ الدورة " + ltr("B") + " تضم طوراً متعدد الخلايا " + ltr("2n") + " (" + ltr("Sporophyte") + ") وآخر " + ltr("n") + " (" + ltr("Gametophyte") + ") وتُعرف بـ " + ltr("Alternation of generations") + " في " + ltr("Plants & some algae") + "؛ الدورة " + ltr("C") + " فيها الزيجوت (" + ltr("2n") + ") وحيداً وينقسم فوراً بالمنصف (" + ltr("Most fungi & some protists") + ").",
        wrongReason: "الخلط بين دورة الفطريات (التي فيها الزيجوت وحده " + ltr("2n") + ") ودورة النباتات (متعددة الخلايا في الطورين).",
        shortcut: ltr("<15s: Gametes only n = Animals | Both 2n & n multicellular = Plants | Zygote only 2n = Fungi.")
      },
      {
        id: "sniper_19",
        chapter: 13,
        topic: "13.3 Meiosis I vs II Stages",
        type: "figure",
        figureRef: "Figure 13.8",
        svgDiagram: SVG_FIG_13_8,
        question: "Based on the chromosome arrangement and ploidy shown in Cell A and Cell B above (from an organism where 2n = 4), identify both stages and ploidy states:",
        options: [
          "Cell A: Metaphase I (2n); Cell B: Metaphase II (1n)",
          "Cell A: Metaphase II (1n); Cell B: Metaphase I (2n)",
          "Cell A: Mitosis Metaphase (2n); Cell B: Anaphase I (2n)",
          "Cell A: Prophase II (1n); Cell B: Metaphase I (2n)"
        ],
        answer: "Cell A: Metaphase I (2n); Cell B: Metaphase II (1n)",
        explanation: "في " + ltr("Cell A") + " نرى أزواجاً متماثلة متقابلة (رباعيات، " + ltr("2n = 4") + ") على الصفيحة الاستوائية → " + ltr("Metaphase I (2n)") + ". في " + ltr("Cell B") + " نرى نصف العدد (" + ltr("1n = 2") + ") في صف منفرد بكروموسومات تحمل آثار العبور الوراثي → " + ltr("Metaphase II (1n)") + ".",
        wrongReason: "نسيان أن الخلية في " + ltr("Metaphase I") + " لا تزال " + ltr("2n") + "، بينما في " + ltr("Metaphase II") + " أصبحت " + ltr("1n") + ".",
        shortcut: ltr("<15s: Homolog pairs on equator = Metaphase I (2n) | Single line + half count + crossover = Metaphase II (1n).")
      },
      {
        id: "sniper_20",
        chapter: 13,
        topic: "13.3 Prophase I Crossing Over",
        type: "figure",
        figureRef: "Figure 13.9",
        svgDiagram: SVG_FIG_13_9,
        question: "In the Prophase I close-up diagram above, what are structures A, B, and C?",
        options: [
          "A: Synaptonemal complex; B: Chiasma (site of crossing over between nonsister chromatids); C: Recombinant chromatid",
          "A: Kinetochore plate; B: Centromere between sister chromatids; C: Parental non-recombinant chromatid",
          "A: Cleavage furrow; B: Separase complex; C: Cohesin ring",
          "A: Mitotic spindle; B: Metaphase plate; C: Daughter chromosome from mitosis"
        ],
        answer: "A: Synaptonemal complex; B: Chiasma (site of crossing over between nonsister chromatids); C: Recombinant chromatid",
        explanation: "في " + ltr("Prophase I") + " (" + ltr("~90%") + " من زمن الميوسيز): " + ltr("A") + " هو السحّاب البروتيني " + ltr("Synaptonemal complex") + " الذي يجمع المتماثلين في " + ltr("synapsis") + "؛ " + ltr("B") + " هو التقاطع على شكل " + ltr("X (Chiasma)") + " الناتج عن العبور بين " + ltr("nonsister chromatids") + "؛ و " + ltr("C") + " كروماتيد مؤتلف (" + ltr("recombinant chromatid") + ") يجمع " + ltr("DNA") + " أبوي وأمومي.",
        wrongReason: "القول بأن العبور يحدث بين " + ltr("sister chromatids") + "؛ العبور المفيد وراثياً يحدث فقط بين " + ltr("nonsister chromatids") + " لمتماثلين!",
        shortcut: ltr("<15s: Zipper = Synaptonemal complex | X-site = Chiasma (nonsister chromatids) | Mixed color = Recombinant.")
      },
      {
        id: "sniper_21",
        chapter: 13,
        topic: "13.2 Alternation of Generations",
        type: "past_exam",
        question: "In plants exhibiting alternation of generations, by what processes do (1) a sporophyte produce spores, and (2) a gametophyte produce gametes?",
        options: [
          "(1) Meiosis; (2) Mitosis",
          "(1) Mitosis; (2) Meiosis",
          "(1) Meiosis; (2) Meiosis",
          "(1) Fertilization; (2) Mitosis"
        ],
        answer: "(1) Meiosis; (2) Mitosis",
        explanation: "في النباتات: الـ " + ltr("Sporophyte (2n)") + " ينتج الـ " + ltr("Spores (n)") + " عبر " + ltr("Meiosis") + "، ثم ينمو البوغ بالـ " + ltr("Mitosis") + " إلى " + ltr("Gametophyte (n)") + "، ولأنه أحادي المجموعة (" + ltr("n") + ") أصلاً فلا يستطيع القيام بالمنصف بل يصنع الجاميتات عبر " + ltr("Mitosis") + "!",
        wrongReason: "الفخ الأشهر: ظن أن كل الجاميتات في الكائنات الحية تُصنع دائماً بـ " + ltr("Meiosis") + " (هذا في الحيوانات فقط، وليس في النباتات!).",
        shortcut: ltr("<15s: Plants → Sporophyte (2n) --[Meiosis]--> Spores (n) | Gametophyte (n) --[Mitosis]--> Gametes (n).")
      },
      {
        id: "sniper_22",
        chapter: 13,
        topic: "13.3 Meiosis I vs II Mechanisms",
        type: "past_exam",
        question: "Which event is the physical basis of Mendel's Law of Segregation and distinguishes Anaphase I of meiosis from Anaphase II and mitotic anaphase?",
        options: [
          "Homologous chromosomes separate while sister chromatids remain attached at their centromeres because centromeric cohesins are protected",
          "Sister chromatids separate immediately while homologous chromosomes remain paired at chiasmata",
          "DNA replication occurs right before Anaphase I to double the chromosome number",
          "Nonkinetochore microtubules disassemble to form a cell plate inside animal gametes"
        ],
        answer: "Homologous chromosomes separate while sister chromatids remain attached at their centromeres because centromeric cohesins are protected",
        explanation: "في " + ltr("Anaphase I") + " يتحلل بروتين " + ltr("cohesins") + " على الأذرع فقط، فتنفصل الكروموسومات المتماثلة (" + ltr("homologous chromosomes") + ") نحو القطبين بينما تبقى الـ " + ltr("sister chromatids") + " متماسكة عند السنترومير حتى " + ltr("Anaphase II") + ". انفصال المتماثلين هنا هو الأساس الفيزيائي لقانون مندل الأول (" + ltr("Law of Segregation") + ").",
        wrongReason: "الخلط بين انفصال المتماثلين في " + ltr("Anaphase I") + " وانفصال الكروماتيدات الشقيقة في " + ltr("Anaphase II / Mitosis") + ".",
        shortcut: ltr("<15s: Anaphase I = Homologs separate (Law of Segregation) | Anaphase II = Sister chromatids separate.")
      },
      {
        id: "sniper_23",
        chapter: 13,
        topic: "13.4 Genetic Variation",
        type: "past_exam",
        question: "Genetic variation present within the gametes of a single diploid organism (2n = 6) arises from which mechanism(s)?",
        options: [
          "Crossing over in Prophase I and independent assortment of chromosomes in Metaphase I (yielding 2³ = 8 assortment combinations before crossing over)",
          "Random fertilization only",
          "Asexual binary fission and cytokinesis",
          "DNA replication during interphase between Meiosis I and Meiosis II"
        ],
        answer: "Crossing over in Prophase I and independent assortment of chromosomes in Metaphase I (yielding 2³ = 8 assortment combinations before crossing over)",
        explanation: "سؤال الفخ الشهير: التنوع الوراثي داخل الـ " + ltr("Gametes") + " نفسها يأتي من " + ltr("Crossing over") + " و " + ltr("Independent assortment") + " فقط! أما " + ltr("Random fertilization") + " فيساهم في تنوع الـ " + ltr("Zygote / offspring") + " عند اتحاد جاميتين، ولا يوجد تضاعف " + ltr("DNA") + " بين " + ltr("Meiosis I") + " و " + ltr("Meiosis II") + ".",
        wrongReason: "إدخال " + ltr("Random fertilization") + " ضمن مصادر تنوع الجاميتات، أو حساب " + ltr("2⁶") + " بدل " + ltr("2ⁿ = 2³ = 8") + " (حيث " + ltr("2n = 6 ⇒ n = 3") + ").",
        shortcut: ltr("<15s: Variation WITHIN gametes = Crossing over + Independent assortment ONLY (2ⁿ, where n = 3 → 8).")
      },
      {
        id: "sniper_24",
        chapter: 13,
        topic: "13.2 Karyotype & Ploidy Math",
        type: "past_exam",
        question: "A normal human cell obtained from a karyotype preparation shows 22 autosomes plus a single Y chromosome. What is this cell, and during which mitotic stage are chromosomes photographed for a karyotype?",
        options: [
          "A haploid sperm cell (n = 23); karyotypes are photographed during metaphase of mitosis",
          "A diploid somatic male cell (2n = 46); karyotypes are photographed during interphase G₁",
          "A diploid zygote; karyotypes are photographed during telophase II",
          "An egg cell (ovum); karyotypes are photographed during S phase"
        ],
        answer: "A haploid sperm cell (n = 23); karyotypes are photographed during metaphase of mitosis",
        explanation: "الخلية الأحادية (" + ltr("n = 23") + ") تحتوي على " + ltr("22 autosomes + 1 sex chromosome") + "؛ وبوجود " + ltr("Y") + " تكون حتماً حيواناً منوياً (" + ltr("sperm") + "). ويُصوَّر الـ " + ltr("Karyotype") + " عند " + ltr("metaphase of mitosis") + " لأن الكروموسومات تكون بأقصى درجات التكثف والوضوح.",
        wrongReason: "عدم الانتباه لكلمة " + ltr("22 autosomes") + " (وليس " + ltr("22 pairs") + ") مما يدل على خلية أحادية لا جسدية.",
        shortcut: ltr("<15s: 22 autosomes + Y = Sperm (n=23) | Karyotype snapshot = Metaphase of mitosis.")
      },
      {
        id: "sniper_25",
        chapter: 14,
        topic: "14.3 Pleiotropy",
        type: "past_exam",
        question: "Sickle-cell disease is caused by a single defective allele that leads to anemia, pain episodes, swollen hands and feet, frequent infections, delayed growth, and vision problems. This phenomenon—in which one gene influences multiple phenotypic traits—is called:",
        options: [
          "Pleiotropy",
          "Epistasis",
          "Polygenic inheritance",
          "Incomplete dominance"
        ],
        answer: "Pleiotropy",
        explanation: "تكرر 5 مرات في التكنو: عندما يتحكم جين واحد (أو أليل واحد) في عدة أعراض ظاهرية متنوعة فهذا هو " + ltr("Pleiotropy") + "، وأشهر مثالين في الشرائح هما " + ltr("Sickle-cell disease") + " و " + ltr("Cystic fibrosis") + ".",
        wrongReason: "الخلط بين " + ltr("Pleiotropy") + " (1 gene → many traits) و " + ltr("Polygenic") + " (many genes → 1 trait).",
        shortcut: ltr("<15s: 1 gene → many symptoms (Sickle-cell / Cystic fibrosis) = Pleiotropy.")
      },
      {
        id: "sniper_26",
        chapter: 14,
        topic: "14.3 Epistasis vs Polygenic",
        type: "conceptual",
        question: "Which comparison accurately distinguishes epistasis from polygenic inheritance?",
        options: [
          "In epistasis, one locus alters the phenotypic expression of a second locus (e.g., Labrador coat color 9:3:4); in polygenic inheritance, multiple genes have an additive effect on a continuous character like human skin color (1:6:15:20:15:6:1)",
          "In epistasis, two alleles of one gene both show in a heterozygote; in polygenic inheritance, only one gene controls height",
          "Epistasis occurs only when environmental soil pH turns Hydrangeas blue",
          "In human skin color (AaBbCc × AaBbCc), capital letters are completely dominant over lowercase letters at each locus"
        ],
        answer: "In epistasis, one locus alters the phenotypic expression of a second locus (e.g., Labrador coat color 9:3:4); in polygenic inheritance, multiple genes have an additive effect on a continuous character like human skin color (1:6:15:20:15:6:1)",
        explanation: "في " + ltr("Epistasis") + " يتداخل موقعان جينيان (أليل " + ltr("ee") + " يمنع ترسب صبغة " + ltr("B/b") + " فتظهر نسبة " + ltr("9 black : 3 chocolate : 4 yellow") + ")؛ أما " + ltr("Polygenic inheritance") + " فتتجمع فيه عدة جينات تراكمياً لإنتاج توزيع متدرج (" + ltr("7 phenotypes") + " بنسب " + ltr("1:6:15:20:15:6:1") + ") وفيه الحروف الكبيرة تمثل صبغة داكنة ولا تعني سيادة كاملة.",
        wrongReason: "الاعتقاد بأن حروف " + ltr("AaBbCc") + " تتبع السيادة التامة أو الخلط بين الـ " + ltr("Epistasis") + " وتأثير البيئة.",
        shortcut: ltr("<15s: Gene blocks/alters 2nd locus = Epistasis (9:3:4) | Additive continuum = Polygenic (1:6:15:20:15:6:1).")
      },
      {
        id: "sniper_27",
        chapter: 14,
        topic: "14.2 Multi-Gene Probability",
        type: "calc",
        question: "In a cross between two individuals with genotypes ggDdAa × GgDdAa (assuming independent assortment), what fraction of their offspring is expected to have the genotype ggDDaa?",
        options: [
          "1/32",
          "1/16",
          "1/64",
          "1/8"
        ],
        answer: "1/32",
        explanation: "نفصل كل جين على حدة ثم نضرب (" + ltr("Multiplication rule") + "): (1) " + ltr("gg × Gg → P(gg) = 1/2") + "؛ (2) " + ltr("Dd × Dd → P(DD) = 1/4") + "؛ (3) " + ltr("Aa × Aa → P(aa) = 1/4") + ". المحصلة = " + ltr("1/2 × 1/4 × 1/4 = 1/32") + ".",
        wrongReason: "حساب " + ltr("1/4") + " لكل الجينات الثلاثة (" + ltr("1/64") + ") أو أخذ " + ltr("Dd") + " بـ " + ltr("1/2") + " بدل " + ltr("DD") + " بـ " + ltr("1/4") + " (" + ltr("1/16") + ").",
        shortcut: ltr("<15s: Split by gene → P(gg)=1/2 × P(DD)=1/4 × P(aa)=1/4 = 1/32.")
      },
      {
        id: "sniper_28",
        chapter: 14,
        topic: "14.2 Gamete Count & Validity",
        type: "past_exam",
        question: "How many genetically different types of gametes can an individual with genotype AABbCCDdEe produce, and how many types can an individual with genotype TTAACC produce?",
        options: [
          "8 types from AABbCCDdEe, and 1 type from TTAACC",
          "16 types from AABbCCDdEe, and 2 types from TTAACC",
          "32 types from AABbCCDdEe, and 3 types from TTAACC",
          "8 types from AABbCCDdEe, and 8 types from TTAACC"
        ],
        answer: "8 types from AABbCCDdEe, and 1 type from TTAACC",
        explanation: "نطبق قانون " + ltr("2ⁿ") + " حيث " + ltr("n") + " = عدد المواقع الهجينة (" + ltr("heterozygous loci ONLY") + "): في " + ltr("AABbCCDdEe") + " لدينا 3 مواقع هجينة (" + ltr("Bb, Dd, Ee") + ") ← " + ltr("2³ = 8") + ". وفي " + ltr("TTAACC") + " جميع المواقع نقية (" + ltr("n = 0") + ") ← " + ltr("2⁰ = 1") + " (" + ltr("TAC") + " فقط)!",
        wrongReason: "عدّ جميع الحروف أو عدّ الأزواج النقية ضمن الأسّ مثل " + ltr("2³") + " على " + ltr("TTAACC") + ".",
        shortcut: ltr("<15s: 2ⁿ counts HETEROZYGOUS loci ONLY → 3 het = 2³=8 | 0 het (TTAACC) = 2⁰=1.")
      },
      {
        id: "sniper_29",
        chapter: 14,
        topic: "14.1 Testcross & Reverse Ratio",
        type: "calc",
        question: "A biologist crosses two green pea plants and obtains 302 green-pod offspring and 98 yellow-pod offspring. What are the genotypes of the parents, and how would you determine if a single green-pod offspring is homozygous or heterozygous?",
        options: [
          "Both parents are heterozygous (Gg × Gg); perform a testcross by mating the unknown green plant with a homozygous recessive yellow plant (gg)",
          "Parents are GG × Gg; perform a testcross with a homozygous dominant GG plant",
          "Parents are GG × gg; allow the offspring to self-pollinate with GG",
          "Parents are gg × gg; cross the offspring with another heterozygote Gg"
        ],
        answer: "Both parents are heterozygous (Gg × Gg); perform a testcross by mating the unknown green plant with a homozygous recessive yellow plant (gg)",
        explanation: "النسبة " + ltr("302 : 98 ≈ 3:1") + " تنتج حصراً في الفحص الأحادي من أبوين هجينين " + ltr("Gg × Gg") + ". ولمعرفة نقاء فرد سائد الظاهر نُجري " + ltr("testcross") + " بتزاوجه مع متنحٍ نقي (" + ltr("homozygous recessive, gg") + ").",
        wrongReason: "الاعتقاد بأن " + ltr("testcross") + " يتم مع السائد النقي " + ltr("GG") + "، أو نسيان أن نسبة " + ltr("3:1") + " تعني " + ltr("Gg × Gg") + ".",
        shortcut: ltr("<15s: ~3:1 ratio (302:98) = Gg × Gg | Testcross = unknown dominant × homozygous recessive (gg).")
      },
      {
        id: "sniper_30",
        chapter: 14,
        topic: "14.3 Tay-Sachs & Codominance",
        type: "conceptual",
        question: "At the organismal, biochemical (enzyme activity), and molecular levels respectively, the Tay-Sachs allele relative to the normal allele is described as:",
        options: [
          "Organismal: recessive; Biochemical: incompletely dominant; Molecular: codominant",
          "Organismal: codominant; Biochemical: recessive; Molecular: completely dominant",
          "Organismal: incompletely dominant; Biochemical: dominant; Molecular: recessive",
          "Organismal: epistasis; Biochemical: pleiotropic; Molecular: polygenic"
        ],
        answer: "Organismal: recessive; Biochemical: incompletely dominant; Molecular: codominant",
        explanation: "ملاحظة شرائح التكنو الدقيقة: مريض " + ltr("Tay-Sachs") + " على مستوى الكائن (" + ltr("Organismal") + ") يظهر كصفة متنحية (" + ltr("recessive") + ") لأن " + ltr("50%") + " من نشاط الإنزيم في الحامل " + ltr("Tt") + " يكفي لمنع الأعراض؛ وعلى المستوى الكيميائي الحيوي (" + ltr("Biochemical") + ") يكون نشاط الإنزيم وسطياً " + ltr("50%") + " (" + ltr("incompletely dominant") + ")؛ وعلى المستوى الجزيئي (" + ltr("Molecular") + ") يُنتج نوعا البروتين بكميات متساوية (" + ltr("codominant") + ").",
        wrongReason: "الخلط بين المستويات الثلاثة للتعبير الجيني لنفس الأليل.",
        shortcut: ltr("<15s: Tay-Sachs 3 levels: Organismal=Recessive | Biochemical=Incomplete (50%) | Molecular=Codominant.")
      }
    ]
  };

  root.SNIPER_EXAM_DATA = SNIPER_EXAM_DATA;
  root.SNIPER_EXAM_QUESTIONS = SNIPER_EXAM_DATA.questions;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = SNIPER_EXAM_DATA;
  }
})(typeof globalThis !== "undefined" ? globalThis : window);
