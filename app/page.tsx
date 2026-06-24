import { Header, HeroSection, ProductsGrid } from '@/app/components';
import { FEATURED_PRODUCTS } from '@/app/lib/products';

export default function Home() {
  return (
    <>
      <Header />
      <HeroSection />
      <ProductsGrid products={FEATURED_PRODUCTS} title="Featured Products" />
    </>
  );
}
