import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api/axios";

function DriverDashboard() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    try {
      const res = await api.get("/assignments/my-jobs");
      setJobs(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/assignments/status/${id}`, {
        status,
      });

      loadJobs();
    } catch (err) {
      alert(err.response?.data?.message || "Failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2>My Assigned Jobs</h2>

        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Address</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {jobs.map((job) => (
              <tr key={job._id}>
                <td>{job.customerName}</td>
                <td>{job.customerAddress}</td>
                <td>
                  {new Date(job.deliveryDate).toLocaleDateString()}
                </td>
                <td>{job.deliveryStatus}</td>
                <td>
                  {job.deliveryStatus === "Pending" && (
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() =>
                        updateStatus(job._id, "Started")
                      }
                    >
                      Start
                    </button>
                  )}

                  {job.deliveryStatus === "Started" && (
                    <>
                      <button
                        className="btn btn-success btn-sm me-2"
                        onClick={() =>
                          updateStatus(job._id, "Delivered")
                        }
                      >
                        Deliver
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          updateStatus(job._id, "Failed")
                        }
                      >
                        Failed
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default DriverDashboard;