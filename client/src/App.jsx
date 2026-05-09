import { useEffect, useState } from "react";
import axios from "axios";
import IncidentList from "./components/IncidentList";
import DashboardStats from "./components/DashboardStats";
import SearchBar from "./components/SearchBar";
import FilterPanel from "./components/FilterPanel";
import AddIncidentModal from "./components/AddIncidentModal";
import useDebounce from "./hooks/useDebounce";

function App() {
  const [incidents, setIncidents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState(() => {
  const savedFilters = localStorage.getItem("incidentFilters");

    return savedFilters
      ? JSON.parse(savedFilters)
      : {
          category: "",
          priority: "",
          status: "",
        };
  });

  const debouncedSearch = useDebounce(searchTerm, 500);

  useEffect(() => {
    fetchIncidents();
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "incidentFilters",
      JSON.stringify(filters)
    );
  }, [filters]);

  useEffect(() => {
    const interval = setInterval(() => {
      const fakeIncident = {
        id: Date.now(),
        title: "Auto-detected system alert",
        description: "Simulated real-time incident update",
        category: "Infrastructure",
        priority: "Medium",
        status: "Open",
        createdAt: new Date().toISOString(),
      };

      setIncidents((prev) => [fakeIncident, ...prev]);
    }, 20000);

    return () => clearInterval(interval);
  }, []);

  const fetchIncidents = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/incidents");
      setIncidents(response.data);
    } catch (error) {
      console.error("Error fetching incidents:", error);
    }
  };

  const handleAddIncident = async (newIncident) => {
    const tempIncident = {
      id: Date.now(),
      ...newIncident,
      createdAt: new Date().toISOString(),
    };

    // instant UI update
    setIncidents((prev) => [tempIncident, ...prev]);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/incidents",
        newIncident
      );

      // replace temp with real backend data
      setIncidents((prev) =>
        prev.map((incident) =>
          incident.id === tempIncident.id
            ? response.data
            : incident
        )
      );
    } catch (error) {
      console.error("Error adding incident:", error);

      // rollback
      setIncidents((prev) =>
        prev.filter(
          (incident) => incident.id !== tempIncident.id
        )
      );
    }
  };

  const filteredIncidents = incidents.filter((incident) => {
    const matchesSearch =
      incident.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      incident.description.toLowerCase().includes(debouncedSearch.toLowerCase());

    const matchesCategory =
      !filters.category || incident.category === filters.category;

    const matchesPriority =
      !filters.priority || incident.priority === filters.priority;

    const matchesStatus =
      !filters.status || incident.status === filters.status;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesPriority &&
      matchesStatus
    );
  });

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h1 className="text-3xl font-bold">Incident Dashboard</h1>
        <AddIncidentModal onAddIncident={handleAddIncident} />
      </div>

      {/* Search */}
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      {/* Filters */}
      <FilterPanel
        filters={filters}
        setFilters={setFilters}
      />

      {/* Stats */}
      <DashboardStats incidents={filteredIncidents} />

      {/* Incident List / Empty State */}
      <div className="mt-6">
        <IncidentList incidents={filteredIncidents} />
      </div>
    </div>
  );
}

export default App;