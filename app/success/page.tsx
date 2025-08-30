export default function SuccessPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green-50 text-center px-6">
      <div className="bg-white shadow-lg rounded-2xl p-10 max-w-md">
        <div className="w-20 h-20 mx-auto flex items-center justify-center rounded-full bg-green-100">
          <svg
            className="w-12 h-12 text-green-600"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold mt-6 text-green-700">Payment Successful!</h1>
        <p className="text-gray-600 mt-2">
          Thank you for your order. Your groceries will be delivered soon 🚚
        </p>

        <a
          href="/shop"
          className="mt-6 inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition"
        >
          Continue Shopping
        </a>
      </div>
    </div>
  );
}
