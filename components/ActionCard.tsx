import React from 'react';
import { Link } from 'react-router-dom';

interface ActionCardProps {
  to: string;
  icon: React.ReactNode;
  label: string;
}

const ActionCard: React.FC<ActionCardProps> = ({ to, icon, label }) => {
  return (
    <Link
      to={to}
      className="group flex flex-col items-center justify-center w-full max-w-xs p-8 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-lg hover:border-blue-500 transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
    >
      <div className="text-blue-600 group-hover:text-blue-700 transition-colors duration-300">
        {icon}
      </div>
      <span className="mt-4 text-lg font-semibold text-gray-700 group-hover:text-gray-900 transition-colors duration-300">
        {label}
      </span>
    </Link>
  );
};

export default ActionCard;
