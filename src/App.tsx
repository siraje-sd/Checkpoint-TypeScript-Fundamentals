/**
 * 🚗 Elite Motors Garage - Interactive Virtual Garage
 * 
 * Website: www.elitemotorsgarage.com
 * 
 * React + TypeScript Checkpoint: Build Your Interactive Garage
 */

import React, { useState } from 'react';
import Car from './components/Car';
import { Vehicle } from './types';
import './App.css';

const App: React.FC = () => {
  // State for managing the garage
  const [cars, setCars] = useState<Vehicle[]>(() => {
    // Initialize with default cars
    return [
      {
        id: '1',
        make: 'Tesla',
        model: 'Model S',
        year: 2023,
        color: 'Pearl White',
        type: 'Electric Sedan',
        imageUrl: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&h=600&fit=crop',
        manufacturerUrl: 'https://www.tesla.com',
        start: () => {
          console.log('🚘 Tesla Model S (2023) engine started!');
          alert('🚘 Tesla Model S (2023) engine started!');
        },
        honk: () => {
          console.log('Beep beep!');
          alert('🔊 Beep beep!');
        },
      },
      {
        id: '2',
        make: 'Ferrari',
        model: '488 Spider',
        year: 2022,
        color: 'Rosso Corsa',
        type: 'Sports Car',
        imageUrl: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&h=600&fit=crop',
        manufacturerUrl: 'https://www.ferrari.com',
        start: () => {
          console.log('🚘 Ferrari 488 Spider (2022) engine started!');
          alert('🚘 Ferrari 488 Spider (2022) engine started!');
        },
        honk: () => {
          console.log('Beep beep!');
          alert('🔊 Beep beep!');
        },
      },
      {
        id: '3',
        make: 'BMW',
        model: 'X5',
        year: 2021,
        color: 'Carbon Black',
        type: 'Luxury SUV',
        imageUrl: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop',
        manufacturerUrl: 'https://www.bmw.com',
        start: () => {
          console.log('🚘 BMW X5 (2021) engine started!');
          alert('🚘 BMW X5 (2021) engine started!');
        },
        honk: () => {
          console.log('Beep beep!');
          alert('🔊 Beep beep!');
        },
      },
      {
        id: '4',
        make: 'Lamborghini',
        model: 'Aventador',
        year: 2023,
        color: 'Giallo Inti',
        type: 'Super Sports Car',
        imageUrl: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=600&fit=crop',
        manufacturerUrl: 'https://www.lamborghini.com',
        start: () => {
          console.log('🚘 Lamborghini Aventador (2023) engine started!');
          alert('🚘 Lamborghini Aventador (2023) engine started!');
        },
        honk: () => {
          console.log('Beep beep!');
          alert('🔊 Beep beep!');
        },
      },
      {
        id: '5',
        make: 'Porsche',
        model: '911 Turbo S',
        year: 2022,
        color: 'GT Silver Metallic',
        type: 'Sports Car',
        imageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop',
        manufacturerUrl: 'https://www.porsche.com',
        start: () => {
          console.log('🚘 Porsche 911 Turbo S (2022) engine started!');
          alert('🚘 Porsche 911 Turbo S (2022) engine started!');
        },
        honk: () => {
          console.log('Beep beep!');
          alert('🔊 Beep beep!');
        },
      },
      {
        id: '6',
        make: 'Mercedes-Benz',
        model: 'S-Class S580',
        year: 2023,
        color: 'Obsidian Black',
        type: 'Luxury Sedan',
        imageUrl: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=600&fit=crop',
        manufacturerUrl: 'https://www.mercedes-benz.com',
        start: () => {
          console.log('🚘 Mercedes-Benz S-Class S580 (2023) engine started!');
          alert('🚘 Mercedes-Benz S-Class S580 (2023) engine started!');
        },
        honk: () => {
          console.log('Beep beep!');
          alert('🔊 Beep beep!');
        },
      },
      {
        id: '7',
        make: 'Audi',
        model: 'R8',
        year: 2023,
        color: 'Brilliant Black',
        type: 'Super Sports Car',
        imageUrl: 'https://images.unsplash.com/photo-1606664515528-952a4c93d88b?w=800&h=600&fit=crop',
        manufacturerUrl: 'https://www.audi.com',
        start: () => {
          console.log('🚘 Audi R8 (2023) engine started!');
          alert('🚘 Audi R8 (2023) engine started!');
        },
        honk: () => {
          console.log('Beep beep!');
          alert('🔊 Beep beep!');
        },
      },
      {
        id: '8',
        make: 'McLaren',
        model: '720S',
        year: 2022,
        color: 'Volcano Orange',
        type: 'Super Sports Car',
        imageUrl: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=600&fit=crop',
        manufacturerUrl: 'https://www.mclaren.com',
        start: () => {
          console.log('🚘 McLaren 720S (2022) engine started!');
          alert('🚘 McLaren 720S (2022) engine started!');
        },
        honk: () => {
          console.log('Beep beep!');
          alert('🔊 Beep beep!');
        },
      },
      {
        id: '9',
        make: 'Aston Martin',
        model: 'DB11',
        year: 2023,
        color: 'Skyfall Silver',
        type: 'Grand Tourer',
        imageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop',
        manufacturerUrl: 'https://www.astonmartin.com',
        start: () => {
          console.log('🚘 Aston Martin DB11 (2023) engine started!');
          alert('🚘 Aston Martin DB11 (2023) engine started!');
        },
        honk: () => {
          console.log('Beep beep!');
          alert('🔊 Beep beep!');
        },
      },
      {
        id: '10',
        make: 'Rolls-Royce',
        model: 'Phantom',
        year: 2023,
        color: 'Diamond Black',
        type: 'Ultra Luxury Sedan',
        imageUrl: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=600&fit=crop',
        manufacturerUrl: 'https://www.rolls-roycemotorcars.com',
        start: () => {
          console.log('🚘 Rolls-Royce Phantom (2023) engine started!');
          alert('🚘 Rolls-Royce Phantom (2023) engine started!');
        },
        honk: () => {
          console.log('Beep beep!');
          alert('🔊 Beep beep!');
        },
      },
      {
        id: '11',
        make: 'Bentley',
        model: 'Continental GT',
        year: 2022,
        color: 'Beluga Black',
        type: 'Luxury Grand Tourer',
        imageUrl: 'https://images.unsplash.com/photo-1606664515528-952a4c93d88b?w=800&h=600&fit=crop',
        manufacturerUrl: 'https://www.bentleymotors.com',
        start: () => {
          console.log('🚘 Bentley Continental GT (2022) engine started!');
          alert('🚘 Bentley Continental GT (2022) engine started!');
        },
        honk: () => {
          console.log('Beep beep!');
          alert('🔊 Beep beep!');
        },
      },
      {
        id: '12',
        make: 'Jaguar',
        model: 'F-Type',
        year: 2023,
        color: 'British Racing Green',
        type: 'Sports Car',
        imageUrl: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=600&fit=crop',
        manufacturerUrl: 'https://www.jaguar.com',
        start: () => {
          console.log('🚘 Jaguar F-Type (2023) engine started!');
          alert('🚘 Jaguar F-Type (2023) engine started!');
        },
        honk: () => {
          console.log('Beep beep!');
          alert('🔊 Beep beep!');
        },
      },
    ];
  });

  // Form state for adding new cars
  const [newCar, setNewCar] = useState({
    make: '',
    model: '',
    year: new Date().getFullYear(),
    color: '',
    type: '',
    imageUrl: '',
    manufacturerUrl: '',
  });

  // Add a new car to the garage
  const addCar = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newCar.make || !newCar.model) {
      alert('Please fill in Make and Model');
      return;
    }

    const car: Vehicle = {
      id: Date.now().toString(),
      make: newCar.make,
      model: newCar.model,
      year: newCar.year,
      color: newCar.color || undefined,
      type: newCar.type || undefined,
      imageUrl: newCar.imageUrl || undefined,
      manufacturerUrl: newCar.manufacturerUrl || undefined,
      start: () => {
        console.log(`🚘 ${newCar.make} ${newCar.model} (${newCar.year}) engine started!`);
        alert(`🚘 ${newCar.make} ${newCar.model} (${newCar.year}) engine started!`);
      },
      honk: () => {
        console.log('Beep beep!');
        alert('🔊 Beep beep!');
      },
    };

    setCars([...cars, car]);
    
    // Reset form
    setNewCar({
      make: '',
      model: '',
      year: new Date().getFullYear(),
      color: '',
      type: '',
      imageUrl: '',
      manufacturerUrl: '',
    });
  };

  // Start all engines at once
  const startAllEngines = () => {
    cars.forEach(car => {
      car.start();
    });
    alert(`🚀 Started all ${cars.length} engines!`);
  };

  // Remove a car from the garage
  const removeCar = (id: string) => {
    setCars(cars.filter(car => car.id !== id));
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1 className="main-title">
            🚗 Elite Motors Garage
          </h1>
          <p className="website-link">www.elitemotorsgarage.com</p>
          <div className="garage-stats">
            <span className="stat-item">
              📊 Total Cars: <strong>{cars.length}</strong>
            </span>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="garage-controls">
          <button 
            className="btn-control btn-start-all" 
            onClick={startAllEngines}
            disabled={cars.length === 0}
          >
            🚀 Start All Engines
          </button>
        </div>

        <section className="add-car-section">
          <h2 className="section-title">➕ Add New Car to Garage</h2>
          <form onSubmit={addCar} className="car-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="make">Make *</label>
                <input
                  type="text"
                  id="make"
                  value={newCar.make}
                  onChange={(e) => setNewCar({ ...newCar, make: e.target.value })}
                  placeholder="e.g., Tesla, Ferrari, BMW"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="model">Model *</label>
                <input
                  type="text"
                  id="model"
                  value={newCar.model}
                  onChange={(e) => setNewCar({ ...newCar, model: e.target.value })}
                  placeholder="e.g., Model S, 488 Spider, X5"
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="year">Year</label>
                <input
                  type="number"
                  id="year"
                  value={newCar.year}
                  onChange={(e) => setNewCar({ ...newCar, year: parseInt(e.target.value) || new Date().getFullYear() })}
                  min="1900"
                  max={new Date().getFullYear() + 1}
                />
              </div>
              <div className="form-group">
                <label htmlFor="color">Color</label>
                <input
                  type="text"
                  id="color"
                  value={newCar.color}
                  onChange={(e) => setNewCar({ ...newCar, color: e.target.value })}
                  placeholder="e.g., Red, Black, White"
                />
              </div>
              <div className="form-group">
                <label htmlFor="type">Type</label>
                <input
                  type="text"
                  id="type"
                  value={newCar.type}
                  onChange={(e) => setNewCar({ ...newCar, type: e.target.value })}
                  placeholder="e.g., Sedan, SUV, Sports Car"
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="imageUrl">Image URL</label>
                <input
                  type="url"
                  id="imageUrl"
                  value={newCar.imageUrl}
                  onChange={(e) => setNewCar({ ...newCar, imageUrl: e.target.value })}
                  placeholder="https://example.com/car-image.jpg"
                />
              </div>
              <div className="form-group">
                <label htmlFor="manufacturerUrl">Manufacturer Website</label>
                <input
                  type="url"
                  id="manufacturerUrl"
                  value={newCar.manufacturerUrl}
                  onChange={(e) => setNewCar({ ...newCar, manufacturerUrl: e.target.value })}
                  placeholder="https://www.manufacturer.com"
                />
              </div>
            </div>
            <button type="submit" className="btn-submit">
              ➕ Add Car to Garage
            </button>
          </form>
        </section>

        <section className="garage-section">
          <h2 className="section-title">🏎️ Your Virtual Garage</h2>
          {cars.length === 0 ? (
            <div className="empty-garage">
              <p>🚗 Your garage is empty. Add some cars to get started!</p>
            </div>
          ) : (
            <div className="cars-grid">
              {cars.map((car) => (
                <div key={car.id} className="car-wrapper">
                  <button 
                    className="btn-remove" 
                    onClick={() => removeCar(car.id)}
                    title="Remove car"
                  >
                    ✕
                  </button>
                  <Car car={car} />
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="app-footer">
        <p>🌐 Visit Elite Motors Garage: <a href="https://www.elitemotorsgarage.com" target="_blank" rel="noopener noreferrer">www.elitemotorsgarage.com</a></p>
        <p>Built with React + TypeScript</p>
      </footer>
    </div>
  );
};

export default App;
