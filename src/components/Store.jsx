import { useParams, Link, useNavigate } from "react-router-dom";
import { stores, products } from "../data";

export default function Store() {
  const { storeId } = useParams();
  const navigate = useNavigate();

  const store = stores.find((s) => s.id === storeId);
  const items = products.filter((p) => p.storeId === storeId);

  if (!store) {
    return (
      <section>
        <h2>Loja não encontrada</h2>
        <button className="btn" onClick={() => navigate("/")}>
          Voltar ao início
        </button>
      </section>
    );
  }

  return (
    <section>
      <div className="flex-between">
        <h2>{store.name}</h2>
        <button className="btn ghost" onClick={() => navigate("/")}>
          ← Voltar à página inicial
        </button>
      </div>

      {items.length === 0 ? (
        <p className="muted">Nenhum produto disponível nesta loja.</p>
      ) : (
        <ul className="grid">
          {items.map((p) => (
            <li key={p.id} className="card">
              <div className="card-body">
                <h3 className="card-title">{p.name}</h3>
                <p className="muted">{p.description}</p>
                <Link className="btn" to={`/product/${p.id}`}>
                  Ver detalhes
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
