import { useState } from "react";
import axios from "axios";


function Register(){

const [name,setName]=useState("");
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");


const register = async()=>{


try{

await axios.post(
"http://localhost:5000/api/auth/register",
{
name,
email,
password
}
);


alert("Registration Successful");


}
catch(err){

alert("Registration Failed");

}


}



return(

<div className="form">

<h1>Register</h1>


<input
placeholder="Name"
onChange={(e)=>setName(e.target.value)}
/>


<input
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>


<input
placeholder="Password"
type="password"
onChange={(e)=>setPassword(e.target.value)}
/>



<button onClick={register}>
Register
</button>


</div>

)


}


export default Register;