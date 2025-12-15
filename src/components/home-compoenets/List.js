import React from 'react'
import "./list.css"
import Cardcreation from "./Cardcreation"

const List = ({moviebase}) => {
  return (
    <div className='back'>
      <ul className='liii'>
        {moviebase.map((el,i)=>(<li className='part' key={i}><Cardcreation el={el}/></li> ))}
      </ul>
    </div>
  )
}

export default List