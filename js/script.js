// Ejemplo: alerta al hacer clic en una tarjeta
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    alert(`Abriste la sección: ${card.textContent}`);
  });
});
