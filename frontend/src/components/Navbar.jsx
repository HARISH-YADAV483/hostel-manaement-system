import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar({ activePage }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleAuthClick = () => {
    if (user) {
      navigate('/pro');
    } else {
      navigate('/login');
    }
  };

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/chatroom', label: 'Chatroom' },
    { path: '/mess', label: 'Mess & Food' },
    { path: '/facilities', label: 'Facilities' },
    { path: '/complaint', label: 'Complaint Box' },
    { path: '/superfood', label: 'Superfoods of India' },
  ];

  return (
    <>
      {/* Desktop Nav */}
      <div className="jip">
        <div className="nav">
          <div className="lefto">
            <div className="up">
              <h1 className="H1">CHAKHARDHAR BHAWAN</h1>
            </div>
            <div className="down">
              <ul className="mrzio">
                {navItems.map((item) => (
                  <li key={item.path} className={activePage === item.path ? 'vb' : ''}>
                    <Link
                      to={item.path}
                      className="iteml"
                      style={activePage === item.path ? { borderBottom: '2px solid rgb(49, 49, 49)' } : {}}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="righto">
            <button type="button" className="btn btn-outline-success" onClick={handleAuthClick}>
              {user ? 'PRO' : 'Login'}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Bootstrap Nav */}
      <nav className="navbar navbar-expand-lg navbar-light bg-light" style={{ position: 'sticky', top: 0, zIndex: 1000 }}>
        <div className="container-fluid">
          <Link className="navbar-brand" to="/" style={{ fontFamily: 'Raleway Dots', color: 'green' }}>
            Chakhardhar Bhawan
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {navItems.map((item) => (
                <li className="nav-item" key={item.path}>
                  <Link
                    className={`nav-link ${activePage === item.path ? 'active' : ''}`}
                    to={item.path}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="d-flex">
              <button type="button" className="btn btn-outline-success" onClick={handleAuthClick}>
                {user ? 'PRO' : 'Login'}
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
