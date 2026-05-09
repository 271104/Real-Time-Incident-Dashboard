function IncidentCard({ incident }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-semibold">{incident.title}</h2>
      <p className="text-gray-600 mb-2">{incident.description}</p>

      <div className="space-y-1 text-sm">
        <p>Category: {incident.category}</p>
        <p>Priority: {incident.priority}</p>
        <p>Status: {incident.status}</p>
      </div>
    </div>
  );
}

export default IncidentCard;