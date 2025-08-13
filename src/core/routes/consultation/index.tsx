import { lazyRetry } from "@/core/utils/componentLoader";
import { FC, lazy } from "react";
import { Route, Routes } from "react-router-dom";

const LandingNotFound = lazy(() =>
	lazyRetry(
		() => import('@/presentation/pages/redirect/notFound/notFound'),
		'notfound',
	),
);

const Consultation = lazy(() =>
	lazyRetry(
		() => import('@/presentation/pages/consultation/index'),
		'consultation',
	),
);

const Home = lazy(() =>
	lazyRetry(
		() => import('@/presentation/pages/consultation/panels/home'),
		'consultation',
	),
);


const ConsultationRoutes : FC = () => { 

    return (
        <Routes>
            <Route path="" element={<Consultation />} >
                <Route index element={<Home />} />

            </Route>
            <Route path="*" element={<LandingNotFound />} />
        </Routes>
)

}

export default ConsultationRoutes