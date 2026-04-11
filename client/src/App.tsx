import "./index.css";

function App() {
  console.log("🎯 App component rendering...");
  return (
    <div style={{ padding: '20px', fontFamily: 'system-ui, sans-serif' }}>
      <h1 style={{ color: '#8A4EF5', fontSize: '32px' }}>StartupsAI Dashboard</h1>
      <p>✅ React is working! This is a simple test.</p>
      <div style={{ 
        marginTop: '20px', 
        padding: '10px', 
        backgroundColor: '#f0f0f0', 
        borderRadius: '8px' 
      }}>
        <p>If you can see this, React has mounted successfully.</p>
      </div>
    </div>
  );
}

export default App;