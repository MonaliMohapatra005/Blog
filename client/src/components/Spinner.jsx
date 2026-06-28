import React from 'react';

export default function Spinner({ label = 'Loading...' }) {
  return (
    <div className="page" style={{ textAlign: 'center' }}>
      <div className="spinner" aria-label={label} />
      <div className="muted" style={{ marginTop: 10 }}>
        {label}
      </div>
    </div>
  );
}

