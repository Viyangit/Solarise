import { useEffect, useMemo, useRef } from "react";
import mapboxgl from "mapbox-gl";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin } from "lucide-react";

interface MapViewerProps {
  address: string;
}

const SAMPLE_SOLAR_GEOJSON: GeoJSON.FeatureCollection<GeoJSON.Polygon, { irradiance: number }> = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { irradiance: 950 },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [-122.424, 37.782],
            [-122.416, 37.782],
            [-122.416, 37.776],
            [-122.424, 37.776],
            [-122.424, 37.782],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: { irradiance: 820 },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [-122.43, 37.776],
            [-122.422, 37.776],
            [-122.422, 37.77],
            [-122.43, 37.77],
            [-122.43, 37.776],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: { irradiance: 700 },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [-122.418, 37.77],
            [-122.41, 37.77],
            [-122.41, 37.764],
            [-122.418, 37.764],
            [-122.418, 37.77],
          ],
        ],
      },
    },
  ],
};

export const MapViewer = ({ address }: MapViewerProps) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const mapboxToken = import.meta.env.VITE_MAPBOX_TOKEN;

  useEffect(() => {
    if (!mapboxToken || !mapContainerRef.current || mapRef.current) return;

    mapboxgl.accessToken = mapboxToken;

    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: "mapbox://styles/mapbox/satellite-streets-v12",
      center: [-122.4194, 37.7749],
      zoom: 12,
    });

    map.addControl(new mapboxgl.NavigationControl(), "top-right");
    map.addControl(new mapboxgl.ScaleControl({ unit: "metric" }), "bottom-right");

    map.on("load", () => {
      if (!map.getSource("solar-irradiance")) {
        map.addSource("solar-irradiance", {
          type: "geojson",
          data: SAMPLE_SOLAR_GEOJSON,
        });
      }

      if (!map.getLayer("solar-fill")) {
        map.addLayer({
          id: "solar-fill",
          type: "fill",
          source: "solar-irradiance",
          paint: {
            "fill-color": [
              "interpolate",
              ["linear"],
              ["get", "irradiance"],
              650,
              "#fb923c",
              750,
              "#facc15",
              900,
              "#22c55e",
            ],
            "fill-opacity": 0.35,
          },
        });
      }
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [mapboxToken]);

  useEffect(() => {
    if (!address || !mapboxToken || !mapRef.current) return;

    let cancelled = false;
    const encoded = encodeURIComponent(address);

    const geocode = async () => {
      try {
        const response = await fetch(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${encoded}.json?access_token=${mapboxToken}&limit=1`,
        );
        const data = await response.json();
        const [lng, lat] = data?.features?.[0]?.center ?? [];

        if (!cancelled && typeof lng === "number" && typeof lat === "number") {
          mapRef.current?.flyTo({ center: [lng, lat], zoom: 15, speed: 0.9 });
        }
      } catch (error) {
        console.error("Mapbox geocoding failed:", error);
      }
    };

    geocode();

    return () => {
      cancelled = true;
    };
  }, [address, mapboxToken]);

  const tokenMissing = useMemo(() => !mapboxToken, [mapboxToken]);

  return (
    <Card className="group shadow-elevation border-2 overflow-hidden transition-smooth hover:-translate-y-1 hover:shadow-glow">
      <CardHeader className="bg-gradient-to-r from-secondary/10 to-primary/10 transition-smooth">
        <CardTitle className="flex items-center gap-2">
          <div className="bg-secondary/20 p-2 rounded-lg transition-smooth group-hover:bg-secondary/30">
            <MapPin className="h-5 w-5 text-secondary" />
          </div>
          Solar Potential Map
        </CardTitle>
        <CardDescription className="flex items-center gap-2">
          Hybrid satellite view showing solar irradiance levels
          {tokenMissing && <Badge variant="outline">Map token required</Badge>}
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        {/* Map placeholder with legend */}
        <div className="relative">
          <div ref={mapContainerRef} className="aspect-video transition-smooth">
            {!tokenMissing && (
              <div className="absolute inset-0">
                {/* Mapbox GL injects the canvas here */}
              </div>
            )}
          </div>

          {tokenMissing && (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-muted via-card to-muted/60">
              <div className="bg-card/90 backdrop-blur-md rounded-xl p-6 shadow-soft text-center space-y-3 max-w-md">
                <MapPin className="h-12 w-12 text-secondary mx-auto" />
                <p className="text-muted-foreground font-medium">
                  Add a Mapbox access token to <code className="rounded bg-muted px-2 py-1 text-xs">.env</code> as{" "}
                  <span className="font-semibold">VITE_MAPBOX_TOKEN</span> to load the interactive solar map.
                </p>
              </div>
            </div>
          )}

          {/* Solar Potential Legend */}
          <div className="absolute bottom-4 right-4 bg-card/95 backdrop-blur-sm rounded-xl shadow-elevation p-4 border-2 transition-smooth hover:-translate-y-1 hover:shadow-glow">
            <h4 className="text-sm font-bold text-forest mb-3">Solar Potential</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-3 rounded bg-[#22c55e]" />
                <span className="text-xs font-medium">High (≥ 900 kWh/m²)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-3 rounded bg-[#facc15]" />
                <span className="text-xs font-medium">Medium (~ 750 kWh/m²)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-3 rounded bg-[#fb923c]" />
                <span className="text-xs font-medium">Low (≤ 650 kWh/m²)</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
