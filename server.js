const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({
  extended: true,
  limit: "50mb"
}));

app.get("/", (req, res) => {
  res.send("Backend Running");
});

// Get all portraits
app.get("/portraits", (req, res) => {
  db.query("SELECT * FROM portraits", (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }

    res.json(result);
  });
});

// Add portrait
app.post("/portraits", (req, res) => {
  const {
    title,
    price,
    description,
    category,
    image
  } = req.body;

  db.query(
    `INSERT INTO portraits
    (title, price, description, category, image)
    VALUES (?, ?, ?, ?, ?)`,
    [
      title,
      price,
      description,
      category,
      image || null
    ],
    (err, result) => {
      if (err) {
        console.log("INSERT ERROR:", err);
        return res.status(500).json(err);
      }

      res.json({
        success: true,
        id: result.insertId
      });
    }
  );
});

// Delete portrait
app.delete("/portraits/:id", (req, res) => {
  const id = req.params.id;

  db.query(
    "DELETE FROM portraits WHERE id = ?",
    [id],
    (err) => {
      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json({
        success: true
      });
    }
  );
});

// Update portrait
app.put("/portraits/:id", (req, res) => {
  const id = req.params.id;

  const {
    title,
    price,
    description,
    category,
    image
  } = req.body;

  db.query(
    `UPDATE portraits
     SET title=?,
         price=?,
         description=?,
         category=?,
         image=?
     WHERE id=?`,
    [
      title,
      price,
      description,
      category,
      image,
      id
    ],
    (err) => {
      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json({
        success: true
      });
    }
  );
});

app.listen(5000, () => {
  console.log("Server Running On Port 5000");
});