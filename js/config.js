
window.MCS_CONFIG = {
  COMPANY: {
    name: 'ALY & CONDE Services',
    email: 'alymagass96@gmail.com',
    phone: '(438) 341-4489',
    address: 'Saguenay, Quebec',             
    hours: 'Lundi au vendredi, 9 h à 17 h',
  },

  /* ----- Supabase (laisser vide = mode démonstration) ----- */
  SUPABASE_URL: 'sb_publishable_iiuAagAlN0w1uo2JYUZEOQ_VQr8CThD',
  SUPABASE_ANON_KEY: 'sb_publishable_iiuAagAlN0w1uo2JYUZEOQ_VQr8CThD',
  STORAGE_BUCKET: '',

  /* ----- Prix, livraison et taxes (doivent correspondre à sql/schema.sql) ----- */
  CURRENCY: 'CAD',
  TPS_RATE: 0.05,          // taxe fédérale (5 %)
  TVQ_RATE: 0.09975,       // taxe de vente du Québec (9,975 %)
  FREE_SHIPPING_MIN: 100,  // livraison offerte dès ce montant (après rabais)
  SHIPPING_FLAT: 9.99,     // frais de livraison sous ce montant
  MAX_QTY: 20,             // quantité maximale par article
};
