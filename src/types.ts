/**
 * 🚗 Elite Motors Garage - Type Definitions
 * 
 * Website: www.elitemotorsgarage.com
 */

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  color?: string;
  type?: string;
  imageUrl?: string;
  manufacturerUrl?: string;
  start: () => void;
  honk?: () => void;
}

