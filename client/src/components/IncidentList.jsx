import IncidentCard from "./IncidentCard";
import EmptyState from "./EmptyState";

function IncidentList({ incidents }) {
  if (incidents.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="space-y-4">
      {incidents.map((incident) => (
        <IncidentCard
          key={incident.id}
          incident={incident}
        />
      ))}
    </div>
  );
}

export default IncidentList;