import { useLoaderData } from "react-router-dom";
// component
import { SingleProduct } from "./";

function ProductContainer() {
  const { products } = useLoaderData();
  return (
    <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => {
        const { id, brand, price, title, thumbnail } = product;
        return (
          <SingleProduct
            key={id}
            id={id}
            brand={brand}
            price={price}
            title={title}
            thumbnail={thumbnail}
            product={product}
          />
        );
      })}
    </div>
  );
}

export default ProductContainer;
