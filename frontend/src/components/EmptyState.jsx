import { FiInbox } from 'react-icons/fi';

const EmptyState = ({ message = 'No data found', icon: Icon = FiInbox }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="w-16 h-16 rounded-full bg-dark-800 flex items-center justify-center mb-4">
        <Icon className="text-gray-600" size={32} />
      </div>
      <p className="text-gray-500 text-lg">{message}</p>
    </div>
  );
};

export default EmptyState;
