import {
  Map,
  NavigationControl,
  FullscreenControl,
  Marker,
} from 'react-map-gl/maplibre';
import issImage from '../../assets/satelite_5821348.png';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export default function IssMap({ issData }) {
  // Create a ref to access and control the MapLibre map instance
  const mapRef = useRef(null);

  const isProgrammaticMove = useRef(false);

  const [isFollowingMap, setFollowingMap] = useState(true);

  const [mapControlsContainer, setMapControlsContainer] = useState(null);

  const longitude = issData?.longitude;
  const latitude = issData?.latitude;

  useEffect(() => {
    if (!issData || !isFollowingMap) {
      return;
    }

    mapRef.current?.getMap().jumpTo({
      center: [longitude, latitude],
      zoom: 3,
      duration: 1000,
    });
  }, [issData, isFollowingMap, longitude, latitude]);

  function locateIss() {
    setFollowingMap(true);

    isProgrammaticMove.current = true;

    mapRef.current?.getMap().flyTo({
      center: [longitude, latitude],
      zoom: 3,
      duration: 1000,
    });
  }

  return (
    <section className='mt-8 min-[600px]:mt-10' aria-labelledby='map-heading'>
      <h2
        id='map-heading'
        className='mb-4 flex items-center justify-center gap-3 text-xl sm:text-2xl font-bold text-(--text)'
      >
        <span className=' dot h-2 w-2 rounded-full bg-(--accent-green)'></span>
        ISS Live Location
      </h2>
      <div
        id='iss-map-wrapper'
        className='map-wrapper rounded-xl overflow-hidden h-full'
      >
        <Map
          // Detect when the user is exploring the map so they don't get pulled back to the ISS marker
          onDragStart={() => {
            setFollowingMap(false);
          }}
          onWheel={() => setFollowingMap(false)}
          onRotateStart={() => {
            setFollowingMap(false);
          }}
          onDblClick={() => setFollowingMap(false)}
          ref={mapRef}
          initialViewState={{
            longitude: 0,
            latitude: 25,
            zoom: 2,
          }}
          onLoad={() => {
            const map = mapRef.current?.getMap();
            if (!map) return;

            map.getCanvas().addEventListener('keydown', (event) => {
              const navigationKeys = [
                '+',
                '-',
                '=',
                '_',
                'ArrowUp',
                'ArrowDown',
                'ArrowLeft',
                'ArrowRight',
              ];

              if (navigationKeys.includes(event.key)) {
                setFollowingMap(false);
              }
            });

            // Stop tracking when the user interacts with the map using touch
            map.on('touchstart', () => {
              setFollowingMap(false);
            });

            isProgrammaticMove.current = true;

            const mapContainer = map.getContainer();

            mapContainer
              .querySelectorAll(
                '.maplibregl-ctrl-zoom-in, .maplibregl-ctrl-zoom-out',
              )
              .forEach((button) => {
                button.addEventListener('click', () => {
                  setFollowingMap(false);
                });
              });

            setMapControlsContainer(
              map.getContainer().querySelector('.maplibregl-ctrl-top-left'),
            );

            // Map background
            map.setPaintProperty('background', 'background-color', '#0B132B');

            // Oceans, seas and lakes
            map.setPaintProperty('water', 'fill-color', '#1C2541');

            // General land areas
            map.setPaintProperty('landuse', 'fill-color', '#17243A');

            // Residential areas
            map.setPaintProperty(
              'landuse_residential',
              'fill-color',
              '#1A2940',
            );

            // National parks
            map.setPaintProperty('park_national_park', 'fill-color', '#193B3B');

            // Nature reserves
            map.setPaintProperty(
              'park_nature_reserve',
              'fill-color',
              '#21443F',
            );

            // Minor roads
            map.setPaintProperty('road_minor_fill', 'line-color', '#826F3F');

            // Main roads
            map.setPaintProperty(
              'road_pri_fill_noramp',
              'line-color',
              '#B69B32',
            );

            // Outer country borders
            map.setPaintProperty(
              'boundary_country_outline',
              'line-color',
              '#FFD166',
            );

            // Internal country borders
            map.setPaintProperty(
              'boundary_country_inner',
              'line-color',
              '#D4A943',
            );

            // Road name labels
            map.setPaintProperty('roadname_minor', 'text-color', '#FEFEFE');
            map.setPaintProperty('roadname_sec', 'text-color', '#FEFEFE');
            map.setPaintProperty('roadname_pri', 'text-color', '#FEFEFE');
            map.setPaintProperty('roadname_major', 'text-color', '#FEFEFE');

            // Park and point-of-interest labels
            map.setPaintProperty('poi_park', 'text-color', '#CBD5E1');
          }}
          style={{ width: '100%', height: '500px' }}
          mapStyle={`https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json?key=${import.meta.env.VITE_CARTO_API_KEY}`}
        >
          <NavigationControl position='top-right' />
          <FullscreenControl
            position='top-right'
            containerId='iss-map-wrapper'
          />
          <Marker
            longitude={issData && longitude}
            latitude={issData && latitude}
            anchor='center'
          >
            <div className='iss-marker-container'>
              <img
                src={issImage}
                alt='International Space Station'
                className='iss-marker'
              />
            </div>
          </Marker>
        </Map>
        {mapControlsContainer &&
          createPortal(
            <button
              onClick={locateIss}
              className='flex gap-2 items-center m-2 z-10 text-(--btn-text) font-(family-name:--font-oxanium) 
              font-semibold bg-(--bg-card) border border-(--border-color)  hover:bg-(--locate-iss-hover) 
              py-1 px-2 rounded-md '
            >
              <img
                className='w-4 h-4 brightness-0 invert'
                src={issImage}
                alt=''
              />
              Locate ISS
            </button>,
            mapControlsContainer,
          )}
      </div>
    </section>
  );
}
