export default function applyMapStyles(map) {
  // Map background
  map.setPaintProperty('background', 'background-color', '#0B132B');

  // Oceans, seas and lakes
  map.setPaintProperty('water', 'fill-color', '#1C2541');

  // General land areas
  map.setPaintProperty('landuse', 'fill-color', '#17243A');

  // Residential areas
  map.setPaintProperty('landuse_residential', 'fill-color', '#1A2940');

  // National parks
  map.setPaintProperty('park_national_park', 'fill-color', '#193B3B');

  // Nature reserves
  map.setPaintProperty('park_nature_reserve', 'fill-color', '#21443F');

  // Minor roads
  map.setPaintProperty('road_minor_fill', 'line-color', '#826F3F');

  // Main roads
  map.setPaintProperty('road_pri_fill_noramp', 'line-color', '#B69B32');

  // Outer country borders
  map.setPaintProperty('boundary_country_outline', 'line-color', '#FFD166');

  // Internal country borders
  map.setPaintProperty('boundary_country_inner', 'line-color', '#D4A943');

  // Road name labels
  map.setPaintProperty('roadname_minor', 'text-color', '#FEFEFE');
  map.setPaintProperty('roadname_sec', 'text-color', '#FEFEFE');
  map.setPaintProperty('roadname_pri', 'text-color', '#FEFEFE');
  map.setPaintProperty('roadname_major', 'text-color', '#FEFEFE');

  // Park and point-of-interest labels
  map.setPaintProperty('poi_park', 'text-color', '#CBD5E1');
}
