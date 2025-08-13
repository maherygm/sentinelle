import React, { useEffect, useRef, useState } from 'react';
import { Button } from '@heroui/button';
import SearchBar from '../../layouts/searchBar';
import { RotateCw, ChevronsDown, Bot } from 'lucide-react';
import { ScrollShadow } from '@heroui/scroll-shadow';
import axios from 'axios';
import RecentChats from '@/presentation/components/recentChat';
import Markdown from 'react-markdown';
import DarkModeSwitch from '@/presentation/components/darkModeSwitch';
import { Link } from 'react-router-dom';

interface Message {
    sender: string;
    text: string;
    timestamp: Date;
    last: boolean;
}

type Props = {
    setIsArtefactViewOpen: React.Dispatch<React.SetStateAction<boolean>>;
    setIsArtefactJob: React.Dispatch<React.SetStateAction<boolean>>;
    setIsArtefactCandidate: React.Dispatch<React.SetStateAction<boolean>>;
    onSendMessage: (message: string) => void;
};

const promptSuggestions = [
    'Prévenir la propagation des épidémies ?',
    'Détecter rapidement une épidémie ?',
    'Défis dans la gestion des ressources pendant une épidémie ?',
    // 'Comment coordonner les efforts internationaux contre les épidémies ?',
];

const chatData = [
    {
        id: 1,
        title: 'Stratégies de Prévention pour les Épidémies Émergentes',
        timeAgo: 'Il y a 11 heures',
    },
    {
        id: 2,
        title: 'Systèmes d\'Alerte Précoce pour la Détection des Épidémies',
        timeAgo: 'Il y a 21 heures',
    },
    {
        id: 3,
        title: 'Gestion des Ressources Médicales pendant une Crise Sanitaire',
        timeAgo: 'Il y a 3 jours',
    },
    {
        id: 4,
        title: 'Protocoles de Confinement et Mesures de Quarantaine Efficaces',
        timeAgo: 'Il y a 4 jours',
    },
    {
        id: 5,
        title: 'Vaccination de Masse: Logistique et Défis',
        timeAgo: 'Il y a 5 jours',
    },
    { id: 6, title: 'Communication de Crise pendant une Épidémie', timeAgo: 'Il y a 5 jours' },
    { id: 7, title: 'Modélisation Prédictive de la Propagation des Maladies', timeAgo: 'Il y a 6 jours' },
    { id: 8, title: 'Coordination Internationale pour la Gestion des Pandémies', timeAgo: 'Il y a 1 semaine' },
];


const SentinelChat = ({
    setIsArtefactViewOpen,
    setIsArtefactJob,
    setIsArtefactCandidate,
    onSendMessage,
}: Props) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [showTopbar, isShowTopbar] = useState(true);

    const [hasInteracted, setHasInteracted] = useState(false);
    const [isMinimizeView, setIsMinimizeView] = useState(false);

    const [showScrollButton, setShowScrollButton] = useState(false); // État pour gérer la visibilité de la flèche

    const [isChatLoading, setIsChatLoading] = useState<boolean>(false);

    const messageEndRef = useRef<HTMLDivElement>(null);
    const messagesContainerRef = useRef<HTMLDivElement>(null);

    const handleSend = (message: string, pdf?: any) => {
        setHasInteracted(true);
        setIsChatLoading(true);

        // Met à jour les messages en désactivant "last" pour tous les anciens messages
        const updatedMessages = messages.map((msg) => ({
            ...msg,
            last: false,
        }));

        // Ajoute le message de l'utilisateur
        const newMessages: Message[] = [
            ...updatedMessages,
            { sender: 'You', text: message, timestamp: new Date(), last: true },
        ];

        if (!message || message.trim().length === 0) {
            newMessages.push({
                sender: 'Sentinel',
                text: 'I didn’t quite catch that. Could you please clarify?',
                timestamp: new Date(),
                last: true,
            });
        }
        if (message.toLowerCase().includes('profile')) {
            setIsArtefactViewOpen(true);
            setIsArtefactCandidate(true);
            isShowTopbar(false);
            setIsMinimizeView(true);
        }

        if (message.toLowerCase().includes('Epidemie')) {
            setIsArtefactViewOpen(true);
            setIsArtefactJob(true);
            isShowTopbar(false);
            setIsMinimizeView(true);
        }

        if (
            message
                .toLowerCase()
                .includes('Show the top candidates'.toLowerCase())
        ) {
            newMessages.push({
                sender: 'Sentinel',
                text: 'Good question',
                timestamp: new Date(),
                last: true,
            });
        }

        if (
            message
                .toLowerCase()
                .includes('Hello Sentinel'.toLowerCase())
        ) {
            newMessages.push({
                sender: 'Sentinel',
                text: 'Hello stevano',
                timestamp: new Date(),
                last: true,
            });
        }

        // const api_url = 'https://sofia-backend-ai-664444bece66.herokuapp.com';

        const api_url = 'http://localhost:3000/ai/assist';
        if (pdf) {
            axios
                .post(
                    // `${api_url}/work/process`,
                    `${api_url}`,
                    {
                        // question: message,
                        message: message,
                        file: pdf,
                    },
                    {
                        headers: {
                            'Content-Type': 'multipart/form-data',
                        },
                    },
                )
                .then((response) => {
                    newMessages.push({
                        sender: 'Sentinel',
                        text: response.data,
                        timestamp: new Date(),
                        last: true,
                    });
                    setIsChatLoading(false);
                })
                .catch((error) => {
                    setIsChatLoading(false);
                    console.log(error);
                });
        } else {
            axios
                .post(
                    // `${api_url}/work/base`,
                     `${api_url}`,
                    JSON.stringify({ message: message }),
                    {
                        headers: {
                            'Content-Type': 'application/json',
                        },
                    },
                )
                .then((response) => {
                    newMessages.push({
                        sender: 'Sentinel',
                        text: response.data,
                        timestamp: new Date(),
                        last: true,
                    });
                    setIsChatLoading(false);
                })
                .catch((error) => {
                    setIsChatLoading(false);
                    console.log(error);
                });
        }

        // Met à jour les messages
        setMessages(newMessages);
        onSendMessage(message);
    };

    const handleReset = () => {
        setMessages([
            {
                sender: 'Sentinel',
                text: 'Salut! Comment puis-je vous aider aujourd\'hui ?',
                timestamp: new Date(),
                last: true,
            },
        ]);
        setIsArtefactViewOpen(false);
        setIsArtefactJob(false);
        setIsMinimizeView(false);
        setHasInteracted(false);
    };

    // Fonction pour faire défiler jusqu'au bas des messages
    const scrollToBottom = () => {
        if (messageEndRef.current) {
            messageEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    };

    // Vérifier si un défilement est nécessaire
    const checkIfScrollable = () => {
        if (messagesContainerRef.current) {
            const { scrollHeight, clientHeight } = messagesContainerRef.current;
            setShowScrollButton(scrollHeight > clientHeight); // Montrer la flèche si scrollHeight > clientHeight
        }
    };

    // Effectuer le défilement automatiquement quand un nouveau message est ajouté
    useEffect(() => {
        scrollToBottom();
        checkIfScrollable();
    }, [messages]);

    const handleChatClick = (chat: any) => {
        console.log('Chat clicked:', chat);
        alert(`Chat clicked: ${chat.title}`);
    };

    return (
        <div className="w-full bg-gradient-background font-Karla flex flex-col h-full">
            <div
                className={`flex swipeFadeDown duration-800 justify-between items-center p-2 px-3`}
            >
                {/* {showTopbar && */}
                <div className="ml-14">
                    <div className="flex gap-2 items-center">
                        Sentinel
                    </div>
                    <small className="hidden sm:flex sm:text-[10px] text-slate-500">
                        by supernova
                    </small>
                </div>
                {/* } */}
                <div className="flex items-center gap-2">
                    <Button
                        isIconOnly
                        variant="light"
                        onClick={handleReset}
                        className="text-gray-500 hover:text-primary-500"
                    >
                        <RotateCw className="h-5 w-5" />
                    </Button>
                    <DarkModeSwitch />

                    <Link to={'/landing'}><Button className={'ml-5'} variant={'faded'} color="secondary">retour</Button></Link>
                </div>
            </div>

            <ScrollShadow
                ref={messagesContainerRef}
                className="flex-grow items-center justify-center mx-auto p-4 max-w-[900px] w-[100%] overflow-y-auto"
            >
                {!hasInteracted ? (
                    // Si l'utilisateur n'a pas encore interagi, afficher le grand titre
                    <div className="flex flex-col font-Karla  transition-all justify-center text-center items-center h-full ">
                        <h2 className="text-5xl swipeFadeUp font-bold  animate__animated animate__fadeIn animate__delay-1s">
                            <span className="bg-gradient-to-r from-red-500 to-blue-700 text-transparent bg-clip-text">
                                Salut, je suis Senty.IA
                            </span>
                        </h2>

                        <p className="text-[14px] swipeUp max-w-[500px] text-[#371547] dark:text-gray-300 mt-4  animate__animated animate__fadeIn animate__delay-2s">
                            Anticipez, protégez, agissez – votre allié intelligent pour la gestion des épidémies !
                        </p>
                    </div>
                ) : (
                    messages.map((message: Message, index: number) => (
                        <div
                            key={index}
                            className={`mb-4 p-4 border-slate-200 dark:border-slate-700 border-2 flex text-[16px] sm:text-[14px] shadow-md rounded-2xl  ${message.sender === 'You' ? 'bg-slate-200 dark:text-white bg-opacity-50 backdrop-blur-lg' : 'justify-start items-start bg-white dark:bg-slate-700 bg-opacity-85 backdrop-blur-md'}`}
                        >
                            {message.sender !== 'You' && (
                                // <BotMessageSquare className="h-8 w-8 p-1 mr-2 bg-light-custom-primary rounded-full text-white" />
                                <Bot />
                            )}

                            {message.sender === 'You' && (
                                // <BotMessageSquare className="h-8 w-8 p-1 mr-2 bg-light-custom-primary rounded-full text-white" />
                                <span className="p-[6px] mr-2 w-8 h-8 text-center rounded-full text-white bg-light-custom-secondary">
                                    U
                                </span>
                            )}
                            <span
                                className={`px-2 py-2 break-words inline-block ${message.sender === 'You' ? 'text-slate-700 dark:text-white' : 'dark:bg-slate-700 dark:text-white text-gray-900 '}`}
                            >
                                {message.sender === 'Sentinel' && message.last ? (
                                    <Markdown>{message.text}</Markdown>
                                ) : (
                                    message.text
                                )}
                            </span>
                        </div>
                    ))
                )}
                <div ref={messageEndRef} />{' '}
                {/* Élément de référence pour le défilement */}
                {showScrollButton && hasInteracted && (
                    <div
                        className=" bg-slate-300 absolute transition-all bottom-[150px] right-1/2 p-2  opacity-15 text-slate-500 rounded-full cursor-pointer shadow-lg hover:bg-light-custom-primary hover:text-white hover:opacity-80"
                        onClick={scrollToBottom}
                    >
                        <ChevronsDown className="h-6 w-6" />
                    </div>
                )}
            </ScrollShadow>

            <SearchBar
                onSend={handleSend}
                hasInteracted={hasInteracted}
                loading={isChatLoading}
                isMaximize={isMinimizeView}
            />
            {/* <FloatingAvatarEmail /> */}

            {/* Prompt Suggestions */}
            {!hasInteracted && (
                <div className="hidden sm:flex flex-col items-center h-[45%]">
                    <div className="p-1 py-2 fadeIn sm:flex justify-center flex-wrap gap-2">
                        {promptSuggestions.map((prompt, index) => (
                            <div
                                key={index}
                                onClick={() => handleSend(prompt)}
                                className="text-sm swipeFadeUpCard dark:text-slate-100 cursor-pointer border-1 p-1 px-3 dark:border-0 rounded-full bg-[#E4E5FE] text-[#371547] dark:bg-slate-800"
                            >
                                {prompt}
                            </div>
                        ))}
                    </div>

                    <div className="h-[1px] w-[80%] my-4 bg-gray-200 dark:bg-gray-700" />

                    <RecentChats
                        chats={chatData}
                        onChatClick={handleChatClick}
                    />
                </div>
            )}
        </div>
    );
};

export default SentinelChat;
