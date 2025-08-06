import mapboxgl from 'mapbox-gl';
import {
  Logo,
  Fullscreen,
  MouseLocation,
  GeoLocate,
  Zoom,
  MapTheme,
} from '@antv/l7';
import Bottom from '../components/bottom.vue';

export const useControl = (scene) => {
  const controls = {
    logo: new Logo({
      img: '/src/assets/images/cug.png',
      href: 'https://www.cug.edu.cn/',
      position: 'topright',
      className: 'logo',
    }),
    mouseLocation: new MouseLocation({
      transform: ([lng, lat]) => [
        '经度: ' + lng.toFixed(6),
        '纬度: ' + lat.toFixed(6),
      ],
      position: 'bottomleft',
    }),
    fullscreen: new Fullscreen({ position: 'topright' }),
    geolocate: new GeoLocate({
      position: 'topright',
      showButton: true,
      showMarker: true,
    }),
    zoom: new Zoom({ showZoom: true, position: 'topleft' }),
    mapTheme: new MapTheme({
      options: [
        { text: '街道', value: 'mapbox://styles/mapbox/navigation-day-v1', img: '/src/assets/images/street.png' },
        { text: '夜间', value: 'mapbox://styles/mapbox/navigation-night-v1', img: '/src/assets/images/anse.png' },
        { text: '卫星街道', value: 'mapbox://styles/mapbox/satellite-streets-v12', img: '/src/assets/images/qianse.png' },
        { text: '卫星', value: 'mapbox://styles/mapbox/satellite-v9', img: '/src/assets/images/shandi.jpg' },
      ],
    }),
  };

  Object.values(controls).forEach((control) => scene.addControl(control));

  // Mapbox 原生比例尺
  scene.map.addControl(
    new mapboxgl.ScaleControl({ maxWidth: 120, unit: 'metric' }),
    'top-left'
  );
};