
CREATE DATABASE IF NOT EXISTS retail_analytics;
USE retail_analytics;

/*
Part 1: SQL (Relational Database)
Create tables and insert sample data.
*/

CREATE TABLE Customers (
    customer_id VARCHAR(10) PRIMARY KEY,
    name VARCHAR(100),
    city VARCHAR(100)
);

CREATE TABLE Products (
    product_id VARCHAR(10) PRIMARY KEY,
    name VARCHAR(100),
    category VARCHAR(100),
    price DECIMAL(10,2)
);

CREATE TABLE Orders (
    order_id VARCHAR(10) PRIMARY KEY,
    customer_id VARCHAR(10),
    product_id VARCHAR(10),
    amount DECIMAL(10,2),
    order_date DATE,
    FOREIGN KEY (customer_id) REFERENCES Customers(customer_id),
    FOREIGN KEY (product_id) REFERENCES Products(product_id)
);

INSERT INTO Products (product_id, name, category, price)
VALUES ('P101', 'Laptop', 'Electronics', 900);

INSERT INTO Orders (order_id, customer_id, product_id, amount, order_date)
VALUES
('O1001', 'C001', 'P101', 900, '2026-01-10'),
('O1002', 'C002', 'P102', 600, '2026-01-12'),
('O1003', 'C003', 'P103', 120, '2026-01-15'),
('O1004', 'C001', 'P104', 150, '2026-01-18'),
('O1005', 'C004', 'P101', 900, '2026-01-20'),
('O1006', 'C005', 'P105', 80, '2026-01-22'),
('O1007', 'C006', 'P106', 300, '2026-01-25'),
('O1008', 'C002', 'P103', 120, '2026-01-27'),
('O1009', 'C007', 'P102', 600, '2026-01-29'),
('O1010', 'C003', 'P106', 300, '2026-02-01');

/*
Write queries to:
Find top 5 customers by total spending
*/

SELECT * FROM Customers;
SELECT * FROM Products;
SELECT * FROM Orders;

SELECT
    c.customer_id,
    c.name,
    SUM(o.amount) AS total_spending
FROM Customers c
JOIN Orders o
    ON c.customer_id = o.customer_id
GROUP BY c.customer_id, c.name
ORDER BY total_spending DESC
LIMIT 5;


/* Calculate total sales per city */
SELECT
    c.city,
    SUM(o.amount) AS total_sales
FROM Customers c
JOIN Orders o
    ON c.customer_id = o.customer_id
GROUP BY c.city
ORDER BY total_sales DESC;