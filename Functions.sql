

CREATE FUNCTION GetJourneyDuration(
    departure_time DATETIME,
    arrival_time DATETIME
)
RETURNS VARCHAR(20)
DETERMINISTIC
BEGIN
    DECLARE duration_in_seconds INT;
    DECLARE hours INT;
    DECLARE minutes INT;
    DECLARE formatted_duration VARCHAR(20);

    -- Calculate the total duration in seconds
    SET duration_in_seconds = TIMESTAMPDIFF(SECOND, departure_time, arrival_time);

    -- Calculate hours and minutes
    SET hours = FLOOR(duration_in_seconds / 3600);
    SET minutes = FLOOR((duration_in_seconds MOD 3600) / 60);

    -- Format the duration as "Xh Ym"
    SET formatted_duration = CONCAT(hours, 'h ', minutes, 'm');

    RETURN formatted_duration;
END;



CREATE FUNCTION UpdateTrainSeats(trainId INT, seatsToReduce INT)
RETURNS INT
DETERMINISTIC
BEGIN
    DECLARE currentSeats INT;

    -- Get the current number of seats
    SELECT No_of_seats INTO currentSeats 
    FROM Train 
    WHERE Train_id = trainId;

    -- Check if there are enough seats available
    IF currentSeats >= seatsToReduce THEN
        -- Update the number of seats
        UPDATE Train 
        SET No_of_seats = No_of_seats - seatsToReduce 
        WHERE Train_id = trainId;

        -- Return the updated number of seats
        RETURN currentSeats - seatsToReduce;
    ELSE
        -- If insufficient seats, return -1 as an indicator
        RETURN -1;
    END IF;
END ;
SELECT UpdateTrainSeats(101, 2);


CREATE FUNCTION AddTrainSeats(trainId INT, seatsToAdd INT)
RETURNS INT
DETERMINISTIC
BEGIN
    DECLARE updatedSeats INT;

    -- Update the number of seats
    UPDATE Train 
    SET No_of_seats = No_of_seats + seatsToAdd 
    WHERE Train_id = trainId;

    -- Fetch the updated number of seats
    SELECT No_of_seats INTO updatedSeats 
    FROM Train 
    WHERE Train_id = trainId;

    -- Return the updated number of seats
    RETURN updatedSeats;
END ;

select AddTrainSeats(101,2)