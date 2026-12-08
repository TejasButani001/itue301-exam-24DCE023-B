import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CalendarPlus, ClipboardList, LogOut, Stethoscope } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

function NavBar() {
  const { user, token, role, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Stethoscope size={20} />
        <Link to="/" className="brand-link">
          MediSlot
        </Link>
      </div>

      <div className="navbar-links">
        {!token && (
          <Link to="/" className="nav-link">
            Login
          </Link>
        )}

        {token && role !== 'doctor' && (
          <>
            <Link to="/book" className="nav-link">
              <CalendarPlus size={16} /> Book Appointment
            </Link>
            <Link to="/my-appointments" className="nav-link">
              <ClipboardList size={16} /> My Appointments
            </Link>
          </>
        )}

        {token && role === 'doctor' && (
          <Link to="/doctor" className="nav-link">
            <Stethoscope size={16} /> Doctor Panel
          </Link>
        )}

        {token && (
          <div className="navbar-user">
            <span className="user-badge">
              {user?.name} ({role})
            </span>
            <button type="button" onClick={handleLogout} className="btn-logout">
              <LogOut size={15} /> Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default NavBar;
