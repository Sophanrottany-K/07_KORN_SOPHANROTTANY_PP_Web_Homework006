// components/ProductCardComponent.jsx
export default function ProductCardComponent({ productData }) {
  // Fallback image URL
  const fallbackImage = "https://img.freepik.com/premium-vector/no-data-found-empty-file-folder-concept-design-vector-illustration_620585-1698.jpg?semt=ais_incoming&w=740&q=80"; // <-- replace with your image path

  // Truncate description to 20 characters
  const shortDescription =
    productData.description?.length > 20
      ? productData.description.slice(0, 20) + "…"
      : productData.description;

  return (
    <div className="w-full rounded-2xl overflow-hidden shadow-lg bg-white">
      <div className="relative">
        <img
          src={productData.imageUrl ? productData.imageUrl : fallbackImage}
          className="w-full h-48 object-cover rounded-xl"
        />
        <span className="absolute top-4 left-4 text-xs font-bold bg-white px-2 py-1 rounded">
          NEW
        </span>
      </div>

      <div className="p-6 space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-xs text-blue-500 font-bold uppercase">
            Flagship series
          </span>
          <span className="text-lg font-bold">${productData.price}</span>
        </div>

        <h3 className="text-xl font-bold">{productData.name}</h3>
        <p className="text-gray-500 text-sm">{shortDescription}</p>

        <button className="w-full mt-4 bg-slate-900 text-white py-3 rounded-xl font-semibold hover:bg-slate-800 transition">
          View Product →
        </button>
      </div>
    </div>
  );
}