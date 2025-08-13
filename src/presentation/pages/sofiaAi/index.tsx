import React, { useState } from 'react';
import SofiaSidebar from './layouts/sidebar';
import SofiaArtefactView from './layouts/artefactView/index';
import SofiaChat from './panels/chat';

const Sofia = () => {
    const [isArtefactViewOpen, setIsArtefactViewOpen] = useState(false);
    const [isArtefactJob, setIsArtefactJob] = useState(false);
    const [isArtefactCandidate, setIsArtefactCandidate] = useState(false);
    const [messages, setMessages] = useState<
        { sender: string; text: string; timestamp: Date }[]
    >([]);

    // Fonction pour mettre à jour les messages depuis SofiaChat
    const handleSendMessage = (message: string) => {
        setMessages((prevMessages) => [
            ...prevMessages,
            {
                sender: 'You',
                text: message,
                timestamp: new Date(),
            },
        ]);
    };

    return (
        <div className="bg-point-background font-Karla bg-custom-background dark:bg-slate-900 w-screen h-screen bg-gray-100">
            <div className="bg-blue-background bg-cover h-screen w-screen flex overflow-hidden">
                <SofiaSidebar
                    messages={messages}
                    closeSidebar={isArtefactViewOpen}
                />

                {/* Main Chat Window */}
                <SofiaChat
                    setIsArtefactViewOpen={setIsArtefactViewOpen}
                    setIsArtefactJob={setIsArtefactJob}
                    setIsArtefactCandidate={setIsArtefactCandidate}
                    onSendMessage={handleSendMessage}
                />

                <SofiaArtefactView
                    isOpen={isArtefactViewOpen}
                    showCandidate={isArtefactCandidate}
                    showJob={isArtefactJob}
                    onClose={() => setIsArtefactViewOpen(false)}
                />
            </div>
        </div>
    );
};

export default Sofia;
