import { useState, useEffect, useRef } from 'react';
import './App.css';

// Define a TypeScript interface for the developer object
interface Dev {
  _id: string;
  vardas: string;
  tech: string[];
  laisvas: boolean;
  distance: number;
  location: {
    type: 'Point';
    coordinates: [number, number];
  };
}

function App() {
  // State management with useState hook
  const [devs, setDevs] = useState<Dev[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  // useRef for direct access to form inputs
  const vardasRef = useRef<HTMLInputElement>(null);
  const techRef = useRef<HTMLInputElement>(null);
  const laisvasRef = useRef<HTMLInputElement>(null);
  const lngRef = useRef<HTMLInputElement>(null);
  const latRef = useRef<HTMLInputElement>(null);
  const searchLngRef = useRef<HTMLInputElement>(null);
  const searchLatRef = useRef<HTMLInputElement>(null);

  const defaultCoords = { lat: 1, lng: 1 };

  // Function to fetch/refresh the list of developers
  const refreshDevs = async (coords?: { lat: number; lng: number }) => {
    const lat = coords ? coords.lat : defaultCoords.lat;
    const lng = coords ? coords.lng : defaultCoords.lng;
    
    try {
      const response = await fetch(`/api/programuotojai/?lng=${lng}&lat=${lat}`);
      const data: Dev[] = await response.json();
      setDevs(data);
    } catch (error) {
      console.error("Failed to fetch developers:", error);
    }
  };

  // useEffect hook to fetch data when the component first loads
  useEffect(() => {
    refreshDevs();
  }, []);

  // Handlers
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const devData = {
      vardas: vardasRef.current?.value,
      tech: techRef.current?.value.split(',').map(item => item.trim()),
      laisvas: laisvasRef.current?.checked,
      location: {
        type: "Point",
        coordinates: [
          parseFloat(lngRef.current!.value),
          parseFloat(latRef.current!.value)
        ]
      }
    };

    let url = '/api/programuotojai';
    let method = 'POST';

    if (editingId) {
      url += `/${editingId}`;
      method = 'PUT';
    }

    await fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(devData)
    });

    const newCoords = { lat: devData.location.coordinates[1], lng: devData.location.coordinates[0] };
    refreshDevs(newCoords);
    (e.target as HTMLFormElement).reset();
    setEditingId(null);
  };

  const handleEdit = (dev: Dev) => {
    vardasRef.current!.value = dev.vardas;
    techRef.current!.value = dev.tech.join(', ');
    laisvasRef.current!.checked = dev.laisvas;
    lngRef.current!.value = dev.location.coordinates[0].toString();
    latRef.current!.value = dev.location.coordinates[1].toString();
    setEditingId(dev._id);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this programmer?')) return;
    await fetch(`/api/programuotojai/${id}`, { method: 'DELETE' });
    refreshDevs();
  };
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const searchCoords = {
      lat: parseFloat(searchLatRef.current!.value),
      lng: parseFloat(searchLngRef.current!.value)
    };
    refreshDevs(searchCoords);
  };

  const cancelEdit = () => {
    setEditingId(null);
    (document.getElementById('add-edit-form') as HTMLFormElement).reset();
  };

  return (
    <div className="container">
      <h1>Programuotojai API</h1>
      <div className="card">
        <form id="add-edit-form" onSubmit={handleSubmit}>
          <h3>{editingId ? 'Update Programmer' : 'Add a New Programmer'}</h3>
          <div className="form-grid">
            <label>Vardas (Name):</label>
            <input type="text" ref={vardasRef} placeholder="Name" required />
            <label>Tech (comma separated):</label>
            <input type="text" ref={techRef} placeholder="e.g. React, Node, SQL" required />
            <label>Laisvas (Available):</label>
            <input type="checkbox" ref={laisvasRef} defaultChecked={true} className="checkbox" />
            <label>Ilguma (Longitude):</label>
            <input type="number" step="any" ref={lngRef} placeholder="Longitude" required />
            <label>Platuma (Latitude):</label>
            <input type="number" step="any" ref={latRef} placeholder="Latitude" required />
          </div>
          <div className="form-actions">
            <input type="submit" value={editingId ? 'Update Programmer' : 'Add Programmer'} />
            {editingId && <button type="button" onClick={cancelEdit}>Cancel</button>}
          </div>
        </form>

        <hr />

        <form id="search-devs" onSubmit={handleSearch}>
          <h3>Find Programmers Nearby</h3>
          <div className="form-grid">
            <label>Ilguma (Longitude):</label>
            <input type="number" step="any" ref={searchLngRef} placeholder="Longitude" required />
            <label>Platuma (Latitude):</label>
            <input type="number" step="any" ref={searchLatRef} placeholder="Latitude" required />
          </div>
          <div className="form-actions">
            <input type="submit" value="Search" />
          </div>
        </form>

        <ul className="dev-list">
          {devs.length > 0 ? (
            devs.map(dev => (
              <li key={dev._id}>
                <span className={dev.laisvas ? 'status free' : 'status busy'}></span>
                <div className="dev-info">
                <span className="name">{dev.vardas}</span>
                <span className="tech">{dev.tech.join(', ')}</span>
              </div>
              <div className="dev-meta">
                <span className="dist">{Math.floor(dev.distance / 1000)} km</span>
                <div className="buttons">
                  <button className="edit" onClick={() => handleEdit(dev)}>Edit</button>
                  <button className="delete" onClick={() => handleDelete(dev._id)}>Delete</button>
                </div>
              </div>
              </li>
               ))
            ) : (
              <p className="empty-message">No programmers found. Try searching or adding a new one.</p>
          )}
        </ul>
      </div>
    </div>
  );
}

export default App;