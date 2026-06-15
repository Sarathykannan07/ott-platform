const Movie=require("../models/Movie");


// ADD MOVIE

exports.addMovie = async(req,res)=>{

try{

    const movie =
    await Movie.create(req.body);


    res.json({
        message:"Movie added",
        movie
    });

}
catch(error){

res.status(500).json(error);

}

};


// GET ALL MOVIES

exports.getMovies = async(req,res)=>{

try{

const movies =
await Movie.find();


res.json(movies);


}
catch(error){

res.status(500).json(error);

}


};