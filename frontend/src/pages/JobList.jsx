import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api/axios";

function JobList() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    getJobs();
  }, []);

  const getJobs = async () => {
    try {
      const res = await api.get("/jobs");
      setJobs(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2>Delivery Jobs</h2>

        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Address</th>
              <th>Contact</th>
              <th>Date</th>
              <th>Status</th>
              <th>Assigned Driver</th>
            </tr>
          </thead>

          <tbody>
            {jobs.map((job) => (
              <tr key={job._id}>
                <td>{job.customerName}</td>
                <td>{job.customerAddress}</td>
                <td>{job.customerContactNumber}</td>
                <td>
                  {new Date(job.deliveryDate).toLocaleDateString()}
                </td>
                <td>{job.deliveryStatus}</td>
                <td>
                  {job.assignedDriver?.userId?.name || "Not Assigned"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default JobList;