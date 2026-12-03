import { useEffect, useState } from 'react';
import { getProduct } from '@/api/useProductApi';

function ProductPage() {
  
  type TProductDetails = {
    id: string,
    title: string,
    description: string,
    category: string
  };
  
  const [ productDetails, setProductDetails ] = useState<TProductDetails>();

  const categoryID = "Buiten speelgoed";
  const productId = "0";
  

  useEffect(() => {
    getProduct(categoryID, productId).then((data) => {
    setProductDetails(data)});
  }, []);

  return <>
  <div className="intro-block">
    <h3>{productDetails?.title}</h3>
    <p>{productDetails?.description}</p>
    <p>Hello World</p>
  </div>
  </>
};

export default ProductPage;