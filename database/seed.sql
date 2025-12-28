-- Seed Vehicles
insert into vehicles (name, type, image_url, price_per_day, fuel_type, transmission, seats, status) values
('Toyota Camry', 'Sedan', 'https://images.unsplash.com/photo-1621007947382-bb3c3968e3bb?auto=format&fit=crop&q=80&w=1000', 50, 'Petrol', 'Automatic', 5, 'available'),
('Honda CR-V', 'SUV', 'https://images.unsplash.com/photo-1568844293986-8d0400bd4745?auto=format&fit=crop&q=80&w=1000', 70, 'Hybrid', 'Automatic', 5, 'available'),
('Ford Mustang', 'Sports', 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1000', 120, 'Petrol', 'Manual', 4, 'available'),
('Tesla Model 3', 'Electric', 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=1000', 100, 'Electric', 'Automatic', 5, 'available'),
('Chevrolet Tahoe', 'SUV', 'https://images.unsplash.com/photo-1533473359331-0135ef1bcfb0?auto=format&fit=crop&q=80&w=1000', 90, 'Petrol', 'Automatic', 7, 'available');

-- Seed Drivers
insert into drivers (name, license_number, status, rating, image_url) values
('John Doe', 'DL123456789', 'available', 4.8, 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&q=80&w=1000'),
('Jane Smith', 'DL987654321', 'available', 4.9, 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=1000'),
('Mike Johnson', 'DL456789123', 'busy', 4.7, 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=1000');
