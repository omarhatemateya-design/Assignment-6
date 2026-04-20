const express = require("express");
const app = express();
const mysql2 = require("mysql2");

const connection = mysql2.createConnection({
  host: "localhost",
  user: "omar",
  password: "12345",
  database: "retail store",
});

connection.connect((err) => {
  if (err) {
    console.log("Error connecting to the database:", err);
  }
  return console.log("Connected to the database.");
});

app.get("/", (req, res) => {});
app.post("/Add/:Column", (req, res) => {
  const { Column } = req.params;

  connection.query(
    `ALTER TABLE products ADD Column?? VARCHAR(155)`,
    [Column],
    (err, results) => {
      if (err) {
        console.log("Error adding column:?", err);
        return res.status(500).json({ error: "Error adding column" });
      }
      return res.json({ message: "Column added successfully." });
    },
  );
});
app.delete("/Delete/:Column", (req, res) => {
  const { Column } = req.params;

  connection.query(
    "ALTER TABLE products DROP COLUMN ??",
    [Column],
    (err, results) => {
      if (err) {
        console.log("Error deleting column:", err);
        return res.status(500).json({ error: "Error deleting column" });
      }
      return res.json({ message: "Column deleted successfully." });
    },
  );
});
app.put("/Updat/:Column", (req, res) => {
  const { Column } = req.params;

  connection.query(
    "ALTER TABLE suppliers MODIFY COLUMN ?? VARCHAR(15)",
    [Column],
    (err, results) => {
      if (err) {
        console.log("Error updating column:", err);
        return res.status(500).json({ error: "Error updating column" });
      }
      return res.json({ message: "Column updated successfully." });
    },
  );
});

app.put("/Update/:Column", (req, res) => {
  const { Column } = req.params;

  connection.query(
    "ALTER TABLE products MODIFY COLUMN ?? VARCHAR(120) NOT NULL",
    [Column],
    (err, results) => {
      if (err) {
        console.log("Error updating column:", err);
        return res.status(500).json({ error: "Error updating column" });
      }
      return res.json({ message: "Column updated successfully." });
    },
  );
});
app.post("/add", (req, res) => {
  const query = `INSERT INTO suppliers (SupplerName,ContactNumber) Values(?,?)`;
  connection.query(query, ["FreshFoods", "01001234567"], (err, results) => {
    if (err) {
      console.log("Error inserting", err);
      return res.status(500).json({ err: "Error inserting" });
    }
    return res.json({ msg: "done inserting" });
  });
});
app.post("/ad", (req, res) => {
  const query =
    "INSERT INTO products (ProductName, Price, StockQuantity,SupplierID) VALUES ?";

  const values = [
    ["Milk", 15.0, 50, 1],
    ["Bread", 10.0, 30, 1],
    ["Eggs", 20.0, 40, 1],
  ];
  connection.query(query, [values], (err, results) => {
    if (err) {
      console.log("Error inserting", err);
      return res.status(500).json({ err: "Error inserting" });
    }
    return res.json({ msg: "done inserting" });
  });
});
app.post("/addd", (req, res) => {
  const query =
    "INSERT INTO sales (ProductID,  QuantitySold, SaleDate) VALUES ?";

  const values = [[1, 2, "2025-05-20"]];

  connection.query(query, [values], (err, results) => {
    if (err) {
      console.log("Error inserting", err);
      return res.status(500).json({ err: "Error inserting" });
    }
    return res.json({ msg: "done inserting" });
  });
});

app.put("/update", (req, res) => {
  "UPDATE products SET Price = 25 WHERE ProductName =Bread";
  connection.query(
    "UPDATE products SET Price = 25 WHERE ProductName =Bread",
    (err, results) => {
      if (err) {
        console.log("Error updating", err);
        return res.status(500).json({ err: "Error updating" });
      }
      return res.json({ msg: "done updating" });
    },
  );
});
app.delete("/delet", (req, res) => {
  connection.query(
    "DELETE  FROM products WHERE ProductID =3",
    (err, results) => {
      if (err) {
        console.log("Error deleting", err);
        return res.status(500).json({ err: "Error deleting" });
      }
      return res.json({ msg: "done deleting" });
    },
  );
});

app.get("/select", (req, res) => {
  connection.query(
    "SELECT QuantitySold,ProductID FROM sales",
    (err, results) => {
      if (err) {
        console.log("Error selecting", err);
        return res.status(500).json({ err: "Error selecting" });
      }
      return res.json({ results });
    },
  );
});

app.get("/selectt", (req, res) => {
  connection.query(
    "SELECT ProductName, StockQuantity FROM products ORDER BY StockQuantity DESC LIMIT 1",
    (err, results) => {
      if (err) {
        console.log("Error selecting", err);
        return res.status(500).json({ err: "Error selecting" });
      }
      return res.json({ results });
    },
  );
});
app.get("/selecttt", (req, res) => {
  connection.query(
    "SELECT SupplerName FROM suppliers WHERE SupplerName LIKE 'F%'",
    (err, results) => {
      if (err) {
        console.log("Error selecting", err);
        return res.status(500).json({ err: "Error selecting" });
      }
      return res.json({ results });
    },
  );
});

app.get("/selectttt", (req, res) => {
  connection.query(
    "SELECT * FROM products WHERE ProductID NOT IN (SELECT ProductID FROM sales);",
    (err, results) => {
      if (err) {
        console.log("Error selecting", err);
        return res.status(500).json({ err: "Error selecting" });
      }
      return res.json({ results });
    },
  );
});

app.get("/selecttttt", (req, res) => {
  connection.query(
    " SELECT sales.SaleID, products.ProductName, sales.SaleDate FROM sales  INNER JOIN products ON sales.ProductID = products.ProductID",
    (err, results) => {
      if (err) {
        console.log("Error selecting", err);
        return res.status(500).json({ err: "Error selecting" });
      }
      return res.json({ results });
    },
  );
});

app.post("/adddd", (req, res) => {
  connection.query(
    "CREATE USER 'Ali'@'localhost' IDENTIFIED BY '12345';",
    "GRANT SELECT, INSERT, UPDATE ON *.* TO 'Ali'@'localhost';",
    (err, results) => {
      if (err) {
        console.log("Error creating user", err);
        return res.status(500).json({ err: "Error creating user" });
      }
      return res.json({ msg: "User created successfully" });
    },
  );
});

app.post("/addddd", (req, res) => {
  connection.query(
    "REVOKE UPDATE ON *.* FROM 'Ali'@'localhost';",
    (err, results) => {
      if (err) {
        console.log("Error revoking privilege", err);
        return res.status(500).json({ err: "Error revoking privilege" });
      }
      return res.json({ msg: "Privilege revoked successfully" });
    },
  );
});
app.post("/adddddd", (req, res) => {
  // Use backticks around the database name because of the space
  const query = "GRANT DELETE ON `retail store`.sales TO 'Ali'@'localhost'";

  connection.query(query, (err, results) => {
    if (err) {
      console.log("Error granting privilege", err);
      // It's helpful to send the specific SQL error back to see what's wrong
      return res.status(500).json({ err: err });
    }
    return res.json({ msg: "Privilege granted successfully" });
  });
});
app.listen(2000, () => {
  console.log("Server is running on port 2000");
});
