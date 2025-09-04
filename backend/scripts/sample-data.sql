-- Sample data for testing the Customer Management System

-- Insert sample customers
INSERT INTO customers (id, first_name, last_name, phone_number, email) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'John', 'Doe', '+1234567890', 'john.doe@email.com'),
('550e8400-e29b-41d4-a716-446655440002', 'Jane', 'Smith', '+1234567891', 'jane.smith@email.com'),
('550e8400-e29b-41d4-a716-446655440003', 'Bob', 'Johnson', '+1234567892', 'bob.johnson@email.com'),
('550e8400-e29b-41d4-a716-446655440004', 'Alice', 'Williams', '+1234567893', 'alice.williams@email.com'),
('550e8400-e29b-41d4-a716-446655440005', 'Charlie', 'Brown', '+1234567894', 'charlie.brown@email.com');

-- Insert sample addresses (some customers have multiple addresses)
INSERT INTO addresses (customer_id, address_line1, address_line2, city, state, pin_code, address_type, is_primary) VALUES
-- John Doe - Multiple addresses
('550e8400-e29b-41d4-a716-446655440001', '123 Main St', 'Apt 4B', 'New York', 'NY', '10001', 'home', true),
('550e8400-e29b-41d4-a716-446655440001', '456 Business Ave', 'Suite 200', 'New York', 'NY', '10002', 'work', false),
('550e8400-e29b-41d4-a716-446655440001', '789 Shipping Rd', '', 'Brooklyn', 'NY', '11201', 'shipping', false),

-- Jane Smith - Multiple addresses
('550e8400-e29b-41d4-a716-446655440002', '321 Oak Street', '', 'Los Angeles', 'CA', '90210', 'home', true),
('550e8400-e29b-41d4-a716-446655440002', '654 Corporate Blvd', 'Floor 15', 'Los Angeles', 'CA', '90211', 'work', false),

-- Bob Johnson - Single address
('550e8400-e29b-41d4-a716-446655440003', '987 Pine Ave', '', 'Chicago', 'IL', '60601', 'home', true),

-- Alice Williams - Multiple addresses
('550e8400-e29b-41d4-a716-446655440004', '147 Elm St', 'Unit 3A', 'Miami', 'FL', '33101', 'home', true),
('550e8400-e29b-41d4-a716-446655440004', '258 Commerce Dr', '', 'Miami', 'FL', '33102', 'work', false),
('550e8400-e29b-41d4-a716-446655440004', '369 Delivery Lane', '', 'Fort Lauderdale', 'FL', '33301', 'shipping', false),

-- Charlie Brown - Single address
('550e8400-e29b-41d4-a716-446655440005', '741 Maple Drive', '', 'Seattle', 'WA', '98101', 'home', true);
