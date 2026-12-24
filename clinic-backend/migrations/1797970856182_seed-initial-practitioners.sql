-- Up Migration

WITH inserted_staff AS (
  INSERT INTO staff (name, email, phone, role)
  VALUES
    ('Dr. Sarah Jenkins', 'sarah.jenkins@clinic.com', '555-0101', 'Physiotherapist'),
    ('Marcus Vance', 'marcus.vance@clinic.com', '555-0102', 'Physiotherapist')
  RETURNING id
)
INSERT INTO practitioners (staff_id, is_active)
SELECT id, true
FROM inserted_staff;

-- Down Migration

DELETE FROM staff
WHERE email IN ('sarah.jenkins@clinic.com', 'marcus.vance@clinic.com');
