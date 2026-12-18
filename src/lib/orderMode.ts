/**
 * Is the shop taking reservations (pieces not in stock yet) or regular orders?
 * Set RESERVATION_MODE to false once the pieces are available: every label switches back.
 */
export const RESERVATION_MODE: boolean = true

const reservation = {
  noun: 'réservation',
  cta: 'Réserver',
  productCta: 'Réserver cette pièce',
  modalTitle: 'Réserver mes pièces',
  modalNote: 'Gratuit et sans engagement · aucun paiement maintenant',
  submit: 'Envoyer ma réservation',
  sentTitle: 'Réservation enregistrée',
  numberLabel: 'Votre numéro de réservation',
  sentText: 'Nous vous prévenons dès que votre pièce est disponible. Vous confirmez à ce moment-là, sans obligation.',
  summaryNote: 'Prix indicatif, hors livraison. Vos coordonnées servent uniquement à vous prévenir et à traiter votre réservation.',
  cartNote: 'Réservation gratuite : nous vous prévenons dès que la pièce est disponible.',
  productNote: 'Réservation gratuite : vous êtes prévenu dès que la pièce est prête',
  emailIntro: 'Merci ! Votre réservation est bien enregistrée. Nous vous prévenons dès que votre pièce est disponible.',
  emailFooter: 'Réservation gratuite et sans engagement. Prix indicatif, hors livraison.',
  badge: 'Sur réservation',
}

const order: typeof reservation = {
  noun: 'commande',
  cta: 'Commander',
  productCta: 'Commander maintenant',
  modalTitle: 'Finaliser la commande',
  modalNote: 'Sans paiement en ligne · confirmation sous 24 h',
  submit: 'Envoyer ma commande',
  sentTitle: 'Commande envoyée',
  numberLabel: 'Votre numéro de commande',
  sentText: 'Nous vous contactons sous 24 h sur WhatsApp pour confirmer la commande et la livraison.',
  summaryNote: 'Livraison et paiement (à la livraison ou par virement) confirmés avec vous avant toute expédition.',
  cartNote: 'Livraison confirmée avec vous après la commande.',
  productNote: 'Aucun paiement en ligne : l’atelier vous recontacte pour confirmer',
  emailIntro: 'Merci ! Nous avons bien reçu votre commande et vous contactons sous 24 h pour la confirmer.',
  emailFooter: "Paiement à la livraison ou par virement, confirmé avec vous par l'équipe TIGMI.",
  badge: '',
}

export const ORDER_COPY = RESERVATION_MODE ? reservation : order
