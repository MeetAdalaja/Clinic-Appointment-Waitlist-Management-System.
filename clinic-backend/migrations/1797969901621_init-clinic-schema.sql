-- Up Migration

CREATE EXTENSION IF NOT EXISTS btree_gist;

CREATE TYPE staff_role AS ENUM (
  'Administrator',
  'Receptionist',
  'Physiotherapist'
);

CREATE TYPE service_type AS ENUM (
  'Consultation',
  'Treatment'
);

CREATE TYPE appointment_status AS ENUM (
  'Confirmed',
  'Cancelled'
);

CREATE TABLE staff (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name varchar(100) NOT NULL,
  email varchar(255) NOT NULL UNIQUE,
  phone varchar(20),
  role staff_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE practitioners (
  staff_id uuid PRIMARY KEY REFERENCES staff(id) ON DELETE CASCADE,
  is_active boolean NOT NULL DEFAULT true
);

CREATE TABLE customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name varchar(100) NOT NULL,
  email varchar(255) NOT NULL UNIQUE,
  phone varchar(20) NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid NOT NULL REFERENCES customers(id),
  practitioner_id uuid NOT NULL REFERENCES practitioners(staff_id),
  service service_type NOT NULL,
  start_at timestamptz NOT NULL,
  end_at timestamptz NOT NULL,
  status appointment_status NOT NULL DEFAULT 'Confirmed',
  created_by uuid NOT NULL REFERENCES staff(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),

  CONSTRAINT valid_appointment_range CHECK (end_at > start_at),

  CONSTRAINT no_overlapping_confirmed_appointments
    EXCLUDE USING gist (
      practitioner_id WITH =,
      tstzrange(start_at, end_at, '[)') WITH &&
    )
    WHERE (status = 'Confirmed')
);

CREATE INDEX idx_appointments_practitioner_start ON appointments (practitioner_id, start_at);
CREATE INDEX idx_appointments_customer_start ON appointments (customer_id, start_at);

-- Down Migration

DROP TABLE IF EXISTS appointments;
DROP TABLE IF EXISTS customers;
DROP TABLE IF EXISTS practitioners;
DROP TABLE IF EXISTS staff;

DROP TYPE IF EXISTS appointment_status;
DROP TYPE IF EXISTS service_type;
DROP TYPE IF EXISTS staff_role;
