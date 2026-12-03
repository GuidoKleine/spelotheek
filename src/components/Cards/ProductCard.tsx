import "@/styling/components/ProductCard.css";

interface ProductInformationProps {
  title: string;
  image: Blob;
  description: string;
}


export default function ProductCard({ title, image, description }: ProductInformationProps) {
  return (
    <>
      <div className="productCard">
        <h3>{title}</h3>
        <img src={image}></img>
        <p>{description}</p>
      </div>
    </>
  )
}