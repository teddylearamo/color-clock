import { useEffect, useState } from "react";
import { format } from "date-fns";
import "./App.css";

function App() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="container">
      <h1>Color Clock</h1>

      <h2>{format(time, "EEEE, MMMM dd yyyy")}</h2>

      <div className="clock">
        {format(time, "hh:mm:ss a")}
      </div>
    </div>
  );
}

export default App;