import React from 'react'
import "./index.css"
function Footer() {
  return (
   <div className='footer'>
<h3 style={{color:"white"}} >
  Blogify
</h3>
    <ul >
      <li>
        <a href='/'>Home</a>
      </li>
      <li>
        <a href='/about'>Aboutus</a>
      </li>
      <li>
        <a href='/help'>Help</a>
      </li>

    </ul>
    <p style={{color:"white"}}>
  © 2026 Blogify. All Rights Reserved. <br/>
  Designed to share ideas, inspire readers, and deliver quality content every day.
</p>
   </div>
  )
}

export default Footer