import React, { useState } from 'react';

const Counter = ({ onAddNumber }) => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const handleAdd = () => {
    if (count > 0) {
      onAddNumber(count);
      setCount(0); // Reset counter to 0 after adding [cite: 12]
    }
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <h2>Counter</h2>
      <button onClick={handleDecrement}>-</button> {/*  */}
      <span style={{ margin: '0 10px' }}>{count}</span> {/* [cite: 8] */}
      <button onClick={handleIncrement}>+</button> {/*  */}
      <button onClick={handleAdd} style={{ marginLeft: '10px' }}>Add</button> {/* [cite: 11] */}
    </div>
  );
};

export default Counter;