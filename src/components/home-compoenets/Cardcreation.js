import React from 'react'
import "./Cardcreation.css"
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import {Link} from "react-router-dom"

const Cardcreation = ({el}) => {
  return (
    <div>
        <Card style={{ width: '18rem' }}>
        <Card.Img variant="top" src="holder.js/100px180?text=Image cap" />
        <Card.Body>
            <Card.Title>{el.title}</Card.Title>
            <Card.Text>
                {el.description}
          
            </Card.Text>
        </Card.Body>
        <ListGroup className="list-group-flush">
            <ListGroup.Item>{el.rating}</ListGroup.Item>
        </ListGroup>
        <Card.Body>
            <Card.Link href="#">{el.posterURL}</Card.Link>
            <Card.Link href="#"><Link to={`/trailer/${el.title}`}>trailer</Link></Card.Link>
        </Card.Body>
        </Card>



    </div>
  )
}

export default Cardcreation