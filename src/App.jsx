import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./components/Home.jsx";
import Store from "./components/Store.jsx";
import ProductDetail from "./components/ProductDetail.jsx";
import NotFound from "./components/NotFound.jsx";

export default function App() {
  return (
    <>
      <header className="site-header">
        <h1>Minha Loja de Produtos</h1>
        <p className="subtitle">React Router + CSS em todos os componentes</p>
      </header>

      <Navbar />

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/store/:storeId" element={<Store />} />
          <Route path="/product/:productId" element={<ProductDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <small>© {new Date().getFullYear()} Rotas em React • Unilavras</small>
      </footer>
    </>
  );
}
