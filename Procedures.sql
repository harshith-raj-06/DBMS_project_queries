-- 1
CREATE PROCEDURE InsertPassenger (
    IN p_PassengerId INT,
    IN p_FirstName VARCHAR(50),
    IN p_LastName VARCHAR(50),
    IN p_AadharId VARCHAR(12),
    IN p_DateOfBirth DATE,
    IN p_ContactNo VARCHAR(15),
    IN p_EmailId VARCHAR(100),
    IN p_Password VARCHAR(50)
)
BEGIN
    INSERT INTO Passenger (
        PassengerId, FirstName, LastName, AadharId, DateOfBirth, ContactNo, EmailId, Password
    )
    VALUES (
        p_PassengerId, p_FirstName, p_LastName, p_AadharId, p_DateOfBirth, p_ContactNo, p_EmailId, p_Password
    );
END;

CALL InsertPassenger(789, 'Harshith', 'Mulanti', '123456789012', '1990-01-01', '9876543210', 'john.doe@example.com', 'securepassword');

select * from Passenger;
-- 2

select * from tickets;

CREATE PROCEDURE InsertTicket(
    IN p_ticket_id INT,
    IN p_passenger_id INT,
    IN p_pickup_station VARCHAR(255),
    IN p_destination_station VARCHAR(255),
    IN p_train_id INT
)
BEGIN
    INSERT INTO Tickets (ticket_id, PassengerId, pickup_station, destination_station, train_id)
    VALUES (p_ticket_id, p_passenger_id, p_pickup_station, p_destination_station, p_train_id);
END;

call InsertTicket(997,6,'chittor','nellore',101)


-- 3
CREATE PROCEDURE DeleteTicket(IN p_Train_id INT, IN p_PassengerId INT)
BEGIN
    DELETE FROM Tickets 
    WHERE Train_id = p_Train_id AND PassengerId = p_PassengerId;
END;

call DeleteTicket(101,6)
