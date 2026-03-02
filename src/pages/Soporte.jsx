import { Alert, Card } from "react-bootstrap";

export default function Soporte() {
  return (
    <Card className="shadow-sm">
      <Card.Body>
        <Card.Title>Soporte</Card.Title>
        <Alert variant="info" className="mb-0">
          Si necesitas ayuda, escribe al soporte o revisa la documentación.
        </Alert>
      </Card.Body>
    </Card>
  );
}