import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { token, logout } = useAuth();
  return (
    <nav>
      <strong>Account</strong>
      <div>
        {token ? (
          <><NavLink to="/profile">Profile</NavLink><button className="link" onClick={logout}>Log out</button></>
        ) : (
          <><NavLink to="/login">Log in</NavLink><NavLink to="/register">Register</NavLink></>
        )}
      </div>
    </nav>
  );
}