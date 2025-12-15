import React from 'react'
import "./push.css"

import { useState } from 'react'

const Push = ({moviebase,setmoviebase}) => {
  const [title, settitle] = useState("");
  const [description, setdescription] = useState("");
  const [rating, setrating] = useState("");
  const [link, setlink] = useState("");
  const [trailer, settrailer] = useState("");
  const add = ()=>{
    const object = {title,description,rating,link,trailer}
    setmoviebase(prev => [...prev,object])
  }
 

 

  return (
    <div className='backk'>
        <input className='my-input' placeholder='title' value={title} onChange={(e)=> settitle(e.target.value)}/>
        <input className='my-input' placeholder='description' value={description} onChange={(e)=>setdescription(e.target.value) } />
        <input  className='my-input' placeholder='rating' value={rating}  onChange={(e)=>setlink(e.target.value) }/>
        <input className='my-input' placeholder='link' value={link} onChange={(e)=> setrating(e.target.value)}/>
        <input className='my-input' placeholder='trailer' value={trailer} onChange={(e)=>settrailer(e.target.value) } />
        <button className='my-add' onClick={()=>add()}>add</button>




    </div>
  )
}

export default Push