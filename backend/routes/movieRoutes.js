const express = require("express");

const router = express.Router();

const Movie = require("../models/Movie");


const {

    addMovie,
    getMovies

} = require("../controllers/movieController");


// add movie
router.post(
    "/add",
    addMovie
);


// get all movies
router.get(
    "/",
    getMovies
);


// get single movie by id
router.get("/:id", async (req, res) => {

    try {

        const movie = await Movie.findById(req.params.id);

        if (!movie) {
            return res.status(404).json({
                message: "Movie not found"
            });
        }

        res.json(movie);

    }
    catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

});


module.exports = router;