
window.addEventListener('load', () => {
  const audio = document.getElementById('myAudio');
  audio.play().catch(error => {
    // Maneja el error si no se puede reproducir automáticamente
    console.error('No se puede reproducir el audio automáticamente:', error);
  });
});