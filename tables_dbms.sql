
--passenger table to store details of all users who signUp to platform

CREATE TABLE Passenger (
    PassengerId INT PRIMARY KEY,
    FirstName VARCHAR(50),
    LastName VARCHAR(50),
    AadharId VARCHAR(12),
    DateOfBirth DATE,
    ContactNo VARCHAR(15),
    EmailId VARCHAR(100),
    Password VARCHAR(50)
);

INSERT INTO Passenger (PassengerId, FirstName, LastName, AadharId, DateOfBirth, ContactNo, EmailId, Password)
VALUES
(1, 'Bharath', 'Vikas', '123456789012', '2004-12-29', '9876543210', 'bharath@example.com', '123'),
(2, 'Harshith', 'Raj', '234567890123', '1985-07-25', '8765432109', 'harshith@example.com', '456'),
(3, 'Pranav', 'Sai', '345678901234', '1992-03-05', '7654321098', 'pranav@example.com', '789'),
(4, 'Srikar', 'Vellanki', '456789012345', '1988-11-11', '6543210987', 'srikar@example.com', '012'),
(5, 'Aditya', 'Nair', '567890123456', '1995-06-30', '5432109876', 'aditya@example.com', '345'),
(6, 'test', 'log', '567890123456', '1995-06-30', '1', 'test@example.com', '1');

select * from passenger;

--Train table stores details of a train

CREATE TABLE Train (
    Train_id INT PRIMARY KEY,
    Train_name VARCHAR(100) ,
    Train_type VARCHAR(50) ,
    No_of_seats INT 
);

INSERT INTO Train (Train_id, Train_name, Train_type, No_of_seats)
VALUES
(1001, 'konark Express', 'Express', 1300);
(1002, 'visakha Express', 'Express', 1200),
(1003, 'vande bharat', 'AC', 1300),
(1004, 'yaswantpur express ', 'Express', 1100),
(1005, 'falaknuma', 'intercity', 1400);

select * from train;

CREATE TABLE Station (
    station_id INT PRIMARY KEY,
    station_name VARCHAR(100) ,
    city VARCHAR(100) ,
    platforms INT 
);
-
--station table stores details of a station

INSERT INTO Station (station_id, station_name, city, platforms)
VALUES
    -- (10, 'madras station', 'Chennai', 16),
    (20, 'Hyd east', 'Hyd east', 18),
    (30, 'Banglore west ', 'Banglore', 23),
    (40, 'NDL station', 'Delhi', 17),
    (50, 'Kokata city', 'Kolkata', 10);

select * from station;


-- Timing table stores data about when will a train arrive and depart from a station

CREATE TABLE Timing (
    station_id INT,
    Train_id INT,
    Arrival_time DATETIME,
    Departure_time DATETIME,
    Platform_number INT,
    PRIMARY KEY (station_id, Train_id, Arrival_time)
);

ALTER TABLE Timing
ADD CONSTRAINT fk_Timing_station
FOREIGN KEY (station_id) REFERENCES Station(station_id);

ALTER TABLE Timing
ADD CONSTRAINT fk_Timing_train
FOREIGN KEY (Train_id) REFERENCES Train(Train_id);

INSERT INTO Timing (station_id, Train_id, Arrival_time, Departure_time, Platform_number) VALUES
-- Train 1001
(10, 1001, '2024-11-20 08:00:00', '2024-11-20 08:05:00', 1), -- Start Station
(20, 1001, '2024-11-20 08:30:00', '2024-11-20 08:35:00', 2), -- Stop 1
(30, 1001, '2024-11-20 09:00:00', '2024-11-20 09:05:00', 3), -- Stop 2
(40, 1001, '2024-11-20 09:30:00', '2024-11-20 09:35:00', 1), -- Stop 3
(50, 1001, '2024-11-20 10:00:00', NULL, 4),                -- End Station

-- Train 1002
(10, 1002, '2024-11-20 07:30:00', '2024-11-20 07:35:00', 1), -- Start Station
(20, 1002, '2024-11-20 08:00:00', '2024-11-20 08:05:00', 2), -- Stop 1
(30, 1002, '2024-11-20 08:30:00', '2024-11-20 08:35:00', 3), -- Stop 2
(40, 1002, '2024-11-20 09:00:00', '2024-11-20 09:05:00', 1), -- Stop 3
(50, 1002, '2024-11-20 09:30:00', NULL, 4),                 -- End Station

-- Train 1003
(10, 1003, '2024-11-20 06:00:00', '2024-11-20 06:05:00', 2), -- Start Station
(20, 1003, '2024-11-20 06:30:00', '2024-11-20 06:35:00', 1), -- Stop 1
(30, 1003, '2024-11-20 07:00:00', '2024-11-20 07:05:00', 3), -- Stop 2
(40, 1003, '2024-11-20 07:30:00', '2024-11-20 07:35:00', 2), -- Stop 3
(50, 1003, '2024-11-20 08:00:00', NULL, 4),                 -- End Station

-- Train 1004
(10, 1004, '2024-11-20 09:00:00', '2024-11-20 09:05:00', 3), -- Start Station
(20, 1004, '2024-11-20 09:30:00', '2024-11-20 09:35:00', 2), -- Stop 1
(30, 1004, '2024-11-20 10:00:00', '2024-11-20 10:05:00', 1), -- Stop 2
(40, 1004, '2024-11-20 10:30:00', '2024-11-20 10:35:00', 4), -- Stop 3
(50, 1004, '2024-11-20 11:00:00', NULL, 2),                 -- End Station

-- Train 1005
(10, 1005, '2024-11-20 07:00:00', '2024-11-20 07:05:00', 2), -- Start Station
(20, 1005, '2024-11-20 07:30:00', '2024-11-20 07:35:00', 1), -- Stop 1
(30, 1005, '2024-11-20 08:00:00', '2024-11-20 08:05:00', 3), -- Stop 2
(40, 1005, '2024-11-20 08:30:00', '2024-11-20 08:35:00', 4), -- Stop 3
(50, 1005, '2024-11-20 09:00:00', NULL, 2);                 -- End Station

--select * from timing order by Train_id asc;
INSERT INTO Timing (station_id, Train_id, Arrival_time, Departure_time, Platform_number) VALUES
-- Train 1001
(10, 1001, '2024-11-21 08:00:00', '2024-11-20 08:05:00', 1), -- Start Station
(20, 1001, '2024-11-21 08:30:00', '2024-11-20 08:35:00', 2), -- Stop 1
(30, 1001, '2024-11-21 09:00:00', '2024-11-20 09:05:00', 3), -- Stop 2
(40, 1001, '2024-11-21 09:30:00', '2024-11-20 09:35:00', 1), -- Stop 3
(50, 1001, '2024-11-21 10:00:00', NULL, 4),                 -- End Station

-- Train 1002
(10, 1002, '2024-11-21 07:30:00', '2024-11-20 07:35:00', 1), -- Start Station
(20, 1002, '2024-11-21 08:00:00', '2024-11-20 08:05:00', 2), -- Stop 1
(30, 1002, '2024-11-21 08:30:00', '2024-11-20 08:35:00', 3), -- Stop 2
(40, 1002, '2024-11-21 09:00:00', '2024-11-20 09:05:00', 1), -- Stop 3
(50, 1002, '2024-11-21 09:30:00', NULL, 4),                 -- End Station

-- Train 1003
(10, 1003, '2024-11-22 06:00:00', '2024-11-20 06:05:00', 2), -- Start Station
(20, 1003, '2024-11-22 06:30:00', '2024-11-20 06:35:00', 1), -- Stop 1
(30, 1003, '2024-11-22 07:00:00', '2024-11-20 07:05:00', 3), -- Stop 2
(40, 1003, '2024-11-22 07:30:00', '2024-11-20 07:35:00', 2), -- Stop 3
(50, 1003, '2024-11-22 08:00:00', NULL, 4);                  -- End Station

INSERT INTO Timing (station_id, Train_id, Arrival_time, Departure_time, Platform_number) VALUES

-- Train 1002
(10, 1002, '2024-11-23 07:30:00', '2024-11-20 07:35:00', 1), -- Start Station
(20, 1002, '2024-11-23 08:00:00', '2024-11-20 08:05:00', 2), -- Stop 1
(30, 1002, '2024-11-23 08:30:00', '2024-11-20 08:35:00', 3), -- Stop 2
(40, 1002, '2024-11-23 09:00:00', '2024-11-20 09:05:00', 1), -- Stop 3
(50, 1002, '2024-11-23 09:30:00', NULL, 4),                 -- End Station

-- Train 1005
(10, 1005, '2024-11-23 07:00:00', '2024-11-20 07:05:00', 2), -- Start Station
(20, 1005, '2024-11-23 07:30:00', '2024-11-20 07:35:00', 1), -- Stop 1
(30, 1005, '2024-11-23 08:00:00', '2024-11-20 08:05:00', 3), -- Stop 2
(40, 1005, '2024-11-23 08:30:00', '2024-11-20 08:35:00', 4), -- Stop 3
(50, 1005, '2024-11-23 09:00:00', NULL, 2);                 -- End Station

select * from timing;

--Availability table shows no.of.tickets available to book btw stations

CREATE TABLE Availability (
    Train_id INT,
    pickup_station INT,
    destination_station INT,
    no_of_seats_left INT,
    arrival_time DATETIME
);

ALTER TABLE Availability
ADD CONSTRAINT PK_Availability
PRIMARY KEY(Train_id,pickup_station,destination_station,arrival_time);

ALTER TABLE Availability
ADD CONSTRAINT fk_Availability_train
FOREIGN KEY (Train_id) REFERENCES Train(Train_id);

ALTER TABLE Availability
ADD CONSTRAINT fk_Availability_pickup
FOREIGN KEY (pickup_station) REFERENCES Station(station_id);

ALTER TABLE Availability
ADD CONSTRAINT fk_Timing_destination
FOREIGN KEY (destination_station) REFERENCES Station(station_id);


INSERT INTO Availability (Train_id, pickup_station, destination_station, no_of_seats_left, arrival_time)
VALUES 
-- Combinations for Train 1001 on 20th
(1001, 10, 20, 100, '2024-11-20 08:30:00'), -- From Station 10 to 20
(1001, 10, 30, 100, '2024-11-20 09:00:00'), -- From Station 10 to 30
(1001, 10, 40, 100, '2024-11-20 09:30:00'), -- From Station 10 to 40
(1001, 10, 50, 100, '2024-11-20 10:00:00'), -- From Station 10 to 50
(1001, 20, 30, 100, '2024-11-20 09:00:00'), -- From Station 20 to 30
(1001, 20, 40, 100, '2024-11-20 09:30:00'), -- From Station 20 to 40
(1001, 20, 50, 100, '2024-11-20 10:00:00'), -- From Station 20 to 50
(1001, 30, 40, 100, '2024-11-20 09:30:00'), -- From Station 30 to 40
(1001, 30, 50, 100, '2024-11-20 10:00:00'), -- From Station 30 to 50
(1001, 40, 50, 100, '2024-11-20 10:00:00'); -- From Station 40 to 50


select * from Availability;

CREATE TABLE Tickets (
    ticket_id INT AUTO_INCREMENT PRIMARY KEY,
    passenger_id INT,
    pickup_station VARCHAR(255),
    destination_station VARCHAR(255),
    train_id INT
);

ALTER TABLE Tickets
ADD CONSTRAINT fk1
FOREIGN KEY (Train_id) REFERENCES Train(Train_id);

ALTER TABLE Tickets
ADD CONSTRAINT fk2
FOREIGN KEY (pickup_station) REFERENCES Station(station_id);

ALTER TABLE Tickets
ADD CONSTRAINT fk3
FOREIGN KEY (destination_station) REFERENCES Station(station_id);
select * from tickets