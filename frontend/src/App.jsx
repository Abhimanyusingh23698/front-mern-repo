import React, { useState } from 'react'
import axios from 'axios';

const App = () => {
  const [message, setMessage] = useState("");

  const fetchMessage = async () => {
    const res = await axios.get("http://localhost:5000/api/hello");
    setMessage(res.data.message)
  }
  return (
    <div>
      <h1>Mern Project Hello </h1>
      <button onClick={fetchMessage}>Click</button>
      {message && <p>{message}</p>}
    </div>
  )
}

export default App
