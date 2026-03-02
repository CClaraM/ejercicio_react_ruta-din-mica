import { Card, ListGroup } from "react-bootstrap";

export default function Portafolio() {
  return (
    <Card className="shadow-sm">
      <Card.Body>
        <Card.Title>Portafolio</Card.Title>
        <Card.Text>Ejemplo de items:</Card.Text>
      </Card.Body>

      <ListGroup variant="flush">
        <ListGroup.Item>Proyecto A - Control de acceso</ListGroup.Item>
        <ListGroup.Item>Proyecto B - Inventario</ListGroup.Item>
        <ListGroup.Item>Proyecto C - Automatización</ListGroup.Item>
      </ListGroup>
    </Card>
  );
}