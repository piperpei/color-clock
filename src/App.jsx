// Import React hooks and date formatting library
import { useState, useEffect } from "react";
import { format } from "date-fns";

// Import the CSS file for styling
import "./App.css";

function App() {
  // State to store the current date and time
  const [currentTime, setCurrentTime] = useState(new Date());

  // useEffect runs after the component mounts
  // Sets up a timer to update the time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date()); // Update the state with the current time
    }, 1000);

    // Cleanup function: clears the timer when component unmounts
    return () => clearInterval(timer);
  }, []); // Empty dependency array ensures this runs only once on mount

  // Render the clock UI
  return (
    <div className="clock-container">
      {/* Optional title above the clock */}
      <h1 className="clock-title">Color Clock</h1>
      
      {/* Display the formatted current date and time */}
      <p className="clock-time">{format(currentTime, "PPPP p")}</p>
    </div>
  );
}

// Export the App component so it can be used in main.jsx
export default App;