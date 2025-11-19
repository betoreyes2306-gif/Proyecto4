import React, { useState } from 'react';
import './App.css';
function App() {
  const [inputValue, setInputValue] = useState('');
  const [listItems, setListItems] = useState([]);
  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };
  const handleAddItem = () => {
    if (inputValue.trim() !== '') {
      setListItems([...listItems, inputValue]);
      setInputValue('');
    }
  };
  const handleDeleteList = () => {
    setListItems([]);
  };
return (
    <div className="App">
      <div className="input-container">
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Ingrese un elemento"
        />
        <button onClick={handleAddItem}>Agregar item</button>
        <button onClick={handleDeleteList}>Borrar lista</button>
      </div>
      <div className="list-container">
        <ol>
          {listItems.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
export default App;