import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import styles from './StatsPage.module.scss';
import Header from '../../components/Header';
import { Habit } from '../../types/habits';
import { calculateAllStats } from '../../utils/statsCalculations';

interface StatsPageProps {
    habits: Habit[];
    loading?: boolean;
    error?: string;
}

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.2 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6 }
    }
};

const StatsPage: React.FC<StatsPageProps> = ({
    habits,
    loading = false,
    error = ''
}) => {
    const stats = useMemo(
        () => calculateAllStats(habits), [habits]
    );

    return (
        <motion.div
            className={styles.statsPage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <Header />

            <motion.h1
                className={styles.title}
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
            >
                Статистика привычек
            </motion.h1>

            <p className={styles.description}>
                Каждый маленький шаг приближает тебя к цели!
            </p>

            {loading ? (
                <p>Загрузка статистики...</p>
            ) : error ? (
                <p role="alert">{error}</p>
            ) : habits.length === 0 ? (
                <div className={styles.emptyState}>
                    <div className={styles.emptyIcon}>🌱</div>
                    <h3>Нет данных для статистики</h3>
                    <p>Добавьте свою первую привычку</p>

                    <Link to="/habits" className={styles.ctaButton}>
                        Добавить привычку
                    </Link>
                </div>
            ) : (
                <>
                    <motion.div
                        className={styles.statsContainer}
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.div
                            className={styles.statCard + ' ' + styles.progressCard}
                            variants={itemVariants}
                            whileHover={{ scale: 1.03 }}
                        >
                            <div className={styles.statIcon}>🌙</div>
                            <h3>Общий прогресс</h3>

                            <div className={styles.progressCircle}>
                                <div
                                    className={styles.progressFill}
                                    style={{
                                        background:
                                            'conic-gradient(#7263B5 ' +
                                            stats.totalProgress +
                                            '%, #E5E1F7 0)'
                                    }}
                                />

                                <span className={styles.progressText}>
                                    {stats.totalProgress}%
                                </span>
                            </div>

                            <p>Средний прогресс по всем привычкам</p>
                        </motion.div>

                        <motion.div
                            className={styles.statCard + ' ' + styles.completedCard}
                            variants={itemVariants}
                            whileHover={{ scale: 1.03 }}
                        >
                            <div className={styles.statIcon}>🌷</div>
                            <h3>Выполнено полностью</h3>

                            <div className={styles.bigNumber}>
                                {stats.completedToday}
                            </div>

                            <p>Из {stats.totalHabits} привычек</p>
                        </motion.div>

                        <motion.div
                            className={styles.statCard + ' ' + styles.bestCard}
                            variants={itemVariants}
                            whileHover={{ scale: 1.03 }}
                        >
                            <div className={styles.statIcon}>⭐</div>
                            <h3>Лучшая привычка</h3>

                            {stats.bestHabit ? (
                                <>
                                    <div className={styles.bestHabitName}>
                                        {stats.bestHabit.name}
                                    </div>

                                    <div className={styles.bestProgress}>
                                        {stats.bestHabit.progress}%
                                    </div>
                                </>
                            ) : (
                                <p>Нет данных</p>
                            )}
                        </motion.div>

                        <motion.div
                            className={styles.statCard + ' ' + styles.streakCard}
                            variants={itemVariants}
                            whileHover={{ scale: 1.03 }}
                        >
                            <div className={styles.statIcon}>✨</div>
                            <h3>Серия успехов</h3>

                            <div className={styles.bigNumber}>
                                {stats.streak}
                            </div>

                            <p>Баллов из 10</p>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        className={styles.ctaSection}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                    >
                        <h2>Продолжайте в том же духе!</h2>
                        <p>Даже небольшой прогресс имеет значение.</p>

                        <Link to="/habits" className={styles.ctaButton}>
                            Вернуться к привычкам
                        </Link>
                    </motion.div>
                </>
            )}
        </motion.div>
    );
};

export default StatsPage;