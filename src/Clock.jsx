import { useEffect, useState } from "react";

const Clock = (color) => {
  const [time, setTime] = useState('green');

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(interval); // cleanup to avoid memory leak
  }, []);

  return (
    <div>
      <h1
        style={{
          color: color,
          backgroundColor: '#000',
          width: "120px",
          padding: "10px",
          borderRadius: "5px",
          textAlign: "center"
        }}
      >
        {time}
      </h1>
    </div>
  );
};

export default Clock;
