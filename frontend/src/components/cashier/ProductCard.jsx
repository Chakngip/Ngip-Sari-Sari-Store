export default function ProductCard({ product, onAdd }) {

    const stockLow = product.stock_qty <= 5;

    return (

        <div className="bg-ngip-panel rounded-xl border border-white/10 overflow-hidden hover:border-ngip-accent transition">

            <img
                src={
                    product.image_url ||
                    "https://placehold.co/300x300?text=No+Image"
                }
                className="w-full h-40 object-cover"
                alt={product.name}
            />

            <div className="p-4">

                <h3 className="font-semibold truncate">
                    {product.name}
                </h3>

                <p className="text-xs text-ngip-muted mb-2">
                    {product.Category?.name}
                </p>

                <div className="flex justify-between items-center">

                    <span className="font-bold text-ngip-accent">
                        ₱{Number(product.price).toFixed(2)}
                    </span>

                    <span
                        className={`text-xs px-2 py-1 rounded-full ${
                            stockLow
                                ? "bg-red-500/20 text-red-400"
                                : "bg-green-500/20 text-green-400"
                        }`}
                    >
                        {product.stock_qty} pcs
                    </span>

                </div>

                <button
                    onClick={() => onAdd(product)}
                    className="mt-4 w-full bg-ngip-accent text-ngip-bg rounded-lg py-2 font-semibold hover:opacity-90"
                >
                    Add to Cart
                </button>

            </div>

        </div>

    );

}