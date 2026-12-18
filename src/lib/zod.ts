import { z } from 'zod'

// "jitless": Zod never probes `new Function()`, which the Content Security Policy forbids
// (the probe is harmless but shows up as a CSP violation in the browser).
z.config({ jitless: true })

export { z }
