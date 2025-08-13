import React, { useState, useRef } from 'react';
import { Button } from '@heroui/button';
import { Paperclip, Image, Mic, CircleArrowRight } from 'lucide-react';

interface SearchBarProps {
    onSend: (message: string, file: File | null) => void;
    hasInteracted?: boolean;
    loading?: boolean;
    isMaximize?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({
    onSend,
    loading = false,
    hasInteracted = false,
    isMaximize = false,
}) => {
    const [input, setInput] = useState<string>('');
    const [pdf, setPdf] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const imageInputRef = useRef<HTMLInputElement | null>(null);

    const handleSend = () => {
        if (input.trim()) {
            onSend(input, pdf);
            setInput('');
            setPdf(null);
        }
    };


    const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        if (file) {
            setPdf(file);
            console.log('File uploaded:', file);
        }
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const image = e.target.files?.[0] || null;
        if (image) {
            console.log('Image uploaded:', image);
        }
    };

    return (
        <div className="flex flex-col items-center w-full">
            <div
                className={`mb-4 swipeFadeDown duration-800 dark:bg-opacity-25 font-Karla w-[85%] justify-start ${!isMaximize ? 'sm:w-[50%]' : 'sm:[90%]'} max-w-5xl mx-auto border-solid border-1 border-slate-200 bg-opacity-60 dark:border-slate-700 ${!hasInteracted ? 'bg-[#E4E5FE] shadow-lg' : 'bg-transparent'}  dark:bg-slate-800 backdrop-blur-lg rounded-2xl`}
            >
                <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder={'discuter avec sentinel'}
                    className={`flex-grow bg-white dark:bg-slate-700 outline-none z-10 ring-0 p-4 text-[13px] border bg-transparent border-none rounded-2xl shadow-md resize-none w-full ${!hasInteracted ? 'h-[130px]' : 'h-[60px]'} focus:outline-none`}
                    rows={1}
                />

                <div className="flex items-center w-full p-2 justify-between gap-1">
                    <div className="flex justify-between w-full items-center gap-1">
                        <div>
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileUpload}
                                className="hidden"
                                accept=".pdf"
                            />

                            <Button
                                isIconOnly={hasInteracted}
                                variant="light"
                                size="sm"
                                onClick={() => fileInputRef.current?.click()}
                                className="text-[#371547] hover:text-primary-500 dark:text-slate-100"
                            >
                                <Paperclip className="text-xl" />
                                {!hasInteracted && 'Attach'}
                            </Button>

                            <input
                                type="file"
                                ref={imageInputRef}
                                onChange={handleImageUpload}
                                className="hidden"
                                accept="image/*"
                            />

                            <Button
                                isIconOnly={hasInteracted}
                                variant="light"
                                onClick={() => imageInputRef.current?.click()}
                                size="sm"
                                className="text-[#371547] hover:text-primary-500 dark:text-slate-100"
                            >
                                <Image className="text-xl" />{' '}
                                {!hasInteracted && 'Upload'}
                            </Button>
                        </div>

                        <Button
                            isIconOnly
                            variant="light"
                            size="sm"
                            className={'dark:text-slate-100 hover:text-gray-700'}
                        >
                            <Mic className="text-xl" />
                        </Button>
                    </div>

                    {!hasInteracted ? (
                        <Button
                            isLoading={loading}
                            className="bg-light-custom-primary  absolute bottom-[65px] right-2 px-4 text-white"
                            onClick={loading ? () => {} : handleSend}
                        >
                            Envoyer
                        </Button>
                    ) : (
                        <span
                            onClick={loading ? () => {} : handleSend}
                            className="cursor-pointer text-2xl text-light-custom-primary hover:scale-110 absolute bottom-[75px] right-3 px-4 z-20"
                        >
                            <CircleArrowRight size={30} />
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SearchBar;
