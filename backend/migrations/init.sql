-- Drop old tables if they exist
DROP TABLE IF EXISTS invoices, payments, bids, customer_applications,
organizations, users, energy_reports CASCADE;

-- 1️⃣ organizations
CREATE TABLE organizations (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    ceb_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW()
);

-- 2️⃣ users
CREATE TYPE user_role AS ENUM ('customer','installer','officer','admin');
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role user_role NOT NULL,
    verified BOOLEAN DEFAULT FALSE,
    organization_id INT REFERENCES organizations(id) ON DELETE SET NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- 3️⃣ customer_applications
CREATE TYPE app_status AS ENUM ('pending','review','site_visit','approved','rejected');
CREATE TABLE customer_applications (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    status app_status DEFAULT 'pending',
    nic_file VARCHAR(255),
    bank_doc VARCHAR(255),
    bill_file VARCHAR(255),
    notes TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

-- 4️⃣ bids
CREATE TYPE bid_status AS ENUM ('pending','accepted','rejected','expired');
CREATE TABLE bids (
    id SERIAL PRIMARY KEY,
    application_id INT REFERENCES customer_applications(id) ON DELETE CASCADE,
    installer_id INT REFERENCES users(id) ON DELETE CASCADE,
    price DECIMAL(12,2),
    message TEXT,
    status bid_status DEFAULT 'pending',
    expires_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);

-- 5️⃣ payments
CREATE TYPE pay_type AS ENUM ('ceb_fee','installer_advance','final_payment');
CREATE TYPE pay_status AS ENUM ('pending','paid');
CREATE TABLE payments (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    type pay_type NOT NULL,
    amount DECIMAL(12,2),
    status pay_status DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT NOW()
);

-- 6️⃣ invoices
CREATE TABLE invoices (
    id SERIAL PRIMARY KEY,
    payment_id INT UNIQUE REFERENCES payments(id) ON DELETE CASCADE,
    amount DECIMAL(12,2),
    pdf_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW()
);

-- 7️⃣ energy_reports
CREATE TABLE energy_reports (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    kwh_generated DECIMAL(10,2),
    co2_prevented DECIMAL(10,2),
    month VARCHAR(20),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_user_role ON users(role);
CREATE INDEX idx_app_status ON customer_applications(status);
CREATE INDEX idx_bid_status ON bids(status);
CREATE INDEX idx_payment_type ON payments(type);
