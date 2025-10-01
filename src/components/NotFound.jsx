import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="center">
      <h2>404 — Página não encontrada</h2>
      <p className="muted">O endereço acessado não existe nesta aplicação.</p>
      <Link className="btn" to="/">
        Voltar ao início
      </Link>
    </section>
  );
}
