import { Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function Servicios() {
  const navigate = useNavigate();

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <Card.Title>Servicios</Card.Title>
        <Card.Text>
          Aquí listarías servicios. (Ej: mantenimiento, desarrollo, soporte, etc.)
        </Card.Text>

        <Button variant="secondary" onClick={() => navigate("/")}>
          Volver al Dashboard
        </Button>
      </Card.Body>
    </Card>
  );
}