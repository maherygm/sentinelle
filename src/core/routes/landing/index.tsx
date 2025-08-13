import { lazyRetry } from '@/core/utils/componentLoader';
import { FC, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';

// Importation du page
const LandingLayout = lazy(() => import('@/presentation/pages/landing'));

// Importation des panels avec un wrapper
const LandingHome = lazy(() =>
	lazyRetry(
		() => import('@/presentation/pages/landing/panels/home'),
		'home',
	),
);

const LandingMaps = lazy(() =>
	lazyRetry(
		() => import('@/presentation/pages/landing/panels/maps'),
		'maps',
	),
);


// Importation des pages de redirection
const LandingNotFound = lazy(() =>
	lazyRetry(
		() => import('@/presentation/pages/redirect/notFound/notFound'),
		'notfound',
	),
);

const Exploration = lazy(() =>
	lazyRetry(
		() => import('@/presentation/pages/exploration'),
		'exploration',
	),
);
/**
 *
 * @desc: Configuration des routes pour le dashboard
 */
const LandingRoutes: FC = () => {

	return (
		<Routes>
			<Route path="" element={<LandingLayout />}>
					<Route index element={<LandingHome />} />
					<Route path="maps" element={<LandingMaps />} />
					<Route path="explore" element={<Exploration />} />
	</Route>

			{/* Page de redirection */}
			<Route path="*" element={<LandingNotFound />} />
		</Routes>
	);
};

export default LandingRoutes;
