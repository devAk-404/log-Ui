import { useState } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Signup from "./components/Signup";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
   const [isLogin, setIsLogin] = useState(true);

  if (token) return <Dashboard setToken={setToken} />;

  return isLogin ? (
    <Login setToken={setToken} switchToSignup={() => setIsLogin(false)} />
  ) : (
    <Signup setToken={setToken} switchToLogin={() => setIsLogin(true)} />
  );
}

export default App;