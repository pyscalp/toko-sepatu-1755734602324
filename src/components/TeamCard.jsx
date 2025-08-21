import React from 'react';
import Card from './Card';
import { motion } from 'framer-motion';

/**
 * TeamCard component to display a team member's information.
 * @param {object} props
 * @param {string} props.image - URL of the team member's image.
 * @param {string} props.name - Name of the team member.
 * @param {string} props.role - Role/position of the team member.
 * @param {string} [props.className=''] - Additional CSS classes.
 */
const TeamCard = ({ image, name, role, className = '' }) => {
  return (
    <Card className="text-center p-6" hoverEffect>
      <motion.img
        src={image}
        alt={name}
        className="w-32 h-32 rounded-full object-cover mx-auto mb-4 border-4 border-primary-100 shadow-md"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      />
      <h3 className="text-xl font-semibold text-secondary-800 mb-1">{name}</h3>
      <p className="text-primary-600 text-sm">{role}</p>
    </Card>
  );
};

export default TeamCard;