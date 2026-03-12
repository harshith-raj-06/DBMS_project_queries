--search trains available between two stations
SELECT 
    Train.Train_id, 
    Train.Train_name, 
    DepartureStation.station_name AS Departure_Station,
    ArrivalStation.station_name AS Arrival_Station,
    T1.Departure_time, 
    T2.Arrival_time,
    Train.No_of_seats,
    TIMESTAMPDIFF(MINUTE, T1.Departure_time, T2.Arrival_time) AS journey_duration
FROM 
    Timing T1
JOIN 
    Timing T2 
    ON T1.Train_id = T2.Train_id
JOIN 
    Train 
    ON T1.Train_id = Train.Train_id
JOIN 
    Station DepartureStation 
    ON T1.station_id = DepartureStation.station_id
JOIN 
    Station ArrivalStation 
    ON T2.station_id = ArrivalStation.station_id
WHERE 
    DepartureStation.city = 'Hyderabad'  
    AND ArrivalStation.city = 'Bangalore' 
    AND DATE(T1.Departure_time) = '2024-11-13'  
    AND T1.Arrival_time < T2.Arrival_time
ORDER BY 
    T1.Departure_time;

 --view my jounrey
 select * from tickets

SELECT 
    T.pickup_station, 
    T.destination_station, 
    Tr.Train_name, 
    COUNT(*) AS seats_booked
FROM 
    Tickets T
JOIN 
    Train Tr 
    ON T.train_id = Tr.Train_id
WHERE 
    T.train_id = 101
    AND T.PassengerId = 7
GROUP BY 
    T.pickup_station, 
    T.destination_station, 
    Tr.Train_name;

--Tracking

SELECT 
    Station.station_name, 
    T.Arrival_time, 
    T.Departure_time, 
    T.Platform_number
FROM 
    Timing T
JOIN 
    Station 
    ON T.station_id = Station.station_id
WHERE 
    T.Train_id =  101
    AND DATE(T.Arrival_time) = '2024-11-13'
ORDER BY 
    T.Arrival_time;

--query to retrieve a list of all trains arriving at a specific station on a particular day:

SELECT 
    Train.Train_id, 
    Train.Train_name,
    Station.station_name AS Arrival_Station,
    Timing.Arrival_time,
    Timing.Platform_number
FROM 
    Timing
JOIN 
    Train ON Timing.Train_id = Train.Train_id
JOIN 
    Station ON Timing.station_id = Station.station_id
WHERE 
    Station.station_name = 'Hyderabad'  -- Replace with the desired station name parameter
    AND DATE(Timing.Arrival_time) = '2024-11-20'  -- Replace with the specific date parameter
ORDER BY 
    Timing.Arrival_time;
