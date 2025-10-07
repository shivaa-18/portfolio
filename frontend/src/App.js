import "./App.css";
import { Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import AddProject from "./components/AddProject";
import AllProjects from "./components/AllProjects";
import ContactList from "./components/ContactList";
import HomePage from "./pages/HomePage";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
// import { Meteors } from "./components/Meteors";

function App() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA=="
        crossOrigin="anonymous"
        referrerPolicy="no-referrer"
      />
      <CustomCursor/>
      <Navbar />
      {/* <Meteors number={25} /> */}

      <Routes>
        {/* Main scrollable page */}
        <Route path="/" element={<HomePage />} />

        {/* Optional internal routes */}
        <Route path="/add-project" element={<AddProject />} />
        <Route path="/all-projects" element={<AllProjects />} />
        <Route path="/contact-list" element={<ContactList />} />
      </Routes>

      
      <Footer />
    </>
  );
}

export default App;
