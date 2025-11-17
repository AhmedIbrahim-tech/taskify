import { createContext, useContext, useReducer, useState, useEffect, useMemo, useCallback } from "react";
import { toast } from 'react-toastify';
import { todoReducer, todoActions, initialState } from '../reducers/todoReducer';

const TodoContext = createContext();

export const useTodos = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodos must be used within a TodoProvider");
  }
  return context;
};

// Load todos from localStorage
const loadTodosFromStorage = () => {
  try {
    const saved = localStorage.getItem("todos");
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

// Initialize state with todos from localStorage
const initializeState = () => {
  return { loadedTodos: loadTodosFromStorage() };
};

export const TodoProvider = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, initialState, initializeState);
  const [filter, setFilter] = useState("all");

  // Save todos to localStorage when they change
  useEffect(() => {
    try {
      localStorage.setItem("todos", JSON.stringify(state.loadedTodos));
    } catch {
      toast.error('حدث خطأ أثناء حفظ المهام');
    }
  }, [state.loadedTodos]);

  // Filter todos based on current filter
  const filteredTodos = useMemo(() => {
    if (!state.loadedTodos?.length) return [];

    switch (filter) {
      case "completed":
        return state.loadedTodos.filter(todo => todo.completed);
      case "incomplete":
        return state.loadedTodos.filter(todo => !todo.completed);
      default:
        return state.loadedTodos;
    }
  }, [state.loadedTodos, filter]);

  // Add new todo
  const addTodo = useCallback(({ title, details }) => {
    const trimmedTitle = title?.trim() || '';
    const trimmedDetails = details?.trim() || '';

    if (!trimmedTitle && !trimmedDetails) {
      toast.warning('يرجى إدخال عنوان أو تفاصيل للمهمة');
      return;
    }

    dispatch(todoActions.addTodo(trimmedTitle, trimmedDetails));
    toast.success('تم إضافة المهمة بنجاح!');
  }, []);

  // Toggle todo completion status
  const toggleTodo = useCallback((id) => {
    const todo = state.loadedTodos.find(t => t.id === id);
    if (!todo) return;

    const newCompletedState = !todo.completed;
    dispatch(todoActions.updateTodo(id, { completed: newCompletedState }));
    
    toast.success(newCompletedState ? 'تم إنجاز المهمة!' : 'تم إلغاء إنجاز المهمة');
  }, [state.loadedTodos]);

  // Edit existing todo
  const editTodo = useCallback((id, title, details) => {
    const todo = state.loadedTodos.find(t => t.id === id);
    if (!todo) {
      toast.error('المهمة غير موجودة');
      return;
    }

    const trimmedTitle = title?.trim() || '';
    const trimmedDetails = details?.trim() || '';

    if (!trimmedTitle && !trimmedDetails) {
      toast.warning('يرجى إدخال عنوان أو تفاصيل للمهمة');
      return;
    }

    dispatch(todoActions.updateTodo(id, { 
      title: trimmedTitle, 
      details: trimmedDetails 
    }));
    toast.success('تم تعديل المهمة بنجاح!');
  }, [state.loadedTodos]);

  // Delete todo
  const deleteTodo = useCallback((id) => {
    const todo = state.loadedTodos.find(t => t.id === id);
    if (!todo) return;

    dispatch(todoActions.deleteTodo(id));
    toast.error('تم حذف المهمة');
  }, [state.loadedTodos]);

  // Context value
  const value = useMemo(() => ({
    todos: state.loadedTodos,
    filteredTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
  }), [state.loadedTodos, filteredTodos, filter, addTodo, toggleTodo, deleteTodo, editTodo]);

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};
