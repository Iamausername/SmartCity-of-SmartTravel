export function useCamera(scene, key) {
  const map = scene.map;
  let cameraData = {};
  function saveCameraData() {
    cameraData = {
      center: map.getCenter(),
      zoom: map.getZoom(),
      pitch: map.getPitch(),
      bearing: map.getBearing(),
    };
    localStorage.setItem(key, JSON.stringify(cameraData));
  }

  function flyToCameraData() {
    map.flyTo(JSON.parse(localStorage.getItem(key)));
  }

  return {
    saveCameraData,
    flyToCameraData,
  };
}