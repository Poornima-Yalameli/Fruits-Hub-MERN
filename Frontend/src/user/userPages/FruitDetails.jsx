import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Modal } from "react-responsive-modal";
import "react-responsive-modal/styles.css";

import { Quantity } from "../../javascript/fruitdetail";
import AddToCart from "./AddToCart";

import BuyNow from "./BuyNow";
import "./FruitDetails.css";

function FruitDetails() {
  const { id } = useParams();
  const [fruit, setFruit] = useState(null);
  const [exchangeRates, setExchangeRates] = useState({});

  const navigate = useNavigate();
  const [open, setOpen] = useState(true);

  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!id || !open) {
      setFruit(null);
      return;
    }

    const fetchFruit = async () => {
      const res = await fetch(`/api/fruits/${id}`);
      const data = await res.json();
      console.log("Fruit fetched:", data);
      setFruit(data);
    };

    // Fetch exchange rates (INR to USD, EUR, etc.)
    const fetchExchangeRates = async () => {
      try {
        const response = await fetch(
          `https://api.exchangerate-api.com/v4/latest/INR`
        );
        const data = await response.json();
        setExchangeRates(data.rates); // Store exchange rates
        setLoading(false);
      } catch (error) {
        console.error("Error fetching exchange rates", error);
      }
    };

    fetchFruit();
    fetchExchangeRates();
  }, [id, open]);

  if (!fruit) return <div>No product data loaded yet.</div>;

  const options = Quantity(fruit.stock);

  const priceINR = fruit.price;

  return (
    <Modal
      open={open}
      onClose={() => {
        setOpen(false);
        navigate("/user/allFruits");
      }}
      center
      closeOnOverlayClick={false}
      styles={{
        modal: {
          width: "70vw",
          overflow: "auto",
          padding: "3rem",
          backgroundColor: "#f2f2f2",
        },
        closeButton: {
          fill: "#8b0000",
        },
      }}
    >
      <div className="fruit-detail">
        <p className="fruit-name">{fruit.name}</p>
        <div className="fruit-img">
          <img
            src={fruit.image.url}
            alt="listing image"
            // style={{ height: "15rem", width: "15rem" }}
            className="fruit-img-card"
          />
        </div>
        <div className="fruit-content">
          <p className="fruit-value-price fw-bold">
            {" "}
            &#8377; {fruit.price.toLocaleString("en-IN")} / {fruit.unit}
            <br></br>
            <select
              className="currency-dropdown"
              onChange={(e) => console.log(e.target.value)}
              defaultValue="INR"
            >
              <option value="INR">Price also in other countries</option>
              <option value="INR">
                INR: &#8377; {fruit.price.toLocaleString("en-IN")} /{" "}
                {fruit.unit}
              </option>
              <option value="USD">
                USD: &#36;{(priceINR * exchangeRates.USD).toFixed(2)} /{" "}
                {fruit.unit}
              </option>
              <option value="EUR">
                EUR: &#8364;{(priceINR * exchangeRates.EUR).toFixed(2)} /{" "}
                {fruit.unit}
              </option>
              <option value="GBP">
                GBP: &#163;{(priceINR * exchangeRates.GBP).toFixed(2)} /{" "}
                {fruit.unit}
              </option>
              <option value="AUD">
                AUD: &#36;{(priceINR * exchangeRates.AUD).toFixed(2)} /{" "}
                {fruit.unit}
              </option>
            </select>
          </p>
          <p>Other currencies:</p>

          <p className="fruit-label">Discount: {fruit.discount}% off</p>
          <p className="fruit-value">{fruit.description}</p>
          <p className="fruit-label">
            Qty:
            <select
              className="form-select form-select-sm"
              id="quantity"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
            >
              {options.map((num) => (
                <option key={num} value={num}>
                  {num} &nbsp;
                  {fruit.unit}
                </option>
              ))}
            </select>
          </p>

          <p className="fruit-label">
            Total: &#8377;{" "}
            {(
              fruit.price *
              (1 - fruit.discount / 100) *
              quantity
            ).toLocaleString("en-IN")}
            <select
              className="currency-dropdown"
              onChange={(e) => console.log(e.target.value)} // Optional, for logging the selected currency
              defaultValue="INR"
            >
              <option value="INR">Total prices in other countires</option>
              <option value="INR">
                Total: INR: &#8377;
                {(
                  fruit.price *
                  (1 - fruit.discount / 100) *
                  quantity
                ).toLocaleString("en-IN")}
              </option>
              <option value="USD">
                Total: USD: &#36;
                {(
                  fruit.price *
                  (1 - fruit.discount / 100) *
                  quantity *
                  exchangeRates.USD
                ).toFixed(2)}
              </option>
              <option value="EUR">
                Total: EUR: &#8364;
                {(
                  fruit.price *
                  (1 - fruit.discount / 100) *
                  quantity *
                  exchangeRates.EUR
                ).toFixed(2)}
              </option>
              <option value="GBP">
                Total: GBP: &#163;
                {(
                  fruit.price *
                  (1 - fruit.discount / 100) *
                  quantity *
                  exchangeRates.GBP
                ).toFixed(2)}
              </option>
              <option value="AUD">
                Total: AUD: &#36;
                {(
                  fruit.price *
                  (1 - fruit.discount / 100) *
                  quantity *
                  exchangeRates.AUD
                ).toFixed(2)}
              </option>
            </select>
          </p>

          <p className="stock-msg">
            {fruit.stockQuantity <= 10 ? (
              <span className="stock-danger">Out of Stock</span>
            ) : (
              <span className="stock-good">Available</span>
            )}
          </p>
          <AddToCart fruit={fruit} quantity={quantity} unit={fruit.unit} />

          <BuyNow fruit={fruit} quantity={quantity} />
        </div>
      </div>
    </Modal>
  );
}
export default FruitDetails;
