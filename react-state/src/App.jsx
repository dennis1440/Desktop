import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [username, setusername] = useState("");
  const [userEmail, setuserEmail] = useState("");
  // A function to increase count
  const increasecount = () => {
    if (count >= 10) {
      return;
    }
    // use setCount to increase the previous value of count by 1
    setCount((prev) => prev + 1);
    setusername("");
    setuserEmail("");
  };

  return (
    <div className="text-center">
      <h2>{username}</h2>
      <h2>{userEmail}</h2>
      <div className="flex gap-4 justify-center p-2">
        <input
          value={username}
          onChange={(event) => setuserName(event.target.value)}
          type="text"
          placeholder="Enter your name"
          className="border rounded-md p-1"
        />
        <input
          value={userEmail}
          type="email"
          onChange={(e) => setuserEmail(e.target.value)}
          placeholder="Enter your email"
          className="border rounded-md p-1"
        />
      </div>
      <h1 className="text-red-500 text-4xl text-center">{count}</h1>
      {count >= 10 ? <h1>maximum capacity reached</h1> : <h1>come in</h1>}
      <button
        onClick={increasecount}
        className="text-center border-gray-400 border-2 rounded-md
        cursor-pointer"
      >
        Increase
      </button>
    </div>
  );
}

export default App;
