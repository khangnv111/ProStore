import ProductList from '@/components/shared/product/product-list';
import  { getLatestProducts } from '@/lib/actions/product.action';

// const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export default async function HomePage() {
    const latestProducts = await getLatestProducts();

  return (
    <>
        <div className='space-y-8'>
            <ProductList title='Newest Arrivals' data={latestProducts} />
        </div>
    </>
  );
}
