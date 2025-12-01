import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import Sidebar from '../components/Sidebar';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const Home = () => {
  const position = [-6.0944, -39.4508]; // Acopiara coordinates
  const [markers, setMarkers] = useState([{ position, text: "Centro de Acopiara" }]);

  return (
    <div className="flex h-screen bg-acop-bg overflow-hidden">
      <div className="flex-1 relative z-0 h-full">
        <MapContainer center={position} zoom={13} scrollWheelZoom={true} className="h-full w-full outline-none">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {markers.map((marker, idx) => (
            <Marker key={idx} position={marker.position}>
              <Popup className="custom-popup">
                  <div className="font-sans text-center">
                      <strong className="text-acop-blue text-lg block mb-1">{marker.text}</strong>
                      <span className="text-gray-500 text-xs">Acopiara, CE</span>
                  </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
        
        {/* Overlay Controls */}
        <div className="absolute top-6 left-6 z-[1000] bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/50 max-w-xs">
           <h2 className="font-bold text-xl text-gray-800 mb-1">Mapa de Acopiara</h2>
           <p className="text-sm text-gray-500 leading-snug">Explore a cidade virtual. Use o zoom para ver detalhes.</p>
        </div>
      </div>
      <Sidebar />
    </div>
  );
};

export default Home;
