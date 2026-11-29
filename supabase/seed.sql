-- Seed prodotti Lumen Maris (solo Saracenum e Thalasi)

insert into public.products (
  slug, name, tagline, description, price_cents, size, image_url,
  gender, family, badge, top_notes, heart_notes, base_notes, sort_order
) values
(
  'saracenum',
  'Saracenum Uomo',
  'Nato tra le rocce e il mare, affinato negli abissi calabresi',
  'Saracenum è un profumo maschile, legnoso-marino, affinato nelle profondità del Tirreno. Bergamotto, limone e acqua di mare si aprono su vetiver, gelsomino e legni, e si chiudono su oud, cuoio e tabacco.',
  12900,
  '100ml',
  '/images/Saracenum-conMuretto.png',
  'uomo',
  'legnoso-marino',
  'Primo al Mondo',
  array['Bergamotto', 'Limone', 'Acqua di mare'],
  array['Vetiver', 'Gelsomino', 'Sandalo', 'Cedro'],
  array['Oud', 'Cuoio', 'Tabacco', 'Sandalo'],
  1
),
(
  'thalasi',
  'Thalasi Donna',
  'L''onda che profuma, il sole che scalda',
  'Thalasi è un profumo femminile, fresco-marino, che evoca l''onda e il sole. Bergamotto, pepe rosa e acqua di mare si aprono su rosa e iris, e si chiudono su ambra, muschio, cuoio e vaniglia.',
  12900,
  '100ml',
  '/images/Thalasi-conMuretto.png',
  'donna',
  'fresco-marino',
  'Primo al Mondo',
  array['Bergamotto', 'Pepe rosa', 'Acqua di mare'],
  array['Rosa', 'Iris', 'Ambra', 'Oud'],
  array['Ambra', 'Muschio', 'Cuoio', 'Vaniglia'],
  2
)
on conflict (slug) do update set
  name = excluded.name,
  tagline = excluded.tagline,
  description = excluded.description,
  price_cents = excluded.price_cents,
  size = excluded.size,
  image_url = excluded.image_url,
  gender = excluded.gender,
  family = excluded.family,
  badge = excluded.badge,
  top_notes = excluded.top_notes,
  heart_notes = excluded.heart_notes,
  base_notes = excluded.base_notes,
  sort_order = excluded.sort_order,
  updated_at = now();
