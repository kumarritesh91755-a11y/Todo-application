import { useState } from 'react';

const Header = ({ onAdd }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return; // Don't add empty todos
    onAdd(text);
    setText(''); // Clear input
  };

  return (
    <header>
      <h1>My To-Do List</h1>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="What needs to be done?" 
          value={text} 
          onChange={(e) => setText(e.target.value)} 
        />
        <button type="submit">Add Task</button>
      </form>
    </header>
  );
};

export default Header;