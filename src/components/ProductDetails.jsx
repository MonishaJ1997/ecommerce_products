import React from "react";

function ProductDetails() {
  return (
    <section className="bg-white shadow-md rounded-2xl p-6 mb-10 flex flex-col md:flex-row gap-6">
      <img
        src="https://picsum.photos/id/1005/400/400"
        alt="Product"
        className="rounded-xl w-full md:w-1/2 object-cover"
      />

      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            Wireless Headphones
          </h2>
          <p className="text-gray-600 mb-4">
            Experience top-tier sound quality and comfort with these noise-cancelling wireless headphones.
          </p>
          <p className="text-blue-700 font-bold text-xl mb-4">$129.99</p>
          <button className="bg-blue-700 text-white px-6 py-2 rounded-xl hover:bg-blue-800 transition">
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
