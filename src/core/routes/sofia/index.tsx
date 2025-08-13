import React, { FC, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';

// Importation des pages
const SentinelRoutes = lazy(() => import('@/presentation/pages/sofiaAi'));

/**
 *
 * @desc: Configuration des routes pour tester les redirection
 */
const DashboardRoutes: FC = () => {
    return (
        <Routes>
            <Route path="" element={<SentinelRoutes />} />
        </Routes>
    );
};

export default DashboardRoutes;
