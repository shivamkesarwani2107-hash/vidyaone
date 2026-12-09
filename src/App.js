import { BrowserRouter } from "react-router-dom";

import Header from "./layout/Header";
import Footer from "./components/Footer";
import AppRoutes from "./routes/AppRoutes";
console.log("HEADER:", Header);
console.log("FOOTER:", Footer);
console.log("APP ROUTES:", AppRoutes);
function App() {
  return (
    <BrowserRouter>
      <Header />
      <AppRoutes />
      <Footer />
    </BrowserRouter>
  );
}

export default App;