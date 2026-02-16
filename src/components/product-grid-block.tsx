"use client";

import { Product } from "@/constants";

type Props = {
    products : Product[]
}

const ProductGridBlock: React.FC<Props> = ({ products }) => {
  return (
    <div className="bg-card p-4 shadow-2xl rounded-lg hover:rounded-none transition-all">
        <div className="grid grid-cols-2 gap-3">
            {
                products.slice(0,4).map((product, index) => (
                    <div className="p-4 bg-secondary/50 flex flex-col space-y-2" key={index}>
                        <div className="text-3xl h-20 flex items-center justify-center">
                            {product.image}
                        </div>
                        <p className="text-xs text-center line-clamp-2">
                            {product.title}
                        </p>
                    </div>
                ))
            }
        </div>
    </div>
  )
}

export default ProductGridBlock