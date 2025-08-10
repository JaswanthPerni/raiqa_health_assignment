import React, { useState } from 'react';

const ListView = ({ numbers }) => {
  const [sortOrder, setSortOrder] = useState('asc'); // 'asc' or 'desc'

  const toggleSortOrder = () => {
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
  };

  const sortedNumbers = [...numbers].sort((a, b) => {
    if (sortOrder === 'asc') {
      return a - b;
    } else {
      return b - a;
    }
  });

  return (
    <div>
      <h2>List of Numbers</h2>
      <button onClick={toggleSortOrder} style={{ marginBottom: '10px' }}>
        Sort {sortOrder === 'asc' ? 'Descending' : 'Ascending'}
      </button> {/* [cite: 17, 18] */}
      <ul>
        {sortedNumbers.map((number, index) => (
          <li key={index}>{number}</li>
        ))}
      </ul> {/* [cite: 14, 19] */}
    </div>
  );
};

export default ListView;