import { BrowserRouter } from "react-router-dom";
import Header from "./components/layout/Header/Header";
import Footer from "./components/layout/Footer/Footer";
import AppRouter from "./router/AppRouter";

const App = () => {
  return (
    <BrowserRouter>
      <div className="app-root">
        <Header />

        <main className="app-main">
          <AppRouter />
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
