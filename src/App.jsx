import React, { Suspense, lazy } from "react";

// Lazy load components
const ProductDetails = lazy(() => import("./components/ProductDetails"));
const Reviews = lazy(() => import("./components/Reviews"));
const Suggestions = lazy(() => import("./components/Suggestions"));

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center">
      <h1 className="text-3xl md:text-4xl font-bold text-blue-800 mt-8 mb-6">
        Product Page
      </h1>

      <div className="max-w-5xl w-full px-4 md:px-10">
        <Suspense fallback={<div className="text-center p-6">Loading product...</div>}>
          <ProductDetails />
        </Suspense>

        <Suspense fallback={<div className="text-center p-6">Loading reviews...</div>}>
          <Reviews />
        </Suspense>

        <Suspense fallback={<div className="text-center p-6">Loading suggestions...</div>}>
          <Suggestions />
        </Suspense>
      </div>
    </div>
  );
}

export default App;
