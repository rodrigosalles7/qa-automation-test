SELECT
    Customers.CustomerName,
    Customers.Country
FROM Customers
INNER JOIN Orders
    ON Customers.CustomerID = Orders.CustomerID
INNER JOIN Shippers
    ON Orders.ShipperID = Shippers.ShipperID
WHERE Shippers.ShipperName = 'United Package';