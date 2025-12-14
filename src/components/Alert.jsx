import React from 'react';

function Alert({ alert }) {
  // Agar alert null hai, kuch render mat karo
  if (!alert) return null;

  return (
    <div className="container my-2">
      <div
        className={`alert alert-${alert.type} alert-dismissible fade show`}
        role="alert"
      >
        <strong>{alert.type.charAt(0).toUpperCase() + alert.type.slice(1)}:</strong> {alert.msg}
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="alert"
          aria-label="Close"
        ></button>
      </div>
    </div>
  );
}

export default Alert;
