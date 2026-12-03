import BaseCard from '../components/Cards/BaseCard';
import ProductCard from '../components/Cards/ProductCard';
import { getCategory } from '../api/useCategoryApi';
import { useParams } from 'react-router';
import { useState, useEffect } from 'react';

function CategoryPage() {

  type TCategory = {
    category: string,
    id: string,
    title: string,
    img: Blob,
    description: string
  }

  const categoryId = "0"
  const [ categoryData, setCategoryData ] = useState<TCategory[]>()

  useEffect(() => { 
    getCategory(categoryId).then((data) => {
      setCategoryData(data);
    })
  }, [])

  const { CategorieInfoParam } = useParams();
  const CategoryInfo = categoryData?.map((CategoryInfo) => (
    <>
      <a href={`${CategoryInfo.category}/${CategoryInfo.id}`}>
        <BaseCard>
          <ProductCard
            key={CategoryInfo.id}
            title={CategoryInfo.title}
            image={CategoryInfo.img}
            description={CategoryInfo.description}
          />
        </BaseCard>
      </a>
    </>
  ));

  return (
    <>
      <div className="catalogus-page">
        <h2>{CategorieInfoParam}</h2>
        <div className="catalogus-grid-container">{CategoryInfo}</div>
      </div>
    </>
  );
}

export default CategoryPage;
