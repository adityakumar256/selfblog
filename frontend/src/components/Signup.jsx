import {React,useState} from 'react'
import {useNavigate} from "react-router-dom"
import axios from "axios";
import "./index.css"
function Signup() {
  const[name,setName]=useState("");
   const[email,setEmail]=useState("");
   const[password,setPassword]=useState("");
   const navigate=useNavigate();
   const handlelogin=async(e)=>{
    e.preventDefault();
    try{
      const res=await axios.post('http://localhost:6500/user/signup'
        ,{
          name,
          email,
          password
        }
       
        
      )
 if(res.data.message==="Signup successful"){
  alert("signup Successful")
          navigate("/");
 }
    }
    catch(error){
      console.log(error);
    }
   }
  return (
 <div>
   <div className="form">
    
    <form  onSubmit={handlelogin}>
      <h1>Signup form</h1>
      <label htmlFor="name">Name</label>
      <br/>
      <input type='text' id="name"  value={name}  onChange={(e)=>setName(e.target.value)}></input>
      
      <br/>
      <label htmlFor="email">Email</label>
      <br/>
<input type="email" id="email"  value={email} onChange={(e)=>setEmail(e.target.value)}></input>
<br/>

      
       <label htmlFor="password">Password</label>
       <br/>
<input type="password" id="password" value={password} onChange={(e)=>setPassword(e.target.value)}></input>
      <br/>
     
      <br/>
      

<br/>
<br/>
<button  type="submit" id="btn">Submit</button>
    </form>
 </div>
 </div>
  
  )
}

export default Signup