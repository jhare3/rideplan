import { ReactNode } from 'react';
import Navbar from './Navbar';
import { Container } from 'react-bootstrap';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <>
      <Navbar />
      {/* Mobile-friendly container */}
      <Container fluid="sm" className="mt-4">
        {children}
      </Container>
    </>
  );
};

export default Layout;
