import { useDispatch, useSelector } from "react-redux";
import {
  incrementAmount,
  decrementAmount,
  removeProduct,
} from "../fetures/productSlice";

function CartItem({ prod }) {
  const dispatch = useDispatch();
  const { thumbnail, amount, title, description, brand, id } = prod;
  const { allProducts, price } = useSelector((state) => state.products);
  return (
    <>
      <tr>
        <th>
          <label>
            <input type="checkbox" className="checkbox" />
          </label>
        </th>
        <td>
          <div className="flex items-center gap-3">
            <div className="avatar">
              <div className="mask mask-squircle h-12 w-12">
                <img src={thumbnail} alt={title} />
              </div>
            </div>
            <div>
              <div className="font-bold">{title}</div>
              <div className="text-sm opacity-50">Brand: {brand}</div>
            </div>
          </div>
        </td>
        <td>{description}</td>
        <td>
          <div className="flex items-center gap-3">
            <button
              onClick={() => dispatch(incrementAmount(id))}
              className="btn btn-sm"
            >
              &#43;
            </button>
            <span className="text-xl font-bold">{amount}</span>
            <button
              onClick={() => {
                if (prod.amount == 1) {
                  dispatch(removeProduct(id));
                } else {
                  dispatch(decrementAmount(id));
                }
              }}
              className="btn btn-sm"
            >
              &#8722;
            </button>
          </div>
        </td>
        <td>Purple</td>
        <th>
          <button
            onClick={() => dispatch(removeProduct(id))}
            className="btn btn-secondary btn-xs"
          >
            delete
          </button>
        </th>
      </tr>
      {/* <div className="align-elements">
        <span>AllProduct: {allProducts}</span>
        <span>AllPrice: {price}</span>
      </div> */}
    </>
  );
}

export default CartItem;
