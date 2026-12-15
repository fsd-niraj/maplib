import { useEffect, useRef, type CSSProperties } from 'react';
import { Map as MapLibreMap, NavigationControl, type MapOptions } from 'maplibre-gl';

export type MapProps = {
  /** Initial map center as [longitude, latitude]. */
  center?: [number, number];
  /** Initial zoom level. */
  zoom?: number;
  /** MapLibre-compatible style URL or style object. */
  mapStyle?: MapOptions['style'];
  /** Show MapLibre attribution. */
  attributionControl?: boolean;
  /** Show built-in zoom and compass controls. */
  navigationControl?: boolean;
  /** Optional class applied to the map container. */
  className?: string;
  /** Inline styles applied to the map container. */
  style?: CSSProperties;
  /** Called once the underlying MapLibre map has loaded. */
  onLoad?: (map: MapLibreMap) => void;
};

const DEFAULT_STYLE = 'https://demotiles.maplibre.org/style.json';

/** A small React wrapper around MapLibre GL JS. */
export function Map({
  center = [-73.9857, 40.7484],
  zoom = 10,
  mapStyle = DEFAULT_STYLE,
  attributionControl = true,
  navigationControl = true,
  className,
  style,
  onLoad,
}: MapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const onLoadRef = useRef(onLoad);

  useEffect(() => {
    onLoadRef.current = onLoad;
  }, [onLoad]);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new MapLibreMap({
      container: containerRef.current,
      style: mapStyle,
      center,
      zoom,
      attributionControl: attributionControl,
    });

    mapRef.current = map;

    if (navigationControl) {
      map.addControl(new NavigationControl(), 'top-right');
    }

    map.once('load', () => onLoadRef.current?.(map));

    return () => {
      map.remove();
      mapRef.current = null;
    };
    // Map construction is intentionally one-time; initial props configure it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={containerRef}
      className={['maplite-map', className].filter(Boolean).join(' ')}
      style={style}
      role="application"
      aria-label="Interactive map"
    />
  );
}
