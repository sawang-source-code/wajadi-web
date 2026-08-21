import type { Config } from 'tailwindcss'

export default <Config>{
  theme: {
    extend: {
      colors: {
        // Dialog design system (Refero) — neutral showroom, one warm accent
        dialog: {
          'tangerine': '#f69251', // ONLY on primary CTA buttons
          'peach-whisper': '#fad7c1', // decorative gradient accents
          'dusty-rose': '#c97b84', // hover/highlight states
          'carbon': '#000000', // headings, primary text
          'midnight': '#181825', // body text, borders
          'slate': '#242433', // dark surfaces
          'graphite': '#484758', // secondary text
          'stone': '#636363', // supporting text, nav labels
          'ash': '#8b8b8b', // tertiary text, icon strokes
          'pebble': '#949494', // placeholders, disabled
          'fog': '#f7f7f7', // page background
          'snow': '#ffffff', // card surfaces
        },
      },
      fontFamily: {
        // PP Radio Grotesk Light fallback → DM Sans Light (Google), light weight
        display: ['"DM Sans"', '"Satoshi"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '24px',      // cards
        cardInner: '12px', // inner UI chips
        pill: '28px',      // buttons ONLY
        badge: '100px',    // badges/pills
        overlay: '32px',   // overlays
        input: '0px',      // inputs (sharp contrast vs pill buttons)
      },
      boxShadow: {
        subtle: 'rgba(24, 24, 37, 0.12) 0px 2px 3px -2px',
        'subtle-2': 'rgba(0, 0, 0, 0.04) 0px 1px 2px 0px, rgba(0, 0, 0, 0.02) 0px 2px 4px 0px, rgba(0, 0, 0, 0.02) 0px 4px 8px 0px',
        'fade-up': 'rgba(247, 247, 247, 0.5) 0px -40px 40px 0px',
      },
      letterSpacing: {
        tightneg: '-0.01em',
        tightneg2: '-0.02em',
      },
      maxWidth: {
        page: '1200px',
      },
      fontSize: {
        display: ['70px', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'heading-lg': ['50px', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        heading: ['32px', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
        'heading-sm': ['24px', { lineHeight: '1.33', letterSpacing: '-0.01em' }],
      },
    },
  },
}
