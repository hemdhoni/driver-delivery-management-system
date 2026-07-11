import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api/axios";

function AssignDriver() {
  const [jobs, setJobs] = useState([]);
  const [drivers, setDrivers] = useState([]);

  const [jobId, setJobId] = useState("");
  const [driverId, setDriverId] = useState("");

  useEffect(() => {
    loadJobs();
    loadDrivers();
  }, []);

  const loadJobs = async () => {
    const res = await api.get("/jobs");
    setJobs(res.data.data);
  };

  const loadDrivers = async () => {
    const res = await api.get("/drivers");
    setDrivers(res.data.data);
  };

  const assignDriver = async () => {
    if (!jobId || !driverId) {
      return alert("Please select both Job and Driver");
    }

    try {
      await api.post("/assignments/assign", {
        jobId,
        driverId,
      });

      alert("Driver Assigned Successfully");

      setJobId("");
      setDriverId("");

      loadJobs();

    } catch (err) {
      alert(err.response?.data?.message || "Assignment Failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="container mt-4">

        <div className="card p-4">

          <h3>Assign Driver</h3>

          <div className="mb-3">

            <label className="form-label">
              Select Job
            </label>

            <select
              className="form-select"
              value={jobId}
              onChange={(e) => setJobId(e.target.value)}
            >
              <option value="">Select Job</option>

              {jobs.map((job) => (
                <option key={job._id} value={job._id}>
                  {job.customerName} ({job.deliveryStatus})
                </option>
              ))}
            </select>

          </div>

          <div className="mb-3">

            <label className="form-label">
              Select Driver
            </label>

            <select
              className="form-select"
              value={driverId}
              onChange={(e) => setDriverId(e.target.value)}
            >
              <option value="">Select Driver</option>

              {drivers.map((driver) => (
                <option key={driver._id} value={driver._id}>
                  {driver.userId?.name}
                </option>
              ))}
            </select>

          </div>

          <button
            className="btn btn-primary"
            onClick={assignDriver}
          >
            Assign Driver
          </button>

        </div>

      </div>
    </>
  );
}

export default AssignDriver;