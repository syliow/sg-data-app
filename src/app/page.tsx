export default function Home() {
  return (
    <main className="min-h-screen p-8 max-w-6xl mx-auto font-sans">
      <header className="border-b pb-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Singapore Data Explorer
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Real-time environment and public data from data.gov.sg
        </p>
      </header>
      <div className="bg-white dark:bg-zinc-900 border rounded-md p-6">
        <p className="text-gray-700 dark:text-gray-300">
          Application initialized and ready. Fetching dataset...
        </p>
      </div>
    </main>
  );
}
