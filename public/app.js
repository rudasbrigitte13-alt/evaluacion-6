document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('mascota-form');
  const lista = document.getElementById('lista-mascotas');
  const messageDiv = document.getElementById('form-message');

  // Función para volver a cargar la lista de mascotas desde la API
  const cargarMascotas = async () => {
    try {
      const response = await axios.get('/api/mascotas');
      const mascotas = response.data;

      lista.innerHTML = '';

      if (mascotas.length === 0) {
        lista.innerHTML = '<li>No hay mascotas registradas.</li>';
        return;
      }

      mascotas.forEach((mascota) => {
        const li = document.createElement('li');
        li.textContent = `${mascota.nombre} - ${mascota.rut}`;
        lista.appendChild(li);
      });
    } catch (error) {
      console.error('Error al cargar mascotas:', error);
    }
  };

  // Manejador del envío del formulario
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const nombre = document.getElementById('nombre').value.trim();
      const rut = document.getElementById('rut').value.trim();

      messageDiv.textContent = '';
      messageDiv.style.color = 'black';

      try {
        const response = await axios.post('/api/mascotas', { nombre, rut });

        if (response.status === 201) {
          messageDiv.style.color = 'green';
          messageDiv.textContent = 'Mascota registrada con éxito.';
          form.reset();
          cargarMascotas(); // Refresca la lista
        }
      } catch (error) {
        messageDiv.style.color = 'red';
        if (error.response && error.response.data && error.response.data.error) {
          messageDiv.textContent = error.response.data.error;
        } else {
          messageDiv.textContent = 'Ocurrió un error al guardar la mascota.';
        }
      }
    });
  }
});