const mongoose = require("mongoose");


const movieSchema = new mongoose.Schema({

    title:{
        type:String,
        required:true
    },

    description:{
        type:String
    },

    category:{
        type:String
    },

    language:{
        type:String
    },

    thumbnail:{
        type:String
    },

    video:{
        type:String
    },

    views:{
        type:Number,
        default:0
    }

},
{
    timestamps:true
});


module.exports = mongoose.model(
    "Movie",
    movieSchema
);