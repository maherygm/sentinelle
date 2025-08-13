import React from 'react';

// Définition des types pour les notifications
type NotificationProps = {
  epidemic: string;
  region: string;
  areaCovered: string;
  status: 'red' | 'green' | 'blue';
  notificationDate: string;
};

// Le composant NotificationCard
const NotificationCard: React.FC<NotificationProps> = ({ epidemic, region, areaCovered, status, notificationDate }) => {
  // Fonction pour définir la couleur de fond en fonction du statut
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'red':
        return 'bg-red-500';  // Zone rouge
      case 'green':
        return 'bg-green-500';  // Zone verte
      case 'blue':
        return 'bg-blue-500';  // Zone bleue
      default:
        return 'bg-indigo-500';  // Par défaut, gris
    }
  };

  return (
    <div className={`w-full mx-auto rounded-2xl shadow-md ${getStatusColor(status)} text-white p-4 mb-2`}>
    <div className={'flex items-center justify-between'}>
        <div className="font-bold text-lg">{epidemic}</div>
        <div className="text-sm">Region: {region}</div>
    </div>

    <div>
      <div className="text-sm">Area Covered: {areaCovered}</div>
      <div className="text-sm">Date: {notificationDate}</div>
      </div>
    </div>
  );
};

export default NotificationCard;
