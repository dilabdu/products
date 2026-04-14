// util
import { request } from "../util/request";
// components
import { ProductContainer } from "../components";

// loader

export const loader = async () => {
  const req = await request.get("/products");
  return req.data;
};
function Home() {
  return (
    <div className="align-elements mt-10">
      <h2 className="mb-5 text-3xl font-bold">All Products</h2>
      <ProductContainer />
    </div>
  );
}

export default Home;
