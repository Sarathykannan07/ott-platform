import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Home(){

const [movies,setMovies] = useState([]);

const navigate = useNavigate();


useEffect(()=>{

axios.get("http://localhost:5000/api/movies")
.then((res)=>{
setMovies(res.data);
})
.catch((err)=>{
console.log(err);
})

},[]);



return(

<div className="home">

<h1>OTT Movies</h1>


<div className="movie-container">


{
movies.map((movie)=>(


<div className="movie-card" key={movie._id}>


<img 
src={movie.thumbnail}
alt={movie.title}
/>


<h3>{movie.title}</h3>

<p>{movie.category}</p>


<Link to={`/watch/${movie._id}`}>
    <button>Watch Now</button>
</Link>


</div>


))

}


</div>


</div>

)

}


export default Home;