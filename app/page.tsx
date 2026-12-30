export default function Home() {
  return (
    <main className="max-w-4xl mx-auto p-8">
      <h1 className="text-4xl font-bold text-primary mb-4">DispatchFlow</h1>
      <p className="text-xl text-gray-700 mb-6">
        Stop losing emergency jobs. Simple scheduling, dispatch, and invoicing for AC repair, garage door, and home service companies in markets where demand outruns supply.
      </p>
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="text-2xl font-semibold mb-2">Why this market?</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>AC repair New Brunswick NJ: 1,300 monthly searches, weak competition</li>
          <li>Garage door repair Fort Lauderdale: 2,820 searches/mo</li>
          <li>Small crews overpay for enterprise software or underpay with spreadsheets</li>
        </ul>
      </div>
      <a href="/dashboard" className="inline-block bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700">
        Open Dashboard Demo
      </a>
    </main>
  );
}
