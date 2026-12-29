import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home/Home";
import Characters from "../pages/Characters/Characters";
import Campaigns from "../pages/Campaigns/Campaigns";
import Login from "../pages/Login/Login";
import Character from "../pages/Character/Character";
import Campaign from "../pages/Campaign/Campaign";



function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/characters" element={<Characters />} />
      <Route path="/campaigns" element={<Campaigns />} />
      <Route path="/login" element={<Login />} />
     <Route path="/characters/:id" element={<Character/>} />
     <Route path="/campaigns/:id" element={<Campaign />} />
    </Routes>
  );
}

export default AppRoutes;