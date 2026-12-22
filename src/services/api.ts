import { Habit } from '../types/habits';

export type { Habit } from '../types/habits';

const API_URL = 'http://localhost:3001';

export const habitsApi = {
    async getHabits(): Promise<Habit[]> {
        const response = await fetch(API_URL + '/habits');

        if (!response.ok) {
            throw new Error('Не удалось загрузить привычки');
        }

        return response.json();
    },

    async addHabit(name: string): Promise<Habit> {
        const response = await fetch(API_URL + '/habits', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, progress: 0 })
        });

        if (!response.ok) {
            throw new Error('Не удалось добавить привычку');
        }

        return response.json();
    },

    async updateHabit(id: string, progress: number): Promise<Habit> {
        const response = await fetch(API_URL + '/habits/' + id, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ progress })
        });

        if (!response.ok) {
            throw new Error('Не удалось обновить привычку');
        }

        return response.json();
    },

    async updateHabitName(id: string, name: string): Promise<Habit> {
        const response = await fetch(API_URL + '/habits/' + id, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name })
        });

        if (!response.ok) {
            throw new Error('Не удалось изменить название');
        }

        return response.json();
    },

    async deleteHabit(id: string): Promise<void> {
        const response = await fetch(API_URL + '/habits/' + id, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Не удалось удалить привычку');
        }
    }
};