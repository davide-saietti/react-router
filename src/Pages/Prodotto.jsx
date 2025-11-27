import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Prodotto() {
  const [prodotti, setProdotti] = useState([]);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((response) => setProdotti(response.data));
  }, []);

  return (
    <section className="container">
      <h2>I nostri prodotti</h2>
      <div className="row gap-4">
        {prodotti.map((prodotto) => (
          <div key={prodotto.id} className="card" style={{ width: "18rem" }}>
            <Link className="card" to={`/prodotto/${prodotto.id}`}>
            <img src={prodotto.image} className="card-img-top m-4" alt="..." style={{ width: "14rem" }} />
            <div className="card-body d-flex">
              <h5 className="card-title align-self-center">{prodotto.title}</h5>
              <a href="#" className="btn btn-primary align-self-center">
                Dettagli
              </a>
            </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
