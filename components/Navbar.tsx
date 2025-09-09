// components/Navbar.tsx
import Link from 'next/link';
import { Navbar as BsNavbar, Nav, Container } from 'react-bootstrap';

const Navbar: React.FC = () => {
  return (
    <BsNavbar bg="dark" variant="dark" expand="lg">
      <Container>
        <BsNavbar.Brand href="/">RidePlan</BsNavbar.Brand>
        <BsNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BsNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Link href="/" passHref legacyBehavior>
              <Nav.Link>Dashboard</Nav.Link>
            </Link>
            <Link href="/weather" passHref legacyBehavior>
              <Nav.Link>Weather</Nav.Link>
            </Link>
            <Link href="/schedules" passHref legacyBehavior>
              <Nav.Link>Schedules</Nav.Link>
            </Link>
            <Link href="/usage" passHref legacyBehavior>
              <Nav.Link>Usage</Nav.Link>
            </Link>
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
};

export default Navbar;
