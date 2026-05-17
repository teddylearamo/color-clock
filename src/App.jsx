
  // State to store current time
  const [time, setTime] = useState(new Date());

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // Cleanup function
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="container">
      <h1>Color Clock</h1>

      {/* Display formatted date */}
      <h2>{format(time, "EEEE, MMMM dd yyyy")}</h2>

      {/* Display formatted time */}
      <div className="clock">
        {format(time, "hh:mm:ss a")}
      </div>
    </div>
  );
}

export default App;