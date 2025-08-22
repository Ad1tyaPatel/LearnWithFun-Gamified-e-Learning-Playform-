// Simple React Countdown Component - Functional approach
const CountdownDisplay = () => {
  // Target date is fixed at one week from now
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 7);
  
  // Format the date in a readable format
  const formattedDate = targetDate.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long', 
    day: 'numeric',
    year: 'numeric'
  });
  
  return (
    <div className="countdown-container">
      <h3 className="mb-3">New Game Starting Soon!</h3>
      <div className="alert alert-success">
        <strong>{formattedDate}</strong>
      </div>
      <button 
        className="btn btn-primary mt-2" 
        onClick={() => alert('You will be notified when the game starts!')}
      >
        Remind Me
      </button>
    </div>
  );
};

// Render the component
ReactDOM.render(
  <CountdownDisplay />,
  document.getElementById('react-countdown')
); 