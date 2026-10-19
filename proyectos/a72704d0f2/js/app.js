/**
 * ESTADO GLOBAL
 */
const state = {
	isAuthenticated: false, //controla el acceso a las rutas protegidas 
	usuarioActual:null,     //guardará la informacion del usuario en sesión
		
	cardData: {
		name: '',
		bio: '',
		avatarUrl: 'src/assets/Avatares0.png', // Avatar por defecto
		color: '#3b82f6' 
	}
};

/**
 * REFERENCIAS AL DOM
 */
const dom = {
	inputName: document.getElementById('input-name'),
	inputBio: document.getElementById('input-bio'),
	inputColor: document.getElementById('input-color'),
	form: document.getElementById('profile-form'),
	avatarSelector: document.getElementById('avatar-selector'),
	previewName: document.getElementById('name-preview'),
	previewBio: document.getElementById('bio-preview'),
	previewAvatar: document.getElementById('avatar-preview'),
	previewHeader: document.getElementById('preview-header'),
	viewCreate: document.getElementById('view-create'),
	viewGallery: document.getElementById('view-gallery'),
	navLinks: document.querySelectorAll('.nav-link'),
	inputSearch: document.getElementById('github-search'),
	btnFetch: document.getElementById('btn-fetch'),
	apiStatus: document.getElementById('api-status'),
	galleryContainer: document.getElementById('gallery-container'),
	btnReloadGallery: document.getElementById('btn-reload-gallery'),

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
 * EVENTOS SWITH PESTAÑAS (Nueva función)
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

const API_ENDPOINT = 'api/index.php';
/**
 * GENERADOR DE SELECTOR DE AVATARES
 * Crea los 12 elementos <img> dinamicamente.
 */
const initAvatarSelector = () => {
	const totalAvatares = 10;
	for(let i = 0; i < totalAvatares; i++) {
		const rutaImagen = `src/assets/Avatares${i}.png`;
		const img = document.createElement('img');
		img.src = rutaImagen;
		img.alt = `Avatar ${i}`;
		img.className = 'avatar-option';
		img.dataset.url = rutaImagen;

		img.addEventListener('click', () => {
			state.cardData.avatarUrl = rutaImagen;
			renderCard(); //forzar renderizado
		});
		dom.avatarSelector.appendChild(img);
	}
}

/**
 * CONSUMO DE API (Github)
 */
const fetchGithubData = async (username) => {
	if (!username) return;
	dom.apiStatus.textContent = 'Buscando usuario en Github...';
	dom.apiStatus.className = 'status-msg status-loading';
	dom.btnFetch.disabled = true;
	try {
		const response = await fetch(`https://api.github.com/users/${username}`);
		if (!response.ok) throw new Error('Usuario no encontrado');
		const  data = await response.json();

		state.cardData.name = data.name || data.login;
		state.cardData.bio = data.bio || 'Este usuario no tiene biografía pública.';
		state.cardData.avatarUrl = data.avatar_url;

		renderCard();

		dom.apiStatus.textContent = '¡Datos cargados correctamente!';
		dom.apiStatus.className = 'status-msg status-success';

	} catch (error) {
		dom.apiStatus.textContent = error.message;
		dom.apiStatus.className = 'status-msg status-error';
	} finally {
		dom.btnFetch.disabled = false;
		setTimeout(() => dom.apiStatus.textContent = '', 3000);
	}
};

/**
 * FUNCION DE RENDERIZADO (reactividad)
 */
const renderCard = () => {
	dom.previewName.textContent = state.cardData.name || 'Nombre Apellido';
	dom.previewBio.textContent = state.cardData.bio || 'La biografía aparecerá aquí...';
	dom.previewAvatar.src = state.cardData.avatarUrl;
	dom.previewHeader.style.backgroundColor = state.cardData.color;
	dom.inputName.value = state.cardData.name;
	dom.inputBio.value = state.cardData.bio;
	dom.inputColor.value = state.cardData.color;
	//Actualizar visualmente qué avatar está seleccionado en la cuadriculo
	const avatares = dom.avatarSelector.querySelectorAll('.avatar-option');
	avatares.forEach(img => {
		if (img.dataset.url === state.cardData.avatarUrl) {
			img.classList.add('avatar-option-selected');
		} else {
			img.classList.remove('avatar-option-selected');
		}
	})
}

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
		saveCardsToServer();
	});
}


/**
 * CONSUMO DE API INTERNA (Guardar en el servidor)
 */
const saveCardsToServer = async () => {
	if(!state.cardData.name.trim()) {
		alert('Por favor, ingresa un nombre para la tarjeta');
		return;
	}

	const btnSubmit = dom.form.querySelector('button[type="submit"]');
	const textoOriginal = btnSubmit.textContent;
	btnSubmit.textContent = 'Guardando en el servidor...';
	btnSubmit.disabled = true;

	try {
		const formData = new FormData();
		formData.append('datos_tarjeta', JSON.stringify(state.cardData));

		const response = await fetch(`${API_ENDPOINT}?action=crear_tarjeta`, {
			method: 'POST',
			body: formData
		});

		const textoCrudo = await response.text();
		console.log('Respuesta cruda del servidor: ', textoCrudo);

		// Como PHP ahora siempre devuelve JSON, lo parseamos directamente
		const result = JSON.parse(textoCrudo);

		if(!response.ok) {
			//Lanzamos el error específico que nos mando PHP
			throw new Error(result.message || 'El servidor rechazó la petición');
		}

		alert(result.message);
	} catch (error) {
		alert('Error: ' + error.message);
		console.error('Error capturado en el catch: ', error);
	} finally {
		btnSubmit.textContent = textoOriginal;
		btnSubmit.disabled = false;
	}
};

/**
 * LÓGICA DE LA GALERÍA (Consumo y Renderizado)
 */
const loadGalleryData = async () => {
	dom.galleryContainer.innerHTML = '<p class="status-msg status-loading">Cargando tarjetas...</p>';

	try {
		const response = await fetch(`${API_ENDPOINT}?action=listar_tarjetas&t=${Date.now()}`);
		const result = await response.json();

		if (!response.ok) {
			throw new Error(result.message || 'error al obtener las tarjetas.');
		}

		const tarjetas = result.data || [];

		if (tarjetas.length === 0) {
			throw new Error('La galería está vacía.');
		}

		dom.galleryContainer.innerHTML = '';

		tarjetas.reverse().forEach(tarjeta => {
			const cardHTML = `
				<article class="card">
				 	<div class="card-header" style="background-color: ${tarjeta.color}"></div>
					<img src="${tarjeta.avatarUrl}" alt="Avatar de ${tarjeta.name}" class="avatar">
					<div class="card-body">
						<h3>${tarjeta.name}</h3>
						<p style="font-size: 0.95rem; color: #64748b;">${tarjeta.bio}</p>
					</div>
				</article>
			`;

			dom.galleryContainer.insertAdjacentHTML('beforeend', cardHTML);
		});
	} catch (error) {
		dom.galleryContainer.innerHTML = `<p class="status-msg status-error">${error.message}</p>`;
	}
};

/**
 * ENRUTADOR BASADO EN HASH (El corazón de la SPA)
 */
const handleRouting = () => {
    let currentHash = window.location.hash || '#/login';

	// GUARDIÁN DE RUTAS
    // Si no está logueado y la ruta no es login, fuerza el redireccionamiento
    if (!state.isAuthenticated && currentHash !== '#/login') {
        window.location.hash = '#/login';
        return;
    }

    dom.navLinks.forEach(link => {
        if (link.getAttribute('href') === currentHash) {
            link.classList.add("active");
        } else {
            link.classList.remove('active');
        }
    });

	//ocultar todas las vistas 


    // Ocultar absolutamente todas las vistas
    dom.viewCreate.classList.remove('active');
    dom.viewCreate.style.display = 'none';
    dom.viewGallery.classList.remove('active');
    dom.viewGallery.style.display = 'none';
    dom.viewAuth.classList.remove('active');
    dom.viewAuth.style.display = 'none';

     // Mostrar únicamente la vista solicitada (y permitida)
    if (currentHash === '#/galeria') {
        dom.viewGallery.style.display = 'block';
        setTimeout(() => dom.viewGallery.classList.add('active'), 10);
        loadGalleryData();
    } else if (currentHash === '#/crear') {
        dom.viewCreate.style.display = 'block';
        setTimeout(() => dom.viewCreate.classList.add('active'), 10);
    } else {
        // Vista predeterminada (Login/Registro)
        dom.viewAuth.style.display = 'block';
        setTimeout(() => dom.viewAuth.classList.add('active'), 10);
    }
};

/**
 * INICIALIZACION DE LA APLICACION
 */
document.addEventListener('DOMContentLoaded', () => {
	initAvatarSelector(); // Inicializamos la cuadricula de imagenes
	setupManualEvents();
	setupAuthEvents(); // Pestañas Login / Registro se inicializan

	dom.btnFetch.addEventListener('click', () => {
		const username = dom.inputSearch.value.trim();
		fetchGithubData(username);
	});

	dom.inputSearch.addEventListener('keypress', (e) => {
		if(e.key === 'Enter') {
			e.preventDefault();
			dom.btnFetch.click();
		}
	});

	renderCard();
	dom.btnReloadGallery.addEventListener('click', loadGalleryData);

	// Conectamos el router: reacciona a cambios de #hash y al cargar la página
	window.addEventListener('hashchange', handleRouting);
	handleRouting();
});