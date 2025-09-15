"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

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
  passengers: any;
  driver: any;
  bus_stops: BusStop[];
  incidents: any[];
  vehicle_info: any;
  route_info: any;
};
import dynamic from "next/dynamic";

const MapWithBusStops = dynamic(() => import("./MapWithBusStops"), { ssr: false });

// TypeScript type definitions removed for compatibility

export default function Home() {
      {/* Active Bus Map Header Block */}
      <div className="w-full max-w-xl rounded-md bg-yellow-200 p-6 text-center text-black border border-black mb-0">
        <span className="font-medium text-lg">Active Bus Map</span>
      </div>
  const [companyInfo, setCompanyInfo] = useState<any>(null);
  const [operationalSummary, setOperationalSummary] = useState<any>(null);
  const [busLines, setBusLines] = useState<BusLine[]>([]);
  const [selectedBus, setSelectedBus] = useState<number>(0);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    fetch("/api/amana-transportation")
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        setCompanyInfo(data.company_info);
        setOperationalSummary(data.operational_summary);
        setBusLines(data.bus_lines || []);
      })
      .catch(() => setError("Failed to fetch company info. Please try again later."));
  }, []);

  return (
    <div className="font-sans min-h-screen flex flex-col items-center p-8 sm:p-20">
      {/* Company Info Section */}
      <div className="w-full max-w-xl rounded-md bg-green-400 p-6 text-center text-black border border-black">
        {error ? (
          <div className="text-red-700 font-semibold">{error}</div>
        ) : (
          <>
            <h1 className="text-2xl font-bold mb-2">{companyInfo?.name || "Amana Transportation"}</h1>
            <p className="text-base">{companyInfo?.description || "Modern public bus service connecting key areas in Kuala Lumpur and surrounding regions, focused on reliability and passenger comfort."}</p>
            <div className="text-xs mt-2">Proudly Servicing Malaysian Bus Riders Since {companyInfo?.founded || "2019"}!</div>
          </>
        )}
      </div>

      {/* Active Bus Map Header Block */}
      <div className="w-full max-w-xl rounded-md bg-yellow-200 p-6 text-center text-black border border-black mb-0">
        <span className="font-medium text-lg">Active Bus Map</span>
      </div>

      {/* Combined Bus Buttons & Map Block */}
      {operationalSummary?.total_buses > 0 && busLines.length > 0 && busLines[selectedBus] && busLines[selectedBus].bus_stops && (
        <div className="w-full max-w-xl rounded-md bg-white p-6 border border-black flex flex-col items-center">
          <div className="grid grid-cols-4 gap-4 w-full justify-center mb-4">
            {Array.from({ length: operationalSummary?.total_buses || 0 }, (_, i) => (
              <button
                key={i}
                className={`px-6 py-2 rounded-md border border-black text-black font-medium text-center focus:outline-none cursor-pointer ${selectedBus === i ? "bg-green-400" : "bg-gray-300"}`}
                onClick={() => setSelectedBus(i)}
              >
                Bus {i + 1}
              </button>
            ))}
          </div>
          <div className="w-full flex justify-center">
            <div className="w-full">
              <MapWithBusStops
                key={selectedBus}
                stops={busLines[selectedBus].bus_stops}
                bus={busLines[selectedBus]}
              />
            </div>
          </div>
        </div>
      )}

  {/* ...removed duplicate Bus Schedule block... */}

      {/* Bus Schedule Block above the table, only once, and no gap below map */}
      {operationalSummary?.total_buses > 0 && busLines.length > 0 && busLines[selectedBus] && busLines[selectedBus].bus_stops && (
        <>
          <div className="w-full max-w-xl border-2 border-black rounded bg-yellow-100 py-6 text-center">
            <span className="font-semibold text-lg text-gray-800">Bus Schedule</span>
          </div>
          <div className="w-full max-w-xl rounded-md bg-white p-6 border border-black flex flex-col items-center">
            <div className="grid grid-cols-4 gap-4 w-full justify-center mb-4">
              {Array.from({ length: operationalSummary?.total_buses || 0 }, (_, i) => (
                <button
                  key={i}
                  className={`px-6 py-2 rounded-md border border-black text-black font-medium text-center focus:outline-none cursor-pointer ${selectedBus === i ? "bg-green-400" : "bg-gray-300"}`}
                  onClick={() => setSelectedBus(i)}
                >
                  Bus {i + 1}
                </button>
              ))}
            </div>
            <div className="w-full overflow-x-auto mt-2">
              <table className="min-w-full border border-gray-300 rounded-md">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="px-4 py-2 border-b text-left">Bus Stop</th>
                    <th className="px-4 py-2 border-b text-left">Next Time of Arrival</th>
                  </tr>
                </thead>
                <tbody>
                  {busLines[selectedBus].bus_stops.map((stop: any) => (
                    <tr key={stop.id} className={stop.is_next_stop ? "bg-yellow-200" : ""}>
                      <td className="px-4 py-2 border-b font-medium">{stop.name}</td>
                      <td className="px-4 py-2 border-b">
                        {stop.is_next_stop ? (
                          <span className="font-semibold text-green-700">Next Stop</span>
                        ) : (
                          stop.estimated_arrival
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
      {/* Bus Driver Info Section */}
      {busLines.length > 0 && busLines[selectedBus] && busLines[selectedBus].driver && (
        <div className="w-full max-w-xl rounded-md bg-white p-6 border border-black flex flex-col items-center mt-4">
          <div className="w-full text-left mb-4">
            <span className="font-semibold text-lg text-gray-800">Bus Driver Information</span>
          </div>
          <div className="w-full grid grid-cols-2 gap-4">
            <div className="font-medium text-gray-700">Name:</div>
            <div className="text-gray-900">{busLines[selectedBus].driver.name}</div>
            <div className="font-medium text-gray-700">Driver ID:</div>
            <div className="text-gray-900">{busLines[selectedBus].driver.id}</div>
            <div className="font-medium text-gray-700">Shift Start:</div>
            <div className="text-gray-900">{busLines[selectedBus].driver.shift_start}</div>
            <div className="font-medium text-gray-700">Shift End:</div>
            <div className="text-gray-900">{busLines[selectedBus].driver.shift_end}</div>
          </div>
        </div>
      )}
    </div>
  );
}
