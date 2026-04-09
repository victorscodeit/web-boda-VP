/**
 * RSVP con Web3Forms (gratis): https://web3forms.com
 * 1. Crea una cuenta y un formulario.
 * 2. Copia la "Access Key" y pégala abajo, o usa VITE_WEB3FORMS_ACCESS_KEY en .env.local / Vercel.
 */
export const WEB3FORMS_ACCESS_KEY_FALLBACK = '7ab075eb-7a53-4f96-a954-5204e6d63acf'

const fromEnv = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim() ?? ''

export const WEB3FORMS_ACCESS_KEY = fromEnv || WEB3FORMS_ACCESS_KEY_FALLBACK.trim()

export const WEB3FORMS_SUBMIT_URL = 'https://api.web3forms.com/submit'
