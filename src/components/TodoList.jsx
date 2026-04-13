import TodoItem from './TodoItem';

const TodoList = ({ todos, onDelete, onToggle, onEdit }) => {
  return (
    <div className="list-container">
      {todos.length === 0 ? (
        <p>No tasks yet. Add one above!</p>
      ) : (
        todos.map((todo) => (
          <TodoItem 
            key={todo.id} 
            todo={todo} 
            onDelete={onDelete} 
            onToggle={onToggle}
            onEdit={onEdit}
          />
        ))
      )}
    </div>
  );
};

export default TodoList;