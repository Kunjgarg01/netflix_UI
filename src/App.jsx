import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import SigninOptions from "./components/SigninOptions";
import Signin from "./components/Signin";

function App() {
  const [user, setUser] = useState(null);

  const handleSubmitSignin = (username) => {
    setUser(username);
  };

  return (
    <Routes>
      <Route path="/" element={<Home user={user} />} />
      <Route path="/signin-options" element={<SigninOptions />} />
      <Route path="/signin" element={<Signin onSubmit={handleSubmitSignin} />} />
    </Routes>
  );
}

export default App;