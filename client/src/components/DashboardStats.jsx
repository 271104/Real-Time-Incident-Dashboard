function DashboardStats({ incidents }) {
  const total = incidents.length;

  const open = incidents.filter(
    (incident) => incident.status === "Open"
  ).length;

  const closed = incidents.filter(
    (incident) => incident.status === "Closed"
  ).length;

  const highPriority = incidents.filter(
    (incident) => incident.priority === "High"
  ).length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-sm text-gray-500">Total</h3>
        <p className="text-2xl font-bold">{total}</p>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-sm text-gray-500">Open</h3>
        <p className="text-2xl font-bold">{open}</p>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-sm text-gray-500">Closed</h3>
        <p className="text-2xl font-bold">{closed}</p>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-sm text-gray-500">High Priority</h3>
        <p className="text-2xl font-bold">{highPriority}</p>
      </div>
    </div>
  );
}

export default DashboardStats;