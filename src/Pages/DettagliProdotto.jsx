import { useEffect } from "react"
import { useParams } from "react-router-dom"
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function DettagliProdotto(){
    const {id} = useParams()
     const [prodotti, setProdotti] = useState([]);
     const navigate = useNavigate()


  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/${id}`).then((resp) => setProdotti(resp.data)).catch((err)=>{if(err.status === 404){
        navigate('/prodotto')
    }});
  }, [id]);


    return(

      <div className="container">
        <Link className="btn btn-danger" onClick = {()=> navigate(-1)}>
        Torna indietro
        </Link>
        <Link className="btn btn-success" to={`/prodotto/${parseInt(id)+1}`}>
        Prodotto successivo
        </Link>
          <h1>{prodotti.title}</h1>
          <img src={prodotti.image} alt="" />
          <p>{prodotti.description}</p>

      </div>

    )
}