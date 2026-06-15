import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function Login(){

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const navigate = useNavigate();


const handleLogin = (e)=>{

e.preventDefault();


axios.post(
"http://localhost:5000/api/auth/login",
{
email:email,
password:password
}
)
.then((res)=>{

localStorage.setItem(
"token",
res.data.token
);

window.dispatchEvent(new Event("storage"));

alert("Login Success");

navigate("/");

})
.catch((err)=>{

console.log(err);

alert("Login Failed");

});


}


return(

<div className="form">

<h1>Login</h1>


<form onSubmit={handleLogin}>

<input
type="email"
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>


<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>


<button>
Login
</button>


</form>


</div>

)

}


export default Login;