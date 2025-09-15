import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import type { LatLngExpression } from "leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const busIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/1048/1048318.png", // Provided bus icon
  iconSize: [48, 48],
  iconAnchor: [24, 48],
});

const pinIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [24, 24],
  iconAnchor: [12, 24],
});

type BusStop = {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  estimated_arrival: string;
  is_next_stop: boolean;
};

type BusLine = {
  id: number;
  name: string;
  route_number: string;
  current_location: {
    latitude: number;
    longitude: number;
    address: string;
  };
  status: string;
  passengers: {
    current: number;
    capacity: number;
    utilization_percentage?: number;
  };
  driver: any;
  bus_stops: BusStop[];
  incidents: any[];
  vehicle_info: any;
  route_info: any;
};

interface MapWithBusStopsProps {
  stops: BusStop[];
  bus: BusLine;
}

export default function MapWithBusStops({ stops, bus }: MapWithBusStopsProps) {
  if (!stops || stops.length === 0) return null;
  const positions: LatLngExpression[] = stops.map((stop) => [stop.latitude, stop.longitude]);
  const center: LatLngExpression = positions[0];

  // Find next stop
  const nextStop = stops.find((stop) => stop.is_next_stop) || stops[0];

  // Get bus info if available
  const busStatus = bus?.status || "Unknown";
  let busCapacity = bus?.passengers?.utilization_percentage;
  if (
    (busCapacity === undefined || busCapacity === null || isNaN(busCapacity)) &&
    bus?.passengers?.current !== undefined &&
    bus?.passengers?.capacity
  ) {
    busCapacity = Math.round((bus.passengers.current / bus.passengers.capacity) * 100);
  }
  const nextStopName = nextStop?.name || "Unknown";

  return (
  <MapContainer center={center} zoom={12} style={{ height: "300px", width: "100%", borderRadius: "12px" }} scrollWheelZoom={false as boolean}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Polyline positions={positions} pathOptions={{ color: "black" }} />
      {stops.map((stop, idx) => (
        <Marker key={idx} position={[stop.latitude, stop.longitude]} icon={pinIcon as any}>
          <Popup>
            <div style={{ minWidth: 120, textAlign: 'center' }}>
              <div style={{ fontWeight: 'bold', fontSize: 16 }}>{stop.name}</div>
              <div>Next Arrival: {stop.estimated_arrival || '-'}</div>
            </div>
          </Popup>
        </Marker>
      ))}
      {bus?.current_location && (
        <Marker position={[bus.current_location.latitude, bus.current_location.longitude]} icon={busIcon as any}>
          <Popup>
            <div style={{ background: '#fff0ee', border: '2px solid #f88', borderRadius: 8, padding: 12, minWidth: 180, textAlign: 'center' }}>
              <div style={{ fontWeight: 'bold', fontSize: 18, marginBottom: 8 }}>Bus Status</div>
              <div>Status: {busStatus}</div>
              <div>Capacity: {busCapacity !== undefined && busCapacity !== null ? busCapacity : "-"}%</div>
              <div>Next Stop: {nextStopName}</div>
            </div>
          </Popup>
        </Marker>
      )}
    </MapContainer>
  );
}
