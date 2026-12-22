import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './HabitList.module.scss';
import HabitButton from '../HabitButton';
import { Habit } from '../../types/habits';
import { FaTrashAlt, FaCheck, FaPencilAlt } from 'react-icons/fa';

interface HabitListProps {
    habits: Habit[];
    onMark: (id: string) => void;
    onDelete: (id: string) => void;
    onEdit: (id: string, name: string) => Promise<boolean>;
}

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5 }
    },
    exit: {
        opacity: 0,
        x: -100,
        transition: { duration: 0.3 }
    }
};

const HabitList: React.FC<HabitListProps> = ({
    habits,
    onMark,
    onDelete,
    onEdit
}) => {
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editValue, setEditValue] = useState('');
    const [editSaving, setEditSaving] = useState(false);

    const handleEditStart = (habit: Habit) => {
        setEditingId(habit.id);
        setEditValue(habit.name);
    };

    const handleEditCancel = () => {
        setEditingId(null);
        setEditValue('');
    };

    const handleEditSave = async (id: string) => {
        if (!editValue.trim() || editSaving) return;

        setEditSaving(true);

        try {
            const success = await onEdit(id, editValue.trim());

            if (success) {
                handleEditCancel();
            }
        } finally {
            setEditSaving(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent, id: string) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleEditSave(id);
        } else if (e.key === 'Escape') {
            e.preventDefault();
            handleEditCancel();
        }
    };

    return (
        <motion.div
            className={styles.habitContainer}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <AnimatePresence>
                {habits.map(habit => (
                    <motion.div
                        key={habit.id}
                        className={styles.habitCard}
                        variants={itemVariants}
                        layout
                        whileHover={{
                            scale: editingId === habit.id ? 1 : 1.02
                        }}
                        whileTap={{
                            scale: editingId === habit.id ? 1 : 0.98
                        }}
                        exit="exit"
                    >
                        {editingId === habit.id ? (
                            <div className={styles.editContainer}>
                                <input
                                    type="text"
                                    value={editValue}
                                    onChange={(e) => setEditValue(e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(e, habit.id)}
                                    className={styles.editInput}
                                    aria-label="Новое название привычки"
                                    autoFocus
                                />

                                <div className={styles.editActions}>
                                    <button
                                        type="button"
                                        className={styles.saveButton}
                                        disabled={!editValue.trim() || editSaving}
                                        onClick={() => handleEditSave(habit.id)}
                                    >
                                        Сохранить
                                    </button>

                                    <button
                                        type="button"
                                        className={styles.cancelButton}
                                        onClick={handleEditCancel}
                                    >
                                        Отменить
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className={styles.nameRow}>
                                <span
                                    className={styles.habitName}
                                    onDoubleClick={() => handleEditStart(habit)}
                                >
                                    {habit.name}
                                </span>

                                <button
                                    type="button"
                                    className={styles.editIcon}
                                    onClick={() => handleEditStart(habit)}
                                    title="Редактировать название"
                                    aria-label="Редактировать название"
                                >
                                    <FaPencilAlt />
                                </button>
                            </div>
                        )}

                        <span className={styles.habitProgress}>
                            Прогресс: {habit.progress}%
                        </span>

                        <div className={styles.buttonGroup}>
                            <HabitButton
                                text="Удалить"
                                icon={<FaTrashAlt aria-hidden="true" />}
                                onClick={() => onDelete(habit.id)}
                                className={styles.deleteButton}
                            />

                            <HabitButton
                                text="Отметить выполнение"
                                icon={<FaCheck aria-hidden="true" />}
                                onClick={() => onMark(habit.id)}
                                className={styles.habitButton}
                            />
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </motion.div>
    );
};

export default HabitList;