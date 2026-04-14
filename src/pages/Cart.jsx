import { useSelector } from "react-redux";
import { CartItem } from "../components";

function Cart() {
  const { products } = useSelector((state) => state.products);

  return (
    <div className="align-elements">
      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>
                <label>
                  <input type="checkbox" className="checkbox" />
                </label>
              </th>
              <th>Product name</th>
              <th>Description</th>
              <th>Amount</th>
              <th></th>
            </tr>
          </thead>
          {products.map((prod) => {
            return <CartItem key={prod.id} prod={prod} />;
          })}
          <tbody></tbody>
        </table>
      </div>
    </div>
  );
}

export default Cart;
