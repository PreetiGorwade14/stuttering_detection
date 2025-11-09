// src/components/HistoryPanel.js
import React from 'react';
import '../index.css'; // Import the global CSS

const HistoryPanel = ({ historyItems }) => {
  return (
    <div className="history-container">
      <h3 className="history-title">Analysis History</h3>
      {historyItems && historyItems.length > 0 ? (
        <ul className="history-list">
          {historyItems.map((item, index) => (
            <li key={index} className="history-list-item">
              <span className="history-item-date">{item.date}:</span>
              <span className="history-item-file">{item.fileName}</span> -
              <span className="history-item-result"> {item.result}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="history-no-history-text">No analysis history yet.</p>
      )}
    </div>
  );
};

export default HistoryPanel;