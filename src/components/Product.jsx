import { useParams } from "react-router";

const Product = () => {
    const { categoryId, productId } = useParams();
    return (
        <div>
            <h2>Ürün Detayı</h2>
            <p><strong>Kategori ID:</strong> {categoryId}</p>
            <p><strong>Ürün ID:</strong> {productId}</p>
        </div>
    );
}

export default Product;
