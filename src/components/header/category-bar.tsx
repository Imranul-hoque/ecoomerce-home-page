import { categories } from "@/constants";
import { Menu } from "lucide-react";
import Link from "next/link";

const CategoryBar = () => {
  return (
    <div className="bg-neutral-800 w-full h-9 lg:h-7 flex items-center">
      <div className="flex items-center gap-x-4 overflow-x-auto px-4 md:px-6 lg:px-8">
        <Link href={"#"} className="flex items-center gap-x-2">
          <Menu className="size-4 text-white" />
          <span className="text-sm font-bold text-white">All</span>
        </Link>
        {categories.map((category, index) => (
          <Link href={"#"} key={index} className="whitespace-nowrap text-white text-xs font-semibold">
            {category}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoryBar;
