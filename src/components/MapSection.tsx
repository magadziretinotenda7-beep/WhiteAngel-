import { APIProvider, Map, AdvancedMarker, Pin, InfoWindow, useAdvancedMarkerRef } from '@vis.gl/react-google-maps';
import { useState } from 'react';
import { STORE_LOCATION } from '../constants';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const API_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
  '';

const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

function MarkerWithInfoWindow() {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [open, setOpen] = useState(false);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: STORE_LOCATION.lat, lng: STORE_LOCATION.lng }}
        onClick={() => setOpen(true)}
      >
        <Pin background="#000" glyphColor="#fff" borderColor="#000" />
      </AdvancedMarker>
      {open && (
        <InfoWindow anchor={marker} onCloseClick={() => setOpen(false)}>
          <div className="p-2 min-w-[200px]">
            <h4 className="font-bold text-gray-900 mb-1">{STORE_LOCATION.name}</h4>
            <p className="text-xs text-gray-500 mb-2">{STORE_LOCATION.address}</p>
            <div className="flex items-center gap-2 text-xs text-green-600 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              Open Now
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export default function MapSection() {
  if (!hasValidKey) {
    return (
      <section className="py-24 bg-white" id="location">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
             <div className="flex flex-col justify-center">
              <h2 className="text-4xl font-sans font-medium tracking-tight text-gray-900 mb-4">Visit Our <span className="italic font-serif">Flagship</span>.</h2>
              <p className="text-gray-500 mb-8">Come experience Urban Explorer in person. Our flagship store features our full collection and a dedicated consultation lounge.</p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gray-100 rounded-2xl"><MapPin size={20} /></div>
                  <div>
                    <h4 className="font-bold text-gray-900">Address</h4>
                    <p className="text-gray-500">{STORE_LOCATION.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gray-100 rounded-2xl"><Clock size={20} /></div>
                  <div>
                    <h4 className="font-bold text-gray-900">Hours</h4>
                    <p className="text-gray-500">Mon - Fri: 10am - 8pm<br />Sat - Sun: 11am - 6pm</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-100 rounded-[40px] aspect-square flex items-center justify-center text-center p-8">
              <div className="max-w-xs">
                <h3 className="text-xl font-bold mb-4">Map View Disabled</h3>
                <p className="text-sm text-gray-500 mb-6">To enable the interactive map, please add your Google Maps Platform API Key.</p>
                <div className="text-left bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                  <p className="text-xs font-mono text-gray-400 mb-2">SETUP INSTRUCTIONS:</p>
                  <ol className="text-xs space-y-2 list-decimal ml-4">
                    <li>Get an API key from Google Cloud Console</li>
                    <li>Open <strong>Settings</strong> (⚙️) → <strong>Secrets</strong></li>
                    <li>Add <code>GOOGLE_MAPS_PLATFORM_KEY</code></li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-white" id="location">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="flex flex-col justify-center">
            <h2 className="text-4xl font-sans font-medium tracking-tight text-gray-900 mb-4">Visit Our <span className="italic font-serif">Flagship</span>.</h2>
            <p className="text-gray-500 mb-8">Come experience Urban Explorer in person. Our flagship store features our full collection and a dedicated consultation lounge.</p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gray-100 rounded-2xl"><MapPin size={20} /></div>
                <div>
                  <h4 className="font-bold text-gray-900">Address</h4>
                  <p className="text-gray-500">{STORE_LOCATION.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gray-100 rounded-2xl"><Phone size={20} /></div>
                <div>
                  <h4 className="font-bold text-gray-900">Phone</h4>
                  <p className="text-gray-500">+1 (555) Urban-Exp</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gray-100 rounded-2xl"><Clock size={20} /></div>
                <div>
                  <h4 className="font-bold text-gray-900">Hours</h4>
                  <p className="text-gray-500">Mon - Fri: 10am - 8pm<br />Sat - Sun: 11am - 6pm</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="h-[500px] lg:h-[600px] rounded-[40px] overflow-hidden bg-gray-100 shadow-xl border border-gray-100">
            <APIProvider apiKey={API_KEY} version="weekly">
              <Map
                defaultCenter={{ lat: STORE_LOCATION.lat, lng: STORE_LOCATION.lng }}
                defaultZoom={15}
                mapId="DEMO_MAP_ID"
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                style={{ width: '100%', height: '100%' }}
                disableDefaultUI={true}
                gestureHandling={'cooperative'}
              >
                <MarkerWithInfoWindow />
              </Map>
            </APIProvider>
          </div>
        </div>
      </div>
    </section>
  );
}
