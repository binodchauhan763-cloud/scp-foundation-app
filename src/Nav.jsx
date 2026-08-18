import { NavLink } from 'react-router-dom';

function Nav() {
  const linkStyle = ({ isActive }) => ({
    color: isActive ? '#b71c1c' : '#ffffff',
    fontWeight: isActive ? 'bold' : 'normal',
    margin: '0 15px',
    textDecoration: 'none'
  });

  return (
    <nav style={{ padding: '15px', backgroundColor: '#1e1e1e', textAlign: 'center', marginBottom: '20px' }}>
      <NavLink to="/" style={linkStyle}>Home</NavLink> |
      <NavLink to="/PageOne" style={linkStyle}>Page One</NavLink> |
      <NavLink to="/PageTwo" style={linkStyle}>Page Two</NavLink>
    </nav>
  );
}

export default Nav;