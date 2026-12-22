import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import HomePage from './pages/HomePage/HomePage';
import HabitsPage from './pages/HabitsPage/HabitsPage';
import StatsPage from './pages/StatsPage/StatsPage';

import { HabitsProvider, useHabits } from './context/HabitsContext';
import { habitsApi } from './services/api';

import './styles/global.scss';

const StatsPageWithData: React.FC = () => {
    const { habits, dispatch } = useHabits();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const loadHabits = async () => {
            try {
                const data = await habitsApi.getHabits();

                dispatch({
                    type: 'SET_HABITS',
                    habits: data
                });
            } catch {
                setError('Не удалось загрузить статистику');
            } finally {
                setLoading(false);
            }
        };

        loadHabits();
    }, [dispatch]);

    return (
        <StatsPage
            habits={habits}
            loading={loading}
            error={error}
        />
    );
};

const App: React.FC = () => {
    return (
        <HabitsProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/habits" element={<HabitsPage />} />
                    <Route path="/stats" element={<StatsPageWithData />} />
                </Routes>
            </BrowserRouter>
        </HabitsProvider>
    );
};

export default App;