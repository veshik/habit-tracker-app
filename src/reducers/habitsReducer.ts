import { Habit, HabitAction } from '../types/habits';

export const habitsReducer = (
    state: Habit[],
    action: HabitAction
): Habit[] => {
    switch (action.type) {
        case 'SET_HABITS':
            return action.habits;

        case 'ADD_HABIT':
            return [...state, action.habit];

        case 'UPDATE_HABIT':
            return state.map(habit =>
                habit.id === action.id
                    ? { ...habit, progress: action.progress }
                    : habit
            );

        case 'DELETE_HABIT':
            return state.filter(habit => habit.id !== action.id);

        case 'EDIT_HABIT_NAME':
            return state.map(habit =>
                habit.id === action.id
                    ? { ...habit, name: action.name }
                    : habit
            );

        default:
            return state;
    }
};