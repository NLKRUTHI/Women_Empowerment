import React from 'react';
import { Container, Card } from 'react-bootstrap';

function Gynecology() {
  return (
    <Container>
      <h2>Gynecology</h2>
      <Card>
        <Card.Body>
          <Card.Title>Routine Check-ups</Card.Title>
          <Card.Text>
            Information on routine gynecological check-ups and what to expect.
          </Card.Text>
        </Card.Body>
      </Card>
      {/* Add more cards or content here */}
    </Container>
  );
}

export default Gynecology;
