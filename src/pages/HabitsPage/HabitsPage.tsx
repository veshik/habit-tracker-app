import React, { useState, useEffect, useCallback } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

import styles from './HabitsPage.module.scss';
import Header from '../../components/Header';
import HabitForm from '../../components/HabitForm/HabitForm';
import HabitList from '../../components/HabitList/HabitList';
import { habitsApi } from '../../services/api';
import { useHabits } from '../../context/HabitsContext';

const HabitsPage: React.FC = () => {
    const { habits, dispatch } = useHabits();

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const loadHabits = useCallback(async () => {
        try {
            const data = await habitsApi.getHabits();

            dispatch({
                type: 'SET_HABITS',
                habits: data
            });
        } catch {
            setError('Не удалось загрузить привычки');
        } finally {
            setLoading(false);
        }
    }, [dispatch]);

    useEffect(() => {
        loadHabits();
    }, [loadHabits]);

    const addHabit = async (name: string) => {
        if (saving) return;

        setSaving(true);
        setError('');

        try {
            const newHabit = await habitsApi.addHabit(name);

            dispatch({
                type: 'ADD_HABIT',
                habit: newHabit
            });
        } catch {
            setError('Не удалось добавить привычку');
        } finally {
            setSaving(false);
        }
    };

    const markHabit = async (id: string) => {
        if (saving) return;

        const habit = habits.find(h => h.id === id);
        if (!habit) return;

        setSaving(true);
        setError('');

        try {
            const progress = Math.min(habit.progress + 10, 100);

            await habitsApi.updateHabit(id, progress);

            dispatch({
                type: 'UPDATE_HABIT',
                id,
                progress
            });
        } catch {
            setError('Не удалось обновить привычку');
        } finally {
            setSaving(false);
        }
    };

    const deleteHabit = async (id: string) => {
        if (saving) return;

        setSaving(true);
        setError('');

        try {
            await habitsApi.deleteHabit(id);

            dispatch({
                type: 'DELETE_HABIT',
                id
            });
        } catch {
            setError('Не удалось удалить привычку');
        } finally {
            setSaving(false);
        }
    };

    const editHabit = async (
        id: string,
        name: string
    ): Promise<boolean> => {
        if (saving) return false;

        setSaving(true);
        setError('');

        try {
            const updated = await habitsApi.updateHabitName(id, name);

            dispatch({
                type: 'EDIT_HABIT_NAME',
                id,
                name: updated.name
            });

            return true;
        } catch {
            setError('Не удалось изменить название привычки');
            return false;
        } finally {
            setSaving(false);
        }
    };

    return (
        <motion.div
            className={styles.habitsPage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <Header />

            <motion.h1
                className={styles.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
            >
                Ваши привычки
            </motion.h1>

            <p className={styles.description}>
                Маленькие шаги к лучшей версии себя!
            </p>

            {loading && (
                <div className={styles.loading}>
                    <div className={styles.spinner} />
                    Загрузка привычек...
                </div>
            )}

            {error && (
                <div className={styles.error} role="alert">
                    ⚠ {error}
                </div>
            )}

            {saving && (
                <div className={styles.loading}>
                    Сохранение изменений...
                </div>
            )}

            {!loading && (
                <fieldset
                    disabled={saving}
                    className={styles.controls}
                >
                    <HabitForm onAdd={addHabit} />

                    <HabitList
                        habits={habits}
                        onMark={markHabit}
                        onDelete={deleteHabit}
                        onEdit={editHabit}
                    />
                </fieldset>
            )}

            <NavLink
                to="/stats"
                className={styles.statsButton}
            >
                Перейти к статистике
            </NavLink>
        </motion.div>
    );
};

export default HabitsPage;