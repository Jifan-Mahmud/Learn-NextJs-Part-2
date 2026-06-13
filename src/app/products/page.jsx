import ProductCard from "@/components/ProductCard";

const getProducts = async () => {
        const res = await fetch('http://localhost:5000/products',{next : {revalidate : 20}});
        const post = await res.json();
        return post;
}

const ProductsPage = async () => {
    const products = await getProducts();
    return (
        <div>
            Products {products.length}
            <div className="grid grid-cols-3 gap-3 m-3">
                {
                    products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))
                }
            </div>
        </div>
    );
};

export default ProductsPage;