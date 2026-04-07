import React from 'react';

function App() {
  const triggerError = () => {
    throw new Error('Test: LogRocket + Sentry integration');
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>LogRocket + Sentry Demo</h1>
      <p>Click the button below to trigger a test error.</p>
      <button 
        onClick={triggerError}
        style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
      >
        Trigger Test Error
      </button>
    </div>
  );
}

export default App;
