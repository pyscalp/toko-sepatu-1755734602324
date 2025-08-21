import React from 'react';
import Card from './Card';
import { Star } from 'lucide-react';

/**
 * TestimonialCard component to display a customer testimonial.
 * @param {object} props
 * @param {string} props.quote - The testimonial quote.
 * @param {string} props.author - The name of the author.
 * @param {string} props.role - The role or context of the author (e.g., "Pelanggan Setia").
 * @param {number} [props.rating=5] - The rating out of 5 stars.
 */
const TestimonialCard = ({ quote, author, role, rating = 5 }) => {
  return (
    <Card className="p-6 flex flex-col justify-between h-full">
      <div>
        <div className="flex mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={20}
              fill={i < rating ? '#facc15' : 'none'}
              stroke={i < rating ? '#facc15' : '#d1d5db'}
              className="mr-1"
            />
          ))}
        </div>
        <p className="text-secondary-700 italic mb-4">"{quote}"</p>
      </div>
      <div>
        <p className="font-semibold text-secondary-800">{author}</p>
        <p className="text-sm text-secondary-500">{role}</p>
      </div>
    </Card>
  );
};

export default TestimonialCard;