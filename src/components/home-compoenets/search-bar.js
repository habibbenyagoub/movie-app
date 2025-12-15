import React from 'react'
import "./search-bar.css"
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

const Search = ({moviebase,setmoviebase}) => {
  return (
    <div className='backkk'>
        <InputGroup size="lg" className=''>
        <InputGroup.Text id="inputGroup-sizing-lg" className='my-txt'>Search</InputGroup.Text>
        <Form.Control
          aria-label="Large"
          aria-describedby="inputGroup-sizing-sm"
          placeholder='search for your best movie !'
          onChange={(e)=>setmoviebase(prev=>prev.filter(el=>el.title.includes(e.target.value)))}
        />
      </InputGroup>
    </div>
  )
}

export default Search