import { lazyRetry } from "@/core/utils/componentLoader";
import { FC, lazy } from "react";
import { Route, Routes } from "react-router-dom";

const EpidemicNotFound = lazy(() =>
	lazyRetry(
		() => import('@/presentation/pages/redirect/notFound/notFound'),
		'notfound',
	),
);

const EpidemicHome = lazy(() =>
	lazyRetry(
		() => import('@/presentation/pages/landing/panels/epidemicList'),
		'notfound',
	),
);


const EpidemicRoutes : FC = () => { 

    return (
        <Routes>
            <Route path="" element={<EpidemicHome />} />

            {/* Page de redirection */}
			<Route path="*" element={<EpidemicNotFound />} />
        </Routes>
    )

}

export default EpidemicRoutes