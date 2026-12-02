-- AlphaMandi PostgreSQL Schema (Aiven Compatible)
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(160) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('farmer', 'trader')),
    district VARCHAR(80) NOT NULL DEFAULT 'Nadia',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS crops (
    id VARCHAR(32) PRIMARY KEY,
    icon VARCHAR(16) NOT NULL,
    name_en VARCHAR(80) NOT NULL,
    name_bn VARCHAR(80) NOT NULL,
    name_hi VARCHAR(80) NOT NULL,
    benchmark_label VARCHAR(60) NOT NULL,
    benchmark_price INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS mandi_prices (
    id VARCHAR(32) PRIMARY KEY,
    crop_id VARCHAR(32) REFERENCES crops(id) ON DELETE CASCADE,
    mandi_name VARCHAR(120) NOT NULL,
    district VARCHAR(80) NOT NULL,
    variety VARCHAR(60) NOT NULL,
    min_price INTEGER NOT NULL,
    modal_price INTEGER NOT NULL,
    max_price INTEGER NOT NULL,
    change_pct NUMERIC(5,2) NOT NULL DEFAULT 0.0,
    distance_km INTEGER NOT NULL DEFAULT 25,
    updated_date DATE NOT NULL DEFAULT CURRENT_DATE
);

CREATE TABLE IF NOT EXISTS price_alerts (
    id SERIAL PRIMARY KEY,
    user_email VARCHAR(160) NOT NULL,
    crop_id VARCHAR(32) REFERENCES crops(id) ON DELETE CASCADE,
    mandi_id VARCHAR(32) REFERENCES mandi_prices(id) ON DELETE CASCADE,
    target_price INTEGER NOT NULL,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
