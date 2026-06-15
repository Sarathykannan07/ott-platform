const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");

const movieRoutes = require("./routes/movieRoutes");


const app = express();


// middleware
app.use(cors());
app.use(express.json());


// routes
// routes
app.use("/api/auth", authRoutes);

app.use("/api/movies", movieRoutes);


// database
mongoose.connect(process.env.DB)
.then(()=>{
    console.log("MongoDB Connected");
})
.catch((err)=>{
    console.log(err);
});


// test API
app.get("/",(req,res)=>{
    res.send("OTT Backend Running");
});


// server
app.listen(5000,()=>{
    console.log("Server running on port 5000");
});