import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { addToBasket } from "../redux/basketSlice";
import { BsCart } from "react-icons/bs";

function Products() {
  const dispatch = useDispatch();
  const productList = useSelector((state) => state.basket.productList);
  const basket = useSelector((state) => state.basket.basket);

  return (
    <div className="Products">
      <h2>
        <span>Alınacaklar Listem</span>
        <Link to="/basket" className="cart-link">
          Sepet <BsCart className="icon" />
          <span className="cart-count">{basket.length}</span>
          &#10095;
        </Link>
      </h2>
      {productList.map((product) => (
        <div className="product" key={product.id}>
          <img src={product.image} alt={product.name} />
          <div>
            <h4>{product.name}</h4>
            <p>{product.price} &#8378;</p>
            <button
              className="button-5"
              onClick={() => dispatch(addToBasket(product))}
            >
              Sepete Ekle
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Products;
