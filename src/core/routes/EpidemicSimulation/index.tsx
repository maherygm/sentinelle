import { lazyRetry } from "@/core/utils/componentLoader";
import { FC, lazy } from "react";
import { Route, Routes } from "react-router-dom";

const EpidemicSimuNotFound = lazy(() =>
	lazyRetry(
		() => import('@/presentation/pages/redirect/notFound/notFound'),
		'notfound',
	),
);

const EpidemicSimuHome = lazy(() =>
	lazyRetry(
		() => import('@/presentation/pages/dashboard/panels/patient'),
		'notfound',
	),
);


const EpidemicSemiRoutes : FC = () => { 

    return (
        <Routes>
            <Route path="" element={<EpidemicSimuHome />} />

            {/* Page de redirection */}
			<Route path="*" element={<EpidemicSimuNotFound />} />
        </Routes>
    )

}

export default EpidemicSemiRoutes