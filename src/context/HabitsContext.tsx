import React, {
    createContext,
    useContext,
    useReducer,
    ReactNode
} from 'react';

import { habitsReducer } from '../reducers/habitsReducer';
import { Habit, HabitAction } from '../types/habits';

interface HabitsContextType {
    habits: Habit[];
    dispatch: React.Dispatch<HabitAction>;
}

const HabitsContext = createContext<HabitsContextType | undefined>(
    undefined
);

export const HabitsProvider: React.FC<{ children: ReactNode }> = ({
    children
}) => {
    const [habits, dispatch] = useReducer(habitsReducer, []);

    return (
        <HabitsContext.Provider value={{ habits, dispatch }}>
            {children}
        </HabitsContext.Provider>
    );
};

export const useHabits = (): HabitsContextType => {
    const context = useContext(HabitsContext);

    if (context === undefined) {
        throw new Error('useHabits must be used within a HabitsProvider');
    }

    return context;
};