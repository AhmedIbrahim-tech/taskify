import { v4 as uuidv4 } from 'uuid';

// Action Types
export const TODO_ACTIONS = {
  ADD_TODO: 'ADD_TODO',
  UPDATE_TODO: 'UPDATE_TODO',
  DELETE_TODO: 'DELETE_TODO',
  LOAD_TODOS: 'LOAD_TODOS'
};

// Initial State
export const initialState = {
  loadedTodos: []
};


// Reducer Function
export const todoReducer = (state = initialState, action) => {
  switch (action.type) {
    case TODO_ACTIONS.ADD_TODO:
      return { ...state, loadedTodos: [...state.loadedTodos, action.payload] };

    case TODO_ACTIONS.UPDATE_TODO:
      return {
        ...state,
        loadedTodos: state.loadedTodos.map(todo =>
          todo.id === action.payload.id ? { ...todo, ...action.payload.updates } : todo
        )
      };

    case TODO_ACTIONS.DELETE_TODO:
    return { ...state, loadedTodos: state.loadedTodos.filter(todo => todo.id !== action.payload.id) };

    case TODO_ACTIONS.LOAD_TODOS:
      return { ...state, loadedTodos: action.payload.todos };

    default:
      return state;
  }
};

// Action Creators
export const todoActions = {
  addTodo: (title, details) => ({
    type: TODO_ACTIONS.ADD_TODO,
    payload: {
      id: uuidv4(),
      title,
      details,
      createdAt: new Date(),
      completed: false
    }
  }),

  updateTodo: (id, updates) => ({
    type: TODO_ACTIONS.UPDATE_TODO,
    payload: { id, updates }
  }),

  deleteTodo: (id) => ({
    type: TODO_ACTIONS.DELETE_TODO,
    payload: { id }
  }),

  loadTodos: (todos) => ({
    type: TODO_ACTIONS.LOAD_TODOS,
    payload: { todos }
  })
};



export default todoReducer;

