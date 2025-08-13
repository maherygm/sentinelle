import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
    MessageCircle,
    BarChart,
    Settings,
    X,
    Menu,
    MessagesSquare,
    LayoutDashboard,
} from 'lucide-react';
import { Button } from '@heroui/button';

type Message = {
    sender: string;
    text: string;
    timestamp: Date;
};

type Props = {
    messages: Message[];
    closeSidebar: boolean;
};

const SofiaSidebar = ({ messages, closeSidebar }: Props) => {
    const [isOpen, setIsOpen] = useState(false);
    const [activePanel, setActivePanel] = useState('');

    useEffect(() => {
        if (closeSidebar) {
            setIsOpen(false);
            setActivePanel('');
        }
    }, [closeSidebar]);

    const openPanel = (panel: string) => {
        setActivePanel(panel);
    };

    const openInitialPanel = () => {
        setIsOpen(!isOpen);
        if (!isOpen) {
            setActivePanel('chat');
        } else {
            setActivePanel('');
        }
    };

    return (
        <div className="relative font-Karla">
            {/* Toggle Button */}
            <button
                onClick={() => openInitialPanel()}
                className="fixed swipeFadeUp top-2 left-4 transition z-50 p-1 dark:bg-slate-800 dark:text-white text-blue-800 rounded-lg hover:bg-blue-700 hover:text-white"
            >
                {isOpen ? <X /> : <Menu className="w-[30px] h-[30px]" />}
            </button>

            {/* Sidebar */}
            <motion.div
                initial={{ x: '-120%' }}
                animate={{ x: isOpen ? '0%' : '-120%' }}
                transition={{ type: 'tween', duration: 0.3 }}
                className="fixed top-[40px] m-4 left-0 w-[92%] sm:w-[320px] rounded-xl bg-white dark:bg-opacity-45 backdrop-blur-sm dark:bg-gray-800 shadow-md p-1 flex flex-col z-30"
            >
                {/* <button
                    onClick={() => setIsOpen(false)}
                    className="self-end p-2 rounded-lg text-gray-700 hover:bg-gray-200 dark:text-white dark:hover:bg-gray-700"
                >
                    <X />
                </button> */}

                <nav className=" text-[14px] flex  gap-1">
                    <button
                        onClick={() => openPanel('chat')}
                        // isDisabled={activePanel === 'chat'}
                        className={`p-2 transition ${activePanel === 'chat' && 'bg-light-custom-primary text-white'}  w-full flex items-center gap-2 bg-white-100 dark:bg-gray-800 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600`}
                    >
                        <MessageCircle /> Chat History
                    </button>
                    <button
                        onClick={() => openPanel('dashboard')}
                        // isDisabled={activePanel === 'dashboard'}
                        className={`p-2 transition  ${activePanel === 'dashboard' && 'bg-light-custom-primary text-white'} transition w-full flex items-center gap-2 bg-white-100 dark:bg-gray-800 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600`}
                    >
                        <BarChart /> Dashboard
                    </button>
                    {/* <button
                        onClick={() => openPanel('settings')}
                        className="transition flex items-center bg-white-100 dark:bg-gray-800 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600"
                    >
                        <Settings />
                    </button> */}
                </nav>
            </motion.div>

            {/* Panels */}
            {activePanel && (
                <motion.div
                    initial={{ x: '-100%' }}
                    animate={{ x: '0%' }}
                    transition={{ type: 'tween', duration: 0.3 }}
                    className="fixed top-[103px] font-Karla h-[80vh] w-full sm:w-[350px] bg-white dark:bg-opacity-0 bg-opacity-0   dark:bg-gray-800 flex rounded-e-3xl flex-col z-20"
                >
                    {/* <button
                        onClick={() => setActivePanel('')}
                        className="absolute self-end top-6 right-8 bg-slate-300 p-1 transition rounded-lg hover:bg-gray-200 text-white dark:hover:bg-gray-700 z-30"
                    >
                        <X />
                    </button> */}

                    {activePanel === 'chat' && (
                        <div className="bg-white swipeFadeDown bg-opacity-90 backdrop-blur w-[92%] max-h-[82vh] overflow-y-auto dark:bg-gray-800 dark:bg-opacity-45 p-4 rounded-xl mx-4 my-2 shadow-lg">
                            <h2 className="text-xl font-semibold text-gray-800 flex gap-1 dark:text-white">
                                <MessagesSquare />
                                Chat History
                            </h2>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                                Here are your recent messages...
                            </p>

                            {messages.map((message, index) => (
                                <Button
                                    key={index}
                                    className={`flex justify-between overflow-hidden w-full h-[90px] items-start p-2 mb-2 rounded-lg 
                    ${message.sender === 'You' ? 'border-b-1 dark:border-b-0 dark:bg-opacity-25 dark:bg-slate-800' : 'bg-gray-200 dark:bg-slate-600'} 
                    ${message.sender === 'You' ? 'border-b-1 dark:border-b-0 dark:bg-opacity-85 dark:bg-slate-700 text-left' : 'text-left'}`}
                                >
                                    <div className="flex flex-col">
                                        <p className="font-bold text-[14px] text-gray-900 dark:text-white">
                                            {message.sender}
                                        </p>
                                        <p className="text-gray-700 text-[13px] sm:w-[250px] break-words dark:text-gray-300 mt-1">
                                            {message.text}
                                        </p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                                            {new Date(
                                                message.timestamp,
                                            ).toLocaleString()}
                                        </p>
                                    </div>
                                </Button>
                            ))}
                        </div>
                    )}

                    {activePanel === 'dashboard' && (
                        <div className="bg-white bg-opacity-50 swipeFadeDown font-Karla backdrop-blur max-h-[90vh] w-[92%] sm:w-[98vw] overflow-y-auto dark:bg-gray-800 p-6 rounded-xl shadow-xl mx-4 my-2">
                            <h2 className="text-lg font-bold flex gap-2 items-center text-blue-600">
                                <LayoutDashboard className="text-3xl" />
                                Dashboard Overview
                            </h2>
                            <div className="min-h-screen text-gray-900 font-sans">
                                <h1 className="text-sm font-Karla text-slate-500 mb-2">
                                    Candidate Progress
                                </h1>

                                {/* Candidate Progress */}
                                <div className="grid grid-cols-4 gap-3 mb-6">
                                    {[
                                        'Screening',
                                        'Interviewing',
                                        'Offered',
                                        'Accepted',
                                    ].map((stage, index) => (
                                        <div
                                            key={index}
                                            className="p-4 font-Karla shadow-lg rounded-lg bg-gradient-to-r g-white flex-col items-center"
                                        >
                                            <div className="text-5xl font-bold text-slate-700 mb-2">
                                                <i className="fas fa-users" />
                                                {[45, 28, 12, 8][index]}
                                            </div>
                                            <p className="text-gray-600">
                                                {stage}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                {/* Today's Timeline */}
                                <div className="bg-white font-Karla p-3 rounded-lg shadow-lg mb-6">
                                    <h2 className="text-md font-semibold text-slate-600">
                                        Today's Timeline
                                    </h2>
                                    <ul>
                                        <li className="flex justify-start border-b py-3">
                                            <span className="mr-2 w-[90px] border-r-1 pr-2">
                                                10:00 AM
                                            </span>{' '}
                                            <span>Messages drafted ✅</span>
                                        </li>
                                        <li className="flex justify-start border-b py-3">
                                            <span className="mr-2 w-[90px] border-r-1 pr-2">
                                                10:05 AM
                                            </span>{' '}
                                            <span>Messages sent ✅</span>
                                        </li>
                                        <li className="flex justify-start border-b py-3">
                                            <span className="mr-2 w-[90px] border-r-1 pr-2">
                                                10:10
                                            </span>{' '}
                                            <span>Follow-ups scheduled ⏳</span>
                                        </li>
                                    </ul>
                                </div>

                                {/* Department Breakdown */}
                                <div className="bg-white-200 p-6 rounded-lg shadow-lg mb-6">
                                    <h2 className="text-lg font-semibold mb-4 text-green-600">
                                        Department Breakdown
                                    </h2>
                                    {[
                                        'AI/ML',
                                        'NLP',
                                        'Data Science',
                                        'Research',
                                        'Engineering',
                                    ].map((dept, index) => (
                                        <div
                                            key={index}
                                            className="flex justify-between py-2"
                                        >
                                            <span className="text-gray-700">
                                                {dept}
                                            </span>
                                            <span className="text-blue-600">
                                                {[45, 38, 35, 25, 13][index]}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                {/* Recent Activity */}
                                <div className="bg-white-200 p-6 rounded-lg shadow-lg">
                                    <h2 className="text-lg font-semibold mb-4 text-orange-600">
                                        Recent Activity
                                    </h2>
                                    <ul>
                                        <li className="flex justify-between border-b py-3">
                                            <span>Alex Chen</span>{' '}
                                            <span>2024-03-15</span>
                                        </li>
                                        <li className="flex justify-between border-b py-3">
                                            <span>Sarah Miller</span>{' '}
                                            <span>2024-03-14</span>
                                        </li>
                                        <li className="flex justify-between py-3">
                                            <span>AI Ethics Researcher</span>{' '}
                                            <span>2024-03-13</span>
                                        </li>
                                    </ul>
                                </div>

                                {/* Add Graph Component for Candidate Progress */}
                                <div className="bg-white p-6 rounded-lg shadow-lg mt-6">
                                    <h2 className="text-lg font-semibold mb-4 text-pink-600">
                                        Progress Graph
                                    </h2>
                                    <div className="h-64 bg-gray-300 rounded-lg">
                                        {/* Insert a chart component here, like a bar chart or pie chart */}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activePanel === 'settings' && (
                        <div className="bg-white bg-opacity-90 backdrop-blur h-[300px] overflow-y-auto dark:bg-gray-800 p-4 rounded-xl shadow-lg mx-4 my-2">
                            <h2 className="text-lg font-bold flex gap-1">
                                <Settings />
                                Settings
                            </h2>
                            <p>Adjust your preferences here...</p>
                        </div>
                    )}
                </motion.div>
            )}
        </div>
    );
};

export default SofiaSidebar;
