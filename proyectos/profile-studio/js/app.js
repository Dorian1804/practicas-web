/**
 * ESTADO GLOBAL
 */
const state = {
	isAuthenticaded: false, //Controla el acceso a las rutas protegidas
	usuarioActual: null, //Guardará la info del usuario en sesión
	cardData: {
		name: '',
		bio:'',
		avatarUrl: 'src/assets/avatar-0.svg', //Avatar por defecto
		color: '#3b82f6'
	}
}; /*Todos los valores originales de la página-----AKA-----constantes*/

/**
 * REFERENCIAS AL DOM
*/
const dom = { /*Constantes del dom para ligar las instancias del HTML con los elemenos del JS */
	inputName: document.getElementById('input-name'), /*tienen q ser EXACTAMENTE iguales a los ids del index*/
	inputBio: document.getElementById('input-bio'),
	inputColor: document.getElementById('input-color'), /*Elementos HTML a elementos en JavaScript*/
	form: document.getElementById('profile-form'),
	avatarSelector: document.getElementById('avatar-selector'),
	previewName: document.getElementById('name-preview'),
	previewBio: document.getElementById('bio-preview'),
	previewAvatar: document.getElementById('avatar-preview'),
	previewHeader: document.getElementById('preview-header'),
	viewCreate: document.getElementById('view-create'),
	inputSearch: document.getElementById('github-search'), /* Para el API de GitHub */
	btnFetch: document.getElementById('btn-fetch'),
	apiStatus: document.getElementById('api-status'),
	viewGallery: document.getElementById('view-gallery'), /* Para la galeria */
	galleryContainer: document.getElementById('gallery-container'),
	btnReloadGallery: document.getElementById('btn-reload-gallery'),
	navLinks : document.querySelectorAll('.nav-link'),

	navCrear: document.getElementById('nav-crear'),
	navGaleria: document.getElementById('nav-galeria'),
	navLogout: document.getElementById('nav-logout'),
	navLogin: document.querySelector('a[href="#/login"]'),

	viewAuth: document.getElementById('view-auth'),
	tabLogin: document.getElementById('tab-login'),
	tabRegister: document.getElementById('tab-register'),
	formLogin: document.getElementById('form-login'),
	formRegistro: document.getElementById('form-registro'),
};

/**
 * EVENTOS SWITCH PESTAÑAS (nueva función)
 */
const setupAuthEvents = () => {
	dom.tabLogin.addEventListener('click', () => {
		dom.tabLogin.classList.add('active');
		dom.tabRegister.classList.remove('active');

		dom.formLogin.classList.add('active');
		dom.formLogin.style.display = 'block';

		dom.formRegistro.classList.remove('active');
		dom.formRegistro.style.display = 'none';
	});

	dom.tabRegister.addEventListener('click', () => {
		dom.tabRegister.classList.add('active');
		dom.tabLogin.classList.remove('active');

		dom.formRegistro.classList.add('active');
		dom.formRegistro.style.display = 'block';

		dom.formLogin.classList.remove('active');
		dom.formLogin.style.display = 'none';
	});

};

/**
 * GUARDAR USUARIO (registro en MySQL)
 */
const setupRegistroEvents = () => {
	dom.formRegistro.addEventListener('submit', async (e) => {
		e.preventDefault(); //Evita la recarga de la página

		const btnSubmit = dom.formRegistro.querySelector('button[type="submit"]');
		const textoOriginal = btnSubmit.textContent;
		btnSubmit.textContent = 'Registrando...';
		btnSubmit.disabled = true; //Para desactivar el botón y que el usuario no pueda estar presionandolo
		
		try {
			//FormData captura automáticamente todos los campos con atributo 'name'
			const formData = new FormData(dom.formRegistro);

			const result = await apiRequest('registrar_usuario', formData);

			//Exito: Notificar, limpiar el formulario y cambiar a pestaña de login
			alert(result.message);
			dom.formRegistro.reset();
			dom.tabLogin.click();
		} catch (error) {
			alert('Error: ' + error.message);
		} finally {
			btnSubmit.textContent = textoOriginal;
			btnSubmit.disabled = false;
		}
	});
};

/**
 * ENDPOINT ÚNICO
 * Todas las peticiones al backend pasan por este mismo archivo,
 * diferenciadas por el parametro "action."
 */
const API_ENDPOINT = './api/index.php';

/**
 *Generador del selector de avatares (crea los 12 elementos <img> dinanimcamente)
 */
const initAvatarSelector = () => {
	const totalAvatares = 12; //Del 0 al 11

	for (let i = 0; i < totalAvatares; i++) {
		const rutaImagen = `src/assets/avatar-${i}.svg`;
		const img = document.createElement('img');
		img.src = rutaImagen;
		img.alt = `Avatar ${i}`; 
		img.className = 'avatar-option';
		//Guardamos la ruta en un atributo de datos para leerlo facilmente
		img.dataset.url = rutaImagen;

		//Evento: Al hacer clic en una miniatura, actualizamos el estado global
		img.tabIndex = 0;
		img.setAttribute('role', 'button');
		img.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); img.click(); } });
		img.addEventListener('click', () => {
			state.cardData.avatarUrl = rutaImagen;
			renderCard(); //Forzamos la actualización de la UI
		});

		dom.avatarSelector.appendChild(img);
	}
};

/**
 * FUNCION API GITHUB
 */

const fetchGitHubData = async (username) => {
	if (!username) return;
	dom.apiStatus.textContent = 'Buscando usuario en GitHub...';
	dom.apiStatus.className = 'status-msg status-loading';
	dom.btnFetch.disabled = true;
	try {
		const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`);
		if (!response.ok) throw new Error("Usuario no encontrado")
			const data = await response.json();

		state.cardData.name = data.name || data.login;
		state.cardData.bio = data.bio || 'Este usuario no tiene biografia publica.';
		state.cardData.avatarUrl = data.avatar_url;

		renderCard();

		dom.apiStatus.textContent = '¡Datos cargados correctamente :D!'
		dom.apiStatus.className = 'status-msg status-success'
	
	} catch (error) {
		dom.apiStatus.textContent = error.message;
		dom.apiStatus.className = 'status-msg status-error'
	} finally {
		dom.btnFetch.disabled = false;
		setTimeout(() => dom.apiStatus.textContent = '', 3000);
	}

} 

/**
 * FUNCION DE RENDERIZADO 
 */
const renderCard = () => {
	dom.previewName.textContent = state.cardData.name || 'Nombre Apellido';
	dom.previewBio.textContent = state.cardData.bio || 'La biografia aparecera aqui...';
	dom.previewAvatar.src = state.cardData.avatarUrl;
	dom.previewHeader.style.backgroundColor = state.cardData.color;
	dom.inputName.value = state.cardData.name;
	dom.inputBio.value = state.cardData.bio;
	dom.inputColor.value = state.cardData.color;
	//Actualizar visualmente qué avatar está seleccionado en la cuadricula
	const avatares = dom.avatarSelector.querySelectorAll('.avatar-option');
	avatares.forEach(img => {
		if (img.dataset.url === state.cardData.avatarUrl) {
			img.classList.add('selected');
            img.setAttribute('aria-pressed', 'true');
		} else {
			img.classList.remove('selected');
            img.setAttribute('aria-pressed', 'false');
		}
	});
}

/**
 * EVENTOS MANUALES
 */
const setupManualEvents = () => {
	dom.inputName.addEventListener('input', (e) => {
		state.cardData.name = e.target.value;
		renderCard();
	});

	dom.inputBio.addEventListener('input', (e) => {
		state.cardData.bio = e.target.value;
		renderCard();
	});

	dom.inputColor.addEventListener('input', (e) => {
		state.cardData.color = e.target.value;
		renderCard();
	});
	dom.form.addEventListener('submit', (e) => {
		e.preventDefault();
		saveCardToServer();
	});
}

/**
 * GUARDAR TARJETA (vía endpoint único, action=crear_tarjeta)
 */
const saveCardToServer = async () => {
	if (!state.cardData.name.trim()) { //Valida que el nombre de la tarjeta no este vacío
		alert('Por favor, ingresa un nombre para la tarjeta.');
		return;
	}

	const btnSubmit = dom.form.querySelector('button[type="submit"]');
	const textoOriginal = btnSubmit.textContent;
	btnSubmit.textContent = 'Guardando en servidor...';
	btnSubmit.disabled = true;
	
	try {
		const formData = new FormData();
		formData.append('datos_tarjeta', JSON.stringify(state.cardData));

		const result = await apiRequest('crear_tarjeta', formData);

		alert(result.message);

	} catch (error) {
		alert('Error: ' + error.message);
		console.error('Error capturado en el catch:', error);
	} finally { //Sí o sí sucede, aun si no se completó lo del try (que se vaya al catch)
		btnSubmit.textContent = textoOriginal;
		btnSubmit.disabled = false;
	}
};

/**
 *  LOGICA DE LA GALERIA (Consumo y renderizado)
 */
const loadGalleryData = async () => {
	dom.galleryContainer.innerHTML = '<p class="status-msg status-loading">Cargando tarjetas...</p>'

	try {
		const result = await apiRequest('listar_tarjetas');

		const tarjetas = result.data || [];

		if (tarjetas.length === 0) {
			throw new Error('La galeria esta vacia')
		}

		dom.galleryContainer.innerHTML = '';

		tarjetas.forEach(tarjeta => {
            const card = document.createElement('article');
            card.className = 'card';
            const header = document.createElement('div');
            header.className = 'card-header';
            header.style.backgroundColor = /^#[0-9a-f]{6}$/i.test(tarjeta.color) ? tarjeta.color : '#3b82f6';
            const avatar = document.createElement('img');
            avatar.className = 'avatar';
            avatar.src = tarjeta.avatarUrl;
            avatar.alt = 'Avatar de ' + tarjeta.name;
            const body = document.createElement('div');
            body.className = 'card-body';
            const name = document.createElement('h3');
            name.textContent = tarjeta.name;
            const bio = document.createElement('p');
            bio.textContent = tarjeta.bio;
            body.append(name, bio);
            card.append(header, avatar, body);
            dom.galleryContainer.appendChild(card);
		});

	} catch (error) {
		dom.galleryContainer.textContent = error.message;
	}
}

/**
 * ENRUTADOR BASADO EN HASH (el corazión de la SPA)
 */
const handleRouting = () => {
	let currentHash = window.location.hash || '#/login';

	//Guardian de rutas
	//Si no está logueado y la ruta no es login, fuerza el redireccionamiento
	if (!state.isAuthenticaded && currentHash !== '#/login') {
		window.location.hash = '#/login';
		return;
	}

	//Logica de resaltado en la navegación
	dom.navLinks.forEach(link => {
		if(link.getAttribute('href') === currentHash) {
			link.classList.add('active');
		} else {
			link.classList.remove('active');
		}
	});

	//Ocultar obsolutamente todas las vistas
	dom.viewCreate.classList.remove('active');
	dom.viewCreate.style.display = 'none';
	dom.viewGallery.classList.remove('active');
	dom.viewGallery.style.display = 'none';
	dom.viewAuth.classList.remove('active');
	dom.viewAuth.style.display = 'none';
	//Mostrar únicamente la vista solicitada (y permitida)
	if(currentHash === '#/galeria') {
		dom.viewGallery.style.display = 'block';
		setTimeout(() => dom.viewGallery.classList.add('active'), 10);

		loadGalleryData();
	} else if (currentHash === '#/crear') {
		dom.viewCreate.style.display = 'block';
		setTimeout(() => dom.viewCreate.classList.add('active'), 10);
	} else {
		//Vista predeterminada (Login/Registro)
		dom.viewAuth.style.display = 'block';
		setTimeout(() => dom.viewAuth.classList.add('active'), 10);
	}
};

/**
 * Inicialización de la aplicación
 */
document.addEventListener('DOMContentLoaded', async () => {
	initAvatarSelector(); //Inicializamos la cuadricula de imagenes
	setupManualEvents();

	setupAuthEvents(); // Se inicializan los eventos de las pestañas
	setupRegistroEvents(); //Para guardar usuarios (función de registro)
	
	dom.btnFetch.addEventListener('click', () => {
		const username = dom.inputSearch.value.trim();
		fetchGitHubData(username);
	});

	dom.inputSearch.addEventListener('keypress', (e) => {
		if (e.key === 'Enter') {
			e.preventDefault();
			dom.btnFetch.click();
		} 
	});

	renderCard();
	dom.btnReloadGallery.addEventListener('click', loadGalleryData);
	window.addEventListener('hashchange', handleRouting);
    await setupSession();
	handleRouting();
});


async function apiRequest(action, body) {
    const response = await fetch(API_ENDPOINT + '?action=' + action, {
        method: body ? 'POST' : 'GET', body, credentials: 'same-origin'
    });
    let result;
    try { result = await response.json(); }
    catch { throw new Error('El servidor no ejecutó PHP. Abre la app desde un servidor PHP, no con Live Server ni como archivo.'); }
    if (!response.ok) {
        if (response.status === 401 && action !== 'iniciar_sesion') { setSession(null); location.hash = '#/login'; }
        throw new Error(result.error || 'No se pudo completar la solicitud.');
    }
    return result;
}
function setSession(user) {
    state.usuarioActual = user;
    state.isAuthenticaded = Boolean(user);
    [dom.navCrear, dom.navGaleria, dom.navLogout].forEach(link => link.style.display = user ? '' : 'none');
    dom.navLogin.style.display = user ? 'none' : '';
}
async function setupSession() {
    dom.formLogin.addEventListener('submit', async e => {
        e.preventDefault();
        const button = dom.formLogin.querySelector('button[type="submit"]');
        button.disabled = true;
        try {
            const data = new FormData();
            data.set('email', document.getElementById('login-email').value.trim());
            data.set('password', document.getElementById('login-password').value);
            const result = await apiRequest('iniciar_sesion', data);
            setSession(result.data);
            dom.formLogin.reset();
            location.hash = '#/crear';
        } catch (error) { alert(error.message); }
        finally { button.disabled = false; }
    });
    dom.navLogout.addEventListener('click', async e => {
        e.preventDefault();
        try {
            await apiRequest('cerrar_sesion', new FormData());
            setSession(null);
            state.cardData = { name: '', bio: '', avatarUrl: 'src/assets/avatar-0.svg', color: '#3b82f6' };
            dom.galleryContainer.replaceChildren();
            renderCard();
            location.hash = '#/login';
            handleRouting();
        } catch (error) { alert(error.message); }
    });
    try { setSession((await apiRequest('sesion')).data); }
    catch (error) { setSession(null); alert(error.message); }
}
