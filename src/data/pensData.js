import { products } from './products.js'
import { penPageFor, penPagePath } from './penPages.js'

/**
 * Peptide pens — the same compounds as the catalogue, in a pre-filled pen.
 *
 * Each entry points at the vial product (by id) so the name, description,
 * category and tags stay in one place; only the pen-specific doses and
 * prices live here. Every pen listed is a current stock line.
 */
const PENS = [
  { productId: 3,  prices: [{ dose: '10mg+10mg', price: 1200 }] },  // BPC+TB Wolverine Stack
  { productId: 22, prices: [{ dose: '100mg', price: 1100 }] },      // GHK-Cu
  { productId: 33, prices: [{ dose: '10mg', price: 1200 }, { dose: '20mg', price: 1600 }] }, // MOTS-C
  { productId: 9,  prices: [{ dose: '10mg', price: 850 }] },        // GHRP-6
  { productId: 12, prices: [{ dose: '5mg+5mg', price: 800 }] },     // CJC-1295 + Ipamorelin
  { productId: 44, prices: [{ dose: '5mg', price: 850 }, { dose: '10mg', price: 1500 }] },   // Tesamorelin
  { productId: 46, prices: [{ dose: '30mg', price: 2100 }] },       // Retatrutide
  { productId: 47, prices: [{ dose: '30mg', price: 1800 }] },       // Tirzepatide
  { productId: 49, prices: [{ dose: '5mg', price: 900 }] },         // Cagrilintide
  { productId: 34, prices: [{ dose: '10mg', price: 800 }] },        // PT-141
  { productId: 40, prices: [{ dose: '5mg', price: 750 }] },         // Oxytocin
  { productId: 61, prices: [{ dose: '5mg', price: 750 }] },         // Semax
  { productId: 60, prices: [{ dose: '5mg', price: 750 }] },         // Selank
  { productId: 23, prices: [{ dose: '10mg', price: 750 }] },        // Epithalon
  { productId: 62, prices: [{ dose: '5mg', price: 700 }] },         // DSIP
  { productId: 15, prices: [{ dose: '70mg', price: 1650 }] },       // GLOW Stack
  { productId: 89, prices: [{ dose: '80mg', price: 1800 }] },       // KLOW Stack
  { productId: 19, prices: [{ dose: '10mg', price: 850 }] },        // KPV
  { productId: 85, prices: [{ dose: '10mg', price: 1000 }] },       // Adamax
  { productId: 68, prices: [{ dose: '500mg', price: 750 }] },       // NAD+
  { productId: 42, prices: [{ dose: '10mg', price: 900 }] },        // 5-Amino-1MQ
  { productId: 90, prices: [{ dose: '5mg', price: 750 }] },         // SLU-PP-332
  { productId: 43, prices: [{ dose: '5mg', price: 1000 }] },        // AOD-9604
  { productId: 35, prices: [{ dose: '10mg', price: 950 }] },        // Melanotan II
  { productId: 73, prices: [{ dose: '5mg', price: 850 }] },         // VIP
  { productId: 71, prices: [{ dose: '10mg', price: 1550 }] },       // Thymosin Alpha-1
  { productId: 64, prices: [{ dose: '10mg', price: 950 }] },        // Pinealon
  { productId: 41, prices: [{ dose: '10mg', price: 1100 }] },       // Kisspeptin
]

/**
 * Pen photography, by catalogue id: box and pen together, one shot per
 * compound. Masters are in ../assets/Peptide Pens/, copied to
 * assets-source/pens/; `npm run vials` emits them as <slug>-pen-*. Where a pen
 * comes in two sizes the shot is of one of them (MOTS-C 20mg, Tesamorelin
 * 10mg). A pen missing here shows PEN_PLACEHOLDER rather than the vial's.
 */
const PEN_PHOTOS = {
  3: 'Wolverine Stack 20mg Complete',
  22: 'GHK Cu 100mg Complete',
  33: 'MOTS C 20mg Complete',
  12: 'CJC Ipa 10mg Complete',
  44: 'Tesamorelin 10mg Complete',
  46: 'Retatrutide 30mg Complete',
  47: 'Tirzepatide 30mg Complete',
  34: 'PT141 10mg Complete',
  61: 'Semax 5mg Complete',
  60: 'Selank 5mg Complete',
  23: 'Epithalon 10mg Complete',
  62: 'DSIP 5mg Complete',
  15: 'GLOW Stack 70mg Complete',
  89: 'KLOW Stack 80mg Complete',
  19: 'KPV 10mg Complete',
  85: 'Adamax 10mg Complete',
  68: 'NAD+ 500mg Complete',
  // Added 2026-12-01
  9: 'Striata_GHRP-6_10mg_Pen',
  49: 'Striata_Cagrilintide_5mg_Pen',
  40: 'Striata_Oxytocin-Acetate_5mg_Pen',
  42: 'Striata_5-Amino-1MQ_10mg_Pen',
  90: 'Striata_SLU-PP-332_5mg_Pen',
  43: 'Striata_AOD-9604_5mg_Pen',
  35: 'Striata_Melanotan-II_10mg_Pen',
  73: 'Striata_VIP_5mg_Pen',
  71: 'Striata_Thymosin-Alpha_10mg_Pen',
  64: 'Striata_Pinealon_10mg_Pen',
  41: 'Striata_Kisspeptin_10mg_Pen',
}

/**
 * Stand-in for the pens not yet photographed: an AI-generated (Higgsfield)
 * box and pen in the house style with no compound name on it, so it can
 * never be read as the wrong product. The card captions it as illustrative
 * and it is kept out of structured data. Remove a pen from this fallback by
 * adding its real shot to PEN_PHOTOS.
 */
const PEN_PLACEHOLDER = 'Pen Placeholder'

/**
 * Every pen is pre-mixed in this volume of bacteriostatic water. Source: the
 * STRIATA pen care guides (Guides/Pens/*.pdf), all 35 of which say 3 mL as of
 * 2026-12-01. Every concentration on the site is derived from this one line,
 * so if the pen volume changes, change it here.
 */
export const PEN_ML = 3

// The single-figure blends list a total, so their recipe lives here.
const PEN_BLENDS = {
  15: [['GHK-Cu', 50], ['BPC-157', 10], ['TB-500', 10]], // GLOW 70mg
  89: [['GHK-Cu', 50], ['BPC-157', 10], ['TB-500', 10], ['KPV', 10]], // KLOW 80mg
}

const mgPerMl = (mg) => {
  const c = mg / PEN_ML
  return `${c >= 10 ? +c.toFixed(1) : +c.toFixed(2)} mg/mL`
}

/**
 * Concentration of one pen size, as { short, long }: `short` fits on a card
 * tile, `long` spells out a blend. Wording follows the care guides: "each"
 * for equal two-peptide pens, "total" plus the GHK-Cu share for GLOW and KLOW.
 */
export function penConcentration(productId, dose) {
  const parts = dose.split('+').map((d) => parseFloat(d))
  if (parts.some((n) => !Number.isFinite(n)) || !/^[\d.]+mg(\+[\d.]+mg)*$/.test(dose)) return null
  const blend = PEN_BLENDS[productId]
  if (blend) {
    const total = blend.reduce((n, [, mg]) => n + mg, 0)
    if (total !== parts[0]) throw new Error(`pensData: blend ${productId} adds to ${total}mg, priced as ${dose}`)
    const short = `${mgPerMl(total)} total`
    return { short, long: `${short} (${blend.map(([name, mg]) => `${name} ${mgPerMl(mg)}`).join(', ')})` }
  }
  if (parts.length > 1) {
    if (new Set(parts).size !== 1) return null
    const short = `${mgPerMl(parts[0])} each`
    return { short, long: `${short} peptide` }
  }
  const short = mgPerMl(parts[0])
  return { short, long: short }
}

const byId = new Map(products.map((p) => [p.id, p]))

// Resolved pen products, shaped exactly like catalogue products so ProductCard
// can render them. Pens carry a distinct id so React keys never collide.
export const pens = PENS.map(({ productId, prices }) => {
  const base = byId.get(productId)
  if (!base) throw new Error(`pensData: no catalogue product with id ${productId}`)
  return {
    ...base,
    id: `pen-${productId}`,
    format: 'Pen',
    // Never inherit the vial's photos: a pen card showing a vial is a picture
    // of the wrong product. `slug` is deliberately kept, so the card still
    // links to the compound's page; `imageName` gives the pen its own files.
    // Every placeholder pen shares the one set of files.
    photos: [PEN_PHOTOS[productId] ?? PEN_PLACEHOLDER],
    photoLabels: undefined,
    photoDir: 'pens',
    photoShape: 'wide',
    photoPlaceholder: !PEN_PHOTOS[productId],
    imageName: PEN_PHOTOS[productId] ? `${base.slug}-pen` : 'pen-placeholder',
    prices: prices.map((tier) => ({ ...tier, inStock: true, concentration: penConcentration(productId, tier.dose) })),
    // A pen with its own page links there (productPath prefers `page`);
    // the rest link to the compound's vial page.
    ...(penPageFor(productId) ? { page: penPagePath(penPageFor(productId)) } : {}),
  }
})

export const penCount = pens.reduce((n, p) => n + p.prices.length, 0)
