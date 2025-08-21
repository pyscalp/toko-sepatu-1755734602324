import React from 'react';
import { motion } from 'framer-motion';
import Card from './Card';

/**
 * ServiceCard component to display a single service.
 * @param {object} props
 * @param {React.ReactNode} props.icon - Lucide React icon component.
 * @param {string} props.title - The title of the service.
 * @param {string} props.description - A brief description of the service.
 */
const ServiceCard = ({ icon, title, description }) => {
  return (
    <Card className="text-center p-8 flex flex-col items-center" hoverEffect>
      <div className="text-primary-600 mb-4">
        {React.cloneElement(icon, { size: 48 })}
      </div>
      <h3 className="text-xl font-semibold text-secondary-800 mb-3">{title}</h3>
      <p className="text-secondary-600">{description}</p>
    </Card>
  );
};

export default ServiceCard;