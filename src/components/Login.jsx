import React, { useContext, useState } from "react";
import UserContext from "../context/UserContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  // const [user, setUser] = useState({ user: "", isLogged: false })
  const [username, setUsername] = useState("");
  const { user, setUser } = useContext(UserContext)
  // set up hook for redirection
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(username)
    // set the user to a new user object with the desired username AND updated login status
    // username
    // isLoggedIn: true
    setUser({ username, isLoggedIn: true })
    // navigate back to home page
    navigate("/")
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Current User: {user.username} </h1>
      <div>
        <label>Enter Your Username: </label>
        <input
          type="text"
          autoComplete="off"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button>Submit</button>
      </div>
    </form>
  );
};

export default Login;
