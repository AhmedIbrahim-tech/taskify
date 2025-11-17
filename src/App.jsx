import './App.css';
import TodoList from './Components/TodoList/TodoList';
import { TodoProvider } from './context/TodoContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <div className="App">
      <TodoProvider>
        <TodoList />
        <ToastContainer position="top-right" autoClose={3000} />
      </TodoProvider>
    </div>
  );
}

export default App;
