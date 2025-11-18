"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { GoogleMap, useJsApiLoader, DirectionsRenderer } from "@react-google-maps/api";
import { 
  Navigation, 
  AlertTriangle, 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack,
  Volume2,
  MapIcon,
  Route
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const containerStyle = {
  width: "100%",
  height: "100vh",
};

const center = {
  lat: 28.5383, // Orlando, Florida
  lng: -81.3792,
};

// Simulação de trechos perigosos
const dangerousZones = [
  { lat: 28.5383, lng: -81.3792, risk: 75, reason: "Alto tráfego + chuva prevista" },
  { lat: 28.5483, lng: -81.3892, risk: 45, reason: "Obras na via" },
  { lat: 28.5283, lng: -81.3692, risk: 90, reason: "Acidente recente + pista molhada" },
];

export default function MapView() {
  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
  });

  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [directions, setDirections] = useState<google.maps.DirectionsResult | null>(null);
  const [riskIndex, setRiskIndex] = useState(35);
  const [isNavigating, setIsNavigating] = useState(false);
  const [showMusicHub, setShowMusicHub] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSong, setCurrentSong] = useState({
    title: "Highway to Hell",
    artist: "AC/DC",
  });

  const onLoad = useCallback((map: google.maps.Map) => {
    setMap(map);
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  // Simular navegação
  const startNavigation = () => {
    if (!isLoaded) return;

    const directionsService = new google.maps.DirectionsService();
    
    directionsService.route(
      {
        origin: center,
        destination: { lat: 28.5583, lng: -81.3992 },
        travelMode: google.maps.TravelMode.DRIVING,
      },
      (result, status) => {
        if (status === google.maps.DirectionsStatus.OK && result) {
          setDirections(result);
          setIsNavigating(true);
          // Simular cálculo de risco
          setRiskIndex(Math.floor(Math.random() * 40) + 30);
        }
      }
    );
  };

  const stopNavigation = () => {
    setDirections(null);
    setIsNavigating(false);
  };

  // Controles de música
  const togglePlay = () => setIsPlaying(!isPlaying);
  const nextSong = () => {
    const songs = [
      { title: "Highway to Hell", artist: "AC/DC" },
      { title: "Born to Be Wild", artist: "Steppenwolf" },
      { title: "Ride Like the Wind", artist: "Christopher Cross" },
    ];
    const currentIndex = songs.findIndex(s => s.title === currentSong.title);
    setCurrentSong(songs[(currentIndex + 1) % songs.length]);
  };
  const prevSong = () => {
    const songs = [
      { title: "Highway to Hell", artist: "AC/DC" },
      { title: "Born to Be Wild", artist: "Steppenwolf" },
      { title: "Ride Like the Wind", artist: "Christopher Cross" },
    ];
    const currentIndex = songs.findIndex(s => s.title === currentSong.title);
    setCurrentSong(songs[(currentIndex - 1 + songs.length) % songs.length]);
  };

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-950">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-400">Carregando mapa...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Hub de Música - NO TOPO */}
      <AnimatePresence>
        {showMusicHub && (
          <motion.div
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            exit={{ y: -100 }}
            className="absolute top-0 left-0 right-0 z-10 bg-slate-900/95 backdrop-blur-sm p-3 border-b border-orange-500/20 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <Volume2 className="w-4 h-4 text-orange-400 flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <h3 className="text-white font-semibold text-sm truncate">{currentSong.title}</h3>
                  <p className="text-slate-400 text-xs truncate">{currentSong.artist}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={prevSong}
                  className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 transition-colors"
                >
                  <SkipBack className="w-4 h-4 text-white" />
                </button>
                <button
                  onClick={togglePlay}
                  className="p-2 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 transition-all"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 text-white" />
                  ) : (
                    <Play className="w-4 h-4 text-white ml-0.5" />
                  )}
                </button>
                <button
                  onClick={nextSong}
                  className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 transition-colors"
                >
                  <SkipForward className="w-4 h-4 text-white" />
                </button>
                <button
                  onClick={() => setShowMusicHub(false)}
                  className="p-1.5 text-slate-400 hover:text-white transition-colors ml-1"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="mt-2 w-full bg-slate-800 rounded-full h-1 overflow-hidden">
              <motion.div
                animate={{ width: isPlaying ? "100%" : "45%" }}
                transition={{ duration: isPlaying ? 180 : 0 }}
                className="h-full bg-orange-500"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Botão para mostrar hub de música quando oculto */}
      {!showMusicHub && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          onClick={() => setShowMusicHub(true)}
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg"
        >
          <Volume2 className="w-5 h-5 text-white" />
        </motion.button>
      )}

      {/* Índice de Risco - COMPACTO (1/4 do tamanho) LOGO ABAIXO DO HUB */}
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="absolute top-[88px] left-4 z-10 bg-slate-900/95 backdrop-blur-sm rounded-lg px-3 py-1.5 border border-orange-500/20 shadow-lg"
      >
        <div className="flex items-center gap-2">
          <AlertTriangle className={`w-3 h-3 flex-shrink-0 ${riskIndex > 70 ? 'text-red-500' : riskIndex > 40 ? 'text-yellow-500' : 'text-green-500'}`} />
          <span className={`text-xl font-bold ${riskIndex > 70 ? 'text-red-500' : riskIndex > 40 ? 'text-yellow-500' : 'text-green-500'}`}>
            {riskIndex}%
          </span>
        </div>
      </motion.div>

      {/* Botões de Navegação */}
      <div className="absolute bottom-4 left-4 right-4 z-10 flex gap-2">
        {!isNavigating ? (
          <button
            onClick={startNavigation}
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 px-6 py-3 rounded-xl font-semibold transition-all shadow-lg"
          >
            <Route className="w-5 h-5" />
            Iniciar Navegação
          </button>
        ) : (
          <button
            onClick={stopNavigation}
            className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-semibold transition-all shadow-lg"
          >
            Parar Navegação
          </button>
        )}
      </div>

      {/* Mapa */}
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={13}
        onLoad={onLoad}
        onUnmount={onUnmount}
        options={{
          styles: [
            {
              featureType: "all",
              elementType: "geometry",
              stylers: [{ color: "#1e293b" }],
            },
            {
              featureType: "all",
              elementType: "labels.text.fill",
              stylers: [{ color: "#cbd5e1" }],
            },
            {
              featureType: "all",
              elementType: "labels.text.stroke",
              stylers: [{ color: "#0f172a" }],
            },
            {
              featureType: "road",
              elementType: "geometry",
              stylers: [{ color: "#334155" }],
            },
            {
              featureType: "road.highway",
              elementType: "geometry",
              stylers: [{ color: "#475569" }],
            },
            {
              featureType: "water",
              elementType: "geometry",
              stylers: [{ color: "#0f172a" }],
            },
          ],
          disableDefaultUI: true,
          zoomControl: true,
        }}
      >
        {directions && <DirectionsRenderer directions={directions} />}
        
        {/* Marcadores de zonas perigosas */}
        {dangerousZones.map((zone, index) => (
          <div key={index}>
            {/* Aqui você pode adicionar marcadores customizados */}
          </div>
        ))}
      </GoogleMap>
    </div>
  );
}
