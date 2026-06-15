import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";


function Navbar(){

const navigate = useNavigate();

const [token,setToken] = useState(
localStorage.getItem("token")
);


useEffect(()=>{

const checkToken = ()=>{

setToken(localStorage.getItem("token"));

};


window.addEventListener(
"storage",
checkToken
);


checkToken();


return ()=>{

window.removeEventListener(
"storage",
checkToken
);

};

},[]);



const logout = ()=>{

localStorage.removeItem("token");

setToken(null);

alert("Logout Success");

navigate("/login");

};


return(

<div className="navbar">

<h2>OTT Platform</h2>


<div>

<Link to="/">
Home
</Link>


{
token ? (

<button onClick={logout}>
Logout
</button>

)
:
(
<>

<Link to="/login">
Login
</Link>

<Link to="/register">
Register
</Link>

</>

)

}


</div>


</div>

)

}


export default Navbar;