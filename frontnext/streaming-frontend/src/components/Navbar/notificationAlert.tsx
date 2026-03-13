import React from "react";

// Definindo a interface para as notificações
interface Notification {
  id: number;
  title: string;
  time: string;
  link?: boolean; // `link` é opcional
}

// Lista de notificações
const notifications: Notification[] = [
  {
    id: 1,
    title: "The 8 Show",
    time: "há 2 dias",
  },
  {
    id: 2,
    title: "O Promotor Militar Dobermann",
    time: "há 10 semanas",
  },
  {
    id: 3,
    title: "Pagamento de assinatura realizado com sucesso!",
    time: "há 5 minutos",
  },
  {
    id: 4,
    title: "Pagamento de assinatura pendente, regularize agora!",
    time: "há 5 minutos",
    link: true,
  },
];

// Definindo as props para o componente NotificationCard
interface NotificationCardProps {
  title: string;
  time: string;
  link?: boolean;
}

// Componente NotificationCard
const NotificationCard: React.FC<NotificationCardProps> = ({
  title,
  time,
  link,
}) => {
  return (
    <div className="flex items-start bg-black rounded-lg p-2 mb-2">
      <div className="bg-gray-400 h-12 w-12 rounded-lg mr-3"></div>
      <div>
        <p className={`text-white ${link ? "text-red-400 font-bold" : ""}`}>
          {title}
        </p>
        <p className="text-gray-400 text-sm">{time}</p>
      </div>
    </div>
  );
};

// Componente NotificationList
const NotificationList: React.FC = () => {
  return (
    <div className="max-w-sm bg-black rounded-lg p-4">
      <div className="flex items-center">
        <h2 className="text-white text-lg mb-4">Notificações</h2>
      </div>
      {notifications.map((notification) => (
        <NotificationCard
          key={notification.id}
          title={notification.title}
          time={notification.time}
          link={notification.link}
        />
      ))}
    </div>
  );
};

export default NotificationList;
