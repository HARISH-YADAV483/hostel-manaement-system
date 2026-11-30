import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer reveal" style={{ backgroundColor: 'rgb(46, 46, 46)', color: 'grey', marginTop: '12px' }}>
      <div className="footer-container">
        <div className="footer-col">
          <h3 style={{ marginTop: '12px', textDecoration: 'underline', color: 'grey' }}>ABOUT US</h3>
          <p>
            Official Website of Hostel 3, NIT KKR
            <br />
            Developed by Harish Puhaniya
          </p>
          <ul className="contact">
            <li>
              <a href="https://maps.app.goo.gl/zq5dKq15gZLvgG4i7" style={{ color: 'grey' }}>
                📍 Hostel 3, NIT KKR, Thanesor, 136119
              </a>
            </li>
            <li>📞 +91 12345-67890</li>
            <li>✉️ h3@nitkkr.ac.in</li>
          </ul>
          <div className="social">
            <a href="#">🐦</a>
            <a href="#">📘</a>
            <a href="#">📺</a>
            <a href="#">📸</a>
            <a href="#">💼</a>
          </div>
        </div>
        <div className="footer-col">
          <h3 style={{ marginTop: '12px', textDecoration: 'underline', color: 'grey' }}>USEFUL LINK</h3>
          <ul>
            <li><Link to="/" style={{ color: 'grey' }}>Home</Link></li>
            <li><Link to="/" style={{ color: 'grey' }}>About Us</Link></li>
            <li><Link to="/facilities" style={{ color: 'grey' }}>Sports</Link></li>
            <li><Link to="/" style={{ color: 'grey' }}>Cult</Link></li>
            <li><Link to="/mess" style={{ color: 'grey' }}>Mess</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
