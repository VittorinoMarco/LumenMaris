-- Note olfattive dalla profumiera (Thalasi e Saracenum)

update public.products
set
  description = 'Saracenum è un profumo maschile, legnoso-marino, affinato nelle profondità del Tirreno. Bergamotto, limone e acqua di mare si aprono su vetiver, gelsomino e legni, e si chiudono su oud, cuoio e tabacco.',
  top_notes = array['Bergamotto', 'Limone', 'Acqua di mare'],
  heart_notes = array['Vetiver', 'Gelsomino', 'Sandalo', 'Cedro'],
  base_notes = array['Oud', 'Cuoio', 'Tabacco', 'Sandalo'],
  updated_at = now()
where slug = 'saracenum';

update public.products
set
  description = 'Thalasi è un profumo femminile, fresco-marino, che evoca l''onda e il sole. Bergamotto, pepe rosa e acqua di mare si aprono su rosa e iris, e si chiudono su ambra, muschio, cuoio e vaniglia.',
  top_notes = array['Bergamotto', 'Pepe rosa', 'Acqua di mare'],
  heart_notes = array['Rosa', 'Iris', 'Ambra', 'Oud'],
  base_notes = array['Ambra', 'Muschio', 'Cuoio', 'Vaniglia'],
  updated_at = now()
where slug = 'thalasi';
