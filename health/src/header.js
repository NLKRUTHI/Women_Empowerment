import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar, Nav } from 'react-bootstrap';

function Header() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Navbar.Brand as={Link} to="/">Women Health Services</Navbar.Brand>
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="mr-auto">
          <Nav.Link as={Link} to="/gynecology">Gynecology</Nav.Link>
          <Nav.Link as={Link} to="/maternity-care">Maternity Care</Nav.Link>
          <Nav.Link as={Link} to="/mental-health">Mental Health</Nav.Link>
          <Nav.Link as={Link} to="/nutrition">Nutrition</Nav.Link>
          <Nav.Link as={Link} to="/fitness">Fitness</Nav.Link>
          <Nav.Link as={Link} to="/screening-diagnostics">Screening & Diagnostics</Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  );
}

export default Header;
