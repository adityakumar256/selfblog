import React, { useEffect, useState } from "react";

import axios from "axios";


function Allblog() {
const[data,setdata]=useState([]);

useEffect(()=>{
  axios.get('http://localhost:6500/allblog')
  .then((res)=>{
    setdata(res.data);
  })
},[]);

  return (
  <div>

    <h1>All blog</h1>
    <ul>

        {data.map((blog) => (

          <div key={blog._id}>

            <li>{blog.name}</li>

            <li>{blog.contents}</li>

            <br />

          </div>
        ))}

      </ul>
  </div>

  )
}

export default Allblog