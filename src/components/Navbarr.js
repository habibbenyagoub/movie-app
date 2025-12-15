import React from 'react'
import "./navbarr.css";
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
function Navbarr() {
  return (
    <>
    <Navbar expand="lg" className="ea-navbar" sticky="top">
      <Container fluid className="mycontainer">

        {/* Brand */}
        <Navbar.Brand href="#" className="ea-brand">
          MOVIES CLUB
        </Navbar.Brand>

        {/* Toggle */}
        <Navbar.Toggle aria-controls="navbarScroll" className="ea-toggle"/>

        <Navbar.Collapse id="navbarScroll">

          {/* Nav Links */}
          <Nav className="me-auto my-2 my-lg-0 ea-nav" navbarScroll>

            <NavDropdown title="ABOUT" id="about" className="ea-dropdown">
              <NavDropdown.Item href="#action3">About</NavDropdown.Item>
              <NavDropdown.Item href="#action4">Another Action</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action5">Something Else</NavDropdown.Item>
            </NavDropdown>

            <NavDropdown title="FEATURES" id="features" className="ea-dropdown">
              <NavDropdown.Item href="#action3">Features</NavDropdown.Item>
              <NavDropdown.Item href="#action4">More</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action5">Extra</NavDropdown.Item>
            </NavDropdown>

            <Nav.Link href="#news" className="ea-link">NEWS</Nav.Link>

            <NavDropdown title="COMMUNITY" id="community" className="ea-dropdown">
              <NavDropdown.Item href="#action3">Community</NavDropdown.Item>
              <NavDropdown.Item href="#action4">More</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action5">Extra</NavDropdown.Item>
            </NavDropdown>

            <Nav.Link href="#feedback" className="ea-link">MOVIES</Nav.Link>
            <Nav.Link href="#ratings" className="ea-link">RATINGS</Nav.Link>

          </Nav>

          {/* Search */}
          <Form className="d-flex ea-search">
            <Form.Control
              type="search"
              placeholder="Search your best movie"
              className="me-2 ea-search-input"
            />
            <Button className="ea-search-btn">Search</Button>
          </Form>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  
    
    
    
    </>
  )
}

export default Navbarr