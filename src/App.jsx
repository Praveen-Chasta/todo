import { useState } from "react";
import "./App.css";

let debouncedTime

function App() {
  const [todo, setTodo] = useState({
    title: "",
    description: "",
  });

  const [listItem, setListItem] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const addAndUpdateTodoListItems = () => {
    let newItem = { ...todo };

    if (editingIndex !== null) {
      const updateItem = [...listItem];
      updateItem[editingIndex] = { ...todo };
      setListItem(updateItem);
      setEditingIndex(null);
      setTodo({ title: "", description: "" });
    } else {
      setListItem([...listItem, newItem]);
      setTodo({ title: "", description: "" });
    }
  };

  const updateTodoItem = (index) => {
    setEditingIndex(index);
    const itemIndex = listItem[index];
    setTodo({ title: itemIndex.title, description: itemIndex.description });
  };

  const deleteTodoItem = (index) => {
    const deletedItem = listItem.filter((_, i) => i !== index)
    setListItem(deletedItem)
  }

   const filteredList = listItem.filter((item) => 
  item.title.toLowerCase().includes(debouncedSearch.toLowerCase()) || item.description.toLowerCase().includes(debouncedSearch.toLowerCase())
  )

  

  const handleSearch = (e) => {
     const value = e.target.value;
     setSearch(value)

     clearInterval(debouncedTime)

     debouncedTime = setTimeout(() => {
      setDebouncedSearch(value)
     },500)
  }


  return (
    <>
      <div className="form-container">
        <label htmlFor="title">Title</label>
        <input
          type="text"
          id="title"
          value={todo.title}
          placeholder="Add title here..."
          onChange={(e) => setTodo({ ...todo, title: e.target.value })}
        />
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          placeholder="Add description here..."
          value={todo.description}
          rows="4"
          onChange={(e) => setTodo({ ...todo, description: e.target.value })}
        ></textarea>
        <button onClick={addAndUpdateTodoListItems}>
          {editingIndex !== null ? "Update Todo" : "Add Todo Item"}
        </button>
      </div>
      
     
      
      <div className="filter-container">
        <label>Filter</label>
        <input type="text" placeholder="Search Item" onChange={handleSearch}/>
      </div>

      <div className="todo-list">
        <h3>My Todos</h3>
        <ul>
          {filteredList.map((item, index) => (
            <li key={index} className="todo-card">
              <div className="todo-content">
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </div>
              <div className="todo-actions">
                <button
                  className="btn-update"
                  onClick={() => updateTodoItem(index)}
                >
                  Update
                </button>
                <button
                  className="btn-delete"
                  onClick={() => deleteTodoItem(index)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;
