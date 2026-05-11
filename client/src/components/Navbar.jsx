import { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { PiPlantBold, PiSignOutBold } from 'react-icons/pi';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        <PiPlantBold size={32} />
        ArchanaAgro
      </Link>
      
      <div className="nav-links">
        {user ? (
          <>
            <Link 
              to="/dashboard" 
              className={`nav-item ${location.pathname === '/dashboard' ? 'active' : ''}`}
            >
              Analyze
            </Link>
            <Link 
              to="/history" 
              className={`nav-item ${location.pathname === '/history' ? 'active' : ''}`}
            >
              History
            </Link>
            <div style={{ width: '1px', height: '20px', background: 'var(--border-color)', margin: '0 10px' }}></div>
            <span style={{ color: 'var(--text-primary)', fontWeight: 'bold' }}>
              Hi, {user.name.split(' ')[0]}
            </span>
            <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.9rem' }}>
              <PiSignOutBold size={18} />
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-item">Login</Link>
            <Link to="/signup" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>Get Started</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
