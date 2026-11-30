import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Superfood() {
  return (
    <div className="all" style={{ backgroundColor: 'rgba(255,255,255,0.89)', width: '100vw', overflow: 'hidden' }}>
      <Navbar activePage="/superfood" />

      <div className="roomallowhead">
        <h1 className="H11" style={{ marginLeft: '12px', marginBottom: '0px' }}>Superfoods of India</h1>
        <div className="llok" style={{ marginTop: '0px' }}>
          <div className="phokoi">
            <img src="/images/image copy 2.png" alt="Superfoods" loading="lazy" />
          </div>
          <div className="llok-content">
            <p className="platepnna">
              India's culinary landscape is a vibrant mosaic defined by its Geographical Indication (GI) tagged treasures, each narrating a story of soil, soul, and tradition. From the fragrant, elongated grains of Basmati rice grown in the Himalayan foothills to the sun-kissed sweetness of Ratnagiri Alphonso mangoes, these foods are more than sustenance; they are heritage.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Superfood;
