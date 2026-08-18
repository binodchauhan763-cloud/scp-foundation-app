function PageTwo() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', color: '#e0e0e0', textAlign: 'left' }}>
      <h1 style={{ borderBottom: '2px solid #b71c1c', paddingBottom: '10px' }}>About SCP Foundation</h1>
      <p style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
        Operating clandestine and worldwide, the Foundation operates beyond jurisdiction, empowered and entrusted by every major national government with the task of containing anomalous objects, entities, and phenomena.
      </p>

      <div style={{ backgroundColor: '#1e1e1e', padding: '20px', borderRadius: '8px', marginTop: '20px', border: '1px solid #333' }}>
        <h2 style={{ marginTop: 0, color: '#b71c1c' }}>Core Mission</h2>
        <ul>
          <li><strong>Secure:</strong> Prevent anomalies from falling into the hands of civilian or rival agencies.</li>
          <li><strong>Contain:</strong> Relocate or mitigate anomalies to prevent public exposure.</li>
          <li><strong>Protect:</strong> Shield humanity from the effects of dangerous anomalies.</li>
        </ul>
      </div>
    </div>
  );
}

export default PageTwo;