import Card from './Card'
import { products } from '../products-data'

export default function Products() {
    return(
        <div className="flex flex-row flex-wrap justify-center bg-[#bbdefb36] p-4 ">
        {products.map(product => <Card key = {product.id} productName={product.name} ratingStars={product.rating.stars} ratingCount={product.rating.count} productImg={product.image} price={product.priceCents}/>)}
      </div>
    )
}