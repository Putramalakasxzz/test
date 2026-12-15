// PETA
const maps = ['mini', 'map'].map(id => {
  const m = L.map(id).setView([-6.9535, 107.633], 16);
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { attribution: 'Esri' }).addTo(m);
  const pin = (p, color, text) => L.circleMarker(p, { color, className: color, radius: 10, fillOpacity: 0.9 }).addTo(m).bindPopup(text);
  pin([-6.9527, 107.6339], 'green', 'Sungai bersih (contoh)');
  pin([-6.9542, 107.633], 'red', 'Sungai Cikapundung: tercemar (contoh)');
  return m;
});
onhashchange = () => maps.forEach(m => m.invalidateSize());
