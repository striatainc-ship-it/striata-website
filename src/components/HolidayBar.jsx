import { whatsappLink } from '../data/products'

/**
 * Festive-season trading notice (December 2026 – January 2027).
 *
 * The site is prerendered, so this component never looks at the date itself:
 * it always renders the same markup, and an inline script in index.html sets
 * `data-holiday` on <html> before first paint:
 *   "pre"    – until the end of 16 Dec 2026 (order cut-off day)
 *   "closed" – 17 Dec 2026 until the end of 10 Jan 2027
 *   (unset)  – from 11 Jan 2027, when we're back; everything below is hidden
 * The CSS in index.css (search "Holiday notice") shows the right wording per
 * phase. To change the dates, edit the two timestamps in index.html and the
 * wording here. Once January 2027 has passed this file, the <HolidayBar /> in
 * App.jsx, the script in index.html and the CSS block can all be deleted.
 *
 * Dismissing hides the bar for the rest of the current phase only (stored in
 * localStorage), so someone who closed the "last orders" bar still sees the
 * "we're closed" one.
 */
export default function HolidayBar() {
  const dismiss = () => {
    const root = document.documentElement
    root.setAttribute('data-holiday-bar', 'hidden')
    try {
      localStorage.setItem('striata-holiday-dismissed', root.getAttribute('data-holiday') || '')
    } catch { /* storage blocked: the bar just comes back next visit */ }
  }

  return (
    <div className="holiday-bar" role="region" aria-label="Holiday trading notice">
      <div className="max-w-7xl mx-auto h-full px-4 lg:px-8 flex items-center justify-center gap-3 relative">
        <p className="text-[12.5px] sm:text-[13px] leading-tight text-[#F6F8FB]/85 text-center pr-8 sm:pr-0">
          <span className="holiday-pre">
            <span className="text-[#2FBCAB] font-semibold">Festive break</span>
            <span className="hidden sm:inline">: final order cut-off is </span>
            <span className="sm:hidden"> · last orders </span>
            <strong className="text-white font-semibold">16 Dec</strong>
            <span className="hidden sm:inline">. We&rsquo;re closed until 11 January, so stock up before then.</span>
            <span className="sm:hidden"> · back 11 Jan</span>
          </span>
          <span className="holiday-closed">
            <span className="text-[#2FBCAB] font-semibold">Closed for the festive season</span>
            <span className="hidden sm:inline">. Orders placed now are processed when we&rsquo;re back on </span>
            <span className="sm:hidden"> · back </span>
            <strong className="text-white font-semibold">11 January</strong>
            <span className="hidden sm:inline">. Safe holidays, see you in 2027.</span>
          </span>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline ml-3 text-[#2FBCAB] font-semibold underline underline-offset-4 decoration-[#2FBCAB]/40 hover:decoration-[#2FBCAB]"
          >
            <span className="holiday-pre">Order on WhatsApp</span>
            <span className="holiday-closed">Message us</span>
          </a>
        </p>
        <button
          type="button"
          onClick={dismiss}
          className="absolute right-2 lg:right-4 top-1/2 -translate-y-1/2 w-8 h-8 grid place-items-center rounded-full text-[#F6F8FB]/55 hover:text-white hover:bg-white/10 cursor-pointer"
          aria-label="Dismiss holiday notice"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>
  )
}

/**
 * One-line note for the order slip. Shows in either phase (even after the bar
 * is dismissed), hidden from 11 Jan 2027.
 */
export function HolidaySlipNote() {
  return (
    <p className="holiday-note text-xs leading-relaxed rounded-lg bg-[#2FBCAB]/12 text-[#127A6E] px-3 py-2 mb-3">
      <span className="holiday-pre">
        <strong>Festive break:</strong> final order cut-off is 16 December. Orders placed after that are processed when we&rsquo;re back on 11 January.
      </span>
      <span className="holiday-closed">
        <strong>We&rsquo;re closed until 11 January.</strong> You can still send your order now and we&rsquo;ll process it when we&rsquo;re back.
      </span>
    </p>
  )
}
