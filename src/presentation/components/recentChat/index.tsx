import React, { useState } from 'react';
import {
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
} from '@heroui/modal';
import { Button } from '@heroui/button';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, Scrollbar } from 'swiper/modules';
import 'swiper/css/scrollbar';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { ScrollShadow } from '@heroui/scroll-shadow';

interface Chat {
    id: number;
    title: string;
    timeAgo: string;
}

interface RecentChatsProps {
    chats: Chat[];
    onChatClick: (chat: Chat) => void;
}

const RecentChats: React.FC<RecentChatsProps> = ({ chats, onChatClick }) => {
    const [isOpen, setIsOpen] = useState(false);
    const visibleChats = chats.slice(0, 6);

    return (
        <div className="p-2 zoom max-w-[62.8%] rounded-lg">
            <div className="flex justify-center w-full text-center items-center mb-2">
                <h2 className="text-md font-semibold text-[#5F295F] dark:text-light-custom-primary">
                    Discussions récentes
                </h2>
            </div>

            <Swiper
                modules={[Autoplay, Scrollbar]}
                spaceBetween={20}
                slidesPerView={4}
                pagination={{ clickable: true }}
                grabCursor={true}
                scrollbar={{
                    hide: true,
                }}
                draggable={true}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                }}
                className="w-full h-[100px]"
            >
                {visibleChats.map((chat) => (
                    <SwiperSlide key={chat.id}>
                        <div
                            className="p-4 bg-[#E4E5FE] dark:text-slate-100 h-[70px] text-[#5F295F] dark:bg-slate-800 rounded-2xl shadow cursor-pointer hover:bg-gray-200 transition "
                            onClick={() => onChatClick(chat)}
                        >
                            <h3 className="text-sm font-medium truncate">
                                {chat.title}
                            </h3>
                            <p className="text-xs text-gray-500">
                                {chat.timeAgo}
                            </p>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            <button
                className="text-blue-500 text-right w-full hover:underline text-sm"
                onClick={() => setIsOpen(true)}
            >
                View all →
            </button>

            <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} size="2xl">
                <ModalContent>
                    <ModalHeader>All Chats</ModalHeader>
                    <ModalBody>
                        <div className="grid grid-cols-3 gap-4">
                            {chats.map((chat) => (
                                <div
                                    key={chat.id}
                                    className="p-4 bg-[#E4E5FE] dark:bg-slate-800 rounded-lg shadow cursor-pointer hover:bg-gray-200 transition"
                                    onClick={() => onChatClick(chat)}
                                >
                                    <h3 className="text-sm font-medium truncate">
                                        {chat.title}
                                    </h3>
                                    <p className="text-xs text-gray-500">
                                        {chat.timeAgo}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </ModalBody>
                    <ModalFooter>
                        <Button
                            color="primary"
                            onClick={() => setIsOpen(false)}
                        >
                            Close
                        </Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>
        </div>
    );
};

export default RecentChats;
