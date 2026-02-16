import BackToTop from "@/components/back-to-top";
import DealSection from "@/components/deal-section";
import CategoryBar from "@/components/header/category-bar";
import HeroSection from "@/components/hero-section";
import ProductCategory from "@/components/product-category";
import ProductGrid from "@/components/product-grid";
import PromoBanner from "@/components/promp-banner";
import RecommendedProduct from "@/components/recommended-product";

const Home = () => {
  return (
    <div>
      <CategoryBar />
      <HeroSection />
      <ProductCategory />
      <DealSection />
      <PromoBanner image={"/promo-banner.jpg"} />
      <ProductGrid />
      <PromoBanner image={"/promo-mega.jpg"} />
      <RecommendedProduct />
      <BackToTop />
    </div>
  );
};

export default Home;
