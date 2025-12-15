import React from 'react'
import "./home.css"

import Search from './home-compoenets/search-bar'
import Push from './home-compoenets/Push'
import List from './home-compoenets/List'

const Home = ({moviebase,setmoviebase}) => {

  return (
    < >
        <div className='background'>
            <List moviebase={moviebase} setmoviebase={setmoviebase}/>
            <Push moviebase={moviebase} setmoviebase={setmoviebase} />
            <Search moviebase={moviebase} setmoviebase={setmoviebase}/> 
        </div>  
    </>
  )
}

export default Home