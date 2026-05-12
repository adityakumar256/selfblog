import {React,useState} from 'react'
import { useNavigate } from 'react-router-dom';
import axios from "axios";
function Newblog() {
  const[name,setName]=useState("");
  const[contents,setContents]=useState("");
  const navigate=useNavigate();
  const createblog=async(e)=>{
    e.preventDefault();
    try{
const res=await axios.post("http://localhost:6500/create",{
  name,contents
});
if(res.data.message==="Blog created successfully"){
  alert("Blog created successfully");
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
    
    <form onSubmit={createblog}>
      <h1>Signup form</h1>
      <label htmlFor="name">Name</label>
      <br/>
      <input type='text' id="name" value={name} onChange={(e)=>setName(e.target.value)}></input>
      
      <br/>
     <label htmlFor='contents' >Write your blog</label>
     <br/>
        <textarea id='contents' rows="10" cols="30" value={contents} onChange={(e)=>setContents(e.target.value)}></textarea>  
      <br/>

<br/>

      
       
     
      
<br/>
<button id="btn">Create</button>
    </form>
 </div>
 </div>
  )
}

export default Newblog