import React, { useState } from "react";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ro'yxatdan o'tish logikasi
    console.log("Ro'yxatdan o'tish:", name, email, password);
  };

  return (
    <div>
      <h1>Ro'yxatdan o'tish</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Ism"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Parol"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Ro'yxatdan o'tish</button>
      </form>
    </div>
  );
};

export default Register;
