/**
 * Brand contact details, used by the Contact page and the footer.
 * Fill in `email` and `whatsapp` with the real ones: anything left `null` is hidden.
 */
export const SITE = {
  name: 'TIGMI',
  /** Public address of the site (set NEXT_PUBLIC_SITE_URL in production, e.g. https://tigmi.ma). */
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),
  instagram: { handle: '@TIGMI_space', url: 'https://instagram.com/TIGMI_space' },
  /** e.g. 'contact@tigmispace.ma' */
  email: null as string | null,
  /** International format without spaces or '+', e.g. '212600000000' (used for wa.me links). */
  whatsapp: null as string | null,
  workshop: 'Rabat, Maroc',
}
