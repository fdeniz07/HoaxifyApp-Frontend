import {
  Button,
  ButtonGroup,
  ButtonToolbar,
  Container,
  Image,
  Nav,
  Navbar,
  Form,
} from "react-bootstrap";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import logo from "@/assets/hoaxify.png";

export function NavBar() {
  const { t } = useTranslation();

  return (
    <Navbar bg="dark" data-bs-theme="dark" expand="lg" className="shadow mb-2">
      <Container fluid className="justify-content-start d-flex">
        <Navbar.Brand as={Link} to="/" className="nav-link">
          <Image src={logo} alt="Hoaxify" width={80} />
          Hoaxify
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbarScroll" />

        <Navbar.Collapse id="navbarScroll">
          <Nav className="me-auto my-2 my-lg-0" navbarScroll>
            <Nav.Link as={Link} to="/">
              Home
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>

      <Container fluid className="justify-content-end d-flex">
        <Form className="d-flex">
          <Form.Control
            type="search"
            placeholder={t("search")}
            className="me-1"
            aria-label="Search"
          />
        </Form>

        <ButtonToolbar>
          <ButtonGroup className="d-flex">
            <Button variant="outline-success">{t("search")}</Button>

            <Button
              as={Link}
              to="/login"
              variant="outline-warning"
              className="text-center mx-2 d-inline-block text-truncate"
            >
              {t("login")}
            </Button>

            <Button
              as={Link}
              to="/signup"
              variant="outline-primary"
              className="text-center d-inline-block text-truncate"
            >
              {t("signUp")}
            </Button>
          </ButtonGroup>
        </ButtonToolbar>
      </Container>
    </Navbar>
  );
}
