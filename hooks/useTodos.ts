import { useReducer } from 'react';
import { Task } from '../types';

type Action =
  | { type: 'ADD_TASK'; title: string }
  | { type: 'TOGGLE_TASK'; id: string }
  | { type: 'REMOVE_TASK'; id: string };


// reducer, joka saa nykyisen state:n ja action:n, ja palauttaa uuden state:n
const todoReducer = (state: Task[], action: Action): Task[] => {
  switch (action.type) {
    case 'ADD_TASK':
      return [
        ...state,
        { id: Date.now().toString(), title: action.title, done: false },
      ];
    case 'TOGGLE_TASK':
      return state.map(task =>
        task.id === action.id ? { ...task, done: !task.done } : task
      );
    case 'REMOVE_TASK':
      return state.filter(task => task.id !== action.id);
    default:
      return state;
  }
};

// Custom hook tehtävänannosta, joka käyttää useReducer:ia ja tarjoaa yksinkertaisen rajapinnan komponenttien käyttöön
export function useTodos() {
  const [tasks, dispatch] = useReducer(todoReducer, [] as Task[]);

  const addTask = (title: string) => {
    dispatch({ type: 'ADD_TASK', title });
  };

  const toggleTask = (id: string) => {
    dispatch({ type: 'TOGGLE_TASK', id });
  };

  const removeTask = (id: string) => {
    dispatch({ type: 'REMOVE_TASK', id });
  };

  return { tasks, addTask, toggleTask, removeTask };
}
