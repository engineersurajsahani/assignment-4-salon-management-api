// Inserts a few salons and services so the endpoints have data to return.
// Usage: npm run seed
require('dotenv').config();

const { supabase } = require('./config/supabase');

const SALONS = [
  { name: 'Glow Beauty Lounge', city: 'Pune',      address: '12 FC Road, Shivajinagar',      rating: 4.8 },
  { name: 'Urban Cuts',         city: 'Pune',      address: '45 Baner Road, Baner',          rating: 4.5 },
  { name: 'Style Studio',       city: 'Mumbai',    address: '7 Linking Road, Bandra West',   rating: 4.9 },
  { name: 'The Barber House',   city: 'Mumbai',    address: '221 Hill Road, Bandra',         rating: 4.2 },
  { name: 'Serenity Spa',       city: 'Bangalore', address: '9 Indiranagar 100ft Road',      rating: 4.7 },
  { name: 'Trim & Tone',        city: 'Bangalore', address: '33 Koramangala 5th Block',      rating: 3.9 }
];

const SERVICES_BY_SALON = {
  'Glow Beauty Lounge': [
    { service_name: 'Haircut & Styling', price: 700,  duration: '45 min', is_available: true },
    { service_name: 'Facial Cleanup',    price: 1200, duration: '60 min', is_available: true },
    { service_name: 'Hair Colouring',    price: 2500, duration: '90 min', is_available: false }
  ],
  'Urban Cuts': [
    { service_name: 'Beard Trim',   price: 250, duration: '20 min', is_available: true },
    { service_name: 'Mens Haircut', price: 400, duration: '40 min', is_available: true }
  ],
  'Style Studio': [
    { service_name: 'Bridal Makeup', price: 8000, duration: '180 min', is_available: true },
    { service_name: 'Keratin Treatment', price: 4500, duration: '120 min', is_available: false }
  ],
  'The Barber House': [
    { service_name: 'Hot Towel Shave', price: 350, duration: '30 min', is_available: true }
  ],
  'Serenity Spa': [
    { service_name: 'Full Body Massage', price: 2200, duration: '75 min', is_available: true },
    { service_name: 'Aroma Therapy',     price: 1800, duration: '60 min', is_available: true }
  ],
  'Trim & Tone': [
    { service_name: 'Manicure', price: 600, duration: '40 min', is_available: true },
    { service_name: 'Pedicure', price: 800, duration: '50 min', is_available: false }
  ]
};

const seed = async () => {
  console.log('[SEED] Clearing existing salons and services...');
  // Services cascade with their salon, so one delete is enough.
  const { error: clearError } = await supabase
    .from('salons')
    .delete()
    .neq('id', '00000000-0000-0000-0000-000000000000');
  if (clearError) throw new Error(clearError.message);

  const { data: salons, error: salonError } = await supabase
    .from('salons')
    .insert(SALONS)
    .select('id, name');
  if (salonError) throw new Error(salonError.message);
  console.log(`[SEED] Inserted ${salons.length} salons`);

  const services = salons.flatMap((salon) =>
    (SERVICES_BY_SALON[salon.name] || []).map((service) => ({ ...service, salon_id: salon.id }))
  );

  const { data: inserted, error: serviceError } = await supabase
    .from('services')
    .insert(services)
    .select('id');
  if (serviceError) throw new Error(serviceError.message);
  console.log(`[SEED] Inserted ${inserted.length} services`);
  console.log('[SEED] Done.');
};

seed().catch((err) => {
  console.error('[SEED] Failed:', err.message);
  process.exit(1);
});
