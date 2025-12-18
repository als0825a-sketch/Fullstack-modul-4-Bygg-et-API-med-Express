import express from "express";
import crypto from "crypto";
import db from "./db.js";

const app = express();
const PORT = 3000;

app.use(express.json());


app.listen(PORT, () => {
  console.log(`Server kjører på http://localhost:${PORT}`);
});

app.post("/new", (req, res) => {

  media.push({
    id: crypto.randomUUID(),
    title: req.body.title,
    statur: req.body.status,
    rating: req.body.rating,
    createdAt: new Date().toISOString()
  });

  res.status(201)
});

app.patch("/status/:id", (req, res) => {
    const updated = db.update(req.params.id, { 
        status: req.body.status,
    });

    res.status(204)
});

app.get('/all', (req, res) => {
    const { type, status, sort } = req.query;

    let results = content.getAll(); // get all items

    // Filter by type if provided
    if (type) {
        const lowerType = type.toLowerCase();
        if (lowerType === 'movie') {
            results = content.allMovies();
        } else if (lowerType === 'series') {
            results = content.allSeries();
        }
    }

    // Filter by status if provided
   
    // Sort if requested
    if (sort) {
        if (sort.toLowerCase() === 'asc') {
            results = content.sortAscending(results);
        } else if (sort.toLowerCase() === 'desc') {
            results = content.sortDescending(results);
        }
    }

    res.status(200).json(results);
});



