import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import API from '../api';

function Mess() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', rollnumber: '', cntcnumber: '', place: '', startDate: '', endDate: '', totalDays: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/add-entry', form);
      navigate('/?success=rebate');
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to submit (please log in first)');
    }
  };

  return (
    <div className="all" style={{ backgroundColor: 'rgba(255,255,255,0.89)', width: '100vw', overflow: 'hidden' }}>
      <Navbar activePage="/mess" />

      <div className="messintro">
        <div className="platephoto"><img src="/images/plate.jpeg" alt="Plate" className="platephoto" /></div>
        <div className="platepage">
          <div className="headplate">
            <h1 className="H11">Mess & Food</h1>
            <div className="underline"></div>
          </div>
          <p className="platepnna" style={{ fontFamily: "'Raleway', sans-serif" }}>
            Mess and food often go hand in hand, revealing much about daily life and human behavior. When people cook or eat, small spills, scattered crumbs, and unwashed dishes naturally appear, showing that food is meant to be enjoyed, not feared. A messy kitchen can reflect creativity and comfort, where recipes are adjusted, flavors are tested, and meals are made with care rather than perfection.
          </p>
        </div>
      </div>

      <div className="rebatef">
        <div className="form-container">
          <h1 className="h1">Mess Rebate Application</h1>
          <p className="subtitle">Fill this form before going home to apply for mess rebate</p>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Student Name</label>
              <input type="text" id="name" name="name" required value={form.name} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="rollnumber">Roll Number</label>
              <input type="text" id="rollnumber" name="rollnumber" required value={form.rollnumber} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="cntcnumber">Contact Number</label>
              <input type="text" id="cntcnumber" name="cntcnumber" required value={form.cntcnumber} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="place">Place Visited</label>
              <input type="text" id="place" name="place" required value={form.place} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="startDate">Start Date</label>
              <input type="date" id="startDate" name="startDate" required value={form.startDate} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="endDate">End Date</label>
              <input type="date" id="endDate" name="endDate" required value={form.endDate} onChange={handleChange} />
            </div>
            <div className="form-group full-width">
              <label htmlFor="totalDays">Total Days Away</label>
              <input type="number" id="totalDays" name="totalDays" required value={form.totalDays} onChange={handleChange} />
            </div>
            <div className="form-group full-width">
              <button className="btnuu" type="submit">Submit Rebate Request</button>
            </div>
          </form>
        </div>
      </div>

      <div className="menumess" style={{ margin: 0, padding: 0, marginBottom: '23px' }}>
        <img src="/images/messmenu.png" alt="Mess Menu" style={{ width: '90vw', marginRight: '5vw', marginLeft: '5vw' }} />
      </div>

      <Footer />
    </div>
  );
}

export default Mess;
