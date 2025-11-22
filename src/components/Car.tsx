/**
 * 🚗 Car Component
 * Displays individual car information with interactive buttons
 */

import React from 'react';
import { Vehicle } from '../types';
import './Car.css';

interface CarProps {
  car: Vehicle;
}

const Car: React.FC<CarProps> = ({ car }) => {
  const getCarEmoji = (type?: string): string => {
    if (!type) return '🚗';
    if (type.toLowerCase().includes('sports')) return '🏎️';
    if (type.toLowerCase().includes('suv')) return '🚙';
    if (type.toLowerCase().includes('electric')) return '⚡';
    return '🚗';
  };

  return (
    <div className="car-card">
      {car.imageUrl && (
        <div className="car-image-container">
          <img 
            src={car.imageUrl} 
            alt={`${car.make} ${car.model}`}
            className="car-image"
            loading="lazy"
            onError={(e) => {
              // Fallback if image fails to load
              const target = e.currentTarget;
              target.style.display = 'none';
              const container = target.parentElement;
              if (container) {
                container.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
              }
            }}
          />
        </div>
      )}
      
      <div className="car-card-content">
        <div className="car-header">
          <span className="car-emoji">{getCarEmoji(car.type)}</span>
          <h2 className="car-title">
            {car.make} {car.model} ({car.year})
          </h2>
        </div>
        
        <div className="car-details">
          {car.color && (
            <div className="car-detail-item">
              <span className="detail-label">Color:</span>
              <span className="detail-value">{car.color}</span>
            </div>
          )}
          {car.type && (
            <div className="car-detail-item">
              <span className="detail-label">Type:</span>
              <span className="detail-value">{car.type}</span>
            </div>
          )}
        </div>

        <div className="car-actions">
          <button 
            className="btn btn-primary" 
            onClick={car.start}
          >
            🚀 Start Engine
          </button>
          {car.honk && (
            <button 
              className="btn btn-secondary" 
              onClick={car.honk}
            >
              🔊 Honk
            </button>
          )}
          {car.manufacturerUrl && (
            <a
              href={car.manufacturerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-link"
            >
              🔗 Visit {car.make}
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default Car;

