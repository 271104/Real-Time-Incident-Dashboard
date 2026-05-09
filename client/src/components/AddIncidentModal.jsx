import { useState } from "react";

function AddIncidentModal({ onAddIncident }) {
  const [isOpen, setIsOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Infrastructure",
    priority: "Low",
    status: "Open",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newIncident = {
      ...formData,
    };

    onAddIncident(newIncident);

    setFormData({
      title: "",
      description: "",
      category: "Infrastructure",
      priority: "Low",
      status: "Open",
    });

    setIsOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="bg-blue-600 text-white px-4 py-3 rounded shadow hover:bg-blue-700"
      >
        + Add Incident
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded shadow w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4">
              Add New Incident
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                name="title"
                placeholder="Incident Title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full p-3 border rounded"
              />

              <textarea
                name="description"
                placeholder="Description"
                value={formData.description}
                onChange={handleChange}
                required
                className="w-full p-3 border rounded"
              />

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full p-3 border rounded"
              >
                <option>Infrastructure</option>
                <option>Security</option>
                <option>Database</option>
                <option>API</option>
                <option>Frontend</option>
              </select>

              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full p-3 border rounded"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full p-3 border rounded"
              >
                <option>Open</option>
                <option>Closed</option>
                <option>In Progress</option>
              </select>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="bg-green-600 text-white px-4 py-2 rounded"
                >
                  Save
                </button>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="bg-gray-400 text-white px-4 py-2 rounded"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default AddIncidentModal;