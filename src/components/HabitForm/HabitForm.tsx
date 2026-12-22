import React, { useState } from 'react';
import styles from './HabitForm.module.scss';

interface HabitFormProps {
    onAdd: (name: string) => void;
}

const HabitForm: React.FC<HabitFormProps> = ({ onAdd }) => {
    const [value, setValue] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (value.trim()) {
            onAdd(value.trim());
            setValue('');
        }
    };

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Введите новую привычку"
                aria-label="Название привычки"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className={styles.input}
            />

            <button type="submit" className={styles.button}>
                Добавить
            </button>
        </form>
    );
};

export default HabitForm;