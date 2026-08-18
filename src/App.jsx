import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Nav from './Nav';
import PageOne from './PageOne';
import PageTwo from './PageTwo';
import scpData from './data/scpData.json';

function Home() {
  const [selectedScp, setSelectedScp] = useState(scpData[0]);

  const getClassBadgeStyle = (scpClass) => {
    const classStr = (scpClass || '').toLowerCase();
    if (classStr.includes('safe')) return { backgroundColor: '#2e7d32', color: '#fff' };
    if (classStr.includes('keter')) return { backgroundColor: '#c62828', color: '#fff' };
    return { backgroundColor: '#f57c00', color: '#fff' }; // Euclid / Default
  };

  const currentClass = selectedScp.class || selectedScp.class_name || selectedScp.objectClass || 'Euclid';

  return (
    <div style={{ textAlign: 'center', padding: '20px', maxWidth: '900px', margin: '0 auto', color: '#e0e0e0' }}>
      <h1 style={{ fontSize: '2rem', letterSpacing: '1px' }}>SCP Foundation Subject Database</h1>

      {/* Subject Navigation Buttons */}
      <div style={{ marginBottom: '25px', display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '8px' }}>
        {scpData.map((scp) => (
          <button
            key={scp.item}
            onClick={() => setSelectedScp(scp)}
            style={{
              padding: '10px 18px',
              cursor: 'pointer',
              backgroundColor: selectedScp.item === scp.item ? '#b71c1c' : '#222',
              color: '#fff',
              border: selectedScp.item === scp.item ? '2px solid #ff3333' : '1px solid #444',
              borderRadius: '6px',
              fontWeight: 'bold',
              transition: 'all 0.2s ease'
            }}
          >
            {scp.item}
          </button>
        ))}
      </div>

      {/* SCP Detail Display */}
      {selectedScp && (
        <div style={{ backgroundColor: '#181818', padding: '25px', borderRadius: '10px', border: '1px solid #333' }}>
          <h2 style={{ margin: '0 0 10px 0', fontSize: '2.2rem' }}>{selectedScp.item}</h2>
          
          {/* Object Class Badge */}
          <div style={{ marginBottom: '20px' }}>
            <span style={{
              padding: '6px 14px',
              borderRadius: '20px',
              fontWeight: 'bold',
              fontSize: '0.95rem',
              display: 'inline-block',
              ...getClassBadgeStyle(currentClass)
            }}>
              Object Class: {currentClass}
            </span>
          </div>

          {/* SCP Image */}
          {selectedScp.image && (
            <img
              src={selectedScp.image}
              alt={selectedScp.item}
              style={{
                width: '100%',
                maxWidth: '600px',
                maxHeight: '400px',
                objectFit: 'cover',
                borderRadius: '8px',
                border: '2px solid #444',
                margin: '15px 0'
              }}
            />
          )}

          {/* Content Details */}
          <section style={{ textAlign: 'left', marginTop: '20px', lineHeight: '1.6' }}>
            <div style={{ backgroundColor: '#222', padding: '15px 20px', borderRadius: '8px', marginBottom: '15px' }}>
              <h3 style={{ color: '#b71c1c', marginTop: 0 }}>Special Containment Procedures</h3>
              <p style={{ margin: 0 }}>{selectedScp.procedures}</p>
            </div>

            <div style={{ backgroundColor: '#222', padding: '15px 20px', borderRadius: '8px' }}>
              <h3 style={{ color: '#b71c1c', marginTop: 0 }}>Description</h3>
              <p style={{ margin: 0 }}>{selectedScp.description}</p>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <Router>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/PageOne" element={<PageOne />} />
        <Route path="/PageTwo" element={<PageTwo />} />
      </Routes>
    </Router>
  );
}

export default App;