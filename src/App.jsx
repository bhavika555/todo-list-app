import React, { useState } from "react";

function App() {
  const [inputText, setInputText] = useState("");
  const [items, setItems] = useState([]);

  function handleChange(event) {
    setInputText(event.target.value);
  }

  function addItem() {
    if (inputText.trim() !== "") {
      setItems((prevItems) => {
        return [...prevItems, { id: Date.now(), text: inputText, isDone: false }];
      });
      setInputText("");
    }
  }

  function handleKeyDown(event) {
    if (event.key === "Enter") {
      addItem();
    }
  }

  function deleteItem(id) {
    setItems((prevItems) => {
      return prevItems.filter((item) => item.id !== id);
    });
  }

  function toggleDone(id) {
    setItems((prevItems) => {
      return prevItems.map((item) => {
        if (item.id === id) {
          return { ...item, isDone: !item.isDone };
        }
        return item;
      });
    });
  }

  return (
    <>
      <div className="container">
        <div className="heading">
          <h1>To-Do List 📝</h1>
        </div>
        
        <div className="form">
          <input 
            type="text" 
            onChange={handleChange} 
            onKeyDown={handleKeyDown} 
            value={inputText} 
            placeholder="What needs to be done?" 
          />
          <button onClick={addItem}>
            <span>Add</span>
          </button>
        </div>

        <div>
          <ul>
            {items.map((item) => (
              <li key={item.id} className={item.isDone ? "done-item" : ""}>
                <span onClick={() => toggleDone(item.id)} className="todo-text">
                  {item.text}
                </span>
                <button 
                  className="delete-btn" 
                  onClick={() => deleteItem(item.id)}
                  aria-label="Delete task"
                >
                  🗑️
                </button>
              </li>
            ))}
          </ul>
          {items.length === 0 && (
            <p style={{ textAlign: "center", color: "#aaa", marginTop: "20px" }}>
              No tasks yet. Add one above!
            </p>
          )}
        </div>
      </div>

      <footer className="footer">
        <p>© {new Date().getFullYear()} To-Do App | Built with React</p>
      </footer>
    </>
  );
}

export default App;