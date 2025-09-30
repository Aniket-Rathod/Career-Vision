import { useEffect } from "react";
import "./App.css";
import Aos from "aos";
import { Toaster } from "react-hot-toast";
import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import AuthPage from "./pages/AuthPage";
import NotFound from "./pages/NotFound";
import HomePage from "./pages/HomePage";
import CareerPath from "./components/CareerPath";
import UpdateProfile from "./components/UpdateProfile";
import SummaryPage from "./pages/SummaryPage";
import CollegeRecommendations from "./pages/CollegeRecommendations";
import AboutUs from "./pages/AboutUs";
import ViewProfile from "./pages/ViewProfile";
import BranchLinksPage from "./pages/BranchLinksPage";

function App() {
  useEffect(() => {
    Aos.init();
  }, []);

  return (
    <>
      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{ duration: 5000 }}
      />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/auth/user-login" element={<AuthPage />} />
        <Route path="/auth/user-reg" element={<AuthPage />} />
        <Route path="/career-advise" element={<CareerPath />} />
        <Route path="/update-profile" element={<UpdateProfile />} />
        <Route path="/view-profile" element={<ViewProfile />} />
        <Route
          path="/college-recommendations"
          element={<CollegeRecommendations />}
        />
        <Route path="/summary" element={<SummaryPage />} />
        <Route path="/branch-links" element={<BranchLinksPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
