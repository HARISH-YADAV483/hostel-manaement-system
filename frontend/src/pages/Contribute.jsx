import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import API from '../api';

function Contribute() {
  const [records, setRecords] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [notifFile, setNotifFile] = useState(null);
  const [announceFile, setAnnounceFile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const proToken = localStorage.getItem('proToken');
    const headers = proToken ? { 'x-pro-token': proToken } : {};

    const checkAccess = async () => {
      try {
        const { data } = await API.get('/pro-status', { headers });
        if (!data.proAccess) navigate('/pro');
      } catch { navigate('/pro'); }
    };
    checkAccess();

    API.get('/records', { headers }).then(res => setRecords(res.data)).catch(() => {});
    API.get('/complaints', { headers }).then(res => setComplaints(res.data)).catch(() => {});
  }, [navigate]);

  const uploadFile = async (file, endpoint) => {
    if (!file) return;
    const formData = new FormData();
    formData.append('pdf', file);
    const proToken = localStorage.getItem('proToken');
    try {
      await API.post(endpoint, formData, { headers: { 'Content-Type': 'multipart/form-data', ...(proToken && { 'x-pro-token': proToken }) } });
      alert('Uploaded successfully!');
    } catch { alert('Upload failed'); }
  };

  return (
    <div className="all" style={{ backgroundColor: 'rgba(255,255,255,0.89)', width: '100vw', overflow: 'hidden' }}>
      <Navbar activePage="" />

      <div className="contributecontent" style={{ padding: '20px' }}>
        <h2>Upload Notifications PDF</h2>
        <input type="file" accept="application/pdf" onChange={e => setNotifFile(e.target.files[0])} />
        <button onClick={() => uploadFile(notifFile, '/upload-notification')} style={{ marginLeft: '10px' }}>Upload</button>

        <h2 style={{ marginTop: '20px' }}>Upload Announcement PDF</h2>
        <input type="file" accept="application/pdf" onChange={e => setAnnounceFile(e.target.files[0])} />
        <button onClick={() => uploadFile(announceFile, '/upload-announcement')} style={{ marginLeft: '10px' }}>Upload Announcement</button>

        <h2 style={{ marginTop: '30px' }}>Mess Records</h2>
        <div className="table-container">
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={thStyle}>Name</th><th style={thStyle}>Roll Number</th><th style={thStyle}>Contact</th>
                <th style={thStyle}>Place</th><th style={thStyle}>Start Date</th><th style={thStyle}>End Date</th>
                <th style={thStyle}>Total Days</th><th style={thStyle}>Time</th><th style={thStyle}>Email</th>
              </tr>
            </thead>
            <tbody>
              {records.length > 0 ? records.map((r, i) => (
                <tr key={i}>
                  <td style={tdStyle}>{r.name}</td><td style={tdStyle}>{r.rollnumber}</td><td style={tdStyle}>{r.cntcnumber}</td>
                  <td style={tdStyle}>{r.place}</td><td style={tdStyle}>{r.startDate}</td><td style={tdStyle}>{r.endDate}</td>
                  <td style={tdStyle}>{r.totalDays}</td><td style={tdStyle}>{r.uploadTime}</td><td style={tdStyle}>{r.email}</td>
                </tr>
              )) : <tr><td colSpan="9" style={tdStyle}>No data</td></tr>}
            </tbody>
          </table>
        </div>

        <h2 style={{ marginTop: '30px' }}>Complaints</h2>
        <div className="table-container">
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={thStyle}>Email</th><th style={thStyle}>Complaint</th><th style={thStyle}>Time</th>
              </tr>
            </thead>
            <tbody>
              {complaints.length > 0 ? complaints.map((c, i) => (
                <tr key={i}>
                  <td style={tdStyle}>{c.email}</td><td style={tdStyle}>{c.complaintText}</td><td style={tdStyle}>{c.uploadTime}</td>
                </tr>
              )) : <tr><td colSpan="3" style={tdStyle}>No complaints</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      <Footer />
    </div>
  );
}

const thStyle = { border: '1px solid #000', padding: '8px', textAlign: 'center', fontWeight: 'bold' };
const tdStyle = { border: '1px solid #000', padding: '8px', textAlign: 'center' };

export default Contribute;
