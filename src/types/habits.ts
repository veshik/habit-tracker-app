export interface Habit {
    id: string;
    name: string;
    progress: number;
}

export type HabitAction =
    | { type: 'SET_HABITS'; habits: Habit[] }
    | { type: 'ADD_HABIT'; habit: Habit }
    | { type: 'UPDATE_HABIT'; id: string; progress: number }
    | { type: 'DELETE_HABIT'; id: string }
    | { type: 'EDIT_HABIT_NAME'; id: string; name: string };