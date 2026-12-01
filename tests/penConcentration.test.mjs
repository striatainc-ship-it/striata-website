import { test } from 'node:test'
import assert from 'node:assert/strict'
import { pens, penConcentration, PEN_ML } from '../src/data/pensData.js'

test('pens are mixed in 3 mL, as the care guides say', () => {
  assert.equal(PEN_ML, 3)
})

test('every pen size shows a concentration', () => {
  for (const pen of pens) {
    for (const tier of pen.prices) {
      assert.ok(tier.concentration?.short, `${pen.name} ${tier.dose} has no concentration`)
    }
  }
})

test('concentrations match the figures in the pen care guides', () => {
  assert.equal(penConcentration(9, '10mg').short, '3.33 mg/mL') // GHRP-6
  assert.equal(penConcentration(49, '5mg').short, '1.67 mg/mL') // Cagrilintide
  assert.equal(penConcentration(28, '600mg').short, '200 mg/mL') // Glutathione
  assert.equal(penConcentration(68, '500mg').short, '166.7 mg/mL') // NAD+
  assert.equal(penConcentration(3, '10mg+10mg').short, '3.33 mg/mL each') // Wolverine
  assert.equal(penConcentration(15, '70mg').short, '23.3 mg/mL total') // GLOW
  assert.match(penConcentration(89, '80mg').long, /GHK-Cu 16\.7 mg\/mL/) // KLOW
})

test('a blend priced at a size its recipe does not add up to fails loudly', () => {
  assert.throws(() => penConcentration(15, '60mg'))
})
