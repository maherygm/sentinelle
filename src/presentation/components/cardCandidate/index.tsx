import React from 'react';
import { CircularProgress } from '@heroui/progress';

interface CardCandidateProps {
    imageUrl?: string;
    name: string;
    specialty: string;
    experience?: string;
    matchPercentage: number;
    onContactClick: () => void;
}

const getMatchColor = (percentage: number) => {
    if (percentage < 50) return 'danger';
    if (percentage < 75) return 'warning';
    return 'success';
};

const getMatchColorText = (percentage: number) => {
    if (percentage < 50) return 'text-red-600';
    if (percentage < 75) return 'text-orange-600';
    return 'text-green-600';
};

const CardCandidate: React.FC<CardCandidateProps> = ({
    imageUrl,
    name,
    specialty,
    experience,
    matchPercentage,
    onContactClick,
}) => {
    return (
        <div
            className="flex cursor-pointer  hover:bg-slate-200 dark:bg-slate-700 transition items-center bg-white shadow-md rounded-2xl overflow-hidden  w-full sm:w-[49%] h-[100px] relative"
            onClick={onContactClick}
        >
            {/* Avatar */}
            {/* <Avatar
                src={imageUrl || ''}
                className="w-10 h-10 bg-gray-300"
            /> */}

            <div
                className="flex  w-[100px] h-full bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url(${imageUrl || ''})`,
                    backgroundColor: !imageUrl ? '#f3f4f6' : 'transparent',
                }}
            ></div>

            <div className="p-4 ml-1 w-[180px]">
                {/* Candidate Info */}
                <div className="flex flex-col">
                    <h4 className="text-sm mt-1 truncate w-[100px] font-bold text-gray-900 dark:text-slate-50">
                        {name}
                    </h4>
                    <p className="text-xs mt-2 text-gray-500 dark:text-slate-300">
                        {specialty}
                    </p>
                    {experience && (
                        <p className="text-xs text-gray-400">{experience}</p>
                    )}
                </div>

                {/* Match Percentage */}
                <div className="absolute top-3 right-3 flex items-center">
                    <CircularProgress
                        value={matchPercentage}
                        size="sm"
                        color={getMatchColor(matchPercentage)}
                        formatOptions={{ style: 'unit', unit: 'percent' }}
                        // label="Match"
                        // showValueLabel={true}
                        classNames={{
                            svg: 'w-6 h-6',
                            track: 'stroke-white/10',
                            value: 'text-xs font-semibold text-gray-700',
                        }}
                    />

                    <div className="flex flex-col ml-1">
                        <span
                            className={`text-md ${getMatchColorText(matchPercentage)} font-bold text-gray-700`}
                        >
                            {matchPercentage}%
                        </span>
                        <span
                            className={`text-[10px] -mt-2 ${getMatchColorText(matchPercentage)} font-bold text-gray-700`}
                        >
                            Match
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CardCandidate;
