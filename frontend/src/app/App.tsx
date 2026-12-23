import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import HeroSection from "../components/home/HeroSection";
import CategorySection from "../components/home/CategorySection";
import BestSellerSection from "../components/home/BestSellerSection";
import HowItWorksSection from "../components/home/HowItWorksSection";
import Footer from "../components/layout/Footer";

import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import DashboardPage from "../pages/DashboardPage";

function HomePage() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <BestSellerSection />
      <HowItWorksSection />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
