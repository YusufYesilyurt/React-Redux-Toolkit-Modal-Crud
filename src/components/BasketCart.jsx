import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { BsCart } from "react-icons/bs";
import { removeFromBasket } from "../redux/basketSlice";

function BasketCart() {
  const dispatch = useDispatch();
  const itemsInBasket = useSelector((state) => state.basket.basket);

  const totalPrice = itemsInBasket.reduce(
    (total, product) => (total += product.price),
    0
  );
  return (
    <div className="Basket">
      <h2>
        <Link to="/" className="cart-link">
          &#10094; Ana sayfa <BsCart className="icon" />
          <span className="cart-count">{itemsInBasket.length}</span>
        </Link>
      </h2>
      <h3>Toplam Sepet Tutarı: {totalPrice.toFixed(2)} &#8378;</h3>
      {itemsInBasket.map((product) => (
        <div className="product" key={product.id}>
          <img src={product.image} alt={product.name} />
          <div>
            <h4>{product.name}</h4>
            <p>{product.price} &#8378;</p>
            <button
              className="button-5"
              onClick={() => dispatch(removeFromBasket(product))}
            >
              {" "}
              Sil{" "}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default BasketCart;
