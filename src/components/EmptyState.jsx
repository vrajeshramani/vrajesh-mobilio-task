import React from 'react';

const EmptyState = ({ 
  title = 'No data found', 
  message = 'There are no items to display.',
  action = null 
}) => (
  <div className="empty-state-container">
    <div className="empty-state-content">
      <h3>{title}</h3>
      <p>{message}</p>
      {action && <div className="empty-state-action">{action}</div>}
    </div>
  </div>
);

export default React.memo(EmptyState);