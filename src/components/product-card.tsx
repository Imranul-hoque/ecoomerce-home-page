"use client";

import { Product } from "@/constants";
import { cn } from "@/lib/utils";
import { Star } from "lucide-react";

type Props = {
  product: Product;
  compact?: boolean;
};

const ProductCard: React.FC<Props> = ({ product, compact }) => {
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  return (
    <div className="bg-white border flex flex-col gap-1.5 cursor-pointer">
      {/* Image area */}
      <div className="relative flex items-center justify-center h-28 sm:h-36 text-5xl lg:text-6xl bg-secondary">
        {product.image}
        {product.badge && (
          <div className="absolute top-1 left-1 text-xs font-semibold text-rose-500 px-1.5 py-1.5">
            {product.badge}
          </div>
        )}
      </div>
      {/* Info */}
      <h3 className="px-3 text-xs leading-tight text-link group-hover:text-primary line-clamp-1">
        {product.title}
      </h3>

      {!compact && (
        <>
          <div className=" px-3 flex items-center gap-1">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  size={12}
                  className={cn(
                    index < Math.floor(product.rating)
                      ? "fill-amber-500 text-amber-500"
                      : "text-border",
                  )}
                />
              ))}
            </div>
            <span className="text-2xs text-link">
              {product.reviewCount.toLocaleString()}
            </span>
          </div>

          {/* Price */}
          <div className="px-3 flex items-baseline gap-1.5">
            {discount > 0 && (
              <span className="text-rose-500 text-xs font-bold">
                -{discount}%
              </span>
            )}
            <span className="text-lg font-bold text-foreground">
              ${product.price.toFixed(2)}
            </span>
          </div>
          {product.oldPrice && (
            <div className="px-3 text-xs text-muted-foreground">
              List:{" "}
              <span className="line-through">
                ${product.oldPrice.toFixed(2)}
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ProductCard;
