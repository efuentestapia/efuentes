import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { databaseService } from '../services/databaseService';
import 'leaflet/dist/leaflet.css';

interface MapLocation {
  name: string;
  lat: number;
  lng: number;
}

interface MapData {
  id?: number;
  mapName: string;
  data: MapLocation[];
  lastModified: Date;
}

const InteractiveMaps: React.FC = () => {
  const [mapData, setMapData] = useState<MapData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadMapData = async () => {
      try {
        const data = await databaseService.getMapData('biblicalLocations');
        if (data) {
          setMapData(data);
        } else {
          // If no local data, fetch from server (simulated here)
          const serverData = await fetchMapDataFromServer();
          await databaseService.addMapData(serverData);
          setMapData(serverData);
        }
      } catch (error) {
        console.error('Error loading map data:', error);
        setError('Failed to load map data. Please check your connection and try again.');
      } finally {
        setIsLoading(false);
      }
    };
    loadMapData();
  }, []);

  // Simulated function to fetch map data from server
  const fetchMapDataFromServer = async (): Promise<MapData> => {
    // This would be replaced with an actual API call
    return new Promise(resolve => setTimeout(() => resolve({
      mapName: 'biblicalLocations',
      data: [
        { name: 'Jerusalem', lat: 31.7683, lng: 35.2137 },
        { name: 'Bethlehem', lat: 31.7054, lng: 35.2024 },
        { name: 'Nazareth', lat: 32.7021, lng: 35.2978 },
        { name: 'Sea of Galilee', lat: 32.8068, lng: 35.5781 },
      ],
      lastModified: new Date()
    }), 1000));
  };

  if (isLoading) {
    return <div>Loading map data...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (!mapData) {
    return <div>No map data available</div>;
  }

  return (
    <div className="interactive-maps">
      <h2>Biblical Locations</h2>
      <MapContainer center={[31.7683, 35.2137]} zoom={8} style={{ height: '400px', width: '100%' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {mapData.data.map((location, index) => (
          <Marker key={index} position={[location.lat, location.lng]}>
            <Popup>{location.name}</Popup>
          </Marker>
        ))}
      </MapContainer>
      <p>Last updated: {mapData.lastModified.toLocaleString()}</p>
    </div>
  );
};

export default InteractiveMaps;

