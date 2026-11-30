import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import API from '../api';

function Complaint() {
  const [complaint, setComplaint] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/send-complaint', { complaint });
      navigate('/?status=complaint-success');
    } catch {
      navigate('/?status=complaint-error');
    }
  };

  return (
    <div className="all" style={{ backgroundColor: 'rgba(255,255,255,0.89)', width: '100vw', overflow: 'hidden' }}>
      <Navbar activePage="/complaint" />

      <div className="complaint" style={{ marginTop: '12px' }}>
        <div className="container">
          <h1 className="h12">Submit Complaint</h1>
          <p className="p">We are sorry for any inconvenience. Please feel free to write your complaint here.</p>
          <form onSubmit={handleSubmit}>
            <textarea
              name="complaint"
              placeholder="Write your complaint here..."
              required
              value={complaint}
              onChange={(e) => setComplaint(e.target.value)}
            ></textarea>
            <br />
            <button className="buttoni" type="submit">Send Complaint</button>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Complaint;
