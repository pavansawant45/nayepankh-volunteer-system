import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="navbar-brand">
          🌱 NayePankh Foundation
        </Link>
        <div className="navbar-links">
          <Link to="/">Home</Link>
          {!user && (
            <>
              <Link to="/login">Volunteer Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Register
              </Link>
            </>
          )}
          {user && user.role === 'volunteer' && (
            <>
              <Link to="/dashboard">My Dashboard</Link>
              <Link to="/events">Events</Link>
              <button onClick={handleLogout}>Logout</button>
            </>
          )}
          {user && user.role === 'admin' && (
            <>
              <Link to="/admin">Admin Dashboard</Link>
              <Link to="/admin/events">Manage Events</Link>
              <button onClick={handleLogout}>Logout</button>
            </>
          )}
          {!user && <Link to="/admin/login">Admin</Link>}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
