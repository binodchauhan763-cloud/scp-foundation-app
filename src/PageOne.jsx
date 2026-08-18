function PageOne() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', color: '#e0e0e0', textAlign: 'left' }}>
      <h1 style={{ borderBottom: '2px solid #b71c1c', paddingBottom: '10px' }}>SCP Object Classes Guide</h1>
      <p>Object classes are assigned to anomaly entries based on containment difficulty and required resources.</p>
      
      <div style={{ backgroundColor: '#1e1e1e', padding: '15px', borderRadius: '8px', marginBottom: '15px', borderLeft: '5px solid #2e7d32' }}>
        <h3 style={{ color: '#81c784', margin: '0 0 5px 0' }}>Safe</h3>
        <p style={{ margin: 0 }}>Anomalies that are easily contained or well-understood, requiring minimal special protocols.</p>
      </div>

      <div style={{ backgroundColor: '#1e1e1e', padding: '15px', borderRadius: '8px', marginBottom: '15px', borderLeft: '5px solid #f57c00' }}>
        <h3 style={{ color: '#ffb74d', margin: '0 0 5px 0' }}>Euclid</h3>
        <p style={{ margin: 0 }}>Anomalies requiring significant containment resources, or those whose behavior is unpredictable.</p>
      </div>

      <div style={{ backgroundColor: '#1e1e1e', padding: '15px', borderRadius: '8px', marginBottom: '15px', borderLeft: '5px solid #c62828' }}>
        <h3 style={{ color: '#e57373', margin: '0 0 5px 0' }}>Keter</h3>
        <p style={{ margin: 0 }}>Anomalies that are extremely difficult to contain, actively hostile, or dangerous to human life.</p>
      </div>
    </div>
  );
}

export default PageOne;