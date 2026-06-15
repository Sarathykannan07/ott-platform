import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";


function Watch(){

const {id}=useParams();

const navigate = useNavigate();

const [movie,setMovie]=useState(null);


useEffect(()=>{


const token = localStorage.getItem("token");


if(!token){

alert("Please Login First");

navigate("/login");

return;

}


axios.get(`http://localhost:5000/api/movies/${id}`)
.then((res)=>{

setMovie(res.data);

})
.catch((err)=>{

console.log(err);

});


},[id,navigate]);



if(!movie){

return <h2>Loading...</h2>

}



return(

<div className="watch">


<h1>{movie.title}</h1>


<video 
controls 
width="800"
>

<source

src={`/videos/${movie.video}`}

type="video/mp4"

/>


</video>


</div>


)


}


export default Watch;