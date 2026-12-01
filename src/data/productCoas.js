/**
 * The latest certificate of analysis for each product page, keyed by product id.
 *
 * Every figure here is copied from the certificate it belongs to; the scans
 * themselves are in ../CoAs/ (OneDrive) and go through `npm run coas`. When a
 * newer certificate arrives, replace the entry rather than adding beside it.
 *
 * `kind` decides how the page labels it:
 *   'pooled' — an independent lab test commissioned by one of the companies
 *              that buy from the same factory we do (see COA_TESTING). The
 *              client named on it may be that company, not STRIATA.
 *   'raw'    — the factory's own release certificate for the bulk powder,
 *              before it was filled into vials.
 *
 * `client` is what the certificate prints, including when the lab or the
 * sender blurred it; never tidy it up.
 */

export const COA_TESTING = {
  // Janoshik's published prices, read from janoshik.com/pricelist/<test>/ on this date.
  checkedOn: '17 October 2026',
  lab: 'Janoshik Analytical',
  url: 'https://janoshik.com/pricelist/bpc-157-analysis/',
  prices: [
    { test: 'BPC-157 or TB-500', price: 215 },
    { test: 'GHK-Cu, Semax, Selank or Epithalon', price: 290 },
    { test: 'Two-peptide blend (BPC-157/TB-500, CJC/Ipamorelin)', price: 320 },
    { test: 'GLP-1 test (semaglutide, tirzepatide, retatrutide)', price: 360 },
    { test: 'NAD+', price: 450 },
    { test: 'KLOW four-peptide blend', price: 800 },
    { test: 'Endotoxin screen, added to any test', price: 180, addOn: true },
  ],
}

export const LABS = {
  janoshik: { name: 'Janoshik Analytical', place: 'Prague, Czech Republic', verify: 'https://janoshik.com/verify/' },
  testides: { name: 'Testides', place: 'North America' },
  freedom: { name: 'Freedom Diagnostics', place: 'United States', verify: 'https://freedomdiagnosticstesting.com/' },
  nst: { name: 'North South Precision Testing (NST)', place: 'Shenzhen, China' },
  tsurgex: { name: 'Hangzhou TSurgeX Pharmaceutical Technology', place: 'Hangzhou, China' },
}

// Janoshik round for batch MKM2603 (ordered 17 March 2026, analysed 8–9 April 2026).
// Every product got two reports, each with its own verify key: the vial
// assessment (amount, and purity for single peptides) and a heavy-metals screen.
// The blend assessments report amounts only, no purity figure.
const MKM2603 = {
  kind: 'pooled',
  lab: 'janoshik',
  date: '8–9 April 2026',
  client: 'MKM Peptides/www.mkm-chem.com, also named as manufacturer',
}
const MKM_SINGLE = 'Identity, amount and peptide purity per vial, plus a heavy-metals screen'
const MKM_BLEND = 'Identity and amount of each peptide per vial, plus a heavy-metals screen. Janoshik’s blend test does not report peptide purity.'
const NO_METALS = { label: 'Heavy metals', value: 'Not detected (As, Cd, Pb, Hg)' }
const pair = (base, prefix = '') => [
  { name: `${base}-2026-04-09`, caption: `${prefix}Vial assessment` },
  { name: `${base}-2026-04-08-heavy-metals`, caption: `${prefix}Heavy metals` },
]

const productCoas = {
  // BPC+TB Wolverine Stack. Kept over the Janoshik MKM2603 5 mg + 5 mg test (9 Apr 2026): this one is later.
  3: {
    kind: 'pooled',
    lab: 'testides',
    reportNo: 'AMU-BPCTB-30-041626',
    date: '20 April 2026',
    sample: 'BPC-157/TB-500 blend, 30 mg expected',
    client: 'Regenisis',
    method: 'HPLC-UV, 214 nm',
    results: [
      { label: 'Purity', value: '99.78%' },
      { label: 'Total content', value: '35.91 mg (119.7% of label)' },
      { label: 'BPC-157', value: '17.72 mg' },
      { label: 'TB-500', value: '18.19 mg' },
    ],
    images: [{ name: 'bpc-157-tb-500-wolverine-stack-2026-04-20' }],
  },

  // CJC-1295 + Ipamorelin Stack
  12: {
    ...MKM2603,
    reportNo: 'Task #136577 (vial assessment) and #136578 (heavy metals)',
    verifyKeys: [
      { label: 'vial assessment', key: 'W5LFH4XSWBGJ' },
      { label: 'heavy metals', key: 'RY5J999ZBAPU' },
    ],
    sample: 'CJC-1295 without DAC + Ipamorelin, 5 mg + 5 mg, batch MKM2603',
    method: MKM_BLEND,
    results: [
      { label: 'Ipamorelin', value: '4.62 mg' },
      { label: 'CJC-1295', value: '5.05 mg (mod GRF 1-29)' },
      NO_METALS,
    ],
    images: pair('cjc-1295-ipamorelin'),
  },

  // GLOW Stack
  15: {
    ...MKM2603,
    reportNo: 'Task #136627 (vial assessment) and #136647 (heavy metals)',
    verifyKeys: [
      { label: 'vial assessment', key: 'ZQD5N3F8VQG9' },
      { label: 'heavy metals', key: 'AI7TWWAEEUUR' },
    ],
    sample: 'BPC-157 10 mg + GHK-Cu 50 mg + TB-500 10 mg, batch MKM2603',
    method: MKM_BLEND,
    results: [
      { label: 'GHK-Cu', value: '65.45 mg' },
      { label: 'BPC-157', value: '11.46 mg' },
      { label: 'TB-500', value: '11.29 mg' },
      NO_METALS,
    ],
    images: pair('glow-stack'),
  },

  // KLOW Stack
  89: {
    ...MKM2603,
    reportNo: 'Task #136649 (vial assessment) and #136650 (heavy metals)',
    verifyKeys: [
      { label: 'vial assessment', key: '77JZ7QFYRJRM' },
      { label: 'heavy metals', key: '8PABCH8BT7UV' },
    ],
    sample: 'BPC-157 10 mg + GHK-Cu 50 mg + TB-500 10 mg + KPV 10 mg, batch MKM2603',
    method: MKM_BLEND,
    results: [
      { label: 'GHK-Cu', value: '66.08 mg' },
      { label: 'BPC-157', value: '11.33 mg' },
      { label: 'TB-500', value: '11.04 mg' },
      { label: 'KPV', value: '12.20 mg (in the report’s comments)' },
      NO_METALS,
    ],
    images: pair('klow-stack'),
  },

  // Retatrutide. Janoshik tested 10 mg and 15 mg vials from the batch.
  46: {
    ...MKM2603,
    reportNo: 'Tasks #136369 and #136370 (10 mg), #136371 and #136372 (15 mg)',
    verifyKeys: [
      { label: '10 mg assessment', key: 'G66PLFBSZBQV' },
      { label: '10 mg heavy metals', key: 'ADTVVDESTM46' },
      { label: '15 mg assessment', key: 'KJKS38DAN5D7' },
      { label: '15 mg heavy metals', key: 'HVP8HDDEE5WH' },
    ],
    sample: 'Retatrutide 10 mg and 15 mg vials, batch MKM2603',
    method: MKM_SINGLE,
    results: [
      { label: '10 mg vial', value: '10.55 mg · 99.102% purity' },
      { label: '15 mg vial', value: '17.24 mg · 99.646% purity' },
      { ...NO_METALS, value: `${NO_METALS.value}, both vials` },
    ],
    images: [...pair('retatrutide-10mg', '10 mg · '), ...pair('retatrutide-15mg', '15 mg · ')],
  },

  // Tirzepatide. Janoshik tested 30 mg and 10 mg vials from the batch.
  47: {
    ...MKM2603,
    reportNo: 'Tasks #136367 and #136368 (30 mg), #136365 and #136366 (10 mg)',
    verifyKeys: [
      { label: '30 mg assessment', key: 'L4CE569LK1FD' },
      { label: '30 mg heavy metals', key: 'UHKPHN686MWQ' },
      { label: '10 mg assessment', key: 'ZQKQUR2HKGGQ' },
      { label: '10 mg heavy metals', key: '2C2JUBAJ2R6E' },
    ],
    sample: 'Tirzepatide 30 mg and 10 mg vials, batch MKM2603',
    method: MKM_SINGLE,
    results: [
      { label: '30 mg vial', value: '34.58 mg · 99.877% purity' },
      { label: '10 mg vial', value: '9.66 mg · 99.579% purity' },
      { ...NO_METALS, value: `${NO_METALS.value}, both vials` },
    ],
    images: [...pair('tirzepatide-30mg', '30 mg · '), ...pair('tirzepatide-10mg', '10 mg · ')],
  },

  // Tesamorelin
  44: {
    ...MKM2603,
    reportNo: 'Task #136618 (vial assessment) and #136619 (heavy metals)',
    verifyKeys: [
      { label: 'vial assessment', key: 'MMEVV9WJJ7UM' },
      { label: 'heavy metals', key: 'JX2B8WD3SZKM' },
    ],
    sample: 'Tesamorelin 10 mg, batch MKM2603',
    method: MKM_SINGLE,
    results: [
      { label: 'Purity', value: '99.612%' },
      { label: 'Amount', value: '10.98 mg' },
      NO_METALS,
    ],
    images: pair('tesamorelin'),
  },

  // KPV
  19: {
    ...MKM2603,
    reportNo: 'Task #136620 (vial assessment) and #136621 (heavy metals)',
    verifyKeys: [
      { label: 'vial assessment', key: '2CTBPJ8VXNHR' },
      { label: 'heavy metals', key: 'K2QIQLBAVK2F' },
    ],
    sample: 'KPV 10 mg, batch MKM2603',
    method: MKM_SINGLE,
    results: [
      { label: 'Purity', value: '98.373%' },
      { label: 'Amount', value: '11.64 mg' },
      NO_METALS,
    ],
    images: pair('kpv'),
  },

  // VIP
  73: {
    ...MKM2603,
    reportNo: 'Task #136623 (vial assessment) and #136624 (heavy metals)',
    verifyKeys: [
      { label: 'vial assessment', key: 'MYV1YU4HSIPZ' },
      { label: 'heavy metals', key: 'WFYJ2CS4WQGU' },
    ],
    sample: 'VIP 10 mg, batch MKM2603',
    method: MKM_SINGLE,
    results: [
      { label: 'Purity', value: '99.220%' },
      { label: 'Amount', value: '10.33 mg' },
      NO_METALS,
    ],
    images: pair('vip'),
  },

  // Melanotan II
  35: {
    ...MKM2603,
    reportNo: 'Task #136419 (vial assessment) and #136420 (heavy metals)',
    verifyKeys: [
      { label: 'vial assessment', key: 'SCASZ6K5WNBQ' },
      { label: 'heavy metals', key: '7IYU8AVFHBRW' },
    ],
    sample: 'MT-2/Melanotan 2 10 mg, batch MKM2603',
    method: MKM_SINGLE,
    results: [
      { label: 'Purity', value: '99.015%' },
      { label: 'Amount', value: '11.30 mg' },
      NO_METALS,
    ],
    images: pair('melanotan-2'),
  },

  // SS-31
  16: {
    ...MKM2603,
    reportNo: 'Task #136425 (vial assessment) and #136426 (heavy metals)',
    verifyKeys: [
      { label: 'vial assessment', key: 'R2H4JE2PLH2A' },
      { label: 'heavy metals', key: 'VBTMJ622LMES' },
    ],
    sample: 'SS-31 10 mg, batch MKM2603',
    method: MKM_SINGLE,
    results: [
      { label: 'Purity', value: '99.784%' },
      { label: 'Amount', value: '8.87 mg (the report notes the sample was tested twice)' },
      NO_METALS,
    ],
    images: pair('ss-31'),
  },

  // Semax
  61: {
    ...MKM2603,
    reportNo: 'Task #136423 (vial assessment) and #136424 (heavy metals)',
    verifyKeys: [
      { label: 'vial assessment', key: '9GJL2FA18573' },
      { label: 'heavy metals', key: '5UJNB3J6196T' },
    ],
    sample: 'Semax 10 mg, batch MKM2603',
    method: MKM_SINGLE,
    results: [
      { label: 'Purity', value: '99.159%' },
      { label: 'Amount', value: '10.97 mg' },
      NO_METALS,
    ],
    images: pair('semax'),
  },

  // GHK-Cu
  22: {
    kind: 'pooled',
    lab: 'freedom',
    reportNo: 'Accession 2601200197',
    date: '21 January 2026',
    sample: 'GHK-Cu 100 mg vial',
    client: 'Blurred on the certificate',
    method: 'HPLC with UV detection, coupled with mass spectrometry',
    results: [
      { label: 'Purity', value: '99.51%' },
      { label: 'Net peptide content', value: '93.50 mg' },
      { label: 'Identity', value: 'GHK-Cu, confirmed by mass' },
    ],
    images: [{ name: 'ghk-cu-2026-01-21' }],
  },

  // Epithalon. Kept over the Janoshik MKM2603 vial test (9 Apr 2026): this one is later.
  23: {
    kind: 'raw',
    lab: 'tsurgex',
    reportNo: 'NO:023-E82-TSX',
    date: '5 June 2026',
    sample: 'Epitalon raw powder, 1 kg bag, manufactured 5 June 2026',
    method: 'HPLC purity, MS (ESI) identity, Karl Fischer water content',
    results: [
      { label: 'Purity (HPLC)', value: '99.47%' },
      { label: 'Peptide content', value: '87.8%' },
      { label: 'Water content', value: '3.1%' },
      { label: 'Identity (MS)', value: 'Conforms' },
    ],
    images: [{ name: 'epithalon-2026-06-05' }],
  },

  // Glutathione
  28: {
    kind: 'pooled',
    lab: 'freedom',
    reportNo: 'Accession 2601050170',
    date: '7 January 2026',
    sample: 'Glutathione 1500 mg vial',
    client: 'Blurred on the certificate',
    method: 'HPLC with UV detection, coupled with mass spectrometry',
    results: [
      { label: 'Purity', value: '99.763%' },
      { label: 'Net content', value: '1490 mg' },
      { label: 'Identity', value: 'Glutathione, confirmed by mass' },
    ],
    images: [{ name: 'glutathione-2026-01-07' }],
  },

  // Selank
  60: {
    kind: 'pooled',
    lab: 'janoshik',
    reportNo: 'Task #69189',
    verifyKey: 'A65FBWZWP5IP',
    date: '25 June 2025',
    sample: 'Selank 10 mg, batch SK11',
    client: 'Kerisite peptide; manufacturer qinglishangmao.com',
    method: 'Identity, amount and peptide purity per vial',
    results: [
      { label: 'Purity', value: '99.875%' },
      { label: 'Amount', value: '12.02 mg' },
    ],
    images: [{ name: 'selank-2025-06-25' }],
  },

  // NAD+
  68: {
    kind: 'pooled',
    lab: 'nst',
    reportNo: 'SNTEK2026010517051 and SNTEK2026010517052',
    date: '6 January 2026',
    sample: 'NAD+ 1000 mg (model NJ1000), production batch 20251222-01',
    client: 'sciencepeptidelab',
    method: 'RP-HPLC/UHPLC, with reference to USP, EP and Chinese Pharmacopoeia methods',
    results: [
      { label: 'Purity', value: '99.0%' },
      { label: 'Content', value: '1000.06 mg' },
      { label: 'Heavy metals', value: 'Not detected (Pb, Cd, Hg, As)' },
      { label: 'Bacterial endotoxin', value: '≤0.5 EU/mg' },
    ],
    images: [
      { name: 'nad-plus-2026-01-06-report', caption: 'Test report' },
      { name: 'nad-plus-2026-01-06-coa', caption: 'Certificate of analysis' },
    ],
  },
}

export const coaFor = (product) => productCoas[product.id] ?? null

export const coaThumb = (name) => `/assets/opt/coa/${name}-480.webp`
export const coaFull = (name) => `/assets/opt/coa/${name}-full.webp`
