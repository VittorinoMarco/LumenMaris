-- Saracenum e Thalasi: 89,00 € → 129,00 €

update public.products
set price_cents = 12900,
    stripe_price_id = case slug
      when 'saracenum' then 'price_1UgrSIFu6UKSSTeQ7aPqyKtW'
      when 'thalasi' then 'price_1UgrSJFu6UKSSTeQZ3IoFodU'
    end,
    updated_at = now()
where slug in ('saracenum', 'thalasi');
