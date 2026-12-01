import { memo, useState } from 'react'
import { Link } from 'react-router-dom'
import { isInStock, productPath, vialImage, vialSrc } from '../data/products'
import { guideFor } from '../data/productGuides'
import { enquiryLink } from '../lib/cart'
import AddToOrder from './AddToOrder'

const WA_ICON = (
  <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

const ChevronDown = ({ open }) => (
  <svg
    className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
  </svg>
)

const StockDot = ({ tier }) =>
  tier.inStock ? (
    <span className="w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" aria-label="In stock" />
  ) : null

function fmtFull(price) {
  return `R ${price.toLocaleString('en-ZA')}`
}

function fmtShort(price) {
  return price >= 1000
    ? `R ${(price / 1000).toFixed(1).replace('.0', '')}k`
    : `R ${price}`
}

function ProductCard({ product, format: formatProp = 'Vial' }) {
  // A product can name its own format (the topical serum is a bottle);
  // otherwise the page decides, e.g. the pens page passes "Pen".
  const format = product.format || formatProp
  const [selectedTier, setSelectedTier] = useState(null)
  const [isPricingOpen, setIsPricingOpen] = useState(false)

  const hasPrices = product.prices && product.prices.length > 0
  const isSingleTier = hasPrices && product.prices.length === 1
  const lowestPrice = hasPrices ? Math.min(...product.prices.map((p) => p.price)) : null
  const useTwoCols = hasPrices && product.prices.length >= 4
  const inStock = isInStock(product)
  const guide = guideFor(product)
  const href = productPath(product)
  const shot = vialImage(product)
  // The link around the photo is aria-hidden (the name beside it is the real
  // link text), so this alt is for image search, not screen readers. The
  // placeholder shows no compound, so it must not claim to be this one.
  const shotAlt = shot?.placeholder
    ? `Illustrative ${format.toLowerCase()} image`
    : `${product.name} ${format.toLowerCase()} from STRIATA`

  const activeTier = selectedTier || (isSingleTier ? product.prices[0] : null)
  // Several sizes and none picked: "Add" asks for one. On a phone the sizes
  // sit in a collapsed accordion, so open it; on desktop they are already
  // showing and the hint under them says what to do.
  const [needTier, setNeedTier] = useState(false)
  const askForTier = () => {
    setIsPricingOpen(true)
    setNeedTier(true)
  }

  const toggleTier = (tier) => {
    setNeedTier(false)
    setSelectedTier((prev) => (prev?.dose === tier.dose ? null : tier))
  }

  const mobileSummaryLabel = selectedTier
    ? `${selectedTier.dose} · ${fmtFull(selectedTier.price)}`
    : `from ${fmtShort(lowestPrice)} · ${product.prices.length} sizes`

  return (
    <div
      className="cv-auto group bg-[#1B2654] border border-white/8 rounded-2xl p-3.5 md:p-5 flex flex-col hover:border-white/20 transition-colors duration-300"
    >

      {/* The pens are landscape shots of box and pen on white, too wide for
          the vial's side slot, so they head the card in a white panel. */}
      {shot?.wide && (
        <Link to={href} tabIndex={-1} aria-hidden="true" className="relative block mb-3 rounded-xl overflow-hidden bg-white">
          <img
            src={vialSrc(shot.names[0], 320)}
            srcSet={`${vialSrc(shot.names[0], 320)} 320w, ${vialSrc(shot.names[0], 640)} 640w`}
            sizes="(min-width: 1280px) 290px, (min-width: 1024px) 300px, 45vw"
            alt={shotAlt}
            width={320}
            height={192}
            loading="lazy"
            decoding="async"
            className="w-full h-auto transition-transform duration-300 group-hover:scale-[1.03]"
          />
          {/* The placeholder has no compound on it; say so rather than let it
              pass for a photo of this pen. */}
          {shot.placeholder && (
            <span className="absolute bottom-1.5 right-2 text-[9px] md:text-[10px] font-semibold uppercase tracking-widest text-[#141C3A]/45">
              Illustrative image
            </span>
          )}
        </Link>
      )}

      {/* Photo, badges and name share a row so the vial anchors the card
          without pushing the pricing below the fold on a phone. */}
      <div className="flex gap-3 mb-2.5">
        {shot && !shot.wide && (
          <Link to={href} tabIndex={-1} aria-hidden="true" className="shrink-0 self-start">
            <img
              src={vialSrc(shot.names[0], 160)}
              alt={shotAlt}
              width={160}
              height={320}
              loading="lazy"
              decoding="async"
              className="w-8 h-16 md:w-10 md:h-20 object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>
        )}

        <div className="min-w-0 flex-1">
          {/* Badges */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1.5">
            {product.featured && (
              <span
                className="text-[11px] font-semibold text-[#2FBCAB]"
              >
                Popular
              </span>
            )}
            {inStock ? (
              <span
                className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/60"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                In stock
              </span>
            ) : (
              <span
                className="text-[11px] font-medium text-white/35"
              >
                Out of stock
              </span>
            )}
          </div>

          {/* Name */}
          <h3
            className="text-white font-bold text-sm md:text-base group-hover:text-[#2FBCAB] transition-colors leading-snug line-clamp-2"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {href ? (
              <Link to={href} className="hover:underline decoration-[#2FBCAB]/40 underline-offset-4">
                {product.name}
              </Link>
            ) : (
              product.name
            )}
          </h3>
        </div>
      </div>

      {/* Description */}
      <p className="text-white/50 text-xs md:text-sm leading-relaxed flex-1 mb-3 line-clamp-3 md:line-clamp-none">
        {product.description}
      </p>

      {(href || guide) && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-3">
          {href && (
            <Link
              to={href}
              className="inline-flex items-center gap-1 text-[#2FBCAB] text-[11px] md:text-xs font-semibold hover:text-white transition-colors"
            >
              Full details
              <span aria-hidden="true">→</span>
            </Link>
          )}
          {guide && (
            <Link
              to={`/learn/${guide}`}
              className="inline-flex items-center gap-1 text-white/40 text-[11px] md:text-xs font-semibold hover:text-[#2FBCAB] transition-colors"
            >
              Read our guide
            </Link>
          )}
        </div>
      )}

      {/* Tags — desktop only */}
      {product.tags.length > 0 && (
        <div className="hidden md:flex flex-wrap gap-1.5 mb-4">
          {product.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] text-white/40 bg-white/5 px-2 py-0.5 rounded-full border border-white/5"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Pricing */}
      {hasPrices && (
        <div className="mb-3 md:mb-4">

          {/* Single tier — same on all screen sizes */}
          {isSingleTier ? (
            <div className="flex items-center justify-between bg-[#2FBCAB]/8 border border-[#2FBCAB]/20 rounded-xl px-3 py-2.5">
              <span className="inline-flex items-center gap-1.5 text-white/70 text-xs tabular-nums">
                <StockDot tier={product.prices[0]} />
                <span className="flex flex-col items-start leading-tight">
                  {product.prices[0].dose}
                  {product.prices[0].concentration && (
                    <span className="text-white/35 text-[10px] whitespace-nowrap">{product.prices[0].concentration.short}</span>
                  )}
                </span>
              </span>
              <span className="text-white text-sm font-bold whitespace-nowrap">
                {fmtFull(product.prices[0].price)}
              </span>
            </div>
          ) : (
            <>
              {/* ── MOBILE: accordion toggle ── */}
              <button
                onClick={() => setIsPricingOpen((o) => !o)}
                className={`md:hidden w-full flex items-center justify-between gap-1 px-2.5 py-2.5 rounded-xl text-[11px] font-semibold whitespace-nowrap transition-all duration-150 ${
                  isPricingOpen
                    ? 'bg-[#2FBCAB]/10 border border-[#2FBCAB]/40 text-[#2FBCAB]'
                    : 'bg-white/[0.05] border border-white/10 text-white/70'
                }`}
              >
                <span className={selectedTier ? 'text-[#2FBCAB]' : ''}>{mobileSummaryLabel}</span>
                <ChevronDown open={isPricingOpen} />
              </button>

              {/* Mobile expanded tiers */}
              {isPricingOpen && (
                <div className="md:hidden mt-1.5 flex flex-col gap-1">
                  {product.prices.map((tier) => {
                    const isSelected = selectedTier?.dose === tier.dose
                    return (
                      <button
                        key={tier.dose}
                        onClick={() => toggleTier(tier)}
                        className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all duration-150 ${
                          isSelected
                            ? 'bg-[#2FBCAB]/15 border border-[#2FBCAB]/60 text-white'
                            : tier.inStock
                              ? 'bg-white/[0.04] border border-white/8 text-white/60'
                              : 'bg-white/[0.02] border border-white/5 text-white/35'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 tabular-nums">
                          <StockDot tier={tier} />
                          <span className="flex flex-col items-start leading-tight">
                            {tier.dose}
                            {tier.concentration && (
                              <span className="text-white/35 text-[10px] whitespace-nowrap">{tier.concentration.short}</span>
                            )}
                          </span>
                        </span>
                        <span className={`font-bold tabular-nums whitespace-nowrap ${isSelected ? 'text-[#2FBCAB]' : ''}`}>
                          {fmtFull(tier.price)}
                        </span>
                      </button>
                    )
                  })}
                </div>
              )}

              {/* ── DESKTOP: always-visible tile grid ── */}
              <div className="hidden md:block">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white/40 text-[11px] font-medium">
                    Price per {format.toLowerCase()}
                  </span>
                  <span className="text-[#2FBCAB] text-xs font-bold">
                    from {fmtShort(lowestPrice)}
                  </span>
                </div>
                <div className={`grid gap-1.5 ${useTwoCols ? 'grid-cols-2' : 'grid-cols-1'}`}>
                  {product.prices.map((tier) => {
                    const isSelected = selectedTier?.dose === tier.dose
                    return (
                      <button
                        key={tier.dose}
                        onClick={() => toggleTier(tier)}
                        className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all duration-150 ${
                          isSelected
                            ? 'bg-[#2FBCAB]/15 border border-[#2FBCAB]/60 text-white'
                            : tier.inStock
                              ? 'bg-white/[0.04] border border-white/8 text-white/60 hover:border-white/20 hover:text-white/80 hover:bg-white/[0.07]'
                              : 'bg-white/[0.02] border border-white/5 text-white/35 hover:border-white/15 hover:text-white/60'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 tabular-nums">
                          <StockDot tier={tier} />
                          <span className="flex flex-col items-start leading-tight">
                            {tier.dose}
                            {tier.concentration && (
                              <span className="text-white/35 text-[10px] whitespace-nowrap">{tier.concentration.short}</span>
                            )}
                          </span>
                        </span>
                        <span className={`font-bold tabular-nums whitespace-nowrap ${isSelected ? 'text-[#2FBCAB]' : ''}`}>
                          {fmtFull(tier.price)}
                        </span>
                      </button>
                    )
                  })}
                </div>
                <p className="mt-1.5 text-white/25 text-[10px]">
                  {selectedTier
                    ? `✓ ${selectedTier.dose} selected${selectedTier.inStock ? '' : ' · available on request'}`
                    : needTier
                      ? 'Pick a size to add it to your order'
                      : inStock
                      ? 'Green dot = in stock · others on request'
                      : 'Tap a concentration to select'}
                </p>
              </div>
            </>
          )}
        </div>
      )}

      {needTier && !selectedTier && (
        <p className="md:hidden -mt-1 mb-2 text-[11px] text-[#2FBCAB]">Pick a size to add it to your order</p>
      )}

      {/* Add to the order slip, or ask about this one product on its own */}
      <div className="flex gap-2 mt-auto">
        {hasPrices ? (
          <AddToOrder
            product={product}
            tier={activeTier}
            format={format}
            href={href}
            imageName={shot?.names[0] ?? null}
            onNeedTier={askForTier}
            compact
            className={`flex-1 min-w-0 flex items-center justify-center border text-xs md:text-sm font-semibold py-2.5 px-2 rounded-xl transition-all duration-200 cursor-pointer ${
              activeTier
                ? 'bg-[#2FBCAB] border-[#2FBCAB] text-[#141C3A] hover:bg-[#25A192] hover:border-[#25A192]'
                : 'bg-[#2FBCAB]/10 hover:bg-[#2FBCAB]/20 border-[#2FBCAB]/30 text-[#2FBCAB]'
            }`}
          />
        ) : null}
        <a
          href={enquiryLink(product, activeTier, format)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ask about ${product.name} on WhatsApp`}
          title="Ask about this on WhatsApp"
          className={`flex items-center justify-center gap-1.5 border border-white/12 text-white/60 hover:text-white hover:border-[#25D366]/60 hover:bg-[#25D366]/10 rounded-xl transition-colors text-xs md:text-sm font-semibold ${
            hasPrices ? 'w-11 shrink-0' : 'flex-1 py-2.5'
          }`}
        >
          {WA_ICON}
          {!hasPrices && <span>Enquire on WhatsApp</span>}
        </a>
      </div>
    </div>
  )
}

// The catalogue re-renders on every scroll-direction change (the filter bar
// hides and shows); memoising keeps that from touching 90 cards at a time.
export default memo(ProductCard)
