function FilterPanel({ filters, setFilters }) {
  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
      <select
        name="category"
        value={filters.category}
        onChange={handleChange}
        className="p-3 border rounded bg-white"
      >
        <option value="">All Categories</option>
        <option value="Infrastructure">Infrastructure</option>
        <option value="Security">Security</option>
        <option value="Database">Database</option>
        <option value="API">API</option>
        <option value="Frontend">Frontend</option>
      </select>

      <select
        name="priority"
        value={filters.priority}
        onChange={handleChange}
        className="p-3 border rounded bg-white"
      >
        <option value="">All Priorities</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      <select
        name="status"
        value={filters.status}
        onChange={handleChange}
        className="p-3 border rounded bg-white"
      >
        <option value="">All Status</option>
        <option value="Open">Open</option>
        <option value="Closed">Closed</option>
        <option value="In Progress">In Progress</option>
      </select>
    </div>
  );
}

export default FilterPanel;
