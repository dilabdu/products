import React from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { addProduct } from "../fetures/productSlice";

function SingleProduct({ id, brand, price, title, thumbnail, product }) {
  const dispatch = useDispatch();
  const handleAddItem = (e) => {
    e.preventDefault();
    dispatch(addProduct({ ...product, amount: 1 }));
  };
  return (
    <Link
      to={`product/${id}`}
      className="card bg-base-100 card-compact group w-full shadow-xl"
    >
      <figure className="bg-black px-10 pt-10">
        <img
          src={thumbnail}
          alt={title}
          className="transition-duration-300 h-auto rounded-xl object-cover group-hover:scale-105"
        />
      </figure>
      <div className="card-body items-center text-center">
        <h2 className="card-title">Card Title</h2>
        <p>
          A card component has a figure, a body part, and inside body there are
          title and actions parts
        </p>
        <div className="card-actions">
          <button onClick={handleAddItem} className="btn btn-primary">
            Buy Now
          </button>
        </div>
      </div>
    </Link>
  );
}

export default SingleProduct;
