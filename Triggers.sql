-- Create a Notification table
CREATE TABLE Notification (
    NotificationId INT AUTO_INCREMENT PRIMARY KEY,
    Message TEXT,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create the Trigger
--1
CREATE TRIGGER AfterInsertPassenger
AFTER INSERT ON Passenger
FOR EACH ROW
BEGIN
    select "new row inserted"
    INSERT INTO Notification (Message)
    VALUES (CONCAT('Passenger ', NEW.FirstName, ' ', NEW.LastName, ' successfully registered.'));
END

insert into Passenger values(149, 'Kuna', 'ruthvik', '567890123456', '1995-06-30', '5432109876', 'abhishek@example.com', '345');

select * from notification;
--2

CREATE TRIGGER AfterTicketInsert
AFTER INSERT ON Tickets
FOR EACH ROW
BEGIN
    INSERT INTO Notification (Message, CreatedAt)
    VALUES (
        CONCAT('Successfully booked Ticket ID ', NEW.ticket_id, 
               ' for Passenger ID ', NEW.PassengerId, 
               ' on Train ID ', NEW.train_id, 
               ' from ', NEW.pickup_station, 
               ' to ', NEW.destination_station, '.'),
        NOW()
    );
END;

insert into tickets values(89,1,'xyz','ghj',345);

select * from notification;
--3

select * from tickets

CREATE TRIGGER AfterTicketDelete
AFTER DELETE ON Tickets
FOR EACH ROW
BEGIN
    INSERT INTO Notification (Message, CreatedAt)
    VALUES (
        CONCAT('Successfully canceled Ticket ID ', OLD.ticket_id, 
               ' for Passenger ID ', OLD.PassengerId, 
               ' on Train ID ', OLD.train_id, 
               ' from ', OLD.pickup_station, 
               ' to ', OLD.destination_station, '.'),
        NOW()
    );
END;

delete from tickets where PassengerId = 1 and train_id = 345;
select * from notification;

