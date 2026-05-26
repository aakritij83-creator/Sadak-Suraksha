import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useComplaints } from '../context/ComplaintContext';

// Fix typical Leaflet icon issue by overriding default paths transparently
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Create sophisticated, animated pulsing glowing icons based on severely mapping
const createPulseIcon = (severity, status) => {
    let innerColor, shadowColor, pingColor;

    if (status === 'Fixed') {
        innerColor = 'bg-brand-500';
        shadowColor = 'shadow-[0_0_15px_rgba(16,185,129,0.8)]';
        pingColor = 'bg-brand-400';
    } else if (severity === 'High') {
        innerColor = 'bg-red-500';
        shadowColor = 'shadow-[0_0_20px_rgba(239,68,68,0.9)]';
        pingColor = 'bg-red-400';
    } else if (severity === 'Medium') {
        innerColor = 'bg-orange-500';
        shadowColor = 'shadow-[0_0_15px_rgba(249,115,22,0.8)]';
        pingColor = 'bg-orange-400';
    } else {
        innerColor = 'bg-yellow-400';
        shadowColor = 'shadow-[0_0_15px_rgba(250,204,21,0.8)]';
        pingColor = 'bg-yellow-300';
    }

    // Inject raw tailwind classes rendering completely localized, DOM independent animations natively
    const html = `
    <div class="relative flex items-center justify-center w-8 h-8">
       <span class="absolute inline-flex w-full h-full rounded-full ${pingColor} opacity-40 animate-ping"></span>
       <span class="relative inline-flex rounded-full w-4 h-4 border-2 border-slate-900 ${innerColor} ${shadowColor}"></span>
    </div>
  `;

    return L.divIcon({
        className: 'custom-pulse-marker',
        html: html,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -16]
    });
};

const RecenterBtn = ({ position }) => {
    const map = useMap();
    useEffect(() => {
        if (position) map.setView(position, map.getZoom());
    }, [position, map]);
    return null;
};

const MapComponent = () => {
    // Center on New Delhi initially
    const defaultCenter = [28.6139, 77.2090];
    const { complaints } = useComplaints();

    return (
        <div className="h-full w-full relative z-0 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-slate-800">
            <MapContainer
                center={defaultCenter}
                zoom={12}
                style={{ height: '100%', width: '100%' }}
                zoomControl={false}
            >
                {/* Enforce a dark mode slate mapping aesthetic native to command structures */}
                <TileLayer
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                    attribution='&copy; <a href="https://carto.com/">CARTO</a>'
                />

                {complaints.map((pothole) => (
                    <Marker
                        key={pothole.id}
                        position={[pothole.latitude, pothole.longitude]}
                        icon={createPulseIcon(pothole.severity, pothole.status)}
                    >
                        <Popup className="custom-dark-popup">
                            <div className="bg-slate-900 p-2 text-slate-200 border border-slate-700 rounded-lg min-w-[200px]">
                                <div className="flex justify-between items-center mb-3 pb-2 border-b border-slate-800">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">SS-{String(pothole.id).padStart(4, '0')}</span>
                                    <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${pothole.status === 'Fixed' ? 'bg-brand-500 text-slate-900' :
                                            pothole.severity === 'High' ? 'bg-red-500 text-white' :
                                                'bg-orange-500 text-slate-900'
                                        }`}>
                                        {pothole.status === 'Fixed' ? 'Resolved' : pothole.severity}
                                    </span>
                                </div>
                                <p className="text-xs font-semibold leading-relaxed line-clamp-2">{pothole.description}</p>
                                <p className="text-[10px] text-slate-400 mt-2 flex items-center justify-between font-mono">
                                    <span>LAT: {pothole.latitude.toFixed(3)}</span>
                                    <span>LNG: {pothole.longitude.toFixed(3)}</span>
                                </p>
                            </div>
                        </Popup>
                    </Marker>
                ))}
                {/* <RecenterBtn position={defaultCenter} /> */}
            </MapContainer>

            {/* Absolute Legend Overlays bridging UX logic */}
            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 z-[400] bg-slate-900/90 backdrop-blur-md p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-slate-800 shadow-xl pointer-events-none">
                <p className="text-[9px] sm:text-[10px] uppercase tracking-widest font-black text-slate-500 mb-2 sm:mb-3">Live Structural Radars</p>
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                        <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div>
                        <span className="text-xs font-medium text-slate-300">Critical Anomaly</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.8)]"></div>
                        <span className="text-xs font-medium text-slate-300">Moderate Risk</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-brand-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]"></div>
                        <span className="text-xs font-medium text-slate-300">Verified Repair</span>
                    </div>
                </div>
            </div>

            <div className="absolute top-4 sm:top-6 right-4 sm:right-6 z-[400] pointer-events-none hidden sm:block">
                <div className="bg-brand-500/10 border border-brand-500/20 px-3 py-1.5 rounded-full flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulse"></span>
                    <span className="text-[10px] uppercase tracking-widest font-black text-brand-500">Global Sync Active</span>
                </div>
            </div>

        </div>
    );
};

export default MapComponent;
