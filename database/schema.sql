-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Users Table
create table users (
  id uuid default uuid_generate_v4() primary key,
  email text unique not null,
  password_hash text not null,
  role text check (role in ('user', 'admin')) default 'user',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Vehicles Table
create table vehicles (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  type text not null, -- e.g., SUV, Sedan, Truck
  image_url text,
  price_per_day numeric not null,
  fuel_type text,
  transmission text,
  seats integer,
  status text check (status in ('available', 'maintenance', 'booked')) default 'available',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Drivers Table
create table drivers (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  license_number text unique not null,
  status text check (status in ('available', 'busy', 'off_duty')) default 'available',
  rating numeric default 5.0,
  image_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Bookings Table
create table bookings (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references users(id) on delete cascade not null,
  vehicle_id uuid references vehicles(id) on delete set null not null,
  driver_id uuid references drivers(id) on delete set null, -- Optional driver
  start_date timestamp with time zone not null,
  end_date timestamp with time zone not null,
  total_price numeric not null,
  status text check (status in ('pending', 'confirmed', 'completed', 'cancelled')) default 'pending',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Maintenance Logs Table
create table maintenance_logs (
  id uuid default uuid_generate_v4() primary key,
  vehicle_id uuid references vehicles(id) on delete cascade not null,
  description text not null,
  cost numeric not null,
  date timestamp with time zone default timezone('utc'::text, now()) not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
