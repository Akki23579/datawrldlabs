-- Clean up any duplicate or old promo codes
DELETE FROM user_promo_codes WHERE promo_code_id IN (
  SELECT id FROM promo_codes WHERE code IN ('DATAWRLD2024', 'DATAWRLD2026')
);

DELETE FROM promo_codes WHERE code IN ('DATAWRLD2024', 'DATAWRLD2026');

-- Insert the correct promo code
INSERT INTO promo_codes (code, description, is_active, max_uses, current_uses) 
VALUES ('DATAWRLD2026', 'Premium access promo code for 2026', true, NULL, 0);