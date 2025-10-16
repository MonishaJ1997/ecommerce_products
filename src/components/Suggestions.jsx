import React from "react";

function Suggestions() {
  const products = [
    { name: "Bluetooth Speaker", price: "$59.99", img: "https://picsum.photos/id/1018/300/300" },
    { name: "Smart Watch", price: "$99.99", img: "https://picsum.photos/id/1020/300/300" },
    { name: "Wireless Earbuds", price: "$79.99", img: "https://picsum.photos/id/1024/300/300" },
  ];

  return (
    <section className="bg-white shadow-md rounded-2xl p-6 mb-10">
      <h3 className="text-2xl font-semibold mb-6 text-gray-800">You may also like</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p, index) => (
          <div key={index} className="border rounded-xl overflow-hidden hover:shadow-lg transition">
            <img src={p.img} alt={p.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h4 className="font-semibold text-gray-800">{p.name}</h4>
              <p className="text-blue-700 font-bold">{p.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Suggestions;
