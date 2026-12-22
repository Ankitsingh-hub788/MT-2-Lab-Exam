import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

let movies = [
    {
        id: 1,
        title: "Space Voyager",
        language: "English",
        genre: "Sci-Fi",
        ticketPrice: 250,
        seatsAvailable: 40
    },
    {
        id: 2,
        title: "Dil Ka Safar",
        language: "Hindi",
        genre: "Romance",
        ticketPrice: 200,
        seatsAvailable: 0
    },
    {
        id: 3,
        title: "Laugh Riot",
        language: "Hindi",
        genre: "Comedy",
        ticketPrice: 180,
        seatsAvailable: 25
    }
];

// Q1: HTML Responses
app.get("/", (req, res) => {
    res.status(200).send(`
        <h1>Welcome to Cinema Hall</h1>
        <p>Enjoy your favourite movies!</p>
    `);
});

app.get("/contact", (req, res) => {
    res.status(200).send(`
        <h1>Cinema Contact Details</h1>
        <p>Cinema Name: City Cinema Hall</p>
        <p>Address: Delhi, India</p>
        <p>Show Timings: 10 AM, 2 PM, 6 PM, 9 PM</p>
    `);
});

// Q2: JSON Responses
app.get("/movies", (req, res) => {
    res.status(200).json(movies);
});

// Available movies route must be before /movies/:id
app.get("/movies/available", (req, res) => {
    const availableMovies = movies.filter(
        movie => movie.seatsAvailable > 0
    );

    res.status(200).json(availableMovies);
});

app.get("/movies/:id", (req, res) => {
    const id = Number(req.params.id);

    const movie = movies.find(movie => movie.id === id);

    if (!movie) {
        return res.status(404).json({
            message: "Movie not found"
        });
    }

    res.status(200).json(movie);
});

// Q3: Add Movie
app.post("/movies", (req, res) => {
    const {
        id,
        title,
        language,
        genre,
        ticketPrice,
        seatsAvailable
    } = req.body;

    if (
        id === undefined ||
        title === undefined ||
        language === undefined ||
        genre === undefined ||
        ticketPrice === undefined ||
        seatsAvailable === undefined ||
        !Number.isInteger(id) ||
        typeof title !== "string" ||
        !title.trim() ||
        typeof language !== "string" ||
        !language.trim() ||
        typeof genre !== "string" ||
        !genre.trim() ||
        typeof ticketPrice !== "number" ||
        !Number.isFinite(ticketPrice) ||
        ticketPrice <= 0 ||
        !Number.isInteger(seatsAvailable) ||
        seatsAvailable < 0
    ) {
        return res.status(400).json({
            message: "Missing or invalid movie fields"
        });
    }

    const existingMovie = movies.find(movie => movie.id === id);

    if (existingMovie) {
        return res.status(409).json({
            message: "Movie ID already exists"
        });
    }

    const newMovie = {
        id,
        title: title.trim(),
        language: language.trim(),
        genre: genre.trim(),
        ticketPrice,
        seatsAvailable
    };

    movies.push(newMovie);

    res.status(201).json({
        message: "Movie added successfully",
        movie: newMovie
    });
});

// Q3: Update Movie
app.put("/movies/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = movies.findIndex(movie => movie.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Movie not found"
        });
    }

    const { id: ignoredId, ...updates } = req.body;

    movies[index] = {
        ...movies[index],
        ...updates,
        id
    };

    res.status(200).json({
        message: "Movie updated successfully",
        movie: movies[index]
    });
});

// Q3: Delete Movie
app.delete("/movies/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = movies.findIndex(movie => movie.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Movie not found"
        });
    }

    const deletedMovie = movies.splice(index, 1)[0];

    res.status(200).json({
        message: "Movie deleted successfully",
        movie: deletedMovie
    });
});

// Q4: Unknown Route
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Q4: Error Handling Middleware
app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            message: "Invalid JSON in request body"
        });
    }

    console.error(err);

    res.status(500).json({
        message: "Internal Server Error"
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Express Server running at http://localhost:${PORT}`);
});
