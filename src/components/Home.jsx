import { Link } from "react-router-dom";
import { stores } from "../data";

export default function Home() {
  return (
    <section>
      <h2>Escolha uma loja</h2>
      <ul className="grid">
        {stores.map((s) => (
          <li key={s.id} className="card">
            <div className="card-body">
              <h3 className="card-title">{s.name}</h3>
              <p className="muted">{s.description}</p>
              <Link className="btn" to={`/store/${s.id}`}>
                Ver produtos
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
