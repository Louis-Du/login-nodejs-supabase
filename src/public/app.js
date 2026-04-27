const registerForm = document.getElementById('formulario-registro');
const loginForm = document.getElementById('formulario-iniciar-sesion');
const messageElement = document.getElementById('mensaje');
const botonAccesoProtegido = document.getElementById('btn-protegida');
const mensajeProtegido = document.getElementById('mensaje-protegido');

const API_URL = 'http://localhost:3000';

// Manejar el envío del formulario de registro
registerForm.addEventListener('submit', async (e) => {
	e.preventDefault();
	const username = document.getElementById('username').value;
	const password = document.getElementById('password').value;

	const res = await fetch(`${API_URL}/register`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify({ username, password })
	});

	const data = await res.json();
	messageElement.textContent = data.message || data.error;
	if (res.ok) {
		// Limpiar formulario y mostrar mensaje de éxito
		registerForm.reset();
	}
});

// Manejar el envío del formulario de login
loginForm.addEventListener('submit', async (e) => {
	e.preventDefault();
	const username = document.getElementById('username-login').value;
	const password = document.getElementById('password-login').value;

	const res = await fetch(`${API_URL}/login`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify({ username, password })
	});

	const data = await res.json();
	messageElement.textContent = data.message || data.error;
	if (res.ok) {
		// Si el login es exitoso, guardar el token (opcional)
		localStorage.setItem('token', data.token);
		loginForm.reset();
		// Redireccionar o mostrar contenido protegido
		alert('¡login exitoso!');
	}
});

// Manejar el clic en el botón para acceder al recurso protegido
botonAccesoProtegido.addEventListener('click', async () => {
	// 1. Obtener el token almacenado en localStorage
	const token = localStorage.getItem('token');
	// 2. Si no hay token, el usuario no está logueado
	if (!token) {
		mensajeProtegido.textContent = 'Tu debes iniciar sesión para acceder a este recurso';
		mensajeProtegido.style.color = 'red';
		return;
	}
	// 3. Enviar la solicitud al endpoint protegido, incluyendo el token en el encabezado
	try {
		const res = await fetch(`${API_URL}/protegida`, {
			method: 'GET', // Ahora es un GET, ya que solo estás pidiendo datos
			headers: {
				Authorization: `Bearer ${token}` // OJO! se envía el token aquí
			}
		});
		const data = await res.json();
		if (res.ok) {
			mensajeProtegido.textContent = data.message + ' ' + data.data;
			mensajeProtegido.style.color = 'green';
		} else {
			// Si el backend devuelve un error (ej. 401, 403)
			mensajeProtegido.textContent = data.error || 'Acceso fallido al recurso protegido';
			mensajeProtegido.style.color = 'red';
			// Si el token es inválido o expirado, quizás borrarlo y pedir re-login
			if (res.status === 401 || res.status === 403) {
				localStorage.removeItem('token');
			}
		}
	} catch (error) {
		console.error('Error al acceder al recurso protegido:', error);
		mensajeProtegido.textContent = 'Error de red o servidor no disponible';
		mensajeProtegido.style.color = 'red';
	}
});