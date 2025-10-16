import React from "react";

function Reviews() {
  const reviews = [
    { name: "Sarah", comment: "Amazing sound and battery life!", rating: 5 },
    { name: "Alex", comment: "Super comfortable for long use.", rating: 4 },
    { name: "Jamie", comment: "Great value for money.", rating: 5 },
  ];

  return (
    <section className="bg-white shadow-md rounded-2xl p-6 mb-10">
      <h3 className="text-2xl font-semibold mb-4 text-gray-800">Customer Reviews</h3>
      {reviews.map((r, index) => (
        <div key={index} className="border-b border-gray-200 py-3">
          <p className="font-semibold">{r.name}</p>
          <p className="text-yellow-500">{"⭐".repeat(r.rating)}</p>
          <p className="text-gray-600">{r.comment}</p>
        </div>
      ))}
    </section>
  );
}

export default Reviews;
