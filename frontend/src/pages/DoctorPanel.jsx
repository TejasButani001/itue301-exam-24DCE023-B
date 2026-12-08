import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { apiRequest } from '../services/api';

function DoctorPanel() {
  const { user, token } = useContext(AuthContext);
  const [appointmentId, setAppointmentId] = useState('');
  const [nextStatus, setNextStatus] = useState('checked-in');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      const data = await apiRequest(`/appointments/${appointmentId}/status`, {
        method: 'PATCH',
        token,
        body: { status: nextStatus },
      });
      setMessage(
        `Appointment ${data.appointment?.appointmentNo} updated to ${data.appointment?.status}`
      );
    } catch (err) {
      setError(err.message || 'Unable to update status');
    }
  };

  return (
    <section className="page-card">
      <h1>Doctor Panel</h1>
      <p className="status-message">
        Welcome, {user?.name || 'Doctor'}. Use this panel for patient visit
        status updates (booked → checked-in → in-consultation → completed).
      </p>

      <div className="placeholder-box">
        <h2>Appointment Status Updates</h2>
        <form onSubmit={handleStatusUpdate} className="form-stack">
          <label>
            Appointment ID
            <input
              type="text"
              value={appointmentId}
              onChange={(e) => setAppointmentId(e.target.value)}
              placeholder="Enter Appointment MongoDB _id"
              required
            />
          </label>
          <label>
            Next Status
            <select
              value={nextStatus}
              onChange={(e) => setNextStatus(e.target.value)}
            >
              <option value="checked-in">checked-in</option>
              <option value="in-consultation">in-consultation</option>
              <option value="completed">completed</option>
            </select>
          </label>
          {error && <p className="error-box">{error}</p>}
          {message && <p className="success-box">{message}</p>}
          <button type="submit" className="btn-primary">
            Update Status
          </button>
        </form>
      </div>
    </section>
  );
}

export default DoctorPanel;
