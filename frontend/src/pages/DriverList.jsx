import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function DriverList() {
  const [drivers, setDrivers] = useState([]);

  useEffect(() => {
    getDrivers();
  }, []);

  const getDrivers = async () => {
    try {
      const res = await api.get("/drivers");
      setDrivers(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2>Driver List</h2>

        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Contact</th>
              <th>Vehicle</th>
              <th>License</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {drivers.map((driver) => (
              <tr key={driver._id}>
                <td>{driver.userId?.name}</td>
                <td>{driver.userId?.email}</td>
                <td>{driver.contactNumber}</td>
                <td>{driver.vehicleNumber}</td>
                <td>{driver.drivingLicenseNumber}</td>
                <td>{driver.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default DriverList;