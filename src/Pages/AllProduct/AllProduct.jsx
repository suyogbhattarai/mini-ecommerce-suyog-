import React, { useContext, useState } from 'react';
import { ProductContext } from '../../Context/ProductProvider';
import Product from '../../Component/Product/Product';
import { Pagination } from 'antd';


const PAGE_SIZE = 10;

function AllProduct() {
  const { loading, error, products } = useContext(ProductContext);
  const [currentPage, setCurrentPage] = useState(1);

  // Products to show for current page
  const paginatedProducts = products.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const onPageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0); // Optional: scroll to top on page change
  };

  if (loading) return <p className="mt-80 text-center">Loading...</p>;
  if (error) return <p className="p-6 mt-80 text-center text-red-600">Error: {error}</p>;

  return (
    <div className="mt-[120px] mx-10">
      <h1 className="text-2xl">All Products</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-[30px] mt-10">
        {paginatedProducts.map((product) => (
          <Product key={product.id} product={product} />
        ))}
      </div>

      <div className="flex justify-center py-10">
        <Pagination
          current={currentPage}
          pageSize={PAGE_SIZE}
          total={products.length}
          onChange={onPageChange}
          showSizeChanger={false}
        />
      </div>
    </div>
  );
}

export default AllProduct;
