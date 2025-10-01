import { useParams, useNavigate } from "react-router-dom";
import { products, stores } from "../data";

export default function ProductDetail() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <section>
        <h2>Produto não encontrado</h2>
        <button className="btn" onClick={() => navigate("/")}>
          Voltar ao início
        </button>
      </section>
    );
  }

  const store = stores.find((s) => s.id === product.storeId);

  return (
    <article className="detail">
      <h2>{product.name}</h2>
      <p className="muted">{product.description}</p>

      <div className="detail-meta">
        <span className="badge">ID: {product.id}</span>
        <span className="badge">
          Loja: {store ? store.name : product.storeId}
        </span>
      </div>

      <div className="detail-actions">
        <button
          className="btn ghost"
          onClick={() => navigate(`/store/${product.storeId}`)}
        >
          ← Voltar para a loja
        </button>
        <button className="btn" onClick={() => navigate("/")}>
          Ir para o início
        </button>
      </div>
    </article>
  );
}
