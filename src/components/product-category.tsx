import { getProductsByCategory } from "@/constants";
import ProductGridBlock from "./product-grid-block";

const ProductCategory = () => {
  const electronics = getProductsByCategory("electronics");
  const home = getProductsByCategory("home");
  const fashion = getProductsByCategory("fashion");
  const gaming = getProductsByCategory("gaming");

  return (
    <div className="w-full py-20 bg-secondary px-4 md:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <ProductGridBlock products={electronics} />
        <ProductGridBlock products={fashion} />
        <ProductGridBlock products={home} />
        <ProductGridBlock products={gaming} />
      </div>
    </div>
  );
};

export default ProductCategory;
