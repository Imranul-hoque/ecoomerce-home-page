"use client";

import { getProductsByCategory } from "@/constants";
import ProductGridBlock from "./product-grid-block";

const ProductGrid = () => {
  const beauty = getProductsByCategory("beauty");
  const electronics = getProductsByCategory("electronics");
  const home = getProductsByCategory("home");
  const fashion = getProductsByCategory("fashion");

  return (
    <div className="w-full px-4 md:px-6 lg:px-8">
      <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 md:grid-cols-3">
        <ProductGridBlock products={beauty} />
        <ProductGridBlock products={electronics} />
        <ProductGridBlock products={fashion} />
        <ProductGridBlock products={home} />
      </div>
    </div>
  );
};

export default ProductGrid;
