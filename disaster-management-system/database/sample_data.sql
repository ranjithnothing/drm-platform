-- Sample Data for Disaster Management System

-- Insert Disaster Types
INSERT INTO disaster_types (name, description, preparedness_tips) VALUES
('Flood', 'Heavy rainfall causing water overflow', 'Move to higher ground, keep emergency kit ready, avoid flooded areas'),
('Earthquake', 'Sudden ground movement', 'Drop, Cover, Hold On. Stay away from windows. Have emergency supplies ready.'),
('Cyclone', 'Severe cyclonic storm', 'Secure outdoor items, reinforce windows and doors, keep food and water stock'),
('Landslide', 'Slope failure and soil movement', 'Avoid steep slopes, clear drainage channels, monitor ground for cracks'),
('Tsunami', 'Large ocean waves caused by earthquakes', 'Move to higher ground immediately, avoid beaches, listen to official warnings'),
('Wildfire', 'Uncontrolled vegetation fire', 'Clear vegetation around property, create firebreaks, evacuate when ordered');

-- Insert Disaster Zones
INSERT INTO disaster_zones (name, disaster_type_id, latitude, longitude, risk_level, description) VALUES
('Coastal Region A', 1, 12.9716, 77.5946, 'high', 'Flood-prone area near river'),
('Mountain Zone B', 4, 13.0827, 77.5918, 'high', 'Susceptible to landslides'),
('City Center C', 2, 13.0827, 77.5918, 'medium', 'Urban earthquake risk zone'),
('Coastal Region D', 5, 8.7139, 77.7597, 'critical', 'Tsunami prone coastal area');

-- Insert Emergency Contacts
INSERT INTO emergency_contacts (name, type, phone, email, address, city) VALUES
('City General Hospital', 'hospital', '1234567890', 'hospital@example.com', '123 Medical Street', 'Bangalore'),
('Police Control Room', 'police', '100', 'police@example.com', '456 Law Street', 'Bangalore'),
('Fire Department', 'fire', '101', 'fire@example.com', '789 Safety Street', 'Bangalore'),
('Ambulance Service', 'ambulance', '102', 'ambulance@example.com', '321 Health Street', 'Bangalore'),
('Community Shelter', 'shelter', '9876543210', 'shelter@example.com', '654 Safe Avenue', 'Bangalore'),
('Relief Distribution Center', 'relief_center', '9123456789', 'relief@example.com', '987 Help Street', 'Bangalore');

-- Insert Relief Resources
INSERT INTO relief_resources (name, type, quantity, location, city, contact_person, phone, status) VALUES
('Relief Camp Alpha', 'camp', 500, 'Community Ground', 'Bangalore', 'John Doe', '9876543210', 'active'),
('Food Stock Storage', 'food', 1000, 'District Warehouse', 'Bangalore', 'Jane Smith', '9876543211', 'active'),
('Water Distribution', 'water', 5000, 'City Water Center', 'Bangalore', 'Alex Kumar', '9876543212', 'active'),
('Medical Supply', 'medical', 200, 'Health Department', 'Bangalore', 'Dr. Sarah', '9876543213', 'active'),
('Temporary Shelters', 'shelter', 150, 'Multiple Locations', 'Bangalore', 'Ram Singh', '9876543214', 'active');
