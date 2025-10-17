UPDATE promo_codes 
SET code = 'DATAWRLD2026', 
    updated_at = NOW() 
WHERE code = 'DATAWRLD2024';

INSERT INTO promo_codes (code, description, is_active, max_uses) 
VALUES ('DATAWRLD2026', 'Premium access promo code for 2026', true, NULL)
ON CONFLICT (code) DO NOTHING;