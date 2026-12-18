import { z } from '@/lib/zod'

export const CONTACT_SUBJECTS = [
  'Question sur une pièce',
  'Commande sur mesure',
  'Suivi de commande',
  'Professionnels et décorateurs',
  'Autre',
] as const

/** Shared by the contact form (client) and /api/contact (server). */
export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Indiquez votre nom.').max(80, 'Nom trop long.'),
  email: z.string().trim().max(120, 'Adresse trop longue.').pipe(z.email('Adresse e-mail invalide.')),
  subject: z.enum(CONTACT_SUBJECTS, 'Choisissez un sujet.'),
  message: z
    .string()
    .trim()
    .min(10, 'Votre message est un peu court (10 caractères minimum).')
    .max(2000, 'Message trop long (2 000 caractères maximum).'),
})

export type ContactMessage = z.infer<typeof contactSchema>
