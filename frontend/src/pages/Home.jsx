import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Popup from '../components/Popup';
import API, { BACKEND_URL } from '../api';

function Home() {
  const [searchParams] = useSearchParams();
  const [popupMessage, setPopupMessage] = useState('');
  const [showReadMore, setShowReadMore] = useState(false);
  const [announcements, setAnnouncements] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [faqOpen, setFaqOpen] = useState({});
  const [expandedCard, setExpandedCard] = useState(null);

  const faqData = [
    { id: 'timings', question: '1. What is the closing timing of the main-gate in the hostel?', answer: 'There are no strict rule of timings of the hostle gates. Students can go to library during any time interval of the day. But the offficiall timing of the main gate is about 10:00 pm' },
    { id: 'parking', question: '2. Can we park bike and cycles inside the hostel?', answer: 'You can park your bicycles inside the hostle but any other automobile is strictly prohibited even you are not allowed to ride bikes inside the Nit campuss.' },
    { id: 'custom', question: '3. Limit of customization in room?', answer: 'You are allowed to paste posters on the walls but drilling is strictly not allowed there are fine if such activity is observed by any other sudent.' },
    { id: 'electric', question: '4. Electrical appliances are allowed or not?', answer: 'heavy electric appliances like a.c. are strictly not allowed but other small electric are allowed (including coller).' },
    { id: 'bathroom', question: '5. What is the conditions of bathrooms inside the hostel?', answer: 'The conditions are really good.' },
  ];

  const wardenCards = [
    { name: 'Rahul Sharma(Chief warden)', text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis fugiat quasi voluptate voluptatibus natus vel, a adipisci vitae eius, nobis minus nesciunt quam.' },
    { name: 'Anjali Verma(warden H-3)', text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit voluptas possimus eius cumque eum error iusto, exercitationem aut, vel veritatis porro, earum itaque!' },
    { name: 'Aman Gupta(Mess H-3)', text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem dolores, nisi labore unde placeat praesentium aut, aperiam modi illo eligendi similique explicabo sit a provident.' },
  ];

  useEffect(() => {
    const status = searchParams.get('status');
    const success = searchParams.get('success');
    if (status === 'complaint-success') setPopupMessage('Complaint sent successfully!');
    if (status === 'complaint-error') setPopupMessage('Complaint submission failed. Please try again.');
    if (success === 'rebate') setPopupMessage('Rebate filled successfully ✅');
    if (status || success) {
      window.history.replaceState({}, document.title, '/');
    }
  }, [searchParams]);

  useEffect(() => {
    API.get('/announcements').then(res => setAnnouncements(res.data)).catch(() => {});
    API.get('/notifications').then(res => setNotifications(res.data)).catch(() => {});
  }, []);

  const toggleFaq = (id) => {
    setFaqOpen(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleCard = (index) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  return (
    <div className="all" style={{ backgroundColor: 'rgba(255, 255, 255, 0.89)', width: '100vw', overflow: 'hidden' }}>
      <Navbar activePage="/" />

      <Popup message={popupMessage} onClose={() => setPopupMessage('')} />

      {/* Carousel */}
      <div id="carouselExampleCaptions" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2"></button>
        </div>
        <div className="carousel-inner">
          {[0, 1, 2].map(i => (
            <div className={`carousel-item ${i === 0 ? 'active' : ''}`} key={i}>
              <img src="/images/img2.jpeg" className="d-block imgo" alt="Hostel" />
              <div className="carousel-caption d-none d-md-block">
                <h5>Slide {i + 1}</h5>
                <p>Representative placeholder content for slide {i + 1}.</p>
              </div>
            </div>
          ))}
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
        </button>
      </div>

      {/* Introduction */}
      <div className="introduction">
        <h2>Introduction</h2>
        <p className="po" style={{ color: 'rgb(37, 37, 37)', fontFamily: "'Raleway', sans-serif" }}>
          This platform has been specially developed for the welfare, support, and overall benefit of the students of Chakhardhar Bhawan. At National Institute of Technology, Kurukshetra, Chakhardhar Bhawan is officially known as Hostel Number H-3. For the academic session 2025–26, this hostel has been primarily allotted to first-year (fresher) students of the institute.
          {!showReadMore && (
            <button type="button" className="btn btn-success" style={{ height: '23px', marginLeft: '8px', lineHeight: '1' }} onClick={() => setShowReadMore(true)}>
              Read More
            </button>
          )}
        </p>
        {showReadMore && (
          <div className="readmore po" style={{ fontFamily: "'Raleway', sans-serif", display: 'block' }}>
            This allocation encourages interaction and collaboration among students from closely related technical disciplines. Chakhardhar Bhawan has 90 rooms and can accommodate more than 250 students.
          </div>
        )}
      </div>

      {/* Announcements & Notifications */}
      <div className="noti">
        <div className="killu reveal killul">
          <div className="head">Announcements</div>
          <div className="beech" style={{ padding: '10px', maxHeight: '200px', overflow: 'auto' }}>
            <ul>
              {announcements.length > 0 ? announcements.map((a, i) => (
                <li key={i}><a href={`${BACKEND_URL}${a.url}`} target="_blank" rel="noreferrer">{a.name}</a></li>
              )) : <li>No announcements yet</li>}
            </ul>
          </div>
          <div className="end"><a href="#announcements" style={{ textDecoration: 'none', color: 'rgb(10, 92, 10)' }}>view all --&gt;</a></div>
        </div>
        <div className="killu reveal killur">
          <div className="head">Notifications</div>
          <div className="beech" style={{ padding: '10px', maxHeight: '200px', overflow: 'auto' }}>
            <ul>
              {notifications.length > 0 ? notifications.map((n, i) => (
                <li key={i}><a href={`${BACKEND_URL}${n.url}`} target="_blank" rel="noreferrer">{n.name}</a></li>
              )) : <li>No notifications yet</li>}
            </ul>
          </div>
          <div className="end"><a href="#notifications" style={{ textDecoration: 'none', color: 'rgb(10, 92, 10)' }}>view all --&gt;</a></div>
        </div>
      </div>

      {/* Direct Messages */}
      <div className="maincon">
        <h2 className="ha">Direct Messages</h2>
        <div className="container">
          {wardenCards.map((card, i) => (
            <div className={`card ${expandedCard === i ? 'expanded' : 'collapsed'} reveal`} key={i}>
              <div className="image-section">
                <img src="/images/warden 2.jpeg" className="avatar" alt="Warden" />
                <div className="caption">
                  <img src="https://cdn-icons-png.flaticon.com/512/847/847969.png" alt="" />
                  {card.name}
                </div>
                <button className="btni" onClick={() => toggleCard(i)}>
                  {expandedCard === i ? 'Show Less' : 'Read More'}
                </button>
              </div>
              <div className="content">{card.text}</div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQs */}
      <div className="saluu">
        <div className="faqcontainer" style={{ textDecoration: 'underline' }}>Quick FAQs</div>
        <hr />
        {faqData.map((faq) => (
          <div key={faq.id}>
            <div className="itemii" onClick={() => toggleFaq(faq.id)} style={{ cursor: 'pointer' }}>
              {faq.question} <span style={{ marginLeft: '9px' }}>⬇</span>
            </div>
            <div className="timiexplain itemii" style={{ color: 'rgb(91, 91, 91)' }}>
              {faqOpen[faq.id] ? faq.answer : ''}
            </div>
            <hr />
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
}

export default Home;
