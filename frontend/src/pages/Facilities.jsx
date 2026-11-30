import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Facilities() {
  return (
    <div className="all" style={{ backgroundColor: 'rgba(255,255,255,0.89)', width: '100vw', overflow: 'hidden' }}>
      <Navbar activePage="/facilities" />

      <div className="support">
        <div className="supportcontent">
          <h2>Room allocations</h2>
          <img src="/images/309.jpeg" alt="Room allocation" loading="lazy" />
          <p>For the academic session 2025–26, this hostel has been primarily allotted to first-year (fresher) students. The hostel mainly accommodates students from IT, CSE, Production Engineering, AIDS, and AIML branches. Each room is designed to accommodate three students. In total, the hostel has 90 rooms and can accommodate more than 250 students.</p>
        </div>
      </div>

      <div className="support">
        <h2 className="supporthead">Facilities and Support</h2>
        <div className="supportcontent">
          <h2>Indoor Sports</h2>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Recusandae saepe illo perferendis blanditiis sequi!</p>
          <img src="/images/image.png" alt="Indoor Sports" />
        </div>
        <div className="supportcontent">
          <h2>Outdoor Sports</h2>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Recusandae saepe illo perferendis blanditiis sequi!</p>
          <img src="/images/imagecopy.png" alt="Outdoor Sports" />
        </div>
        <div className="supportcontent">
          <h2>Parking</h2>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Recusandae saepe illo perferendis blanditiis sequi!</p>
          <img src="/images/image copy.png" alt="Parking" />
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Facilities;
