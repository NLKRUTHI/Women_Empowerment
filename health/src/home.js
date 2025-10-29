import React from 'react';
import { Container, Jumbotron } from 'react-bootstrap';

function Home() {
  return (
    <Container>
      <Jumbotron className="mt-3">
        <h1>Welcome to Women Health Services</h1>
        <p>
          Your go-to resource for women's health, including gynecology, maternity care, mental health, nutrition, fitness, and more.
        </p>
      </Jumbotron>
    </Container>
  );
}

export default Home;
