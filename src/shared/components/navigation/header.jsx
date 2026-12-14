import styled from 'styled-components';

// 1. Define styled components outside the render function
const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #1a1a1a;
  color: #ffffff;
  position: sticky;
  top: 0;
  z-index: 100;
`;

const Logo = styled.a`
  font-size: 1.5rem;
  font-weight: bold;
  color: #ffffff;
  text-decoration: none;
`;

const Nav = styled.nav`
  display: flex;
  gap: 1.5rem;
`;

const NavLink = styled.a`
  color: #cccccc;
  text-decoration: none;
  font-size: 1rem;
  transition: color 0.2s ease-in-out;

  &:hover {
    color: #ffffff;
  }
`;

const HeaderLogo = styled.img`
  height: 50px;
  width: 50px;
`



// 2. Assemble them inside your React component
export default function Header() {
  return (
    <HeaderContainer>
      <Logo href="/"><HeaderLogo src='src/assets/headerLogo.svg' /></Logo>
      <Nav>
        <NavLink href="/about">About</NavLink>
        <NavLink href="/services">Services</NavLink>
        <NavLink href="/contact">Contact</NavLink>
      </Nav>
    </HeaderContainer>
  );
}
