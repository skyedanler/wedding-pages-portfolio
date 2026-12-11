import { Route, Routes } from "react-router";
import Details from "./pages/Details";
import Photos from "./pages/Photos";
import FAQ from "./pages/FAQ";
import NotFoundPage from "./pages/NotFoundPage";
import Header from "./components/Header";
import Navigation from "./components/Navigation";
import ThemeSwitcher from "./components/ThemeSwitcher";

function App() {
  return (
    <>
      <ThemeSwitcher />
      <Header />
      <Navigation />
      <Routes>
        <Route path="/" element={<Details />} />
        <Route path="/photos" element={<Photos />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <footer id="footer"></footer>
    </>
  );
}

export default App;
