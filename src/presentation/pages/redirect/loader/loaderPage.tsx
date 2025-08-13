import React from 'react';

/**
 *
 * @desc: Page de rediction pour les routes en cours de chargement
 */
const LoaderPage = () => {
	return (
		<div className="bg-point-background bg-light-custom-background h-screen w-screen dark:bg-slate-950">
			<div className="bg-gradient-background flex h-screen  flex-col items-center justify-center	bg-cover">
				<div className="loader-container">
				<div className="box-loader">
					<div className="loader2"></div>
				</div>
				</div>
			</div>
		</div>
	);
};

export default LoaderPage;
