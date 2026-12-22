import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import styles from './HomePage.module.scss';

const HomePage: React.FC = () => {
  return (
    <div className={styles.homePage}>
      <motion.img
        src="/images/logo.png"
        alt="Логотип Habit Tracker"
        className={styles.logo}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
      />

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Добро пожаловать в Habit Tracker!
      </motion.h1>

      <p>Маленькие шаги к большим целям!</p>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <NavLink to="/habits" className={styles.link}>
          Начать
        </NavLink>
      </motion.div>
    </div>
  );
};

export default HomePage;