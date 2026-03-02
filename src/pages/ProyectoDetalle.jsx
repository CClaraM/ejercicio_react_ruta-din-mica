import { Button, Card, Badge } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";

export default function ProyectoDetalle() {
  const { codigo } = useParams();
  const navigate = useNavigate();

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <Card.Title>
          Proyecto Detalle <Badge bg="dark">{codigo}</Badge>
        </Card.Title>

        <Card.Text className="mt-3">
          El código viene desde la ruta dinámica <code>/proyectos/:codigo</code>.
        </Card.Text>

        <Button variant="outline-secondary" onClick={() => navigate(-1)}>
          Volver
        </Button>
      </Card.Body>
    </Card>
  );
}