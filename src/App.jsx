import { BrowserRouter, Navigate, Routes, Route, useParams } from "react-router-dom";
import { LangProvider } from "./lib/lang";
import { Navbar } from "./components/site/Navbar";
import { Footer } from "./components/site/Footer";
import { SmoothScroll } from "./components/site/SmoothScroll";
import Home from "./pages/Home";
import Product from "./pages/Product";
import Academy from "./pages/Academy";
import CourseDetail from "./pages/CourseDetail";
import About from "./pages/About";
import Partner from "./pages/Partner";
import Legal from "./pages/Legal";

// Old links keep working.
const OldCourse = () => <Navigate to={`/academy/${useParams().slug}`} replace />;

function App() {
  return (
    <LangProvider>
      <BrowserRouter>
        <SmoothScroll />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product" element={<Product />} />
          <Route path="/academy" element={<Academy />} />
          <Route path="/academy/:slug" element={<CourseDetail />} />
          <Route path="/services" element={<Navigate to="/" replace />} />
          <Route path="/courses" element={<Navigate to="/academy" replace />} />
          <Route path="/courses/:slug" element={<OldCourse />} />
          <Route path="/about" element={<About />} />
          <Route path="/partner" element={<Partner />} />
          <Route path="/legal/:slug" element={<Legal />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </LangProvider>
  );
}

export default App;
