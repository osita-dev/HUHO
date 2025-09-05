import {BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage";
import SinglePage from "./components/SinglePage";
import Profile from "./components/Profile";
import ProfFallback from "./components/prof-fallback";
import SignUp from "./components/SignUp";
import Login from "./components/Login";
import PublicSignup from "./components/PublicSignup";
import ChoiceScreen from "./components/ChoiceScreen";
import PublicProfile from "./components/publicProfile";

export default function App() {


  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/singlepage" element={<SinglePage />} />
          <Route path="/profile" element={<Profile/>} />
          <Route path="/profFallback" element={<ProfFallback/>} />
          <Route path="/signUp" element={<SignUp/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/public" element={<PublicSignup/>} />
          <Route path="/registration" element={<ChoiceScreen/>} />
          <Route path="/publicprofile" element={<PublicProfile/>} />
        </Routes>
      </Router>
{/* <HomePage /> */}
    </>
  );
}
