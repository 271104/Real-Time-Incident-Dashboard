function EmptyState() {
  return (
    <div className="bg-white rounded shadow p-10 text-center">
      <h2 className="text-2xl font-semibold text-gray-700">
        No incidents found
      </h2>

      <p className="text-gray-500 mt-2">
        Try changing your search term or filters.
      </p>
    </div>
  );
}

export default EmptyState;