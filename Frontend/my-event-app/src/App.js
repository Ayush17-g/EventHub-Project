import React, { useState } from 'react';
import './App.css'; 

function App() {
  // State for the total count of joined events
  const [eventsJoined, setEventsJoined] = useState(0);

  // Data for the events (replaces the hardcoded HTML cards)
  const eventsData = [
    { id: 1, title: "Music Festival", date: "Dec 20, 2025" },
    { id: 2, title: "Tech Meetup", date: "Jan 15, 2026" },
    { id: 3, title: "Art Workshop", date: "Feb 10, 2026" }
  ];

  // Function to handle logout
  const handleLogout = (e) => {
    e.preventDefault(); // Prevents the link from reloading the page
    alert("Logging out...");
    // window.location.href = "login.html"; // Uncomment this if you have a login page
  };

  // Function to increment the global counter
  const incrementCount = () => {
    setEventsJoined(prevCount => prevCount + 1);
  };

  return (
    <div className="App">
      {/* Navigation Bar */}
      <nav className="navbar">
        <h2>EventHub</h2>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#logout" onClick={handleLogout}>Logout</a></li>
        </ul>
      </nav>

      {/* Main Container */}
      <div className="main-container">
        <h1>Welcome, <span id="user-name">Student</span>!</h1>
        <p>Choose an event below to register.</p>

        {/* Stats Box */}
        <div className="stats-box">
          <h3>Events Joined: <span>{eventsJoined}</span></h3>
        </div>

        {/* Events Container */}
        <div className="events-container">
          {eventsData.map((event) => (
            <EventCard 
              key={event.id} 
              title={event.title} 
              date={event.date} 
              onJoin={incrementCount}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// --- Sub-Component for individual Cards ---
function EventCard({ title, date, onJoin }) {
  // Local state to track if THIS specific card is registered
  const [isRegistered, setIsRegistered] = useState(false);

  const handleRegister = () => {
    if (isRegistered) {
      alert("You have already joined this event!");
    } else {
      setIsRegistered(true); // Change button state
      onJoin(); // Update the global counter in App
      alert("Success! You have joined the event.");
    }
  };

  return (
    <div className="card">
      <h3>{title}</h3>
      <p>Date: {date}</p>
      <button 
        onClick={handleRegister}
        style={{ backgroundColor: isRegistered ? 'grey' : '#28a745' }}
      >
        {isRegistered ? "Registered" : "Register Now"}
      </button>
    </div>
  );
}

export default App;