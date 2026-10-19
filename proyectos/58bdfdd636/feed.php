<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <meta name="description" content="MusicMad – La comunidad para compartir música, encontrar músicos y crear bandas.">
    <title>Comunidad | MusicMad</title>

    <!-- Progressive Web App -->
    <link rel="manifest" href="manifest.json">
    <meta name="theme-color" content="#3a2416">
    <meta name="mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-title" content="MusicMad">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
    <link rel="apple-touch-icon" href="img/icon-192.png">
    <link rel="icon" type="image/png" sizes="192x192" href="img/icon-192.png">

    <link rel="stylesheet" href="CSS/app.css">
    <link rel="stylesheet" href="CSS/pwa.css">
    <link rel="stylesheet" href="CSS/social.css">
    <script src="js/app.js" defer></script>
    <script src="js/pwa.js" defer></script>
</head>
<body>
<header class="navbar">
  <div class="navbar-inner">
    <a href="index.php" class="brand">
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#3a2416"/>
        <path d="M5 24V8L11 18L16 8L21 18L27 8V24" fill="none" stroke="#d2a679"
              stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      MusicMad
    </a>

    <button class="nav-toggle" id="navToggle" type="button" aria-label="Menú" aria-expanded="false">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
    </button>

    <nav class="nav-links" id="navLinks">
      <a href="feed.php" class="active">Comunidad</a>
      <a href="busco.php" class="">Se busca</a>
      <a href="bandas.php" class="">Bandas</a>
      <a href="index.php#nosotros">Acerca de MusicMad</a>

              <a href="mensajes.php" class="">Mensajes</a>
        <a href="notificaciones.php" class="" aria-label="Notificaciones">🔔</a>
        <a href="perfil.php" class="">
          <img class="nav-avatar" src="img/avatares/musicos/m0.svg" alt="">
          The Emiliano        </a>
        <a href="logout.php">Cerrar sesión</a>
      
      <!-- Lo muestra js/pwa.js solo cuando se puede instalar -->
      <a href="#" data-pwa-install hidden onclick="return false;">⬇ Instalar app</a>
    </nav>
  </div>
</header>
<main class="container">
  <div class="social-grid">

    <section class="social-main">
      
      <form method="POST" action="social-accion.php" class="card composer" enctype="multipart/form-data">
        <input type="hidden" name="csrf" value="aef4dfc0b17baa7c516c9aedb1fda67cbad417497cfb1852527ffdde72a707b4">        <input type="hidden" name="accion" value="publicar">
        <input type="hidden" name="volver" value="feed.php">
        <div class="composer-top">
          <img src="img/avatares/musicos/m0.svg" alt="" class="post-avatar">
          <input type="text" name="titulo" maxlength="120" required
                 placeholder="¿Qué estás tocando, The Emiliano?">
        </div>
        <textarea name="texto" maxlength="1000" rows="3" placeholder="Cuenta algo sobre tu canción, tu proceso o lo que buscas…"></textarea>
        <input type="text" name="enlace" maxlength="300" inputmode="url"
               placeholder="Enlace (https://…) de YouTube, Spotify, SoundCloud… (opcional)">
        <label class="audio-pick">
          <span>🎙️ Subir audio propio <small>(MP3, M4A, OGG o WAV · máx. 8 MB)</small></span>
          <input type="file" name="audio" accept=".mp3,.m4a,.ogg,.wav,audio/*">
        </label>
        <div class="composer-fila">
          <select name="tipo" aria-label="Tipo de publicación">
                          <option value="cancion">🎵 Canción</option>
                          <option value="cover">🎤 Cover</option>
                          <option value="demo">🎧 Demo / beat</option>
                          <option value="letra">📝 Letra / composición</option>
                          <option value="texto">💬 Publicación</option>
                      </select>
          <select name="genero" aria-label="Género">
            <option value="">Género (opcional)</option>
                          <option value="Rock">Rock</option>
                          <option value="Pop">Pop</option>
                          <option value="Jazz">Jazz</option>
                          <option value="Blues">Blues</option>
                          <option value="Clásica">Clásica</option>
                          <option value="Folk">Folk</option>
                          <option value="Regional mexicano">Regional mexicano</option>
                          <option value="Hip-hop / Rap">Hip-hop / Rap</option>
                          <option value="Electrónica">Electrónica</option>
                          <option value="Metal">Metal</option>
                          <option value="Reggae">Reggae</option>
                          <option value="Salsa / Latina">Salsa / Latina</option>
                          <option value="Otro">Otro</option>
                      </select>
          <button type="submit" class="btn btn-primary">Publicar</button>
        </div>
      </form>

      <form method="GET" class="filtros" id="filtros">
        <div class="tabs-mini" role="tablist">
          <button type="submit" name="ver" value="todo" class="active">Para ti</button>
          <button type="submit" name="ver" value="siguiendo" class="">Siguiendo</button>
        </div>
        <select name="genero" onchange="this.form.submit()" aria-label="Filtrar por género">
          <option value="">Todos los géneros</option>
                      <option value="Rock" >Rock</option>
                      <option value="Pop" >Pop</option>
                      <option value="Jazz" >Jazz</option>
                      <option value="Blues" >Blues</option>
                      <option value="Clásica" >Clásica</option>
                      <option value="Folk" >Folk</option>
                      <option value="Regional mexicano" >Regional mexicano</option>
                      <option value="Hip-hop / Rap" >Hip-hop / Rap</option>
                      <option value="Electrónica" >Electrónica</option>
                      <option value="Metal" >Metal</option>
                      <option value="Reggae" >Reggae</option>
                      <option value="Salsa / Latina" >Salsa / Latina</option>
                      <option value="Otro" >Otro</option>
                  </select>
        <select name="tipo" onchange="this.form.submit()" aria-label="Filtrar por tipo">
          <option value="">Todo tipo</option>
                      <option value="cancion" >🎵 Canción</option>
                      <option value="cover" >🎤 Cover</option>
                      <option value="demo" >🎧 Demo / beat</option>
                      <option value="letra" >📝 Letra / composición</option>
                      <option value="texto" >💬 Publicación</option>
                  </select>
      </form>

              <div class="card vacio">
          <p><strong>Aquí todavía no hay nada.</strong></p>
          <p>¡Sé el primero en compartir algo con la comunidad!</p>
        </div>
      
          </section>

    <aside class="social-side">
      <section class="card mini-perfil">
        <a href="musico.php?id=7" class="mini-perfil-top">
          <img src="img/avatares/musicos/m0.svg" alt="" class="post-avatar grande">
          <span>
            <strong>The Emiliano 18</strong>
            <small>Agrega tu instrumento en tu perfil</small>
          </span>
        </a>
        <ul class="stats">
          <li><strong>0</strong> publicaciones</li>
          <li><strong>0</strong> seguidores</li>
          <li><strong>0</strong> aplausos</li>
        </ul>
        <a href="perfil.php" class="btn btn-ghost btn-sm btn-full">Editar perfil</a>
      </section>

              <section class="card sugeridos">
          <h3>Músicos para seguir</h3>
          <ul>
                          <li>
                <a href="musico.php?id=2" class="sug-info">
                  <img src="img/avatares/musicos/m6.svg" alt="" class="post-avatar">
                  <span><strong>dorian Emiliano Rivera</strong>
                    <small>Músico</small></span>
                </a>
                <form method="POST" action="social-accion.php">
                  <input type="hidden" name="csrf" value="aef4dfc0b17baa7c516c9aedb1fda67cbad417497cfb1852527ffdde72a707b4">                  <input type="hidden" name="accion" value="seguir">
                  <input type="hidden" name="usuario" value="2">
                  <input type="hidden" name="volver" value="feed.php">
                  <button type="submit" class="btn btn-accent btn-sm">Seguir</button>
                </form>
              </li>
                          <li>
                <a href="musico.php?id=1" class="sug-info">
                  <img src="img/avatares/musicos/m0.svg" alt="" class="post-avatar">
                  <span><strong>Administrador MusicMad</strong>
                    <small>Músico</small></span>
                </a>
                <form method="POST" action="social-accion.php">
                  <input type="hidden" name="csrf" value="aef4dfc0b17baa7c516c9aedb1fda67cbad417497cfb1852527ffdde72a707b4">                  <input type="hidden" name="accion" value="seguir">
                  <input type="hidden" name="usuario" value="1">
                  <input type="hidden" name="volver" value="feed.php">
                  <button type="submit" class="btn btn-accent btn-sm">Seguir</button>
                </form>
              </li>
                      </ul>
        </section>
      
    </aside>

  </div>
</main>
<footer class="footer"><small>2026 &copy; MusicMad</small></footer>
</body>
</html>
