import React from 'react';
import { motion } from 'framer-motion';
import styles from './Header.module.scss';

const Header: React.FC = () => {
    return (
        <motion.header
            className={styles.header}
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <motion.h1
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5 }}
                style={{ margin: 0, fontSize: 'inherit' }}
            >
                Habit Tracker
            </motion.h1>
        </motion.header>
    );
};

export default Header;