CREATE TABLE Suppliers(
    SupplierID INT PRIMARY KEY  AUTO_INCREMENT NOT NULL,
    SupplerName VARCHAR(120) NOT NULL,
    ContactNumber VARCHAR(120) NOT NULL);


CREATE TABLE Products(
    ProductID INT AUTO_INCREMENT PRIMARY KEY,
    ProductName VARCHAR(120) NOT NULL,
    Price FLOAT NOT NULL,
    StockQuantity INT NOT NULL,
    SupplierID INT NOT NULL,
    FOREIGN KEY(SupplierID) REFERENCES Suppliers(SupplierID));
    
    CREATE TABLE Sales (
        SaleID INT PRIMARY KEY AUTO_INCREMENT NOT NULL,
        ProductID INT NOT NULL,
        FOREIGN KEY(ProductID)REFERENCES Products(ProductID),
        QuantitySold INT NOT NULL,
        SaleDate DATE NOT NULL);
        