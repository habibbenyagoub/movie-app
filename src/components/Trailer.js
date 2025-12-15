import React from 'react'
import { useParams } from 'react-router-dom'

function Trailer({moviebase}) {
    const {title} = useParams();
    const movie = moviebase.filter((el)=>el.title===title);
    console.log(movie)
  return (
        <div style={{ padding: "20px" }}>
      <h2>{movie[0].title} Trailer</h2>
      <iframe
        width="100%"
        height="500"
        src={movie[0].trailer} // Make sure this is the YouTube embed URL
        title={`${movie.title} trailer`}
        frameBorder="0"
        allowFullScreen
      />
    </div>
    
  )
}

export default Trailer