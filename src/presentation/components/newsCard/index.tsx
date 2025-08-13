import React from 'react';

type NewsCardProps = {
  imageUrl: string;
  title: string;
  date: string;
};



const NewsCard: React.FC<NewsCardProps> = ({ imageUrl, title, date }) => {
  return (
    <div className="w-[150px] min-w-[150px] rounded-2xl overflow-hidden p-2 shadow-lg bg-white">
      <img className="w-full h-[50px] bg-light-custom-primary rounded-xl object-cover" src={imageUrl} alt="News" />
      <div className="px-3 py-4">
        <div className="font-bold text-[13px] h-[50px]">{title}</div>
        {/* <p className="text-gray-700 text-base text-[10px]">{description}</p> */}
      </div>
      <div className="px-3 py-4 text-gray-600 text-sm">
        <span className="italic text-[9px]">{date}</span>
      </div>
    </div>
  );
};

export default NewsCard;
