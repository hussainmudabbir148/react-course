import {configureStore} from '@reduxjs/toolkit';
import todoReducer from '../features/todo/todoSlice';

const STORAGE_KEY = 'todo-state';

const loadState = () => {
    try {
        const savedState = localStorage.getItem(STORAGE_KEY);
        if (savedState === null) {
            return undefined;
        }

        const state = JSON.parse(savedState);
        const validTodos = Array.isArray(state?.todos) && state.todos.every(
            (todo) => todo
                && (typeof todo.id === 'string' || typeof todo.id === 'number')
                && typeof todo.text === 'string'
        );

        if (!validTodos) {
            throw new Error('Saved todo state has an invalid shape');
        }

        return state;
    } catch (error) {
        console.error('Could not load saved todos:', error);
        return undefined;
    }
};

export const store = configureStore({
    reducer: todoReducer,
    preloadedState: loadState()
});

store.subscribe(() => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(store.getState()));
    } catch (error) {
        console.error('Could not save todos:', error);
    }
});