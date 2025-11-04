import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Login from "./components/Login";
import { useState } from "react";
import UserContext from "./context/UserContext";

function App() {
  // global user state, set this up in parent App component for entire application to access
  const [user, setUser] = useState({ user: "", isLogged: false })
  
  return (
    // set up context for global user state
    <UserContext value={{user, setUser}}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </UserContext>
  );
}

export default App;
