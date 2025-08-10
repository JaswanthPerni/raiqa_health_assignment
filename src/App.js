import React, { useState } from 'react';
import Counter from './Counter';
import ListView from './ListView';
import './App.css'; // You can use this for styling

function App() {
  const [numberList, setNumberList] = useState([]);

  const addNumberToList = (number) => {
    // Optional: Prevent duplicates [cite: 15]
    if (!numberList.includes(number)) {
      setNumberList([...numberList, number]);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Raiqa Health Assignment</h1>
        <div className="container">
          <div className="counter-section"> {/* [cite: 22] */}
            <Counter onAddNumber={addNumberToList} />
          </div>
          <div className="list-section"> {/* [cite: 23] */}
            <ListView numbers={numberList} />
          </div>
        </div>
      </header>
    </div>
  );
}

export default App;