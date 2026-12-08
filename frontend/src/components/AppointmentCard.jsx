const STATUS_COLOURS = {
  booked: { background: '#dbeafe', color: '#1d4ed8' },
  'checked-in': { background: '#ccfbf1', color: '#0f766e' },
  'in-consultation': { background: '#ffedd5', color: '#c2410c' },
  completed: { background: '#dcfce7', color: '#15803d' },
  cancelled: { background: '#f3f4f6', color: '#4b5563' },
};

const formatDateDDMMYYYY = (dateValue) => {
  const parsed = new Date(dateValue);
  if (Number.isNaN(parsed.getTime())) {
    return String(dateValue || '');
  }
  const day = String(parsed.getUTCDate()).padStart(2, '0');
  const month = String(parsed.getUTCMonth() + 1).padStart(2, '0');
  const year = parsed.getUTCFullYear();
  return `${day}/${month}/${year}`;
};

function AppointmentCard({
  appointmentNo,
  doctorName,
  date,
  timeSlot,
  visitType,
  status,
  fee,
  onCancel,
}) {
  const badgeStyle = STATUS_COLOURS[status] || {
    background: '#f3f4f6',
    color: '#374151',
  };

  return (
    <div className="appointment-card">
      <div className="card-header">
        <div>
          <strong className="appointment-no">{appointmentNo}</strong>
          {visitType === 'video' && <span className="video-tag">VIDEO</span>}
        </div>
        <span className="status-pill" style={badgeStyle}>
          {status}
        </span>
      </div>

      <div className="card-body">
        <p>
          <strong>Doctor:</strong> {doctorName}
        </p>
        <p>
          <strong>Date:</strong> {formatDateDDMMYYYY(date)}
        </p>
        <p>
          <strong>Time Slot:</strong> {timeSlot}
        </p>
        <p>
          <strong>Visit Type:</strong> {visitType}
        </p>
        <p>
          <strong>Fee:</strong> ₹{fee}
        </p>
      </div>

      {status === 'booked' && (
        <div className="card-actions">
          <button
            type="button"
            className="btn-cancel"
            onClick={() => onCancel(appointmentNo)}
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}

export default AppointmentCard;
