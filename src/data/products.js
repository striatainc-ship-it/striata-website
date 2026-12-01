export const categories = [
  { id: 'all', label: 'All' },
  { id: 'popular', label: 'Popular', icon: '⭐' },
  { id: 'recovery', label: 'Recovery & Performance', icon: '💪' },
  { id: 'skin', label: 'Skin, Hair & Anti-Aging', icon: '✨' },
  { id: 'hormonal', label: 'Hormonal & Sexual Health', icon: '⚡' },
  { id: 'weight', label: 'Weight Loss & Metabolism', icon: '🔥' },
  { id: 'brain', label: 'Brain, Mood & Sleep', icon: '🧠' },
  { id: 'immunity', label: 'Immunity & Longevity', icon: '🛡️' },
  { id: 'specialised', label: 'Specialised & Bioregulators', icon: '🔬' },
  { id: 'supplies', label: 'Reconstitution Supplies', icon: '⚗️' },
]

export const products = [
  // Recovery & Performance
  {
    id: 1,
    name: 'BPC-157',
    category: 'recovery',
    description: 'A powerful body protection compound that accelerates tissue repair, reduces inflammation and supports gut health. A staple in any recovery protocol.',
    tags: ['Tissue Repair', 'Anti-Inflammatory', 'Gut Health'],
    prices: [
      { dose: '2mg', price: 275 },
      { dose: '5mg', price: 350 },
      { dose: '10mg', price: 400 },
    ],
  },
  {
    id: 2,
    name: 'TB-500',
    category: 'recovery',
    description: 'Thymosin Beta-4 peptide that fast-tracks recovery from soft tissue and connective tissue injuries. Ideal for athletes and active individuals.',
    tags: ['Soft Tissue', 'Recovery', 'Athletic'],
    prices: [
      { dose: '2mg', price: 300 },
      { dose: '5mg', price: 400 },
      { dose: '10mg', price: 450 },
    ],
  },
  {
    id: 3,
    name: 'BPC+TB Wolverine Stack',
    slug: 'bpc-157-tb-500-wolverine-stack',
    photos: ['bpctb500_vial_final'],
    category: 'recovery',
    description: 'BPC-157 and TB-500 in one vial: the two best-known tissue-repair research peptides, each studied separately for tendon, muscle and wound healing.',
    tags: ['Stack', 'Recovery', 'Tissue Repair'],
    featured: true,
    prices: [
      { dose: '5mg+5mg', price: 650 },
      { dose: '10mg+10mg', price: 825, inStock: true },
      { dose: '15mg+15mg', price: 1250 },
    ],
  },
  {
    id: 4,
    name: 'IGF-1 LR3',
    category: 'recovery',
    description: 'Long-acting growth factor that drives muscle growth, supports fat metabolism and enhances cellular repair.',
    tags: ['Muscle Growth', 'Fat Metabolism', 'Cellular Repair'],
    prices: [
      { dose: '100mcg', price: 300 },
      { dose: '1mg', price: 970 },
    ],
  },
  {
    id: 5,
    name: 'HGH Fragment 176-191',
    category: 'recovery',
    description: 'An isolated fragment of HGH that specifically targets fat burning without the growth-promoting side effects of full HGH.',
    tags: ['Fat Burning', 'HGH Fragment', 'Performance'],
    prices: [
      { dose: '2mg', price: 275 },
      { dose: '5mg', price: 500 },
    ],
  },
  {
    id: 6,
    name: 'HGH Somatropin',
    category: 'recovery',
    description: 'Recombinant human growth hormone for muscle growth, fat loss and anti-aging, and one of the most sought-after compounds in performance research.',
    tags: ['Growth Hormone', 'Muscle Growth', 'Anti-Aging'],
    featured: true,
    prices: [
      { dose: '12iu', price: 360 },
      { dose: '15iu', price: 440 },
      { dose: '24iu', price: 660 },
    ],
  },
  {
    id: 7,
    name: 'MGF',
    category: 'recovery',
    description: 'Mechano Growth Factor that activates satellite cells for localised muscle repair and growth following intense training.',
    tags: ['Muscle Repair', 'Satellite Cells', 'Training'],
    prices: [
      { dose: '2mg', price: 420 },
    ],
  },
  {
    id: 8,
    name: 'CJC-1295 with DAC',
    category: 'recovery',
    description: 'Long-acting growth hormone releasing hormone analogue providing sustained GH release over 1–2 weeks per injection.',
    tags: ['GHRH', 'Sustained Release', 'GH'],
    prices: [
      { dose: '2mg', price: 375 },
    ],
  },
  {
    id: 9,
    name: 'GHRP-6',
    slug: 'ghrp-6',
    photos: ['ghrp6'],
    category: 'recovery',
    description: 'A growth hormone-releasing peptide that triggers GH release and raises appetite, studied in short human tests of GH reserve.',
    tags: ['GH Release', 'Lean Mass', 'Appetite'],
    prices: [
      { dose: '5mg', price: 250 },
      { dose: '10mg', price: 350, inStock: true },
    ],
  },
  {
    id: 10,
    name: 'GHRP-2',
    category: 'recovery',
    description: 'A potent GH releasing peptide with stronger stimulation than GHRP-6 and less appetite effect.',
    tags: ['GH Release', 'Potent', 'Performance'],
    prices: [
      { dose: '5mg', price: 270 },
      { dose: '10mg', price: 340 },
      { dose: '15mg', price: 480 },
    ],
  },
  {
    id: 11,
    name: 'Ipamorelin',
    category: 'recovery',
    description: 'A clean, selective GH secretagogue delivering a precise pulse of growth hormone with minimal side effects.',
    tags: ['GH Secretagogue', 'Clean', 'Minimal Side Effects'],
    prices: [
      { dose: '5mg', price: 300 },
      { dose: '10mg', price: 450 },
    ],
  },
  {
    id: 12,
    name: 'CJC-1295 + Ipamorelin Stack',
    slug: 'cjc-1295-ipamorelin',
    photos: ['cjcipa'],
    category: 'recovery',
    description: 'A GHRH analogue and a ghrelin-receptor agonist in one vial: two routes to growth hormone release, each studied separately.',
    tags: ['Stack', 'GHRH', 'GH Release'],
    prices: [
      { dose: '5mg+5mg', price: 425, inStock: true },
    ],
  },
  {
    id: 13,
    name: 'Hexarelin Acetate',
    category: 'recovery',
    description: 'A highly potent GH secretagogue with added cardioprotective properties and strong growth hormone stimulation.',
    tags: ['GH Secretagogue', 'Cardioprotective', 'Potent'],
    prices: [
      { dose: '2mg', price: 350 },
      { dose: '5mg', price: 725 },
    ],
  },
  {
    id: 14,
    name: 'Sermorelin Acetate',
    category: 'recovery',
    description: 'Restores natural growth hormone pulses, commonly used in anti-aging and hormone optimisation protocols.',
    tags: ['GH Pulses', 'Anti-Aging', 'Hormone Optimisation'],
    prices: [
      { dose: '2mg', price: 350 },
      { dose: '5mg', price: 700 },
      { dose: '10mg', price: 1050 },
    ],
  },
  {
    id: 15,
    name: 'GLOW Stack (GHK-Cu+BPC+TB)',
    slug: 'glow-stack',
    photos: ['glow_vial_final'],
    category: 'recovery',
    description: 'A triple-action beauty and healing stack: GHK-Cu 50mg for skin regeneration and anti-aging, with BPC-157 10mg and TB-500 10mg for tissue repair and recovery.',
    tags: ['Stack', 'Beauty', 'Anti-Aging'],
    featured: true,
    prices: [
      { dose: '70mg', price: 1150, inStock: true },
    ],
  },
  {
    id: 89,
    name: 'KLOW Stack (KPV+GHK-Cu+BPC+TB)',
    slug: 'klow-stack',
    photos: ['klow_vial_final'],
    category: 'recovery',
    description: 'The GLOW Stack plus KPV 10mg: GHK-Cu 50mg, BPC-157 10mg and TB-500 10mg for skin and tissue regeneration, with KPV added for gut health and systemic anti-inflammatory support.',
    tags: ['Stack', 'Anti-Inflammatory', 'Gut Health'],
    featured: true,
    prices: [
      { dose: '80mg', price: 1300, inStock: true },
    ],
  },
  {
    id: 16,
    name: 'SS-31',
    slug: 'ss-31',
    photos: ['ss31'],
    category: 'recovery',
    description: 'A mitochondria-targeting antioxidant peptide that reduces oxidative stress and supports cellular energy production.',
    tags: ['Mitochondria', 'Antioxidant', 'Energy'],
    prices: [
      { dose: '5mg', price: 350 },
      { dose: '10mg', price: 600, inStock: true },
      { dose: '50mg', price: 1980 },
    ],
  },
  {
    id: 17,
    name: 'ACE 031',
    category: 'recovery',
    description: 'A myostatin inhibitor that promotes significant lean muscle growth and strength by blocking muscle growth limitations.',
    tags: ['Myostatin Inhibitor', 'Lean Muscle', 'Strength'],
    prices: [
      { dose: '1mg', price: 300 },
    ],
  },
  {
    id: 18,
    name: 'EPO',
    category: 'recovery',
    description: 'Erythropoietin that stimulates red blood cell production, dramatically improving endurance and oxygen delivery.',
    tags: ['Endurance', 'Red Blood Cells', 'Oxygen'],
    prices: [
      { dose: '3000iu', price: 375 },
    ],
  },
  {
    id: 19,
    name: 'KPV',
    slug: 'kpv',
    photos: ['kpv'],
    category: 'recovery',
    description: 'A potent anti-inflammatory tripeptide effective for gut health, skin conditions and systemic inflammation.',
    tags: ['Anti-Inflammatory', 'Gut Health', 'Skin'],
    featured: true,
    prices: [
      { dose: '5mg', price: 350 },
      { dose: '10mg', price: 600, inStock: true },
    ],
  },
  {
    id: 20,
    name: 'LL37',
    category: 'recovery',
    description: 'Human antimicrobial peptide with broad-spectrum antibacterial, antiviral and wound-healing properties.',
    tags: ['Antimicrobial', 'Wound Healing', 'Antiviral'],
    prices: [
      { dose: '5mg', price: 580 },
    ],
  },
  {
    id: 21,
    name: 'PEG MGF',
    category: 'recovery',
    description: 'PEGylated Mechano Growth Factor with an extended half-life for enhanced and sustained muscle satellite cell activation.',
    tags: ['PEGylated', 'Muscle Growth', 'Extended Half-Life'],
    prices: [
      { dose: '2mg', price: 530 },
    ],
  },

  // Skin, Hair & Anti-Aging
  {
    id: 22,
    name: 'GHK-Cu',
    slug: 'ghk-cu',
    photos: ['ghkcu_vial_final'],
    category: 'skin',
    description: 'The copper tripeptide studied for collagen production, wound repair and skin remodelling, mostly in laboratory and animal research.',
    tags: ['Skin Rejuvenation', 'Collagen', 'Anti-Aging'],
    featured: true,
    prices: [
      { dose: '100mg', price: 450, inStock: true },
    ],
  },
  {
    id: 91,
    name: 'GHK-Cu Serum (Topical)',
    // Already has a full landing page, so the card links there rather than
    // getting a second, thinner page of its own under /catalogue.
    page: '/ghk-serum',
    // The injectable GHK-Cu vial (id 22): the two pages link to each other.
    compoundId: 22,
    category: 'skin',
    format: 'Bottle',
    description: 'Our copper peptide face serum: GHK-Cu with 1% hyaluronic acid in a 30 ml dropper, for all skin types. Restore, hydrate, renew. Available in 1% and 2% strengths.',
    tags: ['Skincare', 'Copper Peptide', 'Hyaluronic Acid'],
    featured: true,
    prices: [
      { dose: '1% · 30ml', price: 549, inStock: true },
      { dose: '2% · 30ml', price: 795, inStock: true },
    ],
  },
  {
    id: 23,
    name: 'Epithalon',
    slug: 'epithalon',
    photos: ['epithalon'],
    category: 'skin',
    description: 'A telomerase-activating tetrapeptide with anti-aging, sleep improvement and longevity benefits, and one of the most researched longevity compounds available.',
    tags: ['Telomerase', 'Longevity', 'Anti-Aging'],
    featured: true,
    prices: [
      { dose: '10mg', price: 450, inStock: true },
    ],
  },
  {
    id: 24,
    name: 'FOX04-DRI',
    category: 'skin',
    description: 'A cutting-edge senolytic peptide that selectively clears senescent cells, one of the most advanced longevity compounds in research today.',
    tags: ['Senolytic', 'Longevity', 'Advanced'],
    prices: [
      { dose: '2mg', price: 580 },
      { dose: '10mg', price: 1750 },
    ],
  },
  {
    id: 25,
    name: 'AHK-Cu',
    category: 'skin',
    description: 'Copper tripeptide that promotes hair growth, scalp health, collagen synthesis and follicle regeneration.',
    tags: ['Hair Growth', 'Scalp Health', 'Collagen'],
    prices: [
      { dose: '20mg', price: 250 },
      { dose: '50mg', price: 550 },
    ],
  },
  {
    id: 26,
    name: 'Snap-8',
    category: 'skin',
    description: 'An octapeptide that inhibits facial muscle contractions for a Botox-like smoothing effect on expression lines and wrinkles.',
    tags: ['Anti-Wrinkle', 'Botox Alternative', 'Smoothing'],
    prices: [
      { dose: '10mg', price: 300 },
      { dose: '100mg', price: 1150 },
    ],
  },
  {
    id: 27,
    name: 'Matrixyl',
    category: 'skin',
    description: 'Stimulates collagen and hyaluronic acid synthesis for visibly firmer, more youthful skin.',
    tags: ['Collagen', 'Hyaluronic Acid', 'Firmness'],
    prices: [
      { dose: '10mg', price: 250 },
    ],
  },
  {
    id: 28,
    name: 'Glutathione',
    slug: 'glutathione',
    photos: ['glutathione'],
    category: 'skin',
    description: 'The body’s main antioxidant tripeptide, studied for oxidative stress, liver function and skin tone.',
    tags: ['Antioxidant', 'Detox', 'Skin Brightening'],
    prices: [
      { dose: '400mg', price: 250 },
      { dose: '600mg', price: 350, inStock: true },
      { dose: '1500mg', price: 580, inStock: true },
    ],
  },
  {
    id: 29,
    name: 'Melatonin',
    category: 'skin',
    description: 'Injectable melatonin for circadian rhythm regulation, deep restorative sleep and powerful antioxidant support.',
    tags: ['Sleep', 'Circadian Rhythm', 'Antioxidant'],
    prices: [
      { dose: '10mg', price: 435 },
    ],
  },
  {
    id: 30,
    name: 'PTD-DBM',
    category: 'skin',
    description: 'A Wnt signalling activator that promotes hair follicle regeneration and stimulates new hair growth.',
    tags: ['Hair Regeneration', 'Wnt Signalling', 'Follicle'],
    prices: [
      { dose: '1mg', price: 570 },
    ],
  },
  {
    id: 31,
    name: 'B12',
    category: 'skin',
    description: 'Injectable Vitamin B12 for energy metabolism, neurological support and red blood cell formation.',
    tags: ['Energy', 'Neurological', 'Vitamin'],
    prices: [
      { dose: '1mg/ml', price: 350 },
    ],
  },
  {
    id: 32,
    name: 'Botulinum Toxin',
    category: 'skin',
    description: 'Research-grade Botulinum Toxin Type A for cosmetic and neurological research applications.',
    tags: ['Botox', 'Cosmetic', 'Research'],
    prices: [
      { dose: '100iu', price: 550 },
    ],
  },

  // Hormonal & Sexual Health
  {
    id: 33,
    name: 'MOTS-C',
    slug: 'mots-c',
    photos: ['motsc_vial_final'],
    category: 'hormonal',
    description: 'A mitochondrial-derived peptide studied in mice for insulin sensitivity, metabolic function and physical capacity.',
    tags: ['Mitochondrial', 'Metabolic', 'Energy'],
    featured: true,
    prices: [
      { dose: '10mg', price: 400, inStock: true },
      { dose: '20mg', price: 650, inStock: true },
      { dose: '40mg', price: 940 },
    ],
  },
  {
    id: 34,
    name: 'PT-141 (Bremelanotide)',
    slug: 'pt-141',
    photos: ['pt141'],
    category: 'hormonal',
    description: 'Bremelanotide, a melanocortin receptor agonist studied in phase 3 clinical trials for low sexual desire in women. Acts in the brain rather than on the vascular system.',
    tags: ['Libido', 'Sexual Health', 'Clinical Trials'],
    featured: true,
    prices: [
      { dose: '10mg', price: 450, inStock: true },
    ],
  },
  {
    id: 35,
    name: 'Melanotan II',
    slug: 'melanotan-2',
    photos: ['melanotan2'],
    category: 'hormonal',
    description: 'A melanocortin agonist studied in small 1990s trials for skin darkening and erections; PT-141 was later developed from it.',
    tags: ['Tanning', 'Libido', 'Melanin'],
    prices: [
      { dose: '10mg', price: 400, inStock: true },
    ],
  },
  {
    id: 36,
    name: 'Melanotan I',
    category: 'hormonal',
    description: 'Promotes melanin synthesis for a natural tan with reduced UV exposure requirements.',
    tags: ['Tanning', 'Melanin', 'UV Protection'],
    prices: [
      { dose: '10mg', price: 390 },
    ],
  },
  {
    id: 37,
    name: 'HCG',
    category: 'hormonal',
    description: 'Stimulates testosterone production and maintains testicular function, a key compound in hormonal health protocols.',
    tags: ['Testosterone', 'Hormonal Health', 'Male Health'],
    prices: [
      { dose: '5000iu', price: 385 },
    ],
  },
  {
    id: 38,
    name: 'HMG',
    category: 'hormonal',
    description: 'Contains FSH and LH for comprehensive fertility support and hormonal restoration.',
    tags: ['Fertility', 'FSH', 'LH'],
    prices: [
      { dose: '75iu', price: 425 },
    ],
  },
  {
    id: 39,
    name: 'Gonadorelin Acetate',
    category: 'hormonal',
    description: 'A GnRH analogue that stimulates LH and FSH release, used in fertility protocols and testosterone recovery.',
    tags: ['GnRH', 'Fertility', 'Testosterone Recovery'],
    prices: [
      { dose: '2mg', price: 260 },
      { dose: '5mg', price: 390 },
    ],
  },
  {
    id: 40,
    name: 'Oxytocin Acetate',
    slug: 'oxytocin',
    photos: ['oxytocin'],
    category: 'hormonal',
    description: 'The nine-amino-acid hormone approved for use in labour, studied intranasally for social behaviour and stress.',
    tags: ['Bonding', 'Stress Reduction', 'Wellbeing'],
    prices: [
      { dose: '2mg', price: 225 },
      { dose: '5mg', price: 380, inStock: true },
      { dose: '10mg', price: 530 },
    ],
  },
  {
    id: 41,
    name: 'Kisspeptin',
    slug: 'kisspeptin',
    category: 'hormonal',
    description: 'Activates the HPG axis, stimulating the body’s own release of LH and FSH, the hormones that drive testosterone production.',
    tags: ['HPG Axis', 'Testosterone', 'Hormonal'],
    prices: [
      { dose: '5mg', price: 350 },
      { dose: '10mg', price: 600, inStock: true },
    ],
  },

  // Weight Loss & Metabolism
  {
    id: 42,
    name: '5-Amino-1MQ',
    slug: '5-amino-1mq',
    photos: ['amino1mq'],
    category: 'weight',
    description: 'Inhibits NNMT enzyme activity to promote fat loss and improved cellular metabolism.',
    tags: ['NNMT Inhibitor', 'Fat Loss', 'Metabolism'],
    prices: [
      { dose: '10mg', price: 450, inStock: true },
    ],
  },
  {
    id: 90,
    name: 'SLU-PP-332',
    slug: 'slu-pp-332',
    photos: ['slupp332'],
    category: 'weight',
    description: 'An ERR agonist studied in mice as an “exercise mimetic” for endurance and fat oxidation. There is no human data yet.',
    tags: ['Exercise Mimetic', 'Fat Oxidation', 'Endurance'],
    prices: [
      { dose: '5mg', price: 400, inStock: true },
    ],
  },
  {
    id: 43,
    name: 'AOD-9604',
    slug: 'aod-9604',
    photos: ['aod9604'],
    category: 'weight',
    description: 'A modified hGH fragment designed to keep growth hormone’s fat-burning signal without its effects on growth or blood sugar.',
    tags: ['Lipolysis', 'Fat Loss', 'HGH Fragment'],
    prices: [
      { dose: '5mg', price: 500, inStock: true },
    ],
  },
  {
    id: 44,
    name: 'Tesamorelin',
    slug: 'tesamorelin',
    photos: ['tesamorelin'],
    category: 'weight',
    description: 'A GHRH analogue studied in clinical trials for reducing visceral fat, by raising the body’s own growth hormone release.',
    tags: ['Visceral Fat', 'Body Composition', 'Cognitive'],
    featured: true,
    prices: [
      { dose: '5mg', price: 500, inStock: true },
      { dose: '10mg', price: 1050, inStock: true },
      { dose: '20mg', price: 1650 },
    ],
  },
  {
    id: 45,
    name: 'Tesa10 + Ipamorelin Stack',
    category: 'weight',
    description: 'Pre-combined Tesamorelin and Ipamorelin for optimised GH release with targeted visceral fat reduction.',
    tags: ['Stack', 'GH Release', 'Fat Reduction'],
    prices: [
      { dose: '10mg+5mg', price: 1250 },
    ],
  },
  {
    id: 46,
    name: 'Retatrutide',
    slug: 'retatrutide',
    photos: ['retatrutide_vial_final'],
    category: 'weight',
    description: 'The most advanced weight loss peptide available: a triple agonist delivering superior fat reduction and metabolic control.',
    tags: ['Triple Agonist', 'Advanced', 'Fat Loss'],
    featured: true,
    prices: [
      { dose: '15mg', price: 1250, inStock: true },
      { dose: '30mg', price: 1750, inStock: true },
      { dose: '50mg', price: 2750, inStock: true },
      { dose: '60mg', price: 3600 },
    ],
  },
  {
    id: 47,
    name: 'Tirzepatide',
    slug: 'tirzepatide',
    photos: ['tirzepatide_vial_final'],
    category: 'weight',
    description: 'Dual GIP/GLP-1 receptor agonist studied for weight loss and blood sugar control.',
    tags: ['GLP-1', 'Weight Loss', 'Blood Sugar'],
    featured: true,
    prices: [
      { dose: '30mg', price: 1500, inStock: true },
      { dose: '50mg', price: 2250 },
      { dose: '60mg', price: 2750, inStock: true },
    ],
  },
  {
    id: 48,
    name: 'Semaglutide',
    slug: 'semaglutide',
    photos: ['semaglutide'],
    category: 'weight',
    description: 'GLP-1 receptor agonist studied in large clinical trials for weight loss and blood sugar control.',
    tags: ['GLP-1', 'Weight Loss', 'Ozempic'],
    prices: [
      { dose: '2mg', price: 300 },
      { dose: '5mg', price: 400 },
      { dose: '10mg', price: 800, inStock: true },
      { dose: '15mg', price: 1100 },
      { dose: '20mg', price: 1200 },
      { dose: '50mg', price: 2000 },
    ],
  },
  {
    id: 49,
    name: 'Cagrilintide',
    slug: 'cagrilintide',
    photos: ['cagrilintide'],
    category: 'weight',
    description: 'A long-acting amylin analogue studied for appetite and weight, mostly with semaglutide as CagriSema.',
    tags: ['Amylin', 'Appetite Suppression', 'GLP-1'],
    prices: [
      { dose: '2mg', price: 300 },
      { dose: '5mg', price: 600, inStock: true },
      { dose: '10mg', price: 1080 },
    ],
  },
  {
    id: 50,
    name: 'Cagrisema',
    category: 'weight',
    description: 'A synergistic combination of Cagrilintide and Semaglutide for dual-mechanism weight management.',
    tags: ['Combination', 'Weight Management', 'Dual Mechanism'],
    prices: [
      { dose: '5mg', price: 425 },
      { dose: '10mg', price: 750 },
      { dose: '20mg', price: 1150 },
    ],
  },
  {
    id: 51,
    name: 'Liraglutide',
    category: 'weight',
    description: 'GLP-1 receptor agonist studied for weight management and type 2 diabetes.',
    tags: ['GLP-1', 'Weight Management', 'Diabetes'],
    prices: [
      { dose: '5mg', price: 520 },
      { dose: '10mg', price: 880 },
      { dose: '30mg', price: 2380 },
    ],
  },
  {
    id: 52,
    name: 'Dulaglutide',
    category: 'weight',
    description: 'Once-weekly GLP-1 receptor agonist studied for glucose control and moderate weight reduction.',
    tags: ['GLP-1', 'Once Weekly', 'Glucose Control'],
    prices: [
      { dose: '5mg', price: 950 },
      { dose: '10mg', price: 1550 },
    ],
  },
  {
    id: 53,
    name: 'Survodutide',
    category: 'weight',
    description: 'Next-generation dual glucagon/GLP-1 receptor agonist showing exceptional results in obesity research.',
    tags: ['Glucagon', 'GLP-1', 'Next-Gen'],
    prices: [
      { dose: '10mg', price: 1400 },
    ],
  },
  {
    id: 54,
    name: 'Mazdutide',
    category: 'weight',
    description: 'A GLP-1/glucagon dual agonist in late-stage clinical trials for obesity and metabolic health.',
    tags: ['GLP-1', 'Glucagon', 'Clinical Trials'],
    prices: [
      { dose: '10mg', price: 1650 },
    ],
  },
  {
    id: 55,
    name: 'AICAR',
    category: 'weight',
    description: 'An AMPK activator that mimics the metabolic effects of exercise and improves endurance, fat oxidation and insulin sensitivity.',
    tags: ['AMPK', 'Exercise Mimetic', 'Fat Oxidation'],
    prices: [
      { dose: '50mg', price: 350 },
      { dose: '100mg', price: 650 },
    ],
  },
  {
    id: 56,
    name: 'Adipotide/FTTP',
    category: 'weight',
    description: 'A fat-targeting peptide that selectively disrupts vasculature in adipose tissue for targeted fat loss.',
    tags: ['Targeted Fat Loss', 'Adipose Tissue', 'Vasculature'],
    prices: [
      { dose: '2mg', price: 400 },
      { dose: '5mg', price: 850 },
      { dose: '10mg', price: 1300 },
    ],
  },
  {
    id: 57,
    name: 'L-Carnitine',
    category: 'weight',
    description: 'Facilitates fatty acid transport into mitochondria for energy production and fat metabolism support.',
    tags: ['Fat Metabolism', 'Mitochondria', 'Energy'],
    prices: [
      { dose: '600mg', price: 450 },
      { dose: '1200mg', price: 600 },
    ],
  },
  {
    id: 58,
    name: 'Lipo-C',
    category: 'weight',
    description: 'A lipotropic injection blend that mobilises and metabolises fat for enhanced body composition.',
    tags: ['Lipotropic', 'Fat Mobilisation', 'Body Composition'],
    prices: [
      { dose: '10ml', price: 550 },
    ],
  },
  {
    id: 59,
    name: 'MIC (Lipo-C + B12)',
    category: 'weight',
    description: 'A comprehensive lipotropic shot combining Methionine, Inositol, Choline and B12 for fat metabolism and energy.',
    tags: ['Lipotropic', 'B12', 'Fat Metabolism'],
    prices: [
      { dose: '10mg', price: 850 },
    ],
  },

  // Brain, Mood & Sleep
  {
    id: 60,
    name: 'Selank',
    slug: 'selank',
    photos: ['selank'],
    category: 'brain',
    description: 'A tuftsin analogue studied in Russian trials for anxiety and mood, and registered as a medicine in Russia.',
    tags: ['Anxiolytic', 'Nootropic', 'Mood'],
    featured: true,
    prices: [
      { dose: '5mg', price: 400, inStock: true },
      { dose: '10mg', price: 650 },
    ],
  },
  {
    id: 61,
    name: 'Semax',
    slug: 'semax',
    photos: ['semax'],
    category: 'brain',
    description: 'An ACTH(4-10) analogue studied for cognition, BDNF and recovery after stroke, mostly in Russian research.',
    tags: ['Nootropic', 'Focus', 'Memory'],
    featured: true,
    prices: [
      { dose: '5mg', price: 400, inStock: true },
      { dose: '10mg', price: 650 },
    ],
  },
  {
    id: 62,
    name: 'DSIP',
    slug: 'dsip',
    photos: ['dsip'],
    category: 'brain',
    description: 'Delta sleep-inducing peptide, studied since 1977 for deep sleep and the sleep-wake cycle, with mixed results in people.',
    tags: ['Sleep', 'Delta Sleep', 'Circadian'],
    prices: [
      { dose: '2mg', price: 290 },
      { dose: '5mg', price: 350, inStock: true },
      { dose: '10mg', price: 600 },
    ],
  },
  {
    id: 63,
    name: 'PE-22-28',
    category: 'brain',
    description: 'A fast-acting antidepressant peptide analogue with neurogenesis-promoting effects.',
    tags: ['Antidepressant', 'Neurogenesis', 'Fast-Acting'],
    prices: [
      { dose: '5mg', price: 350 },
      { dose: '10mg', price: 590 },
    ],
  },
  {
    id: 64,
    name: 'Pinealon',
    slug: 'pinealon',
    photos: ['pinealon'],
    category: 'brain',
    description: 'A short bioregulator tripeptide studied in cell and animal models for protecting nerve cells from oxidative stress.',
    tags: ['Geroprotective', 'Cognitive', 'Pineal Gland'],
    prices: [
      { dose: '5mg', price: 250 },
      { dose: '10mg', price: 400, inStock: true },
    ],
  },
  {
    id: 65,
    name: 'P21',
    category: 'brain',
    description: 'A CNTF-derived peptide that enhances synaptic plasticity and shows strong promise in neurodegenerative research.',
    tags: ['Neuroprotective', 'Synaptic Plasticity', 'CNTF'],
    prices: [
      { dose: '5mg', price: 1650 },
    ],
  },
  {
    id: 66,
    name: 'Humanin',
    category: 'brain',
    description: 'A mitochondria-derived peptide with neuroprotective, cardioprotective and longevity-promoting properties.',
    tags: ['Neuroprotective', 'Cardioprotective', 'Longevity'],
    prices: [
      { dose: '10mg', price: 1960 },
    ],
  },
  {
    id: 67,
    name: 'Cerebrolysin',
    category: 'brain',
    description: 'A neuropeptide mixture that promotes neuroplasticity, cognitive recovery and brain cell protection.',
    tags: ['Neuroplasticity', 'Cognitive Recovery', 'Neuroprotection'],
    prices: [
      { dose: '60mg', price: 400 },
    ],
  },
  {
    id: 68,
    name: 'NAD+',
    slug: 'nad-plus',
    photos: ['nadplus'],
    category: 'brain',
    description: 'The essential coenzyme for cellular energy, metabolism, DNA repair and healthy ageing, a longevity cornerstone.',
    tags: ['NAD+', 'Longevity', 'Cellular Energy'],
    featured: true,
    prices: [
      { dose: '500mg', price: 400, inStock: true },
    ],
  },
  {
    id: 85,
    name: 'Adamax',
    slug: 'adamax',
    photos: ['adamax'],
    category: 'brain',
    description: 'Described by its manufacturer as a modified Semax analogue for focus and memory. There is no published research under this name.',
    tags: ['Nootropic', 'Semax Analogue', 'Neuroplasticity'],
    prices: [
      { dose: '5mg', price: 450 },
      { dose: '10mg', price: 680, inStock: true },
    ],
  },

  // Immunity & Longevity
  {
    id: 69,
    name: 'ARA290 (Cibinetide)',
    category: 'immunity',
    description: 'An erythropoietin-derived peptide with neuroprotective and anti-inflammatory effects targeting metabolic health.',
    tags: ['Neuroprotective', 'Anti-Inflammatory', 'EPO-derived'],
    prices: [
      { dose: '10mg', price: 425 },
      { dose: '16mg', price: 650 },
    ],
  },
  {
    id: 70,
    name: 'Thymalin/Thymulin',
    category: 'immunity',
    description: 'A thymic peptide that restores immune function, supports T-cell maturation and promotes longevity.',
    tags: ['Immune Function', 'T-Cell', 'Longevity'],
    prices: [
      { dose: '10mg', price: 450 },
    ],
  },
  {
    id: 71,
    name: 'Thymosin Alpha-1',
    slug: 'thymosin-alpha-1',
    photos: ['thymosinalpha'],
    category: 'immunity',
    description: 'An immune-modulating thymic peptide that supports T-cell maturation, approved outside the US for hepatitis B.',
    tags: ['Immune Modulation', 'T-Cell', 'Immune Defence'],
    featured: true,
    prices: [
      { dose: '5mg', price: 650 },
      { dose: '10mg', price: 1040, inStock: true },
    ],
  },
  {
    id: 72,
    name: 'B7-33',
    category: 'immunity',
    description: 'A relaxin-derived peptide with anti-fibrotic, cardioprotective and vascular remodelling properties.',
    tags: ['Anti-Fibrotic', 'Cardioprotective', 'Vascular'],
    prices: [
      { dose: '2mg', price: 350 },
      { dose: '10mg', price: 1300 },
    ],
  },
  {
    id: 73,
    name: 'VIP',
    slug: 'vip',
    photos: ['vip'],
    category: 'immunity',
    description: 'Vasoactive Intestinal Peptide, a neuropeptide with anti-inflammatory, bronchodilatory and immunomodulatory effects.',
    tags: ['Immunomodulatory', 'Anti-Inflammatory', 'Neuropeptide'],
    prices: [
      { dose: '5mg', price: 550, inStock: true },
      { dose: '10mg', price: 900 },
    ],
  },

  // Specialised & Bioregulators
  {
    id: 74,
    name: 'ACTH 1-39',
    category: 'specialised',
    description: 'Full-length adrenocorticotropic hormone that stimulates cortisol production and adrenal gland function.',
    tags: ['ACTH', 'Cortisol', 'Adrenal'],
    prices: [
      { dose: '5mg', price: 450 },
    ],
  },
  {
    id: 75,
    name: 'Bronchogen',
    category: 'specialised',
    description: 'A peptide bioregulator that supports lung health and respiratory function.',
    tags: ['Lung Health', 'Respiratory', 'Bioregulator'],
    prices: [
      { dose: '20mg', price: 550 },
    ],
  },
  {
    id: 76,
    name: 'Cardiogen',
    category: 'specialised',
    description: 'A tetrapeptide bioregulator that promotes cardiac cell regeneration and cardiovascular health.',
    tags: ['Cardiac', 'Cardiovascular', 'Bioregulator'],
    prices: [
      { dose: '20mg', price: 550 },
    ],
  },
  {
    id: 77,
    name: 'Cartalax',
    category: 'specialised',
    description: 'Supports cartilage regeneration, joint health and connective tissue repair.',
    tags: ['Cartilage', 'Joint Health', 'Connective Tissue'],
    prices: [
      { dose: '20mg', price: 525 },
    ],
  },
  {
    id: 78,
    name: 'Cortagen',
    category: 'specialised',
    description: 'A cortical brain tissue bioregulator supporting neurological health and cognitive longevity.',
    tags: ['Neurological', 'Cognitive Longevity', 'Bioregulator'],
    prices: [
      { dose: '20mg', price: 625 },
    ],
  },
  {
    id: 79,
    name: 'Crystagen',
    category: 'specialised',
    description: 'Targets the immune system to support thymus function and immune cell activity.',
    tags: ['Thymus', 'Immune Cells', 'Bioregulator'],
    prices: [
      { dose: '20mg', price: 550 },
    ],
  },
  {
    id: 80,
    name: 'Vesugen',
    category: 'specialised',
    description: 'A vascular peptide bioregulator that supports blood vessel integrity and endothelial cell regeneration.',
    tags: ['Vascular', 'Endothelial', 'Bioregulator'],
    prices: [
      { dose: '10mg', price: 420 },
    ],
  },
  {
    id: 81,
    name: 'PNC-27',
    category: 'specialised',
    description: 'An anticancer peptide that selectively targets and disrupts cancer cell membranes without affecting healthy cells.',
    tags: ['Anticancer', 'Selective', 'Research'],
    prices: [
      { dose: '5mg', price: 580 },
    ],
  },

  // Additional products from pricelist
  {
    id: 82,
    name: 'TB Fragment',
    category: 'recovery',
    description: 'A targeted Thymosin Beta fragment with focused anti-inflammatory and tissue repair properties.',
    tags: ['Anti-Inflammatory', 'Tissue Repair', 'TB Fragment'],
    prices: [
      { dose: '5mg', price: 350 },
      { dose: '10mg', price: 600 },
    ],
  },
  {
    id: 83,
    name: 'Dermorphin',
    category: 'skin',
    description: 'A highly potent analgesic peptide with pain-relieving properties significantly stronger than conventional options.',
    tags: ['Analgesic', 'Pain Relief', 'Potent'],
    prices: [
      { dose: '2mg', price: 280 },
      { dose: '10mg', price: 650 },
    ],
  },
  {
    id: 84,
    name: 'Retatrutide + Tirzepatide Stack',
    category: 'weight',
    description: 'An advanced combination of triple and dual agonists for multi-mechanism metabolic and weight control.',
    tags: ['Stack', 'Triple Agonist', 'Multi-Mechanism'],
    prices: [
      { dose: '20mg+40mg', price: 1300 },
    ],
  },
  {
    id: 86,
    name: 'FTPP Adipotide',
    category: 'weight',
    description: 'An enhanced stability variant of Adipotide offering targeted adipose tissue reduction with improved bioavailability.',
    tags: ['Targeted Fat Loss', 'Enhanced Stability', 'Adipose'],
    prices: [
      { dose: '5mg', price: 650 },
    ],
  },

  // Reconstitution Supplies
  {
    id: 87,
    name: 'Bacteriostatic Water',
    slug: 'bacteriostatic-water',
    photos: ['bacwater3ml', 'bacwater10ml'],
    // Which size each photo shows, for the gallery captions. Only needed
    // where a product is shot more than once.
    photoLabels: ['3 ml', '10 ml'],
    category: 'supplies',
    description: 'Sterile bacteriostatic water for reconstituting lyophilised peptides. Contains 0.9% benzyl alcohol for multi-dose stability.',
    tags: ['Reconstitution', 'Sterile', 'Multi-Dose'],
    prices: [
      { dose: '3ml', price: 90, inStock: true },
      { dose: '10ml', price: 150, inStock: true },
    ],
  },
  {
    id: 88,
    name: 'Acetic Acid 0.6%',
    category: 'supplies',
    description: 'Sterile acetic acid solution for reconstituting peptides that are poorly soluble in bacteriostatic water.',
    tags: ['Reconstitution', 'Sterile', 'Acetic Acid'],
    prices: [
      { dose: '3ml', price: 80 },
      { dose: '5ml', price: 120 },
      { dose: '10ml', price: 150 },
    ],
  },
]

// A product is in stock when at least one concentration is flagged inStock.
// Unflagged concentrations are treated as out of stock (available on request).
export const isInStock = (product) =>
  Array.isArray(product.prices) && product.prices.some((tier) => tier.inStock === true)

/** URL slug derived from a product name: 'Tesa10 + Ipamorelin Stack' → 'tesa10-ipamorelin-stack'. */
export const slugFromName = (name) =>
  name
    .toLowerCase()
    .replace(/\+/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

/**
 * Restocking publishes a page. A product that is in stock but has no hand-set
 * `slug` gets one from its name here, so flagging any concentration
 * `inStock: true` is all it takes: the route, the sitemap entry and the
 * catalogue card's link all follow from `slug` (see pagedProducts). The page
 * starts thin (description, prices, enquiry) until productContent.js and
 * productSpecs.js get an entry for it.
 *
 * Products that already have a slug keep their page when they go out of stock;
 * it shows "On request" and BackOrder rather than becoming a 404 that would
 * have to be crawled and indexed again.
 */
{
  const taken = new Set(products.map((p) => p.slug).filter(Boolean))
  for (const product of products) {
    if (product.slug || product.page || !isInStock(product)) continue
    const slug = slugFromName(product.name)
    if (taken.has(slug)) throw new Error(`Auto slug "${slug}" for ${product.name} is already in use; give it a slug by hand`)
    product.slug = slug
    product.autoPage = true
    taken.add(slug)
  }
}

/**
 * Where a catalogue card should link, or null for a product that has no page
 * of its own yet.
 *
 * Most products with a `slug` get /catalogue/<slug>. The topical serum is the
 * exception: it is a catalogue line but it already has a full landing page at
 * /ghk-serum, and two URLs describing one product is exactly the duplication
 * the per-product build is meant to avoid.
 */
export const productPath = (product) =>
  product.page ?? (product.slug ? `/catalogue/${product.slug}` : null)

/** Every product with a page of its own under /catalogue, in catalogue order. */
export const pagedProducts = products.filter((product) => product.slug && !product.page)

export const productBySlug = (slug) => pagedProducts.find((product) => product.slug === slug) ?? null

/**
 * The vial photography for a product, or null where there is none yet.
 *
 * `photos` names source files in assets-source/vials; scripts/vials.mjs emits
 * them under the product's slug, so nothing outside that script needs to know
 * the original filenames. The second and later shots take a -2, -3 suffix.
 */
export const vialImage = (product) => {
  if (!product.photos?.length) return null
  // `imageName` lets a non-vial format (the nasal sprays) keep its compound's
  // slug for linking while emitting its own files.
  const base = product.imageName ?? product.slug
  return {
    slug: base,
    files: product.photos,
    sourceDir: product.photoDir ?? 'vials',
    names: product.photos.map((_, i) => (i === 0 ? base : `${base}-${i + 1}`)),
    labels: product.photoLabels ?? null,
    // The pens are landscape shots kept on white; see scripts/vials.mjs.
    wide: product.photoShape === 'wide',
    // A stand-in, not a photo of this product: captioned on the card and never
    // offered to search engines as the product's image.
    placeholder: product.photoPlaceholder === true,
  }
}

/**
 * The human-readable category name, for structured data and breadcrumbs.
 * `product.category` is an internal id ('weight'); emitting that into schema
 * tells a crawler nothing.
 */
export const categoryLabel = (product) =>
  categories.find((c) => c.id === product.category)?.label ?? product.category

/** Public URL for one emitted variant, e.g. vialSrc('retatrutide', 640). */
export const vialSrc = (name, variant) => `/assets/opt/vials/${name}-${variant}.webp`

/** The white-background JPEG a crawler or social scraper should be handed. */
export const vialStill = (name, kind = 'sq') => `/assets/opt/vials/${name}-${kind}.jpg`

export const whatsappNumbers = [
  { number: '+27782137905', display: '+27 78 213 7905' },
]

export const whatsappLink = `https://wa.me/27782137905`
