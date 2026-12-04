    /**
     * ============================================================================
     * OMNIPULSE - ANALIZADOR MUSICAL MULTIPLATAFORMA 100% LOCAL (INDEXEDDB)
     * ============================================================================
     */

    // ----------------------------------------------------------------------------
    // 0. SISTEMA DE INTERNACIONALIZACIÓN (ES / EN / DE / AR + RTL)
    // ----------------------------------------------------------------------------
    const LOCALE_MAP = {
      es: 'es-ES',
      en: 'en-US',
      de: 'de-DE',
      ar: 'ar-EG'
    };

    const I18N = {
      es: {
        'meta.title': 'OmniPulse · Tu Universo Musical Unificado',
        'nav.overview': 'Resumen',
        'nav.charts': 'Gráficas & Reloj 24h',
        'nav.artists': 'Artistas & Canciones',
        'nav.import': 'Importar Datos',
        'mnav.overview': 'Resumen',
        'mnav.charts': 'Gráficas',
        'mnav.artists': 'Artistas',
        'mnav.import': 'Importar',
        'sidebar.vault': 'Bóveda Local',
        'sidebar.install': 'Instalar como App en móvil',
        'sidebar.installShort': 'Instalar como App',
        'sidebar.privacy': '100% Privado · Procesado en tu dispositivo',
        'sidebar.back': 'Volver a Raw Proyect',
        'search.placeholder': 'Buscar artista o tema...',
        'filter.all': 'Todas',
        'period.all': 'Todo el historial',
        'period.12m': 'Últimos 12 meses',
        'period.6m': 'Últimos 6 meses',
        'period.30d': 'Últimos 30 días',
        'period.year': 'Por Año específico',
        'period.yearPrefix': 'Año {year}',
        'period.filteredCount': '{period} · {count} reproducciones filtradas',
        'empty.title': 'Tu historial musical de todas tus apps, en un solo lugar',
        'empty.desc': 'Combina reproducciones de <strong class="text-white">Spotify</strong>, <strong class="text-white">Apple Music</strong>, <strong class="text-white">YouTube / YT Music</strong> y <strong class="text-white">Amazon Music</strong>. Sin servidores externos ni registro: todo se procesa en tu navegador.',
        'empty.connectCta': 'Conectar plataformas',
        'empty.cta': 'Importar mis archivos JSON / CSV',
        'kpi.historic': 'histórico',
        'kpi.plays': 'reproducciones totales',
        'kpi.min': 'min',
        'kpi.hoursSub': '{hours} horas acumuladas',
        'kpi.tracksSub': '{count} canciones distintas',
        'kpi.platforms': 'plataformas activas',
        'overview.platTitle': 'Distribución por Plataforma',
        'overview.platSub': 'Peso real de cada servicio en tu historial filtrado',
        'overview.genreTitle': 'Géneros y Estilos',
        'overview.genreEmpty': 'Sin datos suficientes para calcular géneros.',
        'overview.genreHighlight': 'Tu género principal es <span class="text-[#1DB954] font-bold">{genre}</span>, presente en el <strong class="text-white">{pct}%</strong> de tu actividad',
        'overview.topArtists': 'Top Artistas',
        'overview.topArtistsSub': 'Toca un artista para abrir su ficha completa',
        'overview.topTracks': 'Top Canciones',
        'overview.topTracksSub': 'Tus temas más reproducidos entre plataformas',
        'common.seeAll': 'Ver todos',
        'common.seeAllTracks': 'Ver todas',
        'common.noArtists': 'No hay artistas en este filtro.',
        'common.noTracks': 'No hay canciones en este filtro.',
        'common.reprodShort': 'reprod.',
        'common.minShort': 'min',
        'charts.clockTitle': 'Listening Clock · Reloj 24h',
        'charts.clockPeak': 'Tu hora más activa es a las <strong class="text-[#1DB954]">{hour}:00h</strong> ({count} reproducciones)',
        'charts.clockPrompt': 'Selecciona una franja horaria en el reloj',
        'charts.clockDetail': 'Franja <strong class="text-white">{range}</strong> · <strong class="text-[#1DB954]">{count}</strong> reproducciones acumuladas',
        'charts.yearlyTitle': 'Actividad por Año',
        'charts.yearlySub': 'Toca cualquier barra anual para filtrar todo el panel',
        'charts.yearlyEmpty': 'Sin datos anuales',
        'charts.weekdayTitle': 'Ritmo Semanal',
        'charts.weekdaySub': 'Distribución de tus reproducciones de lunes a domingo',
        'charts.weekdays': ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
        'artists.top50Title': 'Top 50 Artistas',
        'artists.top50Sub': 'Pulsa para ver ficha y crear OmniPulsed',
        'tracks.top50Title': 'Top 50 Canciones',
        'tracks.top50Sub': 'Temas más repetidos en el periodo',
        'sort.plays': 'Por reproducciones',
        'sort.minutes': 'Por minutos',
        'wrapped.badge': '✦ Resumen Compartible',
        'wrapped.title': 'Tu OmniPulsed',
        'wrapped.sub': 'Personaliza tu tarjeta con estadísticas reales de todas tus plataformas y descárgala en alta definición.',
        'wrapped.step1': '1. Periodo a resumir',
        'wrapped.periodAll': 'Todo el histórico completo',
        'wrapped.period12m': 'Último año (12 meses)',
        'wrapped.period6m': 'Últimos 6 meses',
        'wrapped.periodYear': 'Año {year}',
        'wrapped.step2': '2. Tipo de tarjeta',
        'wrapped.modeArtist': 'Artista Destacado',
        'wrapped.modeTop': 'Top 5 / Top 10',
        'wrapped.selectArtist': 'Selecciona artista (Top 10 del periodo)',
        'wrapped.noArtistsPeriod': 'Sin datos en este periodo',
        'wrapped.rankCount': 'Cantidad en el ranking',
        'wrapped.rankCat': 'Categoría del ranking',
        'wrapped.catArtists': 'Top Artistas',
        'wrapped.catTracks': 'Top Canciones',
        'wrapped.step3': '3. Formato de exportación',
        'wrapped.fmtStory': 'Stories 9:16',
        'wrapped.fmtSquare': 'Cuadrado 1:1',
        'wrapped.step4': '4. Estilo de color',
        'wrapped.themeGreen': 'Verde',
        'wrapped.themeNeon': 'Neón',
        'wrapped.themeGold': 'Dorado',
        'wrapped.download': 'Descargar PNG',
        'wrapped.share': 'Compartir',
        'wrapped.preview': 'Vista previa en alta resolución',
        'wrapped.canvasAll': 'TODO EL HISTÓRICO',
        'wrapped.canvas12m': 'ÚLTIMOS 12 MESES',
        'wrapped.canvas6m': 'ÚLTIMOS 6 MESES',
        'wrapped.canvasYear': 'EDICIÓN {year}',
        'wrapped.canvasEmpty': 'Importa tus datos para generar tu OmniPulsed',
        'wrapped.canvasRank1': '★ TU ARTISTA #1 INDISCUTIBLE',
        'wrapped.canvasRankN': '★ TOP #{pos} EN TU RANKING',
        'wrapped.canvasMins': 'MINUTOS ESCUCHADOS',
        'wrapped.canvasPlays': 'REPRODUCCIONES TOTALES',
        'wrapped.canvasShare': 'DE TU ESCUCHA TOTAL',
        'wrapped.canvasMainPlat': 'PLATAFORMA PRINCIPAL',
        'wrapped.canvasMultiPlat': 'Multiplataforma',
        'wrapped.canvasFavTrack': 'TU CANCIÓN FAVORITA DE ESTE ARTISTA',
        'wrapped.canvasTopArtists': 'Mi Top {count} Artistas',
        'wrapped.canvasTopTracks': 'Mi Top {count} Canciones',
        'wrapped.canvasFooterStats': '{mins} min · {plays} reproducciones',
        'wrapped.canvasSources': 'Fuentes: {sources}',
        'wrapped.shareTitle': 'Mi OmniPulsed',
        'wrapped.shareText': 'Mis estadísticas musicales multiplataforma en OmniPulse',
        'import.title': 'Importador Universal Multiplataforma',
        'import.sub': 'Arrastra tus archivos JSON o CSV de cualquier plataforma. Deduplicación automática en IndexedDB.',
        'import.dropTitle': 'Toca para seleccionar o arrastra aquí tus archivos',
        'import.dropSub': 'Admite múltiples archivos <code class="text-zinc-200">.json</code> y <code class="text-zinc-200">.csv</code> simultáneamente',
        'import.analyzing': 'Analizando archivos...',
        'import.processing': 'Procesando {name}...',
        'import.saving': 'Guardando en bóveda IndexedDB...',
        'import.done': '¡Sincronización completada!',
        'import.summary': 'Se procesaron {count} reproducciones válidas desde {files} archivo(s).',
        'import.fmtSpotify': 'Archivos <code class="text-zinc-200">Streaming_History_Audio_*.json</code> o <code class="text-zinc-200">StreamingHistory*.json</code> del paquete de privacidad de Spotify.',
        'import.fmtApple': 'Archivos <code class="text-zinc-200">Apple Music Play Activity.csv</code> o <code class="text-zinc-200">Play History Daily Tracks.csv</code> de privacy.apple.com.',
        'import.fmtYoutube': 'Archivo <code class="text-zinc-200">watch-history.json</code> descargado desde Google Takeout en formato JSON.',
        'import.fmtAmazon': 'Historial de reproducción exportado desde la solicitud de datos de privacidad de Amazon (<code class="text-zinc-200">.csv</code> o <code class="text-zinc-200">.json</code>).',
        'import.vaultCountLabel': 'Registros guardados localmente:',
        'import.exportBtn': 'Exportar Copia JSON',
        'import.clearBtn': 'Vaciar Bóveda Local',
        'artistModal.rankPill': '#{rank} Histórico',
        'artistModal.mins': 'minutos escuchados',
        'artistModal.rankSub': 'de tus artistas más oídos',
        'artistModal.shareSub': 'de tu escucha total',
        'artistModal.platTitle': 'Reproducciones por Plataforma',
        'artistModal.tracksHeading': 'Tus canciones más escuchadas de {artist}',
        'artistModal.playsLong': '{count} reproducciones',
        'artistModal.createCard': 'Crear tarjeta OmniPulsed de este artista',
        'install.title': 'Instalar OmniPulse como App',
        'install.intro': 'OmniPulse está diseñado como Progressive Web App (PWA) para funcionar a pantalla completa en tu teléfono sin barras de navegador:',
        'install.iosTitle': 'En iPhone / iPad (Safari):',
        'install.ios1': 'Abre este archivo o enlace en <strong>Safari</strong>.',
        'install.ios2': 'Toca el botón <strong>Compartir</strong> (cuadrado con flecha hacia arriba).',
        'install.ios3': 'Selecciona <strong>"Añadir a pantalla de inicio"</strong> y pulsa Añadir.',
        'install.androidTitle': 'En Android (Chrome / Edge / Brave):',
        'install.android1': 'Toca el menú de <strong>tres puntos (⋮)</strong> en la esquina superior derecha.',
        'install.android2': 'Pulsa en <strong>"Añadir a pantalla de inicio"</strong> o <strong>"Instalar aplicación"</strong>.',
        'install.done': 'Entendido',
        'confirmClear.title': '¿Vaciar bóveda local?',
        'confirmClear.desc': 'Se eliminarán todos los registros guardados en IndexedDB de este navegador. Tus archivos originales en tu dispositivo permanecerán intactos.',
        'confirmClear.cancel': 'Cancelar',
        'confirmClear.confirm': 'Sí, borrar todo',
        'tabTitle.overview': 'Resumen Global',
        'tabTitle.charts': 'Gráficas & Reloj 24h',
        'tabTitle.artists': 'Ranking Artistas & Canciones',
        'tabTitle.omnipulsed': 'OmniPulsed · Tarjetas Compartibles',
        'tabTitle.import': 'Importador Multiplataforma',
        'toast.filterYear': 'Filtrando por año {year}',
        'toast.downloaded': 'Imagen OmniPulsed descargada en PNG',
        'toast.shared': '¡OmniPulsed compartido!',
        'toast.importError': 'Error leyendo {name}',
        'toast.imported': '+{count} reproducciones importadas',
        'toast.vaultEmpty': 'La bóveda está vacía',
        'toast.backupDownloaded': 'Copia de seguridad descargada',
        'toast.vaultCleared': 'Bóveda local vaciada',
        'bridge.badge': '⚡ Puente Directo · Sin Registro',
        'bridge.title': 'Conectar Plataformas',
        'bridge.sub': 'Inicia sesión directamente en tu plataforma para descargar tu historial oficial y suéltalo aquí, o usa la conexión API avanzada.',
        'bridge.spotifyDesc': 'Inicia sesión en tu cuenta y descarga tu historial',
        'bridge.appleDesc': 'Inicia sesión con tu Apple ID para exportar tus datos',
        'bridge.youtubeDesc': 'Inicia sesión con Google para descargar tu historial',
        'bridge.amazonDesc': 'Inicia sesión en Amazon para solicitar tus datos',
        'bridge.ready': 'Acceso directo',
        'bridge.connected': 'Conectado',
        'bridge.loginSpotify': 'Iniciar sesión en Spotify ↗',
        'bridge.loginApple': 'Iniciar sesión en Apple ↗',
        'bridge.loginYoutube': 'Iniciar sesión en Google ↗',
        'bridge.loginAmazon': 'Iniciar sesión en Amazon ↗',
        'bridge.apiAdvanced': 'API',
        'bridge.directToast': 'Inicia sesión en {platform}, solicita o descarga tu historial y arrástralo abajo.',
        'bridge.syncNow': 'Sincronizar',
        'bridge.disconnect': 'Desconectar',
        'bridge.redirectLabel': 'Redirect URI para tu app:',
        'bridge.copyBtn': 'Copiar',
        'bridge.copied': 'Redirect URI copiada',
        'bridge.localNote': 'Se guarda solo en tu navegador (localStorage). Sin registro ni servidores externos.',
        'bridge.authorizeBtn': 'Autorizar y conectar',
        'bridge.modalTitleSpotify': 'Puente directo con Spotify (OAuth PKCE)',
        'bridge.modalDescSpotify': 'Introduce tu Spotify Client ID (de developer.spotify.com/dashboard) para autorizar la lectura de tus reproducciones recientes directamente desde tu navegador.',
        'bridge.modalTitleYoutube': 'Puente directo con YouTube (Google OAuth)',
        'bridge.modalDescYoutube': 'Introduce tu Google OAuth Client ID (con YouTube Data API v3 habilitada) para importar tus vídeos musicales marcados con Me gusta.',
        'bridge.modalTitleApple': 'Puente directo con Apple Music (MusicKit JS)',
        'bridge.modalDescApple': 'Introduce tu Apple Music Developer Token (JWT) para conectar MusicKit JS e importar tus pistas reproducidas recientemente.',
        'bridge.labelClientId': 'Client ID',
        'bridge.labelDevToken': 'Developer Token (JWT)',
        'bridge.missingCred': 'Introduce una credencial válida',
        'bridge.syncSuccess': '+{count} reproducciones sincronizadas desde {platform}',
        'bridge.syncEmpty': 'Conexión activa, sin nuevas reproducciones en {platform}',
        'bridge.syncError': 'Error al sincronizar con {platform}',
        'bridge.disconnectedToast': 'Desconectado de {platform}'
      },
      en: {
        'meta.title': 'OmniPulse · Your Unified Music Universe',
        'nav.overview': 'Overview',
        'nav.charts': 'Charts & 24h Clock',
        'nav.artists': 'Artists & Tracks',
        'nav.import': 'Import Data',
        'mnav.overview': 'Overview',
        'mnav.charts': 'Charts',
        'mnav.artists': 'Artists',
        'mnav.import': 'Import',
        'sidebar.vault': 'Local Vault',
        'sidebar.install': 'Install as Mobile App',
        'sidebar.installShort': 'Install as App',
        'sidebar.privacy': '100% Private · Processed on your device',
        'sidebar.back': 'Back to Raw Proyect',
        'search.placeholder': 'Search artist or track...',
        'filter.all': 'All',
        'period.all': 'All time',
        'period.12m': 'Last 12 months',
        'period.6m': 'Last 6 months',
        'period.30d': 'Last 30 days',
        'period.year': 'Specific Year',
        'period.yearPrefix': 'Year {year}',
        'period.filteredCount': '{period} · {count} filtered plays',
        'empty.title': 'Your music history from all your apps, in one place',
        'empty.desc': 'Combine plays from <strong class="text-white">Spotify</strong>, <strong class="text-white">Apple Music</strong>, <strong class="text-white">YouTube / YT Music</strong>, and <strong class="text-white">Amazon Music</strong>. No external servers or sign-up: everything runs locally in your browser.',
        'empty.connectCta': 'Connect platforms',
        'empty.cta': 'Import my JSON / CSV files',
        'kpi.historic': 'all-time',
        'kpi.plays': 'total plays',
        'kpi.min': 'min',
        'kpi.hoursSub': '{hours} total hours',
        'kpi.tracksSub': '{count} unique tracks',
        'kpi.platforms': 'active platforms',
        'overview.platTitle': 'Platform Distribution',
        'overview.platSub': 'Share of each service in your filtered history',
        'overview.genreTitle': 'Genres & Styles',
        'overview.genreEmpty': 'Not enough data to calculate genres.',
        'overview.genreHighlight': 'Your top genre is <span class="text-[#1DB954] font-bold">{genre}</span>, appearing in <strong class="text-white">{pct}%</strong> of your activity',
        'overview.topArtists': 'Top Artists',
        'overview.topArtistsSub': 'Tap an artist to view their full profile',
        'overview.topTracks': 'Top Tracks',
        'overview.topTracksSub': 'Your most played tracks across platforms',
        'common.seeAll': 'See all',
        'common.seeAllTracks': 'See all',
        'common.noArtists': 'No artists match this filter.',
        'common.noTracks': 'No tracks match this filter.',
        'common.reprodShort': 'plays',
        'common.minShort': 'min',
        'charts.clockTitle': 'Listening Clock · 24h',
        'charts.clockPeak': 'Your peak listening hour is <strong class="text-[#1DB954]">{hour}:00</strong> ({count} plays)',
        'charts.clockPrompt': 'Select an hour slice on the clock',
        'charts.clockDetail': 'Slot <strong class="text-white">{range}</strong> · <strong class="text-[#1DB954]">{count}</strong> total plays',
        'charts.yearlyTitle': 'Yearly Activity',
        'charts.yearlySub': 'Tap any year bar to filter the entire dashboard',
        'charts.yearlyEmpty': 'No yearly data',
        'charts.weekdayTitle': 'Weekly Rhythm',
        'charts.weekdaySub': 'Distribution of your plays from Monday to Sunday',
        'charts.weekdays': ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        'artists.top50Title': 'Top 50 Artists',
        'artists.top50Sub': 'Tap to view profile and create an OmniPulsed card',
        'tracks.top50Title': 'Top 50 Tracks',
        'tracks.top50Sub': 'Most repeated tracks in this period',
        'sort.plays': 'By plays',
        'sort.minutes': 'By minutes',
        'wrapped.badge': '✦ Shareable Summary',
        'wrapped.title': 'Your OmniPulsed',
        'wrapped.sub': 'Customize your card with real stats from all your platforms and download it in high resolution.',
        'wrapped.step1': '1. Timeframe',
        'wrapped.periodAll': 'Full all-time history',
        'wrapped.period12m': 'Last year (12 months)',
        'wrapped.period6m': 'Last 6 months',
        'wrapped.periodYear': 'Year {year}',
        'wrapped.step2': '2. Card type',
        'wrapped.modeArtist': 'Featured Artist',
        'wrapped.modeTop': 'Top 5 / Top 10',
        'wrapped.selectArtist': 'Select artist (Top 15 in period)',
        'wrapped.noArtistsPeriod': 'No data in this period',
        'wrapped.rankCount': 'Ranking size',
        'wrapped.rankCat': 'Ranking category',
        'wrapped.catArtists': 'Top Artists',
        'wrapped.catTracks': 'Top Tracks',
        'wrapped.step3': '3. Export format',
        'wrapped.fmtStory': 'Stories 9:16',
        'wrapped.fmtSquare': 'Square 1:1',
        'wrapped.step4': '4. Color theme',
        'wrapped.themeGreen': 'Emerald',
        'wrapped.themeNeon': 'Neon',
        'wrapped.themeGold': 'Gold',
        'wrapped.download': 'Download PNG',
        'wrapped.share': 'Share',
        'wrapped.preview': 'High-resolution preview',
        'wrapped.canvasAll': 'ALL-TIME HISTORY',
        'wrapped.canvas12m': 'LAST 12 MONTHS',
        'wrapped.canvas6m': 'LAST 6 MONTHS',
        'wrapped.canvasYear': '{year} EDITION',
        'wrapped.canvasEmpty': 'Import your data to generate your OmniPulsed',
        'wrapped.canvasRank1': '★ YOUR UNDISPUTED #1 ARTIST',
        'wrapped.canvasRankN': '★ TOP #{pos} IN YOUR RANKING',
        'wrapped.canvasMins': 'MINUTES LISTENED',
        'wrapped.canvasPlays': 'TOTAL PLAYS',
        'wrapped.canvasShare': 'OF YOUR TOTAL LISTENING',
        'wrapped.canvasMainPlat': 'MAIN PLATFORM',
        'wrapped.canvasMultiPlat': 'Multi-platform',
        'wrapped.canvasFavTrack': 'YOUR FAVORITE TRACK BY THIS ARTIST',
        'wrapped.canvasTopArtists': 'My Top {count} Artists',
        'wrapped.canvasTopTracks': 'My Top {count} Tracks',
        'wrapped.canvasFooterStats': '{mins} min · {plays} plays',
        'wrapped.canvasSources': 'Sources: {sources}',
        'wrapped.shareTitle': 'My OmniPulsed',
        'wrapped.shareText': 'My multi-platform music stats on OmniPulse',
        'import.title': 'Universal Multi-Platform Importer',
        'import.sub': 'Drag and drop your JSON or CSV files from any platform. Automatic deduplication in IndexedDB.',
        'import.dropTitle': 'Tap to select or drop your files here',
        'import.dropSub': 'Supports multiple <code class="text-zinc-200">.json</code> and <code class="text-zinc-200">.csv</code> files at once',
        'import.analyzing': 'Analyzing files...',
        'import.processing': 'Processing {name}...',
        'import.saving': 'Saving to IndexedDB vault...',
        'import.done': 'Sync completed!',
        'import.summary': 'Processed {count} valid plays from {files} file(s).',
        'import.fmtSpotify': 'Files <code class="text-zinc-200">Streaming_History_Audio_*.json</code> or <code class="text-zinc-200">StreamingHistory*.json</code> from your Spotify privacy export.',
        'import.fmtApple': 'Files <code class="text-zinc-200">Apple Music Play Activity.csv</code> or <code class="text-zinc-200">Play History Daily Tracks.csv</code> from privacy.apple.com.',
        'import.fmtYoutube': '<code class="text-zinc-200">watch-history.json</code> downloaded from Google Takeout in JSON format.',
        'import.fmtAmazon': 'Playback history exported from Amazon privacy data request (<code class="text-zinc-200">.csv</code> or <code class="text-zinc-200">.json</code>).',
        'import.vaultCountLabel': 'Locally stored records:',
        'import.exportBtn': 'Export JSON Backup',
        'import.clearBtn': 'Clear Local Vault',
        'artistModal.rankPill': '#{rank} All-Time',
        'artistModal.mins': 'minutes listened',
        'artistModal.rankSub': 'of your most played artists',
        'artistModal.shareSub': 'of your total listening',
        'artistModal.platTitle': 'Plays by Platform',
        'artistModal.tracksHeading': 'Your top tracks by {artist}',
        'artistModal.playsLong': '{count} plays',
        'artistModal.createCard': 'Create OmniPulsed card for this artist',
        'install.title': 'Install OmniPulse as App',
        'install.intro': 'OmniPulse is built as a Progressive Web App (PWA) to run full-screen on your phone without browser bars:',
        'install.iosTitle': 'On iPhone / iPad (Safari):',
        'install.ios1': 'Open this link in <strong>Safari</strong>.',
        'install.ios2': 'Tap the <strong>Share</strong> button (square with upward arrow).',
        'install.ios3': 'Select <strong>"Add to Home Screen"</strong> and tap Add.',
        'install.androidTitle': 'On Android (Chrome / Edge / Brave):',
        'install.android1': 'Tap the <strong>three-dot menu (⋮)</strong> in the top-right corner.',
        'install.android2': 'Tap <strong>"Add to Home screen"</strong> or <strong>"Install app"</strong>.',
        'install.done': 'Got it',
        'confirmClear.title': 'Clear local vault?',
        'confirmClear.desc': 'All records stored in this browser\'s IndexedDB will be deleted. Your original files on your device will remain untouched.',
        'confirmClear.cancel': 'Cancel',
        'confirmClear.confirm': 'Yes, delete all',
        'tabTitle.overview': 'Global Overview',
        'tabTitle.charts': 'Charts & 24h Clock',
        'tabTitle.artists': 'Artists & Tracks Ranking',
        'tabTitle.omnipulsed': 'OmniPulsed · Shareable Cards',
        'tabTitle.import': 'Multi-Platform Importer',
        'toast.filterYear': 'Filtering by year {year}',
        'toast.downloaded': 'OmniPulsed PNG downloaded',
        'toast.shared': 'OmniPulsed shared!',
        'toast.importError': 'Error reading {name}',
        'toast.imported': '+{count} plays imported',
        'toast.vaultEmpty': 'Vault is empty',
        'toast.backupDownloaded': 'Backup downloaded',
        'toast.vaultCleared': 'Local vault cleared',
        'bridge.badge': '⚡ Direct Bridge · No Sign-Up',
        'bridge.title': 'Connect Platforms',
        'bridge.sub': 'Sign in directly to your platform to download your official history and drop it below, or use the advanced API connection.',
        'bridge.spotifyDesc': 'Sign in to your account and download your history',
        'bridge.appleDesc': 'Sign in with your Apple ID to export your data',
        'bridge.youtubeDesc': 'Sign in with Google to download your history',
        'bridge.amazonDesc': 'Sign in to Amazon to request your data',
        'bridge.ready': 'Direct access',
        'bridge.connected': 'Connected',
        'bridge.loginSpotify': 'Sign in to Spotify ↗',
        'bridge.loginApple': 'Sign in to Apple ↗',
        'bridge.loginYoutube': 'Sign in to Google ↗',
        'bridge.loginAmazon': 'Sign in to Amazon ↗',
        'bridge.apiAdvanced': 'API',
        'bridge.directToast': 'Sign in to {platform}, download your history, and drop the file below.',
        'bridge.syncNow': 'Sync now',
        'bridge.disconnect': 'Disconnect',
        'bridge.redirectLabel': 'Redirect URI for your app:',
        'bridge.copyBtn': 'Copy',
        'bridge.copied': 'Redirect URI copied',
        'bridge.localNote': 'Stored only in your browser (localStorage). No sign-up or external servers.',
        'bridge.authorizeBtn': 'Authorize & connect',
        'bridge.modalTitleSpotify': 'Direct Bridge with Spotify (OAuth PKCE)',
        'bridge.modalDescSpotify': 'Enter your Spotify Client ID (from developer.spotify.com/dashboard) to authorize reading your recently played tracks directly in the browser.',
        'bridge.modalTitleYoutube': 'Direct Bridge with YouTube (Google OAuth)',
        'bridge.modalDescYoutube': 'Enter your Google OAuth Client ID (with YouTube Data API v3 enabled) to import your liked music videos.',
        'bridge.modalTitleApple': 'Direct Bridge with Apple Music (MusicKit JS)',
        'bridge.modalDescApple': 'Enter your Apple Music Developer Token (JWT) to connect MusicKit JS and import your recently played tracks.',
        'bridge.labelClientId': 'Client ID',
        'bridge.labelDevToken': 'Developer Token (JWT)',
        'bridge.missingCred': 'Please enter a valid credential',
        'bridge.syncSuccess': '+{count} plays synced from {platform}',
        'bridge.syncEmpty': 'Connected, no new plays found on {platform}',
        'bridge.syncError': 'Error syncing with {platform}',
        'bridge.disconnectedToast': 'Disconnected from {platform}'
      },
      de: {
        'meta.title': 'OmniPulse · Dein vereintes Musikuniversum',
        'nav.overview': 'Übersicht',
        'nav.charts': 'Diagramme & 24h-Uhr',
        'nav.artists': 'Künstler & Titel',
        'nav.import': 'Daten importieren',
        'mnav.overview': 'Übersicht',
        'mnav.charts': 'Diagramme',
        'mnav.artists': 'Künstler',
        'mnav.import': 'Import',
        'sidebar.vault': 'Lokaler Tresor',
        'sidebar.install': 'Als App installieren',
        'sidebar.installShort': 'Als App installieren',
        'sidebar.privacy': '100% Privat · Lokal auf deinem Gerät',
        'sidebar.back': 'Zurück zu Raw Proyect',
        'search.placeholder': 'Künstler oder Titel suchen...',
        'filter.all': 'Alle',
        'period.all': 'Gesamter Verlauf',
        'period.12m': 'Letzte 12 Monate',
        'period.6m': 'Letzte 6 Monate',
        'period.30d': 'Letzte 30 Tage',
        'period.year': 'Bestimmtes Jahr',
        'period.yearPrefix': 'Jahr {year}',
        'period.filteredCount': '{period} · {count} gefilterte Wiedergaben',
        'empty.title': 'Dein Musikverlauf aus all deinen Apps an einem Ort',
        'empty.desc': 'Kombiniere Wiedergaben von <strong class="text-white">Spotify</strong>, <strong class="text-white">Apple Music</strong>, <strong class="text-white">YouTube / YT Music</strong> und <strong class="text-white">Amazon Music</strong>. Ohne externe Server oder Registrierung: alles läuft lokal in deinem Browser.',
        'empty.connectCta': 'Plattformen verbinden',
        'empty.cta': 'Meine JSON / CSV-Dateien importieren',
        'kpi.historic': 'gesamt',
        'kpi.plays': 'Wiedergaben gesamt',
        'kpi.min': 'Min.',
        'kpi.hoursSub': '{hours} Stunden gesamt',
        'kpi.tracksSub': '{count} verschiedene Titel',
        'kpi.platforms': 'aktive Plattformen',
        'overview.platTitle': 'Plattformverteilung',
        'overview.platSub': 'Anteil jedes Dienstes in deinem gefilterten Verlauf',
        'overview.genreTitle': 'Genres & Stile',
        'overview.genreEmpty': 'Nicht genügend Daten zur Genre-Berechnung.',
        'overview.genreHighlight': 'Dein Top-Genre ist <span class="text-[#1DB954] font-bold">{genre}</span> mit <strong class="text-white">{pct}%</strong> deiner Aktivität',
        'overview.topArtists': 'Top-Künstler',
        'overview.topArtistsSub': 'Tippe auf einen Künstler für das vollständige Profil',
        'overview.topTracks': 'Top-Titel',
        'overview.topTracksSub': 'Deine meistgehörten Titel plattformübergreifend',
        'common.seeAll': 'Alle ansehen',
        'common.seeAllTracks': 'Alle ansehen',
        'common.noArtists': 'Keine Künstler in diesem Filter.',
        'common.noTracks': 'Keine Titel in diesem Filter.',
        'common.reprodShort': 'Wiederg.',
        'common.minShort': 'Min.',
        'charts.clockTitle': 'Listening Clock · 24h-Uhr',
        'charts.clockPeak': 'Deine aktivste Stunde ist um <strong class="text-[#1DB954]">{hour}:00 Uhr</strong> ({count} Wiedergaben)',
        'charts.clockPrompt': 'Wähle ein Zeitfenster auf der Uhr',
        'charts.clockDetail': 'Zeitraum <strong class="text-white">{range}</strong> · <strong class="text-[#1DB954]">{count}</strong> Wiedergaben',
        'charts.yearlyTitle': 'Aktivität pro Jahr',
        'charts.yearlySub': 'Tippe auf einen Jahresbalken, um das Dashboard zu filtern',
        'charts.yearlyEmpty': 'Keine Jahresdaten',
        'charts.weekdayTitle': 'Wochenrhythmus',
        'charts.weekdaySub': 'Verteilung deiner Wiedergaben von Montag bis Sonntag',
        'charts.weekdays': ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'],
        'artists.top50Title': 'Top 50 Künstler',
        'artists.top50Sub': 'Tippen für Profil und OmniPulsed-Karte',
        'tracks.top50Title': 'Top 50 Titel',
        'tracks.top50Sub': 'Meistgehörte Titel im Zeitraum',
        'sort.plays': 'Nach Wiedergaben',
        'sort.minutes': 'Nach Minuten',
        'wrapped.badge': '✦ Teilbare Übersicht',
        'wrapped.title': 'Dein OmniPulsed',
        'wrapped.sub': 'Passe deine Karte mit echten Statistiken aller Plattformen an und lade sie in HD herunter.',
        'wrapped.step1': '1. Zeitraum wählen',
        'wrapped.periodAll': 'Gesamter Verlauf',
        'wrapped.period12m': 'Letztes Jahr (12 Monate)',
        'wrapped.period6m': 'Letzte 6 Monate',
        'wrapped.periodYear': 'Jahr {year}',
        'wrapped.step2': '2. Kartentyp',
        'wrapped.modeArtist': 'Top-Künstler',
        'wrapped.modeTop': 'Top 5 / Top 10',
        'wrapped.selectArtist': 'Künstler wählen (Top 15 im Zeitraum)',
        'wrapped.noArtistsPeriod': 'Keine Daten in diesem Zeitraum',
        'wrapped.rankCount': 'Anzahl im Ranking',
        'wrapped.rankCat': 'Ranking-Kategorie',
        'wrapped.catArtists': 'Top-Künstler',
        'wrapped.catTracks': 'Top-Titel',
        'wrapped.step3': '3. Exportformat',
        'wrapped.fmtStory': 'Stories 9:16',
        'wrapped.fmtSquare': 'Quadrat 1:1',
        'wrapped.step4': '4. Farbstil',
        'wrapped.themeGreen': 'Grün',
        'wrapped.themeNeon': 'Neon',
        'wrapped.themeGold': 'Gold',
        'wrapped.download': 'PNG herunterladen',
        'wrapped.share': 'Teilen',
        'wrapped.preview': 'Hochauflösende Vorschau',
        'wrapped.canvasAll': 'GESAMTER VERLAUF',
        'wrapped.canvas12m': 'LETZTE 12 MONATE',
        'wrapped.canvas6m': 'LETZTE 6 MONATE',
        'wrapped.canvasYear': 'EDITION {year}',
        'wrapped.canvasEmpty': 'Importiere deine Daten für dein OmniPulsed',
        'wrapped.canvasRank1': '★ DEIN UNANGEFOCHTENER #1 KÜNSTLER',
        'wrapped.canvasRankN': '★ TOP #{pos} IN DEINEM RANKING',
        'wrapped.canvasMins': 'GEHÖRTE MINUTEN',
        'wrapped.canvasPlays': 'WIEDERGABEN GESAMT',
        'wrapped.canvasShare': 'DEINER GESAMTEN HÖRZEIT',
        'wrapped.canvasMainPlat': 'HAUPTPLATTFORM',
        'wrapped.canvasMultiPlat': 'Multi-Plattform',
        'wrapped.canvasFavTrack': 'DEIN LIEBLINGSTITEL DIESES KÜNSTLERS',
        'wrapped.canvasTopArtists': 'Meine Top {count} Künstler',
        'wrapped.canvasTopTracks': 'Meine Top {count} Titel',
        'wrapped.canvasFooterStats': '{mins} Min. · {plays} Wiedergaben',
        'wrapped.canvasSources': 'Quellen: {sources}',
        'wrapped.shareTitle': 'Mein OmniPulsed',
        'wrapped.shareText': 'Meine plattformübergreifenden Musikstatistiken auf OmniPulse',
        'import.title': 'Universeller Multi-Plattform-Importer',
        'import.sub': 'Ziehe deine JSON- oder CSV-Dateien hierher. Automatische Deduplizierung in IndexedDB.',
        'import.dropTitle': 'Tippen zum Auswählen oder Dateien hier ablegen',
        'import.dropSub': 'Unterstützt mehrere <code class="text-zinc-200">.json</code>- und <code class="text-zinc-200">.csv</code>-Dateien gleichzeitig',
        'import.analyzing': 'Dateien werden analysiert...',
        'import.processing': 'Verarbeite {name}...',
        'import.saving': 'Speichere im IndexedDB-Tresor...',
        'import.done': 'Synchronisierung abgeschlossen!',
        'import.summary': '{count} gültige Wiedergaben aus {files} Datei(en) verarbeitet.',
        'import.fmtSpotify': 'Dateien <code class="text-zinc-200">Streaming_History_Audio_*.json</code> oder <code class="text-zinc-200">StreamingHistory*.json</code> aus dem Spotify-Datenpaket.',
        'import.fmtApple': 'Dateien <code class="text-zinc-200">Apple Music Play Activity.csv</code> oder <code class="text-zinc-200">Play History Daily Tracks.csv</code> von privacy.apple.com.',
        'import.fmtYoutube': '<code class="text-zinc-200">watch-history.json</code> aus Google Takeout im JSON-Format.',
        'import.fmtAmazon': 'Wiedergabeverlauf aus der Amazon-Datenanfrage (<code class="text-zinc-200">.csv</code> oder <code class="text-zinc-200">.json</code>).',
        'import.vaultCountLabel': 'Lokal gespeicherte Einträge:',
        'import.exportBtn': 'JSON-Backup exportieren',
        'import.clearBtn': 'Lokalen Tresor leeren',
        'artistModal.rankPill': '#{rank} Gesamt',
        'artistModal.mins': 'gehörte Minuten',
        'artistModal.rankSub': 'deiner meistgehörten Künstler',
        'artistModal.shareSub': 'deiner gesamten Hörzeit',
        'artistModal.platTitle': 'Wiedergaben nach Plattform',
        'artistModal.tracksHeading': 'Deine meistgehörten Titel von {artist}',
        'artistModal.playsLong': '{count} Wiedergaben',
        'artistModal.createCard': 'OmniPulsed-Karte für diesen Künstler erstellen',
        'install.title': 'OmniPulse als App installieren',
        'install.intro': 'OmniPulse ist als Progressive Web App (PWA) konzipiert, um auf deinem Smartphone im Vollbildmodus zu laufen:',
        'install.iosTitle': 'Auf iPhone / iPad (Safari):',
        'install.ios1': 'Öffne diesen Link in <strong>Safari</strong>.',
        'install.ios2': 'Tippe auf <strong>Teilen</strong> (Quadrat mit Pfeil nach oben).',
        'install.ios3': 'Wähle <strong>„Zum Home-Bildschirm“</strong> und tippe auf Hinzufügen.',
        'install.androidTitle': 'Auf Android (Chrome / Edge / Brave):',
        'install.android1': 'Tippe oben rechts auf das <strong>Dreipunkt-Menü (⋮)</strong>.',
        'install.android2': 'Tippe auf <strong>„Zum Startbildschirm hinzufügen“</strong> oder <strong>„App installieren“</strong>.',
        'install.done': 'Verstanden',
        'confirmClear.title': 'Lokalen Tresor leeren?',
        'confirmClear.desc': 'Alle in IndexedDB gespeicherten Einträge werden gelöscht. Deine Originaldateien bleiben unberührt.',
        'confirmClear.cancel': 'Abbrechen',
        'confirmClear.confirm': 'Ja, alles löschen',
        'tabTitle.overview': 'Globale Übersicht',
        'tabTitle.charts': 'Diagramme & 24h-Uhr',
        'tabTitle.artists': 'Künstler & Titel Ranking',
        'tabTitle.omnipulsed': 'OmniPulsed · Teilbare Karten',
        'tabTitle.import': 'Multi-Plattform-Importer',
        'toast.filterYear': 'Gefiltert nach Jahr {year}',
        'toast.downloaded': 'OmniPulsed-PNG heruntergeladen',
        'toast.shared': 'OmniPulsed geteilt!',
        'toast.importError': 'Fehler beim Lesen von {name}',
        'toast.imported': '+{count} Wiedergaben importiert',
        'toast.vaultEmpty': 'Tresor ist leer',
        'toast.backupDownloaded': 'Backup heruntergeladen',
        'toast.vaultCleared': 'Lokaler Tresor geleert',
        'bridge.badge': '⚡ Direkte Brücke · Ohne Registrierung',
        'bridge.title': 'Plattformen verbinden',
        'bridge.sub': 'Melde dich direkt bei deiner Plattform an, um deinen offiziellen Verlauf herunterzuladen, oder nutze die erweiterte API-Verbindung.',
        'bridge.spotifyDesc': 'Im Konto anmelden und Verlauf herunterladen',
        'bridge.appleDesc': 'Mit Apple-ID anmelden und Daten exportieren',
        'bridge.youtubeDesc': 'Mit Google anmelden und Verlauf herunterladen',
        'bridge.amazonDesc': 'Bei Amazon anmelden und Daten anfordern',
        'bridge.ready': 'Direktzugang',
        'bridge.connected': 'Verbunden',
        'bridge.loginSpotify': 'Bei Spotify anmelden ↗',
        'bridge.loginApple': 'Bei Apple anmelden ↗',
        'bridge.loginYoutube': 'Bei Google anmelden ↗',
        'bridge.loginAmazon': 'Bei Amazon anmelden ↗',
        'bridge.apiAdvanced': 'API',
        'bridge.directToast': 'Melde dich bei {platform} an, lade deinen Verlauf herunter und ziehe ihn unten hinein.',
        'bridge.syncNow': 'Synchronisieren',
        'bridge.disconnect': 'Trennen',
        'bridge.redirectLabel': 'Redirect-URI für deine App:',
        'bridge.copyBtn': 'Kopieren',
        'bridge.copied': 'Redirect-URI kopiert',
        'bridge.localNote': 'Wird nur in deinem Browser (localStorage) gespeichert. Ohne Registrierung oder externe Server.',
        'bridge.authorizeBtn': 'Autorisieren & verbinden',
        'bridge.modalTitleSpotify': 'Direkte Brücke zu Spotify (OAuth PKCE)',
        'bridge.modalDescSpotify': 'Gib deine Spotify Client ID (von developer.spotify.com/dashboard) ein, um deine kürzlich gehörten Titel direkt im Browser abzurufen.',
        'bridge.modalTitleYoutube': 'Direkte Brücke zu YouTube (Google OAuth)',
        'bridge.modalDescYoutube': 'Gib deine Google OAuth Client ID (mit aktivierter YouTube Data API v3) ein, um deine gelikten Musikvideos zu importieren.',
        'bridge.modalTitleApple': 'Direkte Brücke zu Apple Music (MusicKit JS)',
        'bridge.modalDescApple': 'Gib deinen Apple Music Developer Token (JWT) ein, um MusicKit JS zu verbinden und kürzlich gespielte Titel zu importieren.',
        'bridge.labelClientId': 'Client ID',
        'bridge.labelDevToken': 'Developer Token (JWT)',
        'bridge.missingCred': 'Bitte gib gültige Zugangsdaten ein',
        'bridge.syncSuccess': '+{count} Wiedergaben von {platform} synchronisiert',
        'bridge.syncEmpty': 'Verbunden, keine neuen Wiedergaben auf {platform}',
        'bridge.syncError': 'Fehler beim Synchronisieren mit {platform}',
        'bridge.disconnectedToast': 'Von {platform} getrennt'
      },
      ar: {
        'meta.title': 'OmniPulse · عالمك الموسيقي الموحد',
        'nav.overview': 'نظرة عامة',
        'nav.charts': 'الرسوم وساعة 24',
        'nav.artists': 'الفنانون والأغاني',
        'nav.import': 'استيراد البيانات',
        'mnav.overview': 'نظرة عامة',
        'mnav.charts': 'الرسوم',
        'mnav.artists': 'الفنانون',
        'mnav.import': 'استيراد',
        'sidebar.vault': 'الخزنة المحلية',
        'sidebar.install': 'تثبيت كتطبيق على الجوال',
        'sidebar.installShort': 'تثبيت كتطبيق',
        'sidebar.privacy': 'خاص 100% · يُعالج على جهازك',
        'sidebar.back': 'العودة إلى Raw Proyect',
        'search.placeholder': 'ابحث عن فنان أو أغنية...',
        'filter.all': 'الكل',
        'period.all': 'كل السجل',
        'period.12m': 'آخر 12 شهراً',
        'period.6m': 'آخر 6 أشهر',
        'period.30d': 'آخر 30 يوماً',
        'period.year': 'سنة محددة',
        'period.yearPrefix': 'سنة {year}',
        'period.filteredCount': '{period} · {count} تشغيل مُصفّى',
        'empty.title': 'سجلك الموسيقي من جميع تطبيقاتك في مكان واحد',
        'empty.desc': 'اجمع مرات التشغيل من <strong class="text-white">Spotify</strong> و<strong class="text-white">Apple Music</strong> و<strong class="text-white">YouTube / YT Music</strong> و<strong class="text-white">Amazon Music</strong>. بدون خوادم خارجية أو تسجيل: كل شيء يعمل داخل متصفحك.',
        'empty.connectCta': 'ربط المنصات',
        'empty.cta': 'استيراد ملفات JSON / CSV',
        'kpi.historic': 'تاريخي',
        'kpi.plays': 'إجمالي مرات التشغيل',
        'kpi.min': 'د',
        'kpi.hoursSub': '{hours} ساعة متراكمة',
        'kpi.tracksSub': '{count} أغنية مختلفة',
        'kpi.platforms': 'منصات نشطة',
        'overview.platTitle': 'التوزيع حسب المنصة',
        'overview.platSub': 'حصة كل خدمة في سجلك المُصفّى',
        'overview.genreTitle': 'الأنواع والأنماط',
        'overview.genreEmpty': 'لا توجد بيانات كافية لحساب الأنواع.',
        'overview.genreHighlight': 'نوعك الرئيسي هو <span class="text-[#1DB954] font-bold">{genre}</span> ويمثل <strong class="text-white">{pct}%</strong> من نشاطك',
        'overview.topArtists': 'أبرز الفنانين',
        'overview.topArtistsSub': 'اضغط على فنان لعرض ملفه الكامل',
        'overview.topTracks': 'أبرز الأغاني',
        'overview.topTracksSub': 'أكثر أغانيك تشغيلاً عبر المنصات',
        'common.seeAll': 'عرض الكل',
        'common.seeAllTracks': 'عرض الكل',
        'common.noArtists': 'لا يوجد فنانون في هذا الفلتر.',
        'common.noTracks': 'لا توجد أغانٍ في هذا الفلتر.',
        'common.reprodShort': 'تشغيل',
        'common.minShort': 'د',
        'charts.clockTitle': 'ساعة الاستماع · 24 ساعة',
        'charts.clockPeak': 'ساعتك الأكثر نشاطاً هي <strong class="text-[#1DB954]">{hour}:00</strong> ({count} تشغيل)',
        'charts.clockPrompt': 'اختر فترة زمنية على الساعة',
        'charts.clockDetail': 'الفترة <strong class="text-white">{range}</strong> · <strong class="text-[#1DB954]">{count}</strong> تشغيل متراكم',
        'charts.yearlyTitle': 'النشاط السنوي',
        'charts.yearlySub': 'اضغط على أي عمود سنوي لتصفية اللوحة بالكامل',
        'charts.yearlyEmpty': 'لا توجد بيانات سنوية',
        'charts.weekdayTitle': 'الإيقاع الأسبوعي',
        'charts.weekdaySub': 'توزيع مرات التشغيل من الإثنين إلى الأحد',
        'charts.weekdays': ['إث', 'ثل', 'أر', 'خم', 'جم', 'سب', 'أح'],
        'artists.top50Title': 'أبرز 50 فناناً',
        'artists.top50Sub': 'اضغط لعرض الملف وإنشاء بطاقة OmniPulsed',
        'tracks.top50Title': 'أبرز 50 أغنية',
        'tracks.top50Sub': 'الأغاني الأكثر تكراراً في الفترة',
        'sort.plays': 'حسب التشغيلات',
        'sort.minutes': 'حسب الدقائق',
        'wrapped.badge': '✦ ملخص قابل للمشاركة',
        'wrapped.title': 'بطاقة OmniPulsed الخاصة بك',
        'wrapped.sub': 'خصّص بطاقتك بإحصائيات حقيقية من جميع منصاتك وحمّلها بدقة عالية.',
        'wrapped.step1': '1. الفترة الزمنية',
        'wrapped.periodAll': 'كامل السجل التاريخي',
        'wrapped.period12m': 'آخر سنة (12 شهراً)',
        'wrapped.period6m': 'آخر 6 أشهر',
        'wrapped.periodYear': 'سنة {year}',
        'wrapped.step2': '2. نوع البطاقة',
        'wrapped.modeArtist': 'فنان مميز',
        'wrapped.modeTop': 'أفضل 5 / أفضل 10',
        'wrapped.selectArtist': 'اختر فناناً (أفضل 15 في الفترة)',
        'wrapped.noArtistsPeriod': 'لا توجد بيانات في هذه الفترة',
        'wrapped.rankCount': 'عدد العناصر في الترتيب',
        'wrapped.rankCat': 'فئة الترتيب',
        'wrapped.catArtists': 'أبرز الفنانين',
        'wrapped.catTracks': 'أبرز الأغاني',
        'wrapped.step3': '3. صيغة التصدير',
        'wrapped.fmtStory': 'ستوري 9:16',
        'wrapped.fmtSquare': 'مربع 1:1',
        'wrapped.step4': '4. نمط الألوان',
        'wrapped.themeGreen': 'أخضر',
        'wrapped.themeNeon': 'نيون',
        'wrapped.themeGold': 'ذهبي',
        'wrapped.download': 'تحميل PNG',
        'wrapped.share': 'مشاركة',
        'wrapped.preview': 'معاينة عالية الدقة',
        'wrapped.canvasAll': 'كامل السجل',
        'wrapped.canvas12m': 'آخر 12 شهراً',
        'wrapped.canvas6m': 'آخر 6 أشهر',
        'wrapped.canvasYear': 'إصدار {year}',
        'wrapped.canvasEmpty': 'استورد بياناتك لإنشاء بطاقة OmniPulsed',
        'wrapped.canvasRank1': '★ فنانك رقم #1 بلا منازع',
        'wrapped.canvasRankN': '★ المرتبة #{pos} في قائمتك',
        'wrapped.canvasMins': 'دقائق الاستماع',
        'wrapped.canvasPlays': 'إجمالي التشغيلات',
        'wrapped.canvasShare': 'من إجمالي استماعك',
        'wrapped.canvasMainPlat': 'المنصة الرئيسية',
        'wrapped.canvasMultiPlat': 'متعدد المنصات',
        'wrapped.canvasFavTrack': 'أغنيتك المفضلة لهذا الفنان',
        'wrapped.canvasTopArtists': 'أبرز {count} فنانين',
        'wrapped.canvasTopTracks': 'أبرز {count} أغانٍ',
        'wrapped.canvasFooterStats': '{mins} د · {plays} تشغيل',
        'wrapped.canvasSources': 'المصادر: {sources}',
        'wrapped.shareTitle': 'بطاقتي في OmniPulsed',
        'wrapped.shareText': 'إحصائياتي الموسيقية متعددة المنصات على OmniPulse',
        'import.title': 'مستورد البيانات الشامل متعدد المنصات',
        'import.sub': 'اسحب ملفات JSON أو CSV من أي منصة. إزالة التكرار تلقائياً في IndexedDB.',
        'import.dropTitle': 'اضغط للاختيار أو اسحب الملفات هنا',
        'import.dropSub': 'يدعم عدة ملفات <code class="text-zinc-200">.json</code> و<code class="text-zinc-200">.csv</code> في وقت واحد',
        'import.analyzing': 'جاري تحليل الملفات...',
        'import.processing': 'جاري معالجة {name}...',
        'import.saving': 'جاري الحفظ في خزنة IndexedDB...',
        'import.done': 'اكتملت المزامنة!',
        'import.summary': 'تمت معالجة {count} تشغيل صالح من {files} ملف.',
        'import.fmtSpotify': 'ملفات <code class="text-zinc-200">Streaming_History_Audio_*.json</code> أو <code class="text-zinc-200">StreamingHistory*.json</code> من حزمة خصوصية Spotify.',
        'import.fmtApple': 'ملفات <code class="text-zinc-200">Apple Music Play Activity.csv</code> أو <code class="text-zinc-200">Play History Daily Tracks.csv</code> من privacy.apple.com.',
        'import.fmtYoutube': 'ملف <code class="text-zinc-200">watch-history.json</code> المُنزّل من Google Takeout بصيغة JSON.',
        'import.fmtAmazon': 'سجل التشغيل المُصدّر من طلب بيانات خصوصية Amazon (<code class="text-zinc-200">.csv</code> أو <code class="text-zinc-200">.json</code>).',
        'import.vaultCountLabel': 'السجلات المحفوظة محلياً:',
        'import.exportBtn': 'تصدير نسخة JSON',
        'import.clearBtn': 'إفراغ الخزنة المحلية',
        'artistModal.rankPill': '#{rank} تاريخياً',
        'artistModal.mins': 'دقائق الاستماع',
        'artistModal.rankSub': 'من أكثر فنانيك استماعاً',
        'artistModal.shareSub': 'من إجمالي استماعك',
        'artistModal.platTitle': 'مرات التشغيل حسب المنصة',
        'artistModal.tracksHeading': 'أكثر أغانيك استماعاً لـ {artist}',
        'artistModal.playsLong': '{count} تشغيل',
        'artistModal.createCard': 'إنشاء بطاقة OmniPulsed لهذا الفنان',
        'install.title': 'تثبيت OmniPulse كتطبيق',
        'install.intro': 'صُمّم OmniPulse كتطبيق ويب تقدمي (PWA) للعمل بملء الشاشة على هاتفك بدون أشرطة المتصفح:',
        'install.iosTitle': 'على iPhone / iPad (Safari):',
        'install.ios1': 'افتح هذا الرابط في متصفح <strong>Safari</strong>.',
        'install.ios2': 'اضغط على زر <strong>المشاركة</strong> (مربع بسهم للأعلى).',
        'install.ios3': 'اختر <strong>"إضافة إلى الشاشة الرئيسية"</strong> ثم اضغط إضافة.',
        'install.androidTitle': 'على Android (Chrome / Edge / Brave):',
        'install.android1': 'اضغط على قائمة <strong>النقاط الثلاث (⋮)</strong> في الزاوية العلوية.',
        'install.android2': 'اضغط على <strong>"الإضافة إلى الشاشة الرئيسية"</strong> أو <strong>"تثبيت التطبيق"</strong>.',
        'install.done': 'فهمت',
        'confirmClear.title': 'إفراغ الخزنة المحلية؟',
        'confirmClear.desc': 'سيتم حذف جميع السجلات المحفوظة في IndexedDB لهذا المتصفح. ستبقى ملفاتك الأصلية على جهازك كما هي.',
        'confirmClear.cancel': 'إلغاء',
        'confirmClear.confirm': 'نعم، احذف الكل',
        'tabTitle.overview': 'نظرة عامة شاملة',
        'tabTitle.charts': 'الرسوم وساعة 24',
        'tabTitle.artists': 'تصنيف الفنانين والأغاني',
        'tabTitle.omnipulsed': 'OmniPulsed · بطاقات قابلة للمشاركة',
        'tabTitle.import': 'مستورد متعدد المنصات',
        'toast.filterYear': 'التصفية حسب سنة {year}',
        'toast.downloaded': 'تم تحميل صورة OmniPulsed بصيغة PNG',
        'toast.shared': 'تمت مشاركة OmniPulsed!',
        'toast.importError': 'خطأ في قراءة {name}',
        'toast.imported': 'تم استيراد +{count} تشغيل',
        'toast.vaultEmpty': 'الخزنة فارغة',
        'toast.backupDownloaded': 'تم تحميل النسخة الاحتياطية',
        'toast.vaultCleared': 'تم إفراغ الخزنة المحلية',
        'bridge.badge': '⚡ جسر مباشر · بدون تسجيل',
        'bridge.title': 'ربط المنصات',
        'bridge.sub': 'سجّل الدخول مباشرة إلى منصتك لتنزيل سجلك الرسمي وأفلته هنا، أو استخدم اتصال API المتقدم.',
        'bridge.spotifyDesc': 'سجّل الدخول إلى حسابك ونزّل سجلك',
        'bridge.appleDesc': 'سجّل الدخول بحساب Apple ID لتصدير بياناتك',
        'bridge.youtubeDesc': 'سجّل الدخول بحساب Google لتنزيل سجلك',
        'bridge.amazonDesc': 'سجّل الدخول إلى Amazon لطلب بياناتك',
        'bridge.ready': 'وصول مباشر',
        'bridge.connected': 'متصل',
        'bridge.loginSpotify': 'تسجيل الدخول إلى Spotify ↗',
        'bridge.loginApple': 'تسجيل الدخول إلى Apple ↗',
        'bridge.loginYoutube': 'تسجيل الدخول إلى Google ↗',
        'bridge.loginAmazon': 'تسجيل الدخول إلى Amazon ↗',
        'bridge.apiAdvanced': 'API',
        'bridge.directToast': 'سجّل الدخول في {platform}، نزّل ملف السجل وأفلته بالأسفل.',
        'bridge.syncNow': 'مزامنة الآن',
        'bridge.disconnect': 'فصل',
        'bridge.redirectLabel': 'رابط إعادة التوجيه (Redirect URI):',
        'bridge.copyBtn': 'نسخ',
        'bridge.copied': 'تم نسخ رابط إعادة التوجيه',
        'bridge.localNote': 'يُحفظ في متصفحك فقط (localStorage). بدون تسجيل أو خوادم خارجية.',
        'bridge.authorizeBtn': 'تفويض وربط',
        'bridge.modalTitleSpotify': 'جسر مباشر مع Spotify (OAuth PKCE)',
        'bridge.modalDescSpotify': 'أدخل معرف عميل Spotify (Client ID من developer.spotify.com/dashboard) لتفويض قراءة أحدث تشغيلاتك مباشرة من المتصفح.',
        'bridge.modalTitleYoutube': 'جسر مباشر مع YouTube (Google OAuth)',
        'bridge.modalDescYoutube': 'أدخل معرف عميل Google OAuth (مع تفعيل YouTube Data API v3) لاستيراد مقاطع الموسيقى التي أعجبتك.',
        'bridge.modalTitleApple': 'جسر مباشر مع Apple Music (MusicKit JS)',
        'bridge.modalDescApple': 'أدخل رمز مطور Apple Music (JWT) لربط MusicKit JS واستيراد أحدث المقاطع التي استمعت إليها.',
        'bridge.labelClientId': 'معرف العميل (Client ID)',
        'bridge.labelDevToken': 'رمز المطور (Developer Token JWT)',
        'bridge.missingCred': 'يرجى إدخال بيانات صالحة',
        'bridge.syncSuccess': 'تمت مزامنة +{count} تشغيل من {platform}',
        'bridge.syncEmpty': 'متصل، لا توجد تشغيلات جديدة في {platform}',
        'bridge.syncError': 'خطأ أثناء المزامنة مع {platform}',
        'bridge.disconnectedToast': 'تم فصل {platform}'
      }
    };

    let currentLang = (() => {
      try {
        const saved = localStorage.getItem('omnipulse_lang');
        if (saved && I18N[saved]) return saved;
      } catch (_) {}
      return 'es';
    })();

    function t(key, vars = {}) {
      const dict = I18N[currentLang] || I18N.es;
      let val = dict[key] !== undefined ? dict[key] : (I18N.es[key] !== undefined ? I18N.es[key] : key);
      if (typeof val === 'string') {
        for (const [k, v] of Object.entries(vars)) {
          val = val.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
        }
      }
      return val;
    }

    function applyLanguage(lang, reRender = true) {
      if (!I18N[lang]) lang = 'es';
      currentLang = lang;
      try { localStorage.setItem('omnipulse_lang', lang); } catch (_) {}

      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      document.title = t('meta.title');

      const langSelect = document.getElementById('langSelect');
      if (langSelect && langSelect.value !== lang) langSelect.value = lang;

      document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.dataset.i18n);
      });
      document.querySelectorAll('[data-i18n-html]').forEach(el => {
        el.innerHTML = t(el.dataset.i18nHtml);
      });
      document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.placeholder = t(el.dataset.i18nPlaceholder);
      });
      document.querySelectorAll('[data-i18n-title]').forEach(el => {
        el.title = t(el.dataset.i18nTitle);
      });

      const titleEl = document.getElementById('desktopPageTitle');
      if (titleEl && typeof state !== 'undefined') {
        titleEl.textContent = t(`tabTitle.${state.activeTab}`) || 'OmniPulse';
      }

      if (reRender && typeof state !== 'undefined' && state.lastAnalytics) {
        updateYearDropdown();
        renderAll();
        if (typeof updateBridgeUI === 'function') updateBridgeUI();
      }
    }

    // ----------------------------------------------------------------------------
    // 1. CONFIGURACIÓN DE PLATAFORMAS Y COLORES OFICIALES
    // ----------------------------------------------------------------------------
    const PLATFORMS = {
      spotify: { name: 'Spotify', color: '#1DB954', badgeBg: 'bg-[#1DB954]/15 text-[#1DB954]' },
      apple:   { name: 'Apple Music', color: '#FA243C', badgeBg: 'bg-[#FA243C]/15 text-[#FA243C]' },
      youtube: { name: 'YouTube', color: '#FF0000', badgeBg: 'bg-[#FF0000]/15 text-[#FF0000]' },
      amazon:  { name: 'Amazon Music', color: '#00A8E1', badgeBg: 'bg-[#00A8E1]/15 text-[#00A8E1]' }
    };

    // ----------------------------------------------------------------------------
    // 2. BASE DE DATOS LOCAL INDEXEDDB CON DEDUPLICACIÓN
    // ----------------------------------------------------------------------------
    const DB_NAME = 'OmniPulseVaultDB';
    const DB_VERSION = 2;
    const STORE_NAME = 'plays';
    const IMAGES_STORE = 'artistImages';

    class OmniVaultDB {
      constructor() {
        this.db = null;
      }

      async open() {
        return new Promise((resolve, reject) => {
          const req = indexedDB.open(DB_NAME, DB_VERSION);
          req.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
              const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
              store.createIndex('ts', 'ts', { unique: false });
              store.createIndex('platform', 'platform', { unique: false });
            }
            if (!db.objectStoreNames.contains(IMAGES_STORE)) {
              db.createObjectStore(IMAGES_STORE, { keyPath: 'artistKey' });
            }
          };
          req.onsuccess = (e) => {
            this.db = e.target.result;
            resolve(this.db);
          };
          req.onerror = (e) => reject(e.target.error);
        });
      }

      async getAll() {
        return new Promise((resolve, reject) => {
          const tx = this.db.transaction(STORE_NAME, 'readonly');
          const req = tx.objectStore(STORE_NAME).getAll();
          req.onsuccess = () => resolve(req.result || []);
          req.onerror = () => reject(req.error);
        });
      }

      async getAllImages() {
        return new Promise((resolve, reject) => {
          if (!this.db.objectStoreNames.contains(IMAGES_STORE)) return resolve([]);
          const tx = this.db.transaction(IMAGES_STORE, 'readonly');
          const req = tx.objectStore(IMAGES_STORE).getAll();
          req.onsuccess = () => resolve(req.result || []);
          req.onerror = () => reject(req.error);
        });
      }

      async saveImage(artistKey, url) {
        return new Promise((resolve, reject) => {
          if (!this.db.objectStoreNames.contains(IMAGES_STORE)) return resolve();
          const tx = this.db.transaction(IMAGES_STORE, 'readwrite');
          tx.objectStore(IMAGES_STORE).put({ artistKey, url, updatedAt: Date.now() });
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      }

      async upsertMany(records) {
        return new Promise((resolve, reject) => {
          const tx = this.db.transaction(STORE_NAME, 'readwrite');
          const store = tx.objectStore(STORE_NAME);
          for (const rec of records) {
            // keyPath 'id' = platform + timestamp + título normalizado => deduplicación automática
            store.put(rec);
          }
          tx.oncomplete = () => resolve(records.length);
          tx.onerror = () => reject(tx.error);
        });
      }

      async clear() {
        return new Promise((resolve, reject) => {
          const tx = this.db.transaction(STORE_NAME, 'readwrite');
          const req = tx.objectStore(STORE_NAME).clear();
          req.onsuccess = () => resolve();
          req.onerror = () => reject(req.error);
        });
      }
    }

    // ----------------------------------------------------------------------------
    // 2B. RESOLUCIÓN DE IMÁGENES REALES DE ARTISTAS (ITUNES SEARCH API + CACHÉ)
    // ----------------------------------------------------------------------------
    const artistImageCache = new Map();       // artistKey -> string (URL) | null
    const artistImageLoadedDom = new Set();  // artistKey -> marcado cuando ya cargó <img>
    const artistImagePending = new Set();    // artistKey -> petición en curso

    function normalizeArtistKey(name) {
      return String(name || '').toLowerCase().trim();
    }

    /**
     * Consulta la API pública de iTunes Search (sin API key ni CORS bloqueante)
     * para obtener una carátula/imagen de alta resolución del artista o su tema principal.
     */
    async function fetchArtistArtwork(artistName, trackTitle = '') {
      const key = normalizeArtistKey(artistName);
      if (!key) return null;
      if (artistImageCache.has(key)) return artistImageCache.get(key);
      if (artistImagePending.has(key)) return null;

      artistImagePending.add(key);
      try {
        const term = encodeURIComponent(trackTitle ? `${artistName} ${trackTitle}` : artistName);
        const url = `https://itunes.apple.com/search?term=${term}&entity=song&limit=5`;
        const resp = await fetch(url);
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const data = await resp.json();

        let artworkUrl = null;
        if (Array.isArray(data.results) && data.results.length > 0) {
          // Priorizar coincidencia por nombre de artista si existe
          const match = data.results.find(r =>
            String(r.artistName || '').toLowerCase().includes(key)
          ) || data.results[0];

          const rawArt = match.artworkUrl100 || match.artworkUrl60 || '';
          if (rawArt) {
            // Solicitar resolución 600x600 en lugar de 100x100
            artworkUrl = rawArt.replace(/\/[0-9]+x[0-9]+bb\./, '/600x600bb.');
          }
        }

        artistImageCache.set(key, artworkUrl);
        if (artworkUrl && vault.db) {
          await vault.saveImage(key, artworkUrl);
        }
        return artworkUrl;
      } catch (err) {
        artistImageCache.set(key, null);
        return null;
      } finally {
        artistImagePending.delete(key);
      }
    }

    /**
     * Dispara la carga en segundo plano de las imágenes de los artistas principales
     * visibles y redibuja cuando llega una nueva imagen.
     */
    function prefetchVisibleArtistImages(artistsList, limit = 15) {
      const candidates = (artistsList || []).slice(0, limit);
      for (const art of candidates) {
        const key = normalizeArtistKey(art.name);
        if (!key || artistImageCache.has(key) || artistImagePending.has(key)) continue;
        const topTrack = art.tracks ? Array.from(art.tracks.values()).sort((a, b) => b.plays - a.plays)[0]?.title : '';
        fetchArtistArtwork(art.name, topTrack).then((foundUrl) => {
          if (foundUrl) {
            renderAll();
          }
        });
      }
    }

    /**
     * Crea un objeto HTMLImageElement precargado para dibujarlo en Canvas HD
     * sin provocar bloqueos ni re-renderizados infinitos.
     */
    function getCanvasArtworkImage(artistName) {
      const key = normalizeArtistKey(artistName);
      const url = artistImageCache.get(key);
      if (!url) {
        if (!artistImageCache.has(key) && !artistImagePending.has(key)) {
          fetchArtistArtwork(artistName).then((found) => {
            if (found) renderWrappedCanvas();
          });
        }
        return null;
      }

      if (!window.__opCanvasImgStore) window.__opCanvasImgStore = new Map();
      let entry = window.__opCanvasImgStore.get(key);
      if (!entry) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        entry = { img, loaded: false, failed: false, src: url };
        img.onload = () => {
          entry.loaded = true;
          renderWrappedCanvas();
        };
        img.onerror = () => {
          entry.failed = true;
        };
        img.src = url;
        window.__opCanvasImgStore.set(key, entry);
      }
      return (entry.loaded && !entry.failed) ? entry.img : null;
    }

    function renderArtistAvatarHTML(artistName, sizeClass = 'w-10 h-10', textClass = 'text-xs', roundedClass = 'rounded-xl') {
      const key = normalizeArtistKey(artistName);
      const initials = String(artistName || '♪').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || '♪';
      const imgUrl = artistImageCache.get(key);

      if (imgUrl) {
        const alreadyLoaded = artistImageLoadedDom.has(key);
        return `
          <div class="relative ${sizeClass} ${roundedClass} overflow-hidden flex-shrink-0 bg-zinc-800 border border-white/10">
            <img 
              src="${escapeHTML(imgUrl)}" 
              alt="${escapeHTML(artistName)}" 
              loading="lazy"
              data-artist-img="${escapeHTML(key)}"
              class="w-full h-full object-cover transition-opacity duration-300 ${alreadyLoaded ? 'opacity-100' : 'opacity-90'}"
            />
          </div>
        `;
      }

      return `
        <div class="${sizeClass} ${roundedClass} bg-gradient-to-br from-zinc-700 to-zinc-900 group-hover:from-[#1DB954] group-hover:to-emerald-700 text-white group-hover:text-black font-black ${textClass} flex items-center justify-center flex-shrink-0 transition-colors border border-white/10">
          ${escapeHTML(initials)}
        </div>
      `;
    }

    window.markArtistImageLoaded = function(key) {
      artistImageLoadedDom.add(key);
    };

    window.handleArtistImageError = function(key) {
      artistImageCache.set(key, null);
      renderAll();
    };

    // ----------------------------------------------------------------------------
    // 3. PARSERS UNIVERSALES (JSON SPOTIFY/YOUTUBE/AMAZON + CSV APPLE/AMAZON)
    // ----------------------------------------------------------------------------
    function hashString(str) {
      let h = 0;
      for (let i = 0; i < str.length; i++) {
        h = ((h << 5) - h) + str.charCodeAt(i);
        h |= 0;
      }
      return Math.abs(h).toString(36);
    }

    function buildDedupeId(platform, ts, title) {
      const cleanT = String(title || '').toLowerCase().trim();
      return `${platform}_${ts}_${hashString(cleanT)}`;
    }

    /**
     * Parser CSV robusto que soporta comillas dobles escapadas y comas internas
     */
    function parseCSV(text) {
      const rows = [];
      let currentRow = [];
      let currentVal = '';
      let insideQuotes = false;

      for (let i = 0; i < text.length; i++) {
        const char = text[i];
        const nextChar = text[i + 1];

        if (char === '"') {
          if (insideQuotes && nextChar === '"') {
            currentVal += '"';
            i++;
          } else {
            insideQuotes = !insideQuotes;
          }
        } else if (char === ',' && !insideQuotes) {
          currentRow.push(currentVal.trim());
          currentVal = '';
        } else if ((char === '\n' || (char === '\r' && nextChar === '\n')) && !insideQuotes) {
          if (char === '\r') i++;
          currentRow.push(currentVal.trim());
          if (currentRow.some(cell => cell !== '')) {
            rows.push(currentRow);
          }
          currentRow = [];
          currentVal = '';
        } else {
          currentVal += char;
        }
      }
      if (currentVal !== '' || currentRow.length > 0) {
        currentRow.push(currentVal.trim());
        rows.push(currentRow);
      }

      if (rows.length < 2) return [];
      const headers = rows[0].map(h => h.replace(/^\uFEFF/, '').trim());
      return rows.slice(1).map(row => {
        const obj = {};
        headers.forEach((h, idx) => {
          obj[h] = row[idx] !== undefined ? row[idx] : '';
        });
        return obj;
      });
    }

    /**
     * Inferencia ligera de género musical para enriquecer visualización cuando el archivo no trae género
     */
    function inferGenre(artist, title, rawGenre = '') {
      if (rawGenre && rawGenre.trim()) return rawGenre.trim().toLowerCase();
      const text = `${artist} ${title}`.toLowerCase();
      if (/bad bunny|karol g|feid|rauw|rosalía|rosalia|quevedo|bizarrap|daddy yankee/.test(text)) return 'urbano / latin';
      if (/daft punk|fred again|tame impala|disclosure|justice|kaytranada|chemical/.test(text)) return 'electronic / house';
      if (/arctic monkeys|radiohead|strokes|nirvana|queen|oasis|coldplay|muse/.test(text)) return 'alt rock / indie';
      if (/weeknd|frank ocean|sza|drake|kendrick|travis|kanye|billie eilish|dua lipa/.test(text)) return 'pop / r&b';
      if (/taylor swift|olivia rodrigo|sabrina|harry styles|lana del rey/.test(text)) return 'synth pop';
      return 'eclectic / mixes';
    }

    /**
     * Normalizador universal para arrays procedentes de JSON o CSV
     */
    function normalizeRecords(rawItems, fileName = '') {
      if (!Array.isArray(rawItems)) return [];
      const results = [];
      const lowerFile = fileName.toLowerCase();

      for (const item of rawItems) {
        if (!item || typeof item !== 'object') continue;

        // 1. SPOTIFY EXTENDED HISTORY (`ts`, `master_metadata_track_name`, `ms_played`)
        if ('ts' in item && ('master_metadata_track_name' in item || 'episode_name' in item)) {
          const ms = Number(item.ms_played || 0);
          if (ms < 15000) continue; // Ignorar skips instantáneos (<15s)
          const title = item.master_metadata_track_name || item.episode_name;
          const artist = item.master_metadata_album_artist_name || item.episode_show_name || 'Artista Spotify';
          const ts = Date.parse(item.ts);
          if (!title || isNaN(ts)) continue;

          results.push({
            id: buildDedupeId('spotify', ts, title),
            platform: 'spotify',
            title: String(title).trim(),
            artist: String(artist).trim(),
            genre: inferGenre(artist, title),
            ts,
            ms
          });
          continue;
        }

        // 2. SPOTIFY ACCOUNT DATA BÁSICO (`endTime`, `trackName`, `artistName`, `msPlayed`)
        if ('endTime' in item && 'trackName' in item) {
          const ms = Number(item.msPlayed || 0);
          if (ms < 15000) continue;
          const title = item.trackName;
          const artist = item.artistName || 'Artista Spotify';
          const ts = Date.parse(String(item.endTime).replace(' ', 'T') + ':00Z');
          if (!title || isNaN(ts)) continue;

          results.push({
            id: buildDedupeId('spotify', ts, title),
            platform: 'spotify',
            title: String(title).trim(),
            artist: String(artist).trim(),
            genre: inferGenre(artist, title),
            ts,
            ms
          });
          continue;
        }

        // 3. YOUTUBE / YOUTUBE MUSIC TAKEOUT (`title`, `time`, `subtitles`)
        if ('time' in item && 'title' in item && ('header' in item || 'titleUrl' in item)) {
          const rawTitle = String(item.title || '');
          if (/^(Searched for|Has buscado)\s+/i.test(rawTitle)) continue;

          const title = rawTitle.replace(/^(Watched|Visto|Has visto|Listened to|Has escuchado)\s+/i, '').trim();
          const artist = (Array.isArray(item.subtitles) && item.subtitles[0]?.name)
            ? String(item.subtitles[0].name).replace(/\s*-\s*Topic$/i, '').trim()
            : 'Canal YouTube';
          const ts = Date.parse(item.time);
          if (!title || isNaN(ts)) continue;

          // Estimación conservadora de 3.2 min (192000ms) para YT Music o 0 para vídeos generales
          const isMusic = (item.header && item.header.toLowerCase().includes('music')) ||
                          (item.titleUrl && item.titleUrl.includes('music.youtube.com'));

          results.push({
            id: buildDedupeId('youtube', ts, title),
            platform: 'youtube',
            title,
            artist,
            genre: inferGenre(artist, title),
            ts,
            ms: isMusic ? 195000 : 0
          });
          continue;
        }

        // 4. APPLE MUSIC CSV (`Song Name` / `Track Name`, `Artist Name`, `Event Timestamp` / `Date Played`, `Play Duration Milliseconds`)
        if ('Song Name' in item || 'Track Description' in item || 'Content Name' in item || lowerFile.includes('apple')) {
          const title = item['Song Name'] || item['Content Name'] || item['Track Description'] || item['Track Name'];
          const artist = item['Artist Name'] || item['Artist'] || 'Artista Apple Music';
          const rawDate = item['Event Timestamp'] || item['Event Start Timestamp'] || item['Date Played'] || item['Timestamp'];
          const rawMs = Number(item['Play Duration Milliseconds'] || item['Duration In Milliseconds'] || 180000);

          if (!title || !rawDate) continue;
          // Manejar formato YYYYMMDD si viene de Daily Tracks
          let ts = Date.parse(rawDate);
          if (isNaN(ts) && /^\d{8}$/.test(String(rawDate).trim())) {
            const s = String(rawDate).trim();
            ts = Date.parse(`${s.slice(0,4)}-${s.slice(4,6)}-${s.slice(6,8)}T12:00:00Z`);
          }
          if (isNaN(ts)) continue;

          results.push({
            id: buildDedupeId('apple', ts, title),
            platform: 'apple',
            title: String(title).trim(),
            artist: String(artist).trim(),
            genre: inferGenre(artist, title, item['Genre'] || ''),
            ts,
            ms: isNaN(rawMs) ? 180000 : rawMs
          });
          continue;
        }

        // 5. AMAZON MUSIC CSV / JSON (`Track Name` / `Song Title` / `title`, `Artist Name` / `artist`, `Playback Start` / `timestamp`)
        if ('Playback Start' in item || 'Song Title' in item || 'ASIN' in item || lowerFile.includes('amazon')) {
          const title = item['Song Title'] || item['Track Name'] || item['Title'] || item['title'];
          const artist = item['Artist Name'] || item['Artist'] || item['artist'] || 'Artista Amazon Music';
          const rawDate = item['Playback Start'] || item['Timestamp'] || item['Date'] || item['timestamp'];
          const sec = Number(item['Duration Played (Seconds)'] || item['Seconds Played'] || 190);

          if (!title || !rawDate) continue;
          const ts = Date.parse(rawDate);
          if (isNaN(ts)) continue;

          results.push({
            id: buildDedupeId('amazon', ts, title),
            platform: 'amazon',
            title: String(title).trim(),
            artist: String(artist).trim(),
            genre: inferGenre(artist, title),
            ts,
            ms: (isNaN(sec) ? 190 : sec) * 1000
          });
        }
      }

      return results;
    }

    // ----------------------------------------------------------------------------
    // 4. ESTADO GLOBAL Y MOTOR ANALÍTICO CON CÁLCULO DE TENDENCIAS
    // ----------------------------------------------------------------------------
    const vault = new OmniVaultDB();

    const state = {
      allRecords: [],
      filteredRecords: [],
      previousPeriodRecords: [],
      activeTab: 'overview',
      platform: 'all',
      period: 'all',
      selectedYear: null,
      searchQuery: '',
      artistOrder: 'plays',
      trackOrder: 'plays',
      lastAnalytics: null,
      wrapped: {
        period: 'all',
        mode: 'artist',      // 'artist' | 'top'
        selectedArtist: '',
        topCount: 5,         // 5 | 10
        topCategory: 'artists', // 'artists' | 'tracks'
        format: 'story',     // 'story' (1080x1920) | 'square' (1080x1080)
        theme: 'emerald'     // 'emerald' | 'neon' | 'gold'
      }
    };

    function fmtNum(n) {
      return new Intl.NumberFormat(LOCALE_MAP[currentLang] || 'es-ES').format(Math.round(Number(n) || 0));
    }

    function escapeHTML(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function buildAnalytics(records, prevRecords = []) {
      let totalMs = 0;
      const platCounts = { spotify: 0, apple: 0, youtube: 0, amazon: 0 };
      const artistMap = new Map();
      const trackMap = new Map();
      const genreMap = new Map();
      const hourCounts = new Array(24).fill(0);
      const weekdayCounts = new Array(7).fill(0);
      const yearMap = new Map();

      for (const r of records) {
        totalMs += (r.ms || 0);
        if (platCounts[r.platform] !== undefined) platCounts[r.platform]++;

        const d = new Date(r.ts);
        hourCounts[d.getHours()]++;
        const wd = (d.getDay() + 6) % 7; // Lunes = 0 ... Domingo = 6
        weekdayCounts[wd]++;

        const yr = d.getFullYear();
        yearMap.set(yr, (yearMap.get(yr) || 0) + 1);

        // Géneros
        const gKey = (r.genre || 'eclectic / mixes').toLowerCase();
        genreMap.set(gKey, (genreMap.get(gKey) || 0) + 1);

        // Artistas
        const aKey = r.artist.toLowerCase();
        let aEntry = artistMap.get(aKey);
        if (!aEntry) {
          aEntry = {
            name: r.artist,
            plays: 0,
            ms: 0,
            platforms: { spotify: 0, apple: 0, youtube: 0, amazon: 0 },
            tracks: new Map()
          };
          artistMap.set(aKey, aEntry);
        }
        aEntry.plays++;
        aEntry.ms += (r.ms || 0);
        if (aEntry.platforms[r.platform] !== undefined) aEntry.platforms[r.platform]++;

        const subTKey = r.title.toLowerCase();
        let subT = aEntry.tracks.get(subTKey);
        if (!subT) {
          subT = { title: r.title, plays: 0, ms: 0 };
          aEntry.tracks.set(subTKey, subT);
        }
        subT.plays++;
        subT.ms += (r.ms || 0);

        // Canciones globales
        const tKey = `${r.title.toLowerCase()}|||${aKey}`;
        let tEntry = trackMap.get(tKey);
        if (!tEntry) {
          tEntry = {
            title: r.title,
            artist: r.artist,
            plays: 0,
            ms: 0,
            platforms: new Set()
          };
          trackMap.set(tKey, tEntry);
        }
        tEntry.plays++;
        tEntry.ms += (r.ms || 0);
        tEntry.platforms.add(r.platform);
      }

      const artists = Array.from(artistMap.values());
      const tracks = Array.from(trackMap.values());
      const genres = Array.from(genreMap.entries())
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count);
      const years = Array.from(yearMap.entries())
        .map(([year, count]) => ({ year, count }))
        .sort((a, b) => a.year - b.year);

      let playsDelta = null;
      let minutesDelta = null;
      if (prevRecords && prevRecords.length > 0) {
        const prevPlays = prevRecords.length;
        const prevMs = prevRecords.reduce((acc, item) => acc + (item.ms || 0), 0);
        playsDelta = Math.round(((records.length - prevPlays) / prevPlays) * 100);
        if (prevMs > 0) {
          minutesDelta = Math.round(((totalMs - prevMs) / prevMs) * 100);
        }
      }

      return {
        totalPlays: records.length,
        totalMs,
        platCounts,
        artists,
        tracks,
        genres,
        hourCounts,
        weekdayCounts,
        years,
        playsDelta,
        minutesDelta
      };
    }

    function applyFiltersAndCompute() {
      const now = Date.now();
      const DAY = 24 * 60 * 60 * 1000;
      const q = state.searchQuery.trim().toLowerCase();

      let startTs = null;
      let endTs = now;
      let prevStartTs = null;
      let prevEndTs = null;

      if (state.period === '12m') {
        startTs = now - 365 * DAY;
        prevStartTs = now - 730 * DAY;
        prevEndTs = startTs;
      } else if (state.period === '6m') {
        startTs = now - 182 * DAY;
        prevStartTs = now - 364 * DAY;
        prevEndTs = startTs;
      } else if (state.period === '30d') {
        startTs = now - 30 * DAY;
        prevStartTs = now - 60 * DAY;
        prevEndTs = startTs;
      } else if (state.period === 'year' && state.selectedYear) {
        const y = Number(state.selectedYear);
        startTs = new Date(y, 0, 1).getTime();
        endTs = new Date(y, 11, 31, 23, 59, 59, 999).getTime();
        prevStartTs = new Date(y - 1, 0, 1).getTime();
        prevEndTs = new Date(y - 1, 11, 31, 23, 59, 59, 999).getTime();
      }

      const matchesBase = (r) => {
        if (state.platform !== 'all' && r.platform !== state.platform) return false;
        if (q && !r.artist.toLowerCase().includes(q) && !r.title.toLowerCase().includes(q)) return false;
        return true;
      };

      state.filteredRecords = state.allRecords.filter(r => {
        if (!matchesBase(r)) return false;
        if (startTs !== null && r.ts < startTs) return false;
        if (r.ts > endTs) return false;
        return true;
      });

      state.previousPeriodRecords = (prevStartTs !== null)
        ? state.allRecords.filter(r => matchesBase(r) && r.ts >= prevStartTs && r.ts < prevEndTs)
        : [];

      state.lastAnalytics = buildAnalytics(state.filteredRecords, state.previousPeriodRecords);
      renderAll();
    }

    function updateYearDropdown() {
      const yearsSet = new Set(state.allRecords.map(r => new Date(r.ts).getFullYear()));
      const sorted = Array.from(yearsSet).sort((a, b) => b - a);
      const sel = document.getElementById('yearSelect');
      sel.innerHTML = sorted.map(y => `<option value="${y}">${y}</option>`).join('');
      if (sorted.length > 0 && !sorted.includes(Number(state.selectedYear))) {
        state.selectedYear = sorted[0];
      }

      // Sincronizar también selector de periodos en OmniPulsed
      const wPeriodSel = document.getElementById('wrappedPeriodSelect');
      if (wPeriodSel) {
        const currentVal = wPeriodSel.value;
        wPeriodSel.innerHTML = `
          <option value="all">${escapeHTML(t('wrapped.periodAll'))}</option>
          <option value="12m">${escapeHTML(t('wrapped.period12m'))}</option>
          <option value="6m">${escapeHTML(t('wrapped.period6m'))}</option>
          ${sorted.map(y => `<option value="year_${y}">${escapeHTML(t('wrapped.periodYear', { year: y }))}</option>`).join('')}
        `;
        if ([...wPeriodSel.options].some(o => o.value === currentVal)) {
          wPeriodSel.value = currentVal;
        }
      }
    }

    function renderAll() {
      const totalVault = state.allRecords.length;
      document.getElementById('emptyBanner').classList.toggle('hidden', totalVault > 0);
      document.getElementById('sidebarTotalCount').textContent = fmtNum(totalVault);
      document.getElementById('importVaultCount').textContent = fmtNum(totalVault);

      // Contadores globales en sidebar
      const globalPlat = { spotify: 0, apple: 0, youtube: 0, amazon: 0 };
      for (const r of state.allRecords) {
        if (globalPlat[r.platform] !== undefined) globalPlat[r.platform]++;
      }
      document.getElementById('count-spotify').textContent = fmtNum(globalPlat.spotify);
      document.getElementById('count-apple').textContent = fmtNum(globalPlat.apple);
      document.getElementById('count-youtube').textContent = fmtNum(globalPlat.youtube);
      document.getElementById('count-amazon').textContent = fmtNum(globalPlat.amazon);

      // Subtítulos de periodo
      const periodLabels = {
        all: t('period.all'),
        '12m': t('period.12m'),
        '6m': t('period.6m'),
        '30d': t('period.30d'),
        year: t('period.yearPrefix', { year: state.selectedYear || '' })
      };
      const labelText = periodLabels[state.period] || t('period.all');
      document.getElementById('mobilePeriodSubtitle').textContent = labelText;
      document.getElementById('desktopPeriodSubtitle').textContent = t('period.filteredCount', {
        period: labelText,
        count: fmtNum(state.filteredRecords.length)
      });

      const data = state.lastAnalytics;
      if (!data) return;

      // 1. KPIs Superiores con Tendencia
      document.getElementById('kpiPlays').textContent = fmtNum(data.totalPlays);
      const playsTrendEl = document.getElementById('kpiPlaysTrend');
      if (data.playsDelta !== null) {
        const sign = data.playsDelta >= 0 ? '+' : '';
        playsTrendEl.textContent = `${sign}${data.playsDelta}%`;
        playsTrendEl.className = `text-xs font-extrabold ${data.playsDelta >= 0 ? 'text-[#1DB954]' : 'text-[#FA243C]'}`;
      } else {
        playsTrendEl.textContent = t('kpi.historic');
        playsTrendEl.className = 'text-xs font-bold text-zinc-500';
      }

      const totalMins = Math.round(data.totalMs / 60000);
      const totalHours = (data.totalMs / 3600000).toFixed(1);
      document.getElementById('kpiMinutes').textContent = fmtNum(totalMins);
      document.getElementById('kpiHoursSub').textContent = t('kpi.hoursSub', { hours: fmtNum(totalHours) });

      const minTrendEl = document.getElementById('kpiMinutesTrend');
      if (data.minutesDelta !== null) {
        const sign = data.minutesDelta >= 0 ? '+' : '';
        minTrendEl.textContent = `${sign}${data.minutesDelta}%`;
        minTrendEl.className = `text-xs font-extrabold ${data.minutesDelta >= 0 ? 'text-[#1DB954]' : 'text-[#FA243C]'}`;
      } else {
        minTrendEl.textContent = t('kpi.min');
        minTrendEl.className = 'text-xs font-bold text-zinc-500';
      }

      document.getElementById('kpiArtists').textContent = fmtNum(data.artists.length);
      document.getElementById('kpiTracksSub').textContent = t('kpi.tracksSub', { count: fmtNum(data.tracks.length) });

      const activePlats = Object.entries(data.platCounts).filter(([, c]) => c > 0);
      document.getElementById('kpiPlatforms').textContent = `${activePlats.length} / 4`;
      if (activePlats.length > 0) {
        activePlats.sort((a, b) => b[1] - a[1]);
        const topKey = activePlats[0][0];
        document.getElementById('kpiTopPlatBadge').textContent = PLATFORMS[topKey].name;
      } else {
        document.getElementById('kpiTopPlatBadge').textContent = '—';
      }

      // 2. Cuota por Plataforma
      renderPlatformShare(data.platCounts, data.totalPlays);

      // 3. Cápsulas de Géneros Musicales
      renderGenreCapsules(data.genres, data.totalPlays);

      // 4. Rankings Artistas y Canciones
      const sortedArtists = [...data.artists].sort((a, b) =>
        state.artistOrder === 'minutes' ? b.ms - a.ms || b.plays - a.plays : b.plays - a.plays || b.ms - a.ms
      );
      const sortedTracks = [...data.tracks].sort((a, b) =>
        state.trackOrder === 'minutes' ? b.ms - a.ms || b.plays - a.plays : b.plays - a.plays || b.ms - a.ms
      );

      renderArtistsList('overviewArtistsList', sortedArtists.slice(0, 6), sortedArtists);
      renderArtistsList('fullArtistsContainer', sortedArtists.slice(0, 50), sortedArtists);
      prefetchVisibleArtistImages(sortedArtists, 12);

      renderTracksList('overviewTracksList', sortedTracks.slice(0, 6));
      renderTracksList('fullTracksContainer', sortedTracks.slice(0, 50));

      // 5. Gráficas y Reloj Radial 24h
      renderListeningClock(data.hourCounts);
      renderYearlyBars(data.years);
      renderWeekdayBars(data.weekdayCounts);

      // 6. Actualizar generador OmniPulsed
      syncWrappedArtistOptions();
      renderWrappedCanvas();
    }

    function renderPlatformShare(platCounts, totalPlays) {
      const container = document.getElementById('platformBarsContainer');
      const entries = Object.entries(PLATFORMS).map(([key, meta]) => ({
        key,
        ...meta,
        count: platCounts[key] || 0,
        pct: totalPlays > 0 ? Math.round(((platCounts[key] || 0) / totalPlays) * 100) : 0
      })).sort((a, b) => b.count - a.count);

      container.innerHTML = entries.map(p => `
        <div class="flex flex-col gap-1.5">
          <div class="flex items-center justify-between text-xs">
            <span class="font-bold text-white flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full" style="background-color: ${p.color}"></span>
              ${p.name}
            </span>
            <span class="text-zinc-300 font-semibold">${fmtNum(p.count)} <span class="text-zinc-500">(${p.pct}%)</span></span>
          </div>
          <div class="w-full h-2.5 bg-[#18181c] rounded-full overflow-hidden">
            <div class="h-full rounded-full transition-all duration-300" style="width: ${Math.max(p.count > 0 ? 3 : 0, p.pct)}%; background-color: ${p.color}"></div>
          </div>
        </div>
      `).join('');
    }

    function renderGenreCapsules(genres, totalPlays) {
      const container = document.getElementById('genreCapsulesContainer');
      const top5 = genres.slice(0, 5);
      if (!top5.length) {
        document.getElementById('genreHighlightSubtitle').textContent = t('overview.genreEmpty');
        container.innerHTML = `<div class="text-xs text-zinc-500 py-4 text-center">${escapeHTML(t('overview.genreEmpty'))}</div>`;
        return;
      }

      const topGenre = top5[0];
      const topShare = totalPlays > 0 ? Math.round((topGenre.count / totalPlays) * 100) : 0;
      document.getElementById('genreHighlightSubtitle').innerHTML =
        t('overview.genreHighlight', { genre: escapeHTML(topGenre.name), pct: topShare });

      const maxCount = Math.max(...top5.map(g => g.count), 1);

      container.innerHTML = top5.map(g => {
        const widthPct = Math.max(26, Math.round((g.count / maxCount) * 100));
        return `
          <div class="w-full flex items-center">
            <div class="bg-[#1DB954] text-black font-extrabold text-xs px-3.5 py-2 rounded-xl flex items-center justify-between transition-all duration-300 shadow-sm" style="width: ${widthPct}%">
              <span class="truncate">${escapeHTML(g.name)}</span>
              <span class="ml-2 text-[11px] opacity-80">${fmtNum(g.count)}</span>
            </div>
          </div>
        `;
      }).join('');
    }

    function renderArtistsList(containerId, list, allSortedArtists) {
      const container = document.getElementById(containerId);
      if (!list.length) {
        container.innerHTML = `<div class="text-xs text-zinc-500 py-6 text-center">${escapeHTML(t('common.noArtists'))}</div>`;
        return;
      }

      container.innerHTML = list.map((artist, idx) => {
        const mins = Math.round(artist.ms / 60000);
        const activeBadges = Object.entries(artist.platforms)
          .filter(([, c]) => c > 0)
          .map(([k]) => `<span class="w-2 h-2 rounded-full" style="background-color: ${PLATFORMS[k].color}" title="${PLATFORMS[k].name}"></span>`)
          .join('');

        return `
          <button data-artist-profile="${escapeHTML(artist.name)}" class="w-full flex items-center gap-3 p-2.5 rounded-xl bg-[#18181c]/70 hover:bg-[#202026] border border-transparent hover:border-[#27272a] transition-all text-start group">
            <span class="w-5 text-center font-black text-xs ${idx < 3 ? 'text-[#1DB954]' : 'text-zinc-500'}">${idx + 1}</span>
            ${renderArtistAvatarHTML(artist.name, 'w-10 h-10', 'text-xs', 'rounded-xl')}
            <div class="flex-1 min-w-0">
              <div class="font-bold text-sm text-white truncate group-hover:text-[#1DB954] transition-colors">${escapeHTML(artist.name)}</div>
              <div class="flex items-center gap-2 text-xs text-zinc-400 mt-0.5">
                <span>${fmtNum(artist.plays)} ${escapeHTML(t('common.reprodShort'))}</span>
                ${mins > 0 ? `<span>· ${fmtNum(mins)} ${escapeHTML(t('common.minShort'))}</span>` : ''}
                <span class="flex items-center gap-1 ms-1">${activeBadges}</span>
              </div>
            </div>
            <svg class="w-4 h-4 text-zinc-600 group-hover:text-white flex-shrink-0 rtl-flip" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
            </svg>
          </button>
        `;
      }).join('');
    }

    function renderTracksList(containerId, list) {
      const container = document.getElementById(containerId);
      if (!list.length) {
        container.innerHTML = `<div class="text-xs text-zinc-500 py-6 text-center">${escapeHTML(t('common.noTracks'))}</div>`;
        return;
      }

      container.innerHTML = list.map((track, idx) => {
        const mins = Math.round(track.ms / 60000);
        const badges = Array.from(track.platforms)
          .map(k => `<span class="px-1.5 py-0.5 rounded text-[10px] font-bold ${PLATFORMS[k].badgeBg}">${PLATFORMS[k].name}</span>`)
          .join('');

        return `
          <div data-artist-profile="${escapeHTML(track.artist)}" class="cursor-pointer flex items-center gap-3 p-2.5 rounded-xl bg-[#18181c]/70 hover:bg-[#202026] border border-transparent hover:border-[#27272a] transition-all group">
            <span class="w-5 text-center font-black text-xs ${idx < 3 ? 'text-[#1DB954]' : 'text-zinc-500'}">${idx + 1}</span>
            <div class="flex-1 min-w-0">
              <div class="font-bold text-sm text-white truncate group-hover:text-[#1DB954] transition-colors">${escapeHTML(track.title)}</div>
              <div class="text-xs text-zinc-400 truncate mt-0.5">${escapeHTML(track.artist)}</div>
            </div>
            <div class="flex flex-col items-end gap-1 flex-shrink-0">
              <span class="text-xs font-extrabold text-white">${fmtNum(track.plays)}x ${mins > 0 ? `<span class="text-zinc-400 font-normal">(${fmtNum(mins)}m)</span>` : ''}</span>
              <div class="flex items-center gap-1">${badges}</div>
            </div>
          </div>
        `;
      }).join('');
    }

    /**
     * RELOJ RADIAL DE 24 HORAS INTERACTIVO EN SVG
     */
    function renderListeningClock(hourCounts) {
      const svg = document.getElementById('listeningClockSvg');
      const cx = 160;
      const cy = 160;
      const innerR = 44;
      const maxOuterR = 145;
      const maxVal = Math.max(...hourCounts, 1);

      // Encontrar hora pico
      let peakHour = 0;
      let peakVal = 0;
      hourCounts.forEach((val, h) => {
        if (val > peakVal) {
          peakVal = val;
          peakHour = h;
        }
      });

      document.getElementById('clockPeakSubtitle').innerHTML =
        t('charts.clockPeak', { hour: peakHour.toString().padStart(2, '0'), count: fmtNum(peakVal) });

      let svgContent = '';

      // Anillos guía concéntricos
      [75, 110, 145].forEach(r => {
        svgContent += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#27272a" stroke-width="1" stroke-dasharray="3 3" />`;
      });

      // 24 gajos horarios (0h arriba a las 12 en punto, sentido horario)
      const sliceAngle = (2 * Math.PI) / 24;
      const gap = 0.025; // Pequeña separación entre gajos

      for (let h = 0; h < 24; h++) {
        const count = hourCounts[h];
        const ratio = count / maxVal;
        const outerR = innerR + 12 + ratio * (maxOuterR - innerR - 12);

        const startA = -Math.PI / 2 + h * sliceAngle + gap / 2;
        const endA = -Math.PI / 2 + (h + 1) * sliceAngle - gap / 2;

        const x1 = cx + innerR * Math.cos(startA);
        const y1 = cy + innerR * Math.sin(startA);
        const x2 = cx + outerR * Math.cos(startA);
        const y2 = cy + outerR * Math.sin(startA);
        const x3 = cx + outerR * Math.cos(endA);
        const y3 = cy + outerR * Math.sin(endA);
        const x4 = cx + innerR * Math.cos(endA);
        const y4 = cy + innerR * Math.sin(endA);

        const pathData = `M ${x1.toFixed(2)} ${y1.toFixed(2)} L ${x2.toFixed(2)} ${y2.toFixed(2)} A ${outerR.toFixed(2)} ${outerR.toFixed(2)} 0 0 1 ${x3.toFixed(2)} ${y3.toFixed(2)} L ${x4.toFixed(2)} ${y4.toFixed(2)} A ${innerR} ${innerR} 0 0 0 ${x1.toFixed(2)} ${y1.toFixed(2)} Z`;

        const fillOpacity = count === 0 ? 0.15 : (0.45 + ratio * 0.55).toFixed(2);
        const fillColor = count === 0 ? '#27272a' : '#1DB954';

        svgContent += `
          <path 
            d="${pathData}" 
            fill="${fillColor}" 
            fill-opacity="${fillOpacity}" 
            class="clock-wedge"
            data-clock-hour="${h}" data-clock-count="${count}"
          />
        `;
      }

      // Esfera central con marcas horarias 0, 6, 12, 18
      svgContent += `
        <circle cx="${cx}" cy="${cy}" r="${innerR - 2}" fill="#09090b" stroke="#27272a" stroke-width="1.5" />
        <text x="${cx}" y="${cy - 24}" text-anchor="middle" fill="#a1a1aa" font-size="11" font-weight="800">0</text>
        <text x="${cx + 26}" y="${cy + 4}" text-anchor="middle" fill="#a1a1aa" font-size="11" font-weight="800">6</text>
        <text x="${cx}" y="${cy + 31}" text-anchor="middle" fill="#a1a1aa" font-size="11" font-weight="800">12</text>
        <text x="${cx - 25}" y="${cy + 4}" text-anchor="middle" fill="#a1a1aa" font-size="11" font-weight="800">18</text>
        <circle cx="${cx}" cy="${cy}" r="3" fill="#1DB954" />
      `;

      svg.innerHTML = svgContent;
    }

    window.showClockHourDetail = function(hour, count) {
      const nextH = (hour + 1) % 24;
      const hStr = `${hour.toString().padStart(2, '0')}:00 - ${nextH.toString().padStart(2, '0')}:00`;
      document.getElementById('clockHoverInfo').innerHTML =
        t('charts.clockDetail', { range: hStr, count: fmtNum(count) });
    };

    function renderYearlyBars(yearsData) {
      const container = document.getElementById('yearlyBarsContainer');
      if (!yearsData.length) {
        container.innerHTML = `<div class="w-full text-center text-xs text-zinc-500">${escapeHTML(t('charts.yearlyEmpty'))}</div>`;
        return;
      }
      const maxVal = Math.max(...yearsData.map(y => y.count), 1);

      container.innerHTML = yearsData.map(y => {
        const pct = Math.max(8, Math.round((y.count / maxVal) * 100));
        return `
          <div data-year-filter="${y.year}" class="flex-1 min-w-[48px] h-full flex flex-col items-center justify-end gap-1.5 cursor-pointer group">
            <span class="text-[11px] font-bold text-zinc-400 group-hover:text-white">${fmtNum(y.count)}</span>
            <div class="w-full max-w-[38px] bg-[#1DB954] group-hover:bg-[#22c55e] rounded-t-lg transition-all" style="height: ${pct}%"></div>
            <span class="text-xs font-extrabold text-white group-hover:text-[#1DB954]">${y.year}</span>
          </div>
        `;
      }).join('');
    }

    function renderWeekdayBars(weekdayCounts) {
      const container = document.getElementById('weekdayBarsContainer');
      const names = t('charts.weekdays');
      const maxVal = Math.max(...weekdayCounts, 1);

      container.innerHTML = weekdayCounts.map((count, idx) => {
        const pct = Math.max(8, Math.round((count / maxVal) * 100));
        return `
          <div class="flex-1 h-full flex flex-col items-center justify-end gap-1.5 group">
            <span class="text-[10px] font-bold text-zinc-400 group-hover:text-white">${fmtNum(count)}</span>
            <div class="w-full max-w-[34px] bg-[#1DB954]/85 group-hover:bg-[#1DB954] rounded-t-lg transition-all" style="height: ${pct}%"></div>
            <span class="text-[11px] font-bold text-zinc-400">${names[idx]}</span>
          </div>
        `;
      }).join('');
    }

    window.filterBySpecificYear = function(year) {
      state.period = 'year';
      state.selectedYear = year;
      const periodSel = document.getElementById('periodSelect');
      const yearSel = document.getElementById('yearSelect');
      periodSel.value = 'year';
      yearSel.classList.remove('hidden');
      yearSel.value = year;
      applyFiltersAndCompute();
      showToast(t('toast.filterYear', { year }));
    };

    // ----------------------------------------------------------------------------
    // 6. MODAL DE PERFIL DE ARTISTA
    // ----------------------------------------------------------------------------
    window.openArtistProfile = function(artistName) {
      if (!state.lastAnalytics) return;

      // Ordenar todos los artistas por reproducciones para obtener posición histórica #1, #2...
      const ranked = [...state.lastAnalytics.artists].sort((a, b) => b.plays - a.plays || b.ms - a.ms);
      const rankIdx = ranked.findIndex(a => a.name.toLowerCase() === artistName.toLowerCase());
      if (rankIdx === -1) return;

      const artist = ranked[rankIdx];
      const rankNumber = rankIdx + 1;
      const mins = Math.round(artist.ms / 60000);
      const sharePct = state.lastAnalytics.totalPlays > 0
        ? ((artist.plays / state.lastAnalytics.totalPlays) * 100).toFixed(1)
        : '0';

      const initials = artist.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
      const avatarEl = document.getElementById('artistModalAvatar');
      const key = normalizeArtistKey(artist.name);
      const cachedImg = artistImageCache.get(key);

      if (cachedImg) {
        avatarEl.innerHTML = `<img src="${escapeHTML(cachedImg)}" alt="${escapeHTML(artist.name)}" class="w-full h-full object-cover" />`;
      } else {
        avatarEl.textContent = initials || '♪';
        const topTrackName = Array.from(artist.tracks.values()).sort((a, b) => b.plays - a.plays)[0]?.title || '';
        fetchArtistArtwork(artist.name, topTrackName).then((foundUrl) => {
          if (foundUrl && document.getElementById('artistModalName').textContent === artist.name) {
            avatarEl.innerHTML = `<img src="${escapeHTML(foundUrl)}" alt="${escapeHTML(artist.name)}" class="w-full h-full object-cover" />`;
            renderAll();
          }
        });
      }

      document.getElementById('artistModalName').textContent = artist.name;
      document.getElementById('artistModalRankPill').textContent = t('artistModal.rankPill', { rank: rankNumber });
      document.getElementById('artistModalPlays').textContent = `${fmtNum(artist.plays)}x`;
      document.getElementById('artistModalMinutes').textContent = `${fmtNum(mins)}m`;
      document.getElementById('artistModalRankBig').textContent = `#${rankNumber}`;
      document.getElementById('artistModalShare').textContent = `${sharePct}%`;
      document.getElementById('artistModalTracksHeading').textContent = t('artistModal.tracksHeading', { artist: artist.name });

      // Badges de plataformas en cabecera
      const activePlats = Object.entries(artist.platforms).filter(([, c]) => c > 0);
      document.getElementById('artistModalPlatforms').innerHTML = activePlats.map(([k]) =>
        `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${PLATFORMS[k].badgeBg}">${PLATFORMS[k].name}</span>`
      ).join('');

      // Desglose exacto por plataforma
      document.getElementById('artistModalPlatBreakdown').innerHTML = activePlats.map(([k, count]) => `
        <div class="px-3 py-1.5 rounded-xl bg-[#18181c] border border-[#27272a] flex items-center gap-2">
          <span class="w-2 h-2 rounded-full" style="background-color: ${PLATFORMS[k].color}"></span>
          <span class="text-zinc-300 font-semibold">${PLATFORMS[k].name}:</span>
          <span class="font-black text-white">${fmtNum(count)}x</span>
        </div>
      `).join('');

      // Top canciones del artista
      const artistTracks = Array.from(artist.tracks.values()).sort((a, b) => b.plays - a.plays);
      document.getElementById('artistModalTopTracks').innerHTML = artistTracks.slice(0, 10).map((track, i) => {
        const tMins = Math.round(track.ms / 60000);
        return `
          <div class="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#121216] border border-[#27272a]">
            <div class="flex items-center gap-3 min-w-0">
              <span class="font-black text-xs ${i === 0 ? 'text-[#1DB954]' : 'text-zinc-500'} w-4">${i + 1}</span>
              <div class="min-w-0">
                <div class="font-bold text-xs sm:text-sm text-white truncate">${escapeHTML(track.title)}</div>
                <div class="text-[11px] text-zinc-400">${escapeHTML(t('artistModal.playsLong', { count: fmtNum(track.plays) }))} ${tMins > 0 ? `· ${fmtNum(tMins)} ${escapeHTML(t('common.minShort'))}` : ''}</div>
              </div>
            </div>
          </div>
        `;
      }).join('');

      document.getElementById('artistProfileModal').classList.remove('hidden');

      // Vincular botón directo a OmniPulsed para este artista
      const createBtn = document.getElementById('artistModalCreateWrappedBtn');
      createBtn.onclick = () => {
        document.getElementById('artistProfileModal').classList.add('hidden');
        state.wrapped.mode = 'artist';
        state.wrapped.selectedArtist = artist.name;
        document.querySelectorAll('.wmode-btn').forEach(b => {
          const isTarget = b.dataset.wmode === 'artist';
          b.classList.toggle('active', isTarget);
          b.classList.toggle('bg-[#1DB954]', isTarget);
          b.classList.toggle('text-black', isTarget);
          b.classList.toggle('font-extrabold', isTarget);
          b.classList.toggle('bg-[#18181c]', !isTarget);
          b.classList.toggle('border', !isTarget);
          b.classList.toggle('border-[#27272a]', !isTarget);
          b.classList.toggle('text-zinc-300', !isTarget);
        });
        document.getElementById('wrappedArtistControls').classList.remove('hidden');
        document.getElementById('wrappedTopControls').classList.add('hidden');
        switchTab('omnipulsed');
        syncWrappedArtistOptions();
        renderWrappedCanvas();
      };
    };

    // ----------------------------------------------------------------------------
    // 7B. MOTOR GENERADOR DE TARJETAS OMNIPULSED (HTML5 CANVAS HD 1080px)
    // ----------------------------------------------------------------------------
    function getWrappedPeriodRecords() {
      const now = Date.now();
      const DAY = 24 * 60 * 60 * 1000;
      const wp = state.wrapped.period;

      let startTs = null;
      let endTs = now;
      let label = t('wrapped.canvasAll');

      if (wp === '12m') {
        startTs = now - 365 * DAY;
        label = t('wrapped.canvas12m');
      } else if (wp === '6m') {
        startTs = now - 182 * DAY;
        label = t('wrapped.canvas6m');
      } else if (wp.startsWith('year_')) {
        const y = Number(wp.replace('year_', ''));
        startTs = new Date(y, 0, 1).getTime();
        endTs = new Date(y, 11, 31, 23, 59, 59, 999).getTime();
        label = t('wrapped.canvasYear', { year: y });
      }

      const recs = state.allRecords.filter(r => {
        if (startTs !== null && r.ts < startTs) return false;
        if (r.ts > endTs) return false;
        return true;
      });

      return { records: recs, periodLabel: label };
    }

    function syncWrappedArtistOptions() {
      const { records } = getWrappedPeriodRecords();
      const analytics = buildAnalytics(records, []);
      const topArtists = [...analytics.artists].sort((a, b) => b.plays - a.plays || b.ms - a.ms).slice(0, 15);
      const select = document.getElementById('wrappedArtistSelect');
      if (!select) return;

      if (!topArtists.length) {
        select.innerHTML = `<option value="">${escapeHTML(t('wrapped.noArtistsPeriod'))}</option>`;
        state.wrapped.selectedArtist = '';
        return;
      }

      select.innerHTML = topArtists.map((a, idx) =>
        `<option value="${escapeHTML(a.name)}">#${idx + 1} · ${escapeHTML(a.name)} (${fmtNum(a.plays)}x)</option>`
      ).join('');

      if (state.wrapped.selectedArtist && topArtists.some(a => a.name.toLowerCase() === state.wrapped.selectedArtist.toLowerCase())) {
        const match = topArtists.find(a => a.name.toLowerCase() === state.wrapped.selectedArtist.toLowerCase());
        select.value = match.name;
        state.wrapped.selectedArtist = match.name;
      } else {
        state.wrapped.selectedArtist = topArtists[0].name;
        select.value = topArtists[0].name;
      }
    }

    function drawRoundRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }

    function truncateCanvasText(ctx, text, maxWidth) {
      let str = String(text || '');
      if (ctx.measureText(str).width <= maxWidth) return str;
      while (str.length > 0 && ctx.measureText(str + '…').width > maxWidth) {
        str = str.slice(0, -1);
      }
      return str + '…';
    }

    function renderWrappedCanvas() {
      const canvas = document.getElementById('wrappedCanvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');

      const isStory = state.wrapped.format === 'story';
      const W = 1080;
      const H = isStory ? 1920 : 1080;
      canvas.width = W;
      canvas.height = H;

      document.getElementById('wrappedDimensionsBadge').textContent = `${W} × ${H} px`;

      // Paletas de temas
      const themes = {
        emerald: {
          bgTop: '#052e16',
          bgMid: '#09090b',
          bgBot: '#064e3b',
          accent: '#1DB954',
          accentSoft: 'rgba(29, 185, 84, 0.16)',
          cardBg: 'rgba(24, 24, 28, 0.88)',
          cardBorder: 'rgba(29, 185, 84, 0.35)'
        },
        neon: {
          bgTop: '#2e1065',
          bgMid: '#09090b',
          bgBot: '#4c1d95',
          accent: '#c084fc',
          accentSoft: 'rgba(192, 132, 252, 0.16)',
          cardBg: 'rgba(24, 24, 28, 0.88)',
          cardBorder: 'rgba(192, 132, 252, 0.35)'
        },
        gold: {
          bgTop: '#451a03',
          bgMid: '#09090b',
          bgBot: '#78350f',
          accent: '#fbbf24',
          accentSoft: 'rgba(251, 191, 36, 0.16)',
          cardBg: 'rgba(24, 24, 28, 0.88)',
          cardBorder: 'rgba(251, 191, 36, 0.35)'
        }
      };
      const T = themes[state.wrapped.theme] || themes.emerald;

      // Fondo degradado + círculos decorativos estilo Wrapped
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, T.bgTop);
      grad.addColorStop(0.48, T.bgMid);
      grad.addColorStop(1, T.bgBot);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Resplandores radiales
      const glow1 = ctx.createRadialGradient(W * 0.85, H * 0.15, 20, W * 0.85, H * 0.15, 480);
      glow1.addColorStop(0, T.accentSoft);
      glow1.addColorStop(1, 'transparent');
      ctx.fillStyle = glow1;
      ctx.fillRect(0, 0, W, H);

      const glow2 = ctx.createRadialGradient(W * 0.15, H * 0.85, 20, W * 0.15, H * 0.85, 520);
      glow2.addColorStop(0, T.accentSoft);
      glow2.addColorStop(1, 'transparent');
      ctx.fillStyle = glow2;
      ctx.fillRect(0, 0, W, H);

      // Cabecera Logo OmniPulse + Etiqueta Periodo
      const pad = 72;
      const topY = isStory ? 96 : 64;

      // Emblema logo OmniPulse en Canvas
      drawRoundRect(ctx, pad, topY, 56, 56, 16);
      ctx.fillStyle = '#121216';
      ctx.fill();
      ctx.strokeStyle = T.cardBorder;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = T.accent;
      ctx.beginPath();
      ctx.arc(pad + 28, topY + 28, 19, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#09090b';
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(pad + 15, topY + 28);
      ctx.lineTo(pad + 19, topY + 28);
      ctx.lineTo(pad + 22.5, topY + 19);
      ctx.lineTo(pad + 27, topY + 37);
      ctx.lineTo(pad + 31.5, topY + 23);
      ctx.lineTo(pad + 34.5, topY + 28);
      ctx.lineTo(pad + 41, topY + 28);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 34px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('OmniPulsed', pad + 72, topY + 39);

      // Pill Periodo derecha
      const { records, periodLabel } = getWrappedPeriodRecords();
      ctx.font = '800 22px Inter, system-ui, sans-serif';
      const badgeW = ctx.measureText(periodLabel).width + 44;
      drawRoundRect(ctx, W - pad - badgeW, topY + 4, badgeW, 48, 24);
      ctx.fillStyle = T.accentSoft;
      ctx.fill();
      ctx.strokeStyle = T.cardBorder;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = T.accent;
      ctx.textAlign = 'center';
      ctx.fillText(periodLabel, W - pad - badgeW / 2, topY + 36);

      if (!records.length) {
        ctx.fillStyle = '#a1a1aa';
        ctx.font = '700 32px Inter, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(t('wrapped.canvasEmpty'), W / 2, H / 2);
        return;
      }

      const analytics = buildAnalytics(records, []);
      const totalMinutes = Math.round(analytics.totalMs / 60000);
      const activePlatforms = Object.entries(analytics.platCounts)
        .filter(([, c]) => c > 0)
        .map(([k]) => PLATFORMS[k].name);

      // ========================================================================
      // RENDER MODO 1: ARTISTA DESTACADO (#1 O ELEGIDO)
      // ========================================================================
      if (state.wrapped.mode === 'artist') {
        const rankedArtists = [...analytics.artists].sort((a, b) => b.plays - a.plays || b.ms - a.ms);
        const artistIdx = rankedArtists.findIndex(a => a.name.toLowerCase() === state.wrapped.selectedArtist.toLowerCase());
        const resolvedIdx = artistIdx >= 0 ? artistIdx : 0;
        const artist = rankedArtists[resolvedIdx];
        if (!artist) return;

        const rankPos = resolvedIdx + 1;
        const artistMins = Math.round(artist.ms / 60000);
        const sharePct = analytics.totalPlays > 0 ? ((artist.plays / analytics.totalPlays) * 100).toFixed(1) : '0';
        const topPlatEntry = Object.entries(artist.platforms).sort((a, b) => b[1] - a[1])[0];
        const mainPlatName = (topPlatEntry && topPlatEntry[1] > 0) ? PLATFORMS[topPlatEntry[0]].name : t('wrapped.canvasMultiPlat');
        const topArtistTrack = Array.from(artist.tracks.values()).sort((a, b) => b.plays - a.plays || b.ms - a.ms)[0] || null;

        // Avatar Gigante con Imagen Real o Iniciales
        const avatarSize = isStory ? 260 : 170;
        const avatarY = isStory ? 260 : 175;
        const initials = artist.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
        const artworkImg = getCanvasArtworkImage(artist.name);

        const avGrad = ctx.createLinearGradient(W / 2 - avatarSize / 2, avatarY, W / 2 + avatarSize / 2, avatarY + avatarSize);
        avGrad.addColorStop(0, T.accent);
        avGrad.addColorStop(1, '#18181c');
        ctx.save();
        drawRoundRect(ctx, W / 2 - avatarSize / 2, avatarY, avatarSize, avatarSize, 44);
        ctx.fillStyle = avGrad;
        ctx.fill();
        ctx.clip();

        if (artworkImg) {
          ctx.drawImage(artworkImg, W / 2 - avatarSize / 2, avatarY, avatarSize, avatarSize);
        } else {
          ctx.fillStyle = '#ffffff';
          ctx.font = `900 ${isStory ? 96 : 64}px Inter, system-ui, sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText(initials || '♪', W / 2, avatarY + avatarSize * 0.63);
        }
        ctx.restore();

        drawRoundRect(ctx, W / 2 - avatarSize / 2, avatarY, avatarSize, avatarSize, 44);
        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = 4;
        ctx.stroke();

        // Badge TOP LISTENER
        const badgeY = avatarY + avatarSize + (isStory ? 56 : 36);
        const listenerText = rankPos === 1 ? t('wrapped.canvasRank1') : t('wrapped.canvasRankN', { pos: rankPos });
        ctx.font = '900 24px Inter, system-ui, sans-serif';
        const lBadgeW = ctx.measureText(listenerText).width + 52;
        drawRoundRect(ctx, W / 2 - lBadgeW / 2, badgeY, lBadgeW, 50, 25);
        ctx.fillStyle = T.accent;
        ctx.fill();
        ctx.fillStyle = '#09090b';
        ctx.fillText(listenerText, W / 2, badgeY + 33);

        // Nombre del Artista
        const nameY = badgeY + (isStory ? 115 : 85);
        ctx.fillStyle = '#ffffff';
        ctx.font = `900 ${isStory ? 76 : 58}px Inter, system-ui, sans-serif`;
        ctx.fillText(truncateCanvasText(ctx, artist.name, W - pad * 2), W / 2, nameY);

        // Grid 2x2 de Estadísticas del Artista
        const gridY = nameY + (isStory ? 75 : 44);
        const gap = 24;
        const boxW = (W - pad * 2 - gap) / 2;
        const boxH = isStory ? 210 : 145;

        const statBoxes = [
          { val: `${fmtNum(artistMins)} ${t('common.minShort')}`, lbl: t('wrapped.canvasMins') },
          { val: `${fmtNum(artist.plays)}x`, lbl: t('wrapped.canvasPlays') },
          { val: `${sharePct}%`, lbl: t('wrapped.canvasShare') },
          { val: mainPlatName, lbl: t('wrapped.canvasMainPlat') }
        ];

        statBoxes.forEach((box, idx) => {
          const col = idx % 2;
          const row = Math.floor(idx / 2);
          const bx = pad + col * (boxW + gap);
          const by = gridY + row * (boxH + gap);

          drawRoundRect(ctx, bx, by, boxW, boxH, 28);
          ctx.fillStyle = T.cardBg;
          ctx.fill();
          ctx.strokeStyle = T.cardBorder;
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.textAlign = 'left';
          ctx.fillStyle = T.accent;
          ctx.font = `900 ${isStory ? 54 : 40}px Inter, system-ui, sans-serif`;
          ctx.fillText(truncateCanvasText(ctx, box.val, boxW - 56), bx + 32, by + (isStory ? 98 : 68));

          ctx.fillStyle = '#a1a1aa';
          ctx.font = '800 20px Inter, system-ui, sans-serif';
          ctx.fillText(box.lbl, bx + 32, by + (isStory ? 152 : 112));
        });

        // Tarjeta Canción #1 de este artista
        if (topArtistTrack) {
          const trackBoxY = gridY + 2 * (boxH + gap) + 8;
          const trackBoxH = isStory ? 165 : 120;
          drawRoundRect(ctx, pad, trackBoxY, W - pad * 2, trackBoxH, 28);
          ctx.fillStyle = T.cardBg;
          ctx.fill();
          ctx.strokeStyle = T.cardBorder;
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.textAlign = 'left';
          ctx.fillStyle = T.accent;
          ctx.font = '800 20px Inter, system-ui, sans-serif';
          ctx.fillText(t('wrapped.canvasFavTrack'), pad + 34, trackBoxY + (isStory ? 54 : 42));

          ctx.fillStyle = '#ffffff';
          ctx.font = `900 ${isStory ? 38 : 30}px Inter, system-ui, sans-serif`;
          ctx.fillText(
            truncateCanvasText(ctx, `${topArtistTrack.title} (${fmtNum(topArtistTrack.plays)}x)`, W - pad * 2 - 68),
            pad + 34,
            trackBoxY + (isStory ? 114 : 86)
          );
        }

      } else {
        // ======================================================================
        // RENDER MODO 2: TOP 5 O TOP 10 (ARTISTAS O CANCIONES)
        // ======================================================================
        const countLimit = state.wrapped.topCount; // 5 o 10
        const isArtistsCat = state.wrapped.topCategory === 'artists';

        const titleY = isStory ? 235 : 172;
        ctx.textAlign = 'left';
        ctx.fillStyle = '#ffffff';
        ctx.font = `900 ${isStory ? 64 : 46}px Inter, system-ui, sans-serif`;
        ctx.fillText(isArtistsCat ? t('wrapped.canvasTopArtists', { count: countLimit }) : t('wrapped.canvasTopTracks', { count: countLimit }), pad, titleY);

        const items = isArtistsCat
          ? [...analytics.artists].sort((a, b) => b.plays - a.plays || b.ms - a.ms).slice(0, countLimit)
          : [...analytics.tracks].sort((a, b) => b.plays - a.plays || b.ms - a.ms).slice(0, countLimit);

        const listStartY = titleY + (isStory ? 46 : 28);
        const footerReserve = isStory ? 210 : 125;
        const availH = H - listStartY - footerReserve;
        const rowGap = countLimit === 10 ? (isStory ? 14 : 8) : (isStory ? 24 : 14);
        const rowH = Math.floor((availH - rowGap * (countLimit - 1)) / countLimit);

        items.forEach((item, idx) => {
          const ry = listStartY + idx * (rowH + rowGap);
          drawRoundRect(ctx, pad, ry, W - pad * 2, rowH, countLimit === 10 ? 18 : 24);
          ctx.fillStyle = T.cardBg;
          ctx.fill();
          ctx.strokeStyle = idx === 0 ? T.accent : 'rgba(255,255,255,0.08)';
          ctx.lineWidth = idx === 0 ? 3 : 1.5;
          ctx.stroke();

          // Número de posición
          ctx.textAlign = 'left';
          ctx.fillStyle = idx < 3 ? T.accent : '#a1a1aa';
          const numFontSize = countLimit === 10 ? (isStory ? 34 : 24) : (isStory ? 46 : 32);
          ctx.font = `900 ${numFontSize}px Inter, system-ui, sans-serif`;
          ctx.fillText(`#${idx + 1}`, pad + 28, ry + rowH * 0.65);

          // Nombre principal y subtítulo
          const primaryText = isArtistsCat ? item.name : item.title;
          const minsVal = Math.round(item.ms / 60000);
          const rightStat = `${fmtNum(item.plays)}x${minsVal > 0 ? ` · ${fmtNum(minsVal)}m` : ''}`;

          ctx.font = `800 ${countLimit === 10 ? (isStory ? 24 : 18) : (isStory ? 28 : 22)}px Inter, system-ui, sans-serif`;
          const statW = ctx.measureText(rightStat).width;

          const textStartX = pad + (countLimit === 10 ? 105 : 125);
          const maxTextW = W - pad - textStartX - statW - 44;

          ctx.fillStyle = '#ffffff';
          const mainFontSize = countLimit === 10 ? (isStory ? 30 : 21) : (isStory ? 38 : 27);
          ctx.font = `800 ${mainFontSize}px Inter, system-ui, sans-serif`;

          if (!isArtistsCat && countLimit === 5) {
            ctx.fillText(truncateCanvasText(ctx, primaryText, maxTextW), textStartX, ry + rowH * 0.48);
            ctx.fillStyle = '#a1a1aa';
            ctx.font = `600 ${isStory ? 24 : 18}px Inter, system-ui, sans-serif`;
            ctx.fillText(truncateCanvasText(ctx, item.artist, maxTextW), textStartX, ry + rowH * 0.80);
          } else {
            ctx.fillText(truncateCanvasText(ctx, primaryText, maxTextW), textStartX, ry + rowH * 0.64);
          }

          // Estadística derecha
          ctx.textAlign = 'right';
          ctx.fillStyle = T.accent;
          ctx.font = `800 ${countLimit === 10 ? (isStory ? 24 : 18) : (isStory ? 28 : 22)}px Inter, system-ui, sans-serif`;
          ctx.fillText(rightStat, W - pad - 28, ry + rowH * 0.64);
        });
      }

      // PIE DE TARJETA UNIFICADO (RESUMEN MINUTOS + PLATAFORMAS + MARCA)
      const footerY = H - (isStory ? 140 : 88);
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pad, footerY - 26);
      ctx.lineTo(W - pad, footerY - 26);
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 24px Inter, system-ui, sans-serif';
      ctx.fillText(t('wrapped.canvasFooterStats', { mins: fmtNum(totalMinutes), plays: fmtNum(analytics.totalPlays) }), pad, footerY + 12);

      ctx.fillStyle = '#a1a1aa';
      ctx.font = '600 20px Inter, system-ui, sans-serif';
      const platsText = activePlatforms.length ? t('wrapped.canvasSources', { sources: activePlatforms.join(' · ') }) : 'OmniPulse Analytics';
      ctx.fillText(truncateCanvasText(ctx, platsText, W - pad * 2 - 220), pad, footerY + 46);

      ctx.textAlign = 'right';
      ctx.fillStyle = T.accent;
      ctx.font = '900 24px Inter, system-ui, sans-serif';
      const brandHost = (window.location.hostname && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1')
        ? window.location.hostname
        : 'OmniPulse';
      ctx.fillText(brandHost, W - pad, footerY + 28);
    }

    function downloadWrappedPNG() {
      const canvas = document.getElementById('wrappedCanvas');
      if (!canvas) return;
      const link = document.createElement('a');
      const suffix = state.wrapped.mode === 'artist'
        ? state.wrapped.selectedArtist.toLowerCase().replace(/[^a-z0-9]+/g, '-')
        : `top-${state.wrapped.topCount}-${state.wrapped.topCategory}`;
      link.download = `omnipulsed-${suffix || 'wrapped'}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      showToast(t('toast.downloaded'));
    }

    async function shareWrappedPNG() {
      const canvas = document.getElementById('wrappedCanvas');
      if (!canvas) return;

      canvas.toBlob(async (blob) => {
        if (!blob) {
          downloadWrappedPNG();
          return;
        }
        const file = new File([blob], 'omnipulsed.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({
              title: t('wrapped.shareTitle'),
              text: t('wrapped.shareText'),
              files: [file]
            });
            showToast(t('toast.shared'));
          } catch (err) {
            if (err.name !== 'AbortError') downloadWrappedPNG();
          }
        } else {
          downloadWrappedPNG();
        }
      }, 'image/png');
    }

    // ----------------------------------------------------------------------------
    // 8. PROCESADOR DE ARCHIVOS SUBIDOS (JSON + CSV)
    // ----------------------------------------------------------------------------
    async function processUploadedFiles(fileList) {
      const files = Array.from(fileList || []);
      if (!files.length) return;

      const progressBox = document.getElementById('importProgressBox');
      const statusLabel = document.getElementById('importStatusLabel');
      const percentLabel = document.getElementById('importPercentLabel');
      const progressFill = document.getElementById('importProgressFill');
      const summaryLog = document.getElementById('importSummaryLog');

      progressBox.classList.remove('hidden');
      let allNormalized = [];

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const pct = Math.round((i / files.length) * 85);
        statusLabel.textContent = t('import.processing', { name: file.name });
        percentLabel.textContent = `${pct}%`;
        progressFill.style.width = `${pct}%`;

        try {
          const text = await file.text();
          let rawData = [];
          if (file.name.toLowerCase().endsWith('.csv')) {
            rawData = parseCSV(text);
          } else {
            const parsedJson = JSON.parse(text);
            rawData = Array.isArray(parsedJson) ? parsedJson : (parsedJson.items || parsedJson.history || []);
          }
          const normalized = normalizeRecords(rawData, file.name);
          allNormalized = allNormalized.concat(normalized);
        } catch (err) {
          console.error('Error importando archivo:', file.name, err);
          showToast(t('toast.importError', { name: file.name }), 'error');
        }
      }

      statusLabel.textContent = t('import.saving');
      percentLabel.textContent = '95%';
      progressFill.style.width = '95%';

      if (allNormalized.length > 0) {
        await vault.upsertMany(allNormalized);
        state.allRecords = await vault.getAll();
        updateYearDropdown();
        applyFiltersAndCompute();
      }

      percentLabel.textContent = '100%';
      progressFill.style.width = '100%';
      statusLabel.textContent = t('import.done');
      summaryLog.textContent = t('import.summary', { count: fmtNum(allNormalized.length), files: files.length });
      showToast(t('toast.imported', { count: fmtNum(allNormalized.length) }));
    }

    const VALID_TABS = new Set(['overview', 'charts', 'artists', 'omnipulsed', 'import']);

    function resolveInitialTab() {
      const hashTab = window.location.hash.replace(/^#\/?/, '').toLowerCase();
      if (VALID_TABS.has(hashTab)) return hashTab;
      const pathSeg = window.location.pathname.replace(/^\/+|\/+$/g, '').split('/').pop().toLowerCase();
      if (VALID_TABS.has(pathSeg)) return pathSeg;
      return 'overview';
    }

    function switchTab(tabName, syncUrl = true) {
      if (!VALID_TABS.has(tabName)) tabName = 'overview';
      state.activeTab = tabName;
      document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabName);
      });
      document.querySelectorAll('.tab-panel').forEach(panel => {
        panel.classList.add('hidden');
        panel.classList.remove('flex');
      });
      const target = document.getElementById(`tab-${tabName}`);
      if (target) {
        target.classList.remove('hidden');
        target.classList.add('flex');
      }

      document.getElementById('desktopPageTitle').textContent = t(`tabTitle.${tabName}`) || 'OmniPulse';

      if (syncUrl && window.location.hash !== `#${tabName}`) {
        try {
          history.replaceState(null, '', `#${tabName}`);
        } catch (_) {}
      }

      if (tabName === 'omnipulsed') {
        syncWrappedArtistOptions();
        renderWrappedCanvas();
      }
    }

    function showToast(msg, type = 'ok') {
      const box = document.getElementById('toastBox');
      const el = document.createElement('div');
      el.className = `${type === 'error' ? 'bg-red-600 text-white' : 'bg-[#1DB954] text-black'} px-4 py-2.5 rounded-xl font-extrabold text-xs shadow-xl transition-all`;
      el.textContent = msg;
      box.appendChild(el);
      setTimeout(() => {
        el.style.opacity = '0';
        setTimeout(() => el.remove(), 250);
      }, 3000);
    }

    // ----------------------------------------------------------------------------
    // 8B. PUENTE DE CONEXIÓN DIRECTA A PLATAFORMAS (OAUTH PKCE / MUSICKIT / API)
    // ----------------------------------------------------------------------------
    const BRIDGE_KEYS = {
      spotifyClientId: 'op_bridge_spotify_cid',
      spotifyToken: 'op_bridge_spotify_token',
      spotifyExp: 'op_bridge_spotify_exp',
      spotifyVerifier: 'op_bridge_spotify_verifier',
      youtubeClientId: 'op_bridge_yt_cid',
      youtubeToken: 'op_bridge_yt_token',
      youtubeExp: 'op_bridge_yt_exp',
      appleDevToken: 'op_bridge_apple_dev',
      appleUserToken: 'op_bridge_apple_user',
      oauthState: 'op_bridge_oauth_state'
    };

    let activeBridgePlatform = null;

    function getBridgeRedirectUri() {
      return window.location.origin + window.location.pathname;
    }

    function generateCodeVerifier(length = 64) {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~';
      const arr = new Uint8Array(length);
      crypto.getRandomValues(arr);
      return Array.from(arr, x => chars[x % chars.length]).join('');
    }

    function createOAuthState(provider) {
      const value = `${provider}.${generateCodeVerifier(32)}`;
      try { sessionStorage.setItem(BRIDGE_KEYS.oauthState, value); } catch (_) {}
      return value;
    }

    function consumeOAuthState(provider, received) {
      let expected = null;
      try {
        expected = sessionStorage.getItem(BRIDGE_KEYS.oauthState);
        sessionStorage.removeItem(BRIDGE_KEYS.oauthState);
      } catch (_) {}
      return Boolean(received && expected && received === expected && received.startsWith(`${provider}.`));
    }

    async function sha256Base64Url(plain) {
      const data = new TextEncoder().encode(plain);
      const hash = await crypto.subtle.digest('SHA-256', data);
      return btoa(String.fromCharCode(...new Uint8Array(hash)))
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');
    }

    function isBridgeConnected(plat) {
      const now = Date.now();
      if (plat === 'spotify') {
        const tok = localStorage.getItem(BRIDGE_KEYS.spotifyToken);
        const exp = Number(localStorage.getItem(BRIDGE_KEYS.spotifyExp) || 0);
        return Boolean(tok && (!exp || exp > now));
      }
      if (plat === 'youtube') {
        const tok = localStorage.getItem(BRIDGE_KEYS.youtubeToken);
        const exp = Number(localStorage.getItem(BRIDGE_KEYS.youtubeExp) || 0);
        return Boolean(tok && (!exp || exp > now));
      }
      if (plat === 'apple') {
        return Boolean(localStorage.getItem(BRIDGE_KEYS.appleUserToken) && localStorage.getItem(BRIDGE_KEYS.appleDevToken));
      }
      return false;
    }

    function updateBridgeUI() {
      ['spotify', 'apple', 'youtube'].forEach(plat => {
        const connected = isBridgeConnected(plat);
        const statusEl = document.getElementById(`bridgeStatus-${plat}`);
        const directEl = document.getElementById(`bridgeDirect-${plat}`);
        const connectBtn = document.getElementById(`bridgeConnect-${plat}`);
        const syncBtn = document.getElementById(`bridgeSync-${plat}`);
        const discBtn = document.getElementById(`bridgeDisconnect-${plat}`);
        if (!statusEl || !connectBtn || !syncBtn || !discBtn) return;

        if (connected) {
          statusEl.textContent = t('bridge.connected');
          statusEl.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#1DB954]/20 text-[#1DB954]';
          if (directEl) directEl.classList.add('hidden');
          connectBtn.classList.add('hidden');
          syncBtn.classList.remove('hidden');
          discBtn.classList.remove('hidden');
        } else {
          statusEl.textContent = t('bridge.ready');
          const badgeColors = {
            spotify: 'bg-[#1DB954]/15 text-[#1DB954]',
            apple: 'bg-[#FA243C]/15 text-[#FA243C]',
            youtube: 'bg-[#FF0000]/15 text-[#FF0000]'
          };
          statusEl.className = `px-2 py-0.5 rounded-full text-[10px] font-bold ${badgeColors[plat] || 'bg-zinc-800 text-zinc-400'}`;
          if (directEl) directEl.classList.remove('hidden');
          connectBtn.classList.remove('hidden');
          syncBtn.classList.add('hidden');
          discBtn.classList.add('hidden');
        }
      });
    }

    function openBridgeModal(plat) {
      activeBridgePlatform = plat;
      const modal = document.getElementById('bridgeModal');
      const titleEl = document.getElementById('bridgeModalTitle');
      const descEl = document.getElementById('bridgeModalDesc');
      const redirectBox = document.getElementById('bridgeRedirectBox');
      const redirectText = document.getElementById('bridgeRedirectUriText');
      const credLabel = document.getElementById('bridgeCredentialLabel');
      const credInput = document.getElementById('bridgeCredentialInput');

      redirectText.textContent = getBridgeRedirectUri();

      if (plat === 'spotify') {
        titleEl.textContent = t('bridge.modalTitleSpotify');
        descEl.textContent = t('bridge.modalDescSpotify');
        redirectBox.classList.remove('hidden');
        credLabel.textContent = t('bridge.labelClientId');
        credInput.value = localStorage.getItem(BRIDGE_KEYS.spotifyClientId) || '';
        credInput.placeholder = 'e.g. 4a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d';
      } else if (plat === 'youtube') {
        titleEl.textContent = t('bridge.modalTitleYoutube');
        descEl.textContent = t('bridge.modalDescYoutube');
        redirectBox.classList.remove('hidden');
        credLabel.textContent = t('bridge.labelClientId');
        credInput.value = localStorage.getItem(BRIDGE_KEYS.youtubeClientId) || '';
        credInput.placeholder = 'e.g. 1234567890-abc.apps.googleusercontent.com';
      } else if (plat === 'apple') {
        titleEl.textContent = t('bridge.modalTitleApple');
        descEl.textContent = t('bridge.modalDescApple');
        redirectBox.classList.add('hidden');
        credLabel.textContent = t('bridge.labelDevToken');
        credInput.value = localStorage.getItem(BRIDGE_KEYS.appleDevToken) || '';
        credInput.placeholder = 'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6...';
      }

      modal.classList.remove('hidden');
    }

    async function connectSpotifyPKCE(clientId) {
      const verifier = generateCodeVerifier();
      const challenge = await sha256Base64Url(verifier);
      localStorage.setItem(BRIDGE_KEYS.spotifyClientId, clientId);
      localStorage.setItem(BRIDGE_KEYS.spotifyVerifier, verifier);

      const params = new URLSearchParams({
        client_id: clientId,
        response_type: 'code',
        redirect_uri: getBridgeRedirectUri(),
        code_challenge_method: 'S256',
        code_challenge: challenge,
        scope: 'user-read-recently-played',
        state: createOAuthState('spotify_pkce')
      });
      window.location.assign(`https://accounts.spotify.com/authorize?${params.toString()}`);
    }

    function connectYouTubeOAuth(clientId) {
      localStorage.setItem(BRIDGE_KEYS.youtubeClientId, clientId);
      const params = new URLSearchParams({
        client_id: clientId,
        redirect_uri: getBridgeRedirectUri(),
        response_type: 'token',
        scope: 'https://www.googleapis.com/auth/youtube.readonly',
        state: createOAuthState('youtube_oauth'),
        include_granted_scopes: 'true'
      });
      window.location.assign(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`);
    }

    function loadScriptOnce(src) {
      return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) return resolve();
        const s = document.createElement('script');
        s.src = src;
        s.async = true;
        s.onload = resolve;
        s.onerror = reject;
        document.head.appendChild(s);
      });
    }

    async function connectAppleMusicKit(devToken) {
      try {
        localStorage.setItem(BRIDGE_KEYS.appleDevToken, devToken);
        await loadScriptOnce('https://js-cdn.music.apple.com/musickit/v3/musickit.js');
        if (!window.MusicKit) throw new Error('MusicKit unavailable');
        await window.MusicKit.configure({
          developerToken: devToken,
          app: { name: 'OmniPulse', build: '1.0' }
        });
        const music = window.MusicKit.getInstance();
        const userToken = await music.authorize();
        if (!userToken) throw new Error('Authorization cancelled');
        localStorage.setItem(BRIDGE_KEYS.appleUserToken, userToken);
        document.getElementById('bridgeModal').classList.add('hidden');
        updateBridgeUI();
        await syncAppleRecent();
      } catch (err) {
        console.error('Apple MusicKit error:', err);
        showToast(t('bridge.syncError', { platform: 'Apple Music' }), 'error');
      }
    }

    async function syncSpotifyRecent() {
      const token = localStorage.getItem(BRIDGE_KEYS.spotifyToken);
      if (!token) return;
      try {
        const resp = await fetch('https://api.spotify.com/v1/me/player/recently-played?limit=50', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (resp.status === 401) {
          localStorage.removeItem(BRIDGE_KEYS.spotifyToken);
          updateBridgeUI();
          showToast(t('bridge.syncError', { platform: 'Spotify' }), 'error');
          return;
        }
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const data = await resp.json();
        const records = (data.items || []).map(item => {
          const track = item.track || {};
          const title = track.name || '';
          const artist = (track.artists && track.artists[0]?.name) || 'Artista Spotify';
          const ts = Date.parse(item.played_at);
          const ms = Number(track.duration_ms || 180000);
          if (!title || isNaN(ts)) return null;
          return {
            id: buildDedupeId('spotify', ts, title),
            platform: 'spotify',
            title: title.trim(),
            artist: artist.trim(),
            genre: inferGenre(artist, title),
            ts,
            ms
          };
        }).filter(Boolean);

        if (records.length) {
          await vault.upsertMany(records);
          state.allRecords = await vault.getAll();
          updateYearDropdown();
          applyFiltersAndCompute();
          showToast(t('bridge.syncSuccess', { count: fmtNum(records.length), platform: 'Spotify' }));
        } else {
          showToast(t('bridge.syncEmpty', { platform: 'Spotify' }));
        }
      } catch (err) {
        console.error('Spotify sync error:', err);
        showToast(t('bridge.syncError', { platform: 'Spotify' }), 'error');
      }
    }

    function parseIsoDurationMs(iso) {
      const m = String(iso || '').match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
      if (!m) return 195000;
      return ((Number(m[1] || 0) * 3600) + (Number(m[2] || 0) * 60) + Number(m[3] || 0)) * 1000;
    }

    async function syncYouTubeLiked() {
      const token = localStorage.getItem(BRIDGE_KEYS.youtubeToken);
      if (!token) return;
      try {
        const resp = await fetch('https://www.googleapis.com/youtube/v3/videos?myRating=like&part=snippet,contentDetails&maxResults=50', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (resp.status === 401) {
          localStorage.removeItem(BRIDGE_KEYS.youtubeToken);
          updateBridgeUI();
          showToast(t('bridge.syncError', { platform: 'YouTube' }), 'error');
          return;
        }
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const data = await resp.json();
        const records = (data.items || []).map(item => {
          const sn = item.snippet || {};
          const title = sn.title || '';
          const artist = String(sn.channelTitle || 'YouTube').replace(/\s*-\s*Topic$/i, '').trim();
          const ts = Date.parse(sn.publishedAt) || Date.now();
          const ms = parseIsoDurationMs(item.contentDetails?.duration);
          if (!title) return null;
          return {
            id: buildDedupeId('youtube', ts, title),
            platform: 'youtube',
            title: title.trim(),
            artist,
            genre: inferGenre(artist, title),
            ts,
            ms
          };
        }).filter(Boolean);

        if (records.length) {
          await vault.upsertMany(records);
          state.allRecords = await vault.getAll();
          updateYearDropdown();
          applyFiltersAndCompute();
          showToast(t('bridge.syncSuccess', { count: fmtNum(records.length), platform: 'YouTube' }));
        } else {
          showToast(t('bridge.syncEmpty', { platform: 'YouTube' }));
        }
      } catch (err) {
        console.error('YouTube sync error:', err);
        showToast(t('bridge.syncError', { platform: 'YouTube' }), 'error');
      }
    }

    async function syncAppleRecent() {
      const devToken = localStorage.getItem(BRIDGE_KEYS.appleDevToken);
      const userToken = localStorage.getItem(BRIDGE_KEYS.appleUserToken);
      if (!devToken || !userToken) return;
      try {
        const resp = await fetch('https://api.music.apple.com/v1/me/recent/played/tracks?limit=30', {
          headers: {
            Authorization: `Bearer ${devToken}`,
            'Music-User-Token': userToken
          }
        });
        if (resp.status === 401 || resp.status === 403) {
          localStorage.removeItem(BRIDGE_KEYS.appleUserToken);
          updateBridgeUI();
          showToast(t('bridge.syncError', { platform: 'Apple Music' }), 'error');
          return;
        }
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const data = await resp.json();
        const now = Date.now();
        const records = (data.data || []).map((item, idx) => {
          const attr = item.attributes || {};
          const title = attr.name || '';
          const artist = attr.artistName || 'Artista Apple Music';
          const ms = Number(attr.durationInMillis || 180000);
          const ts = now - idx * 240000;
          if (!title) return null;
          return {
            id: buildDedupeId('apple', ts, title),
            platform: 'apple',
            title: title.trim(),
            artist: artist.trim(),
            genre: inferGenre(artist, title, (attr.genreNames && attr.genreNames[0]) || ''),
            ts,
            ms
          };
        }).filter(Boolean);

        if (records.length) {
          await vault.upsertMany(records);
          state.allRecords = await vault.getAll();
          updateYearDropdown();
          applyFiltersAndCompute();
          showToast(t('bridge.syncSuccess', { count: fmtNum(records.length), platform: 'Apple Music' }));
        } else {
          showToast(t('bridge.syncEmpty', { platform: 'Apple Music' }));
        }
      } catch (err) {
        console.error('Apple sync error:', err);
        showToast(t('bridge.syncError', { platform: 'Apple Music' }), 'error');
      }
    }

    function disconnectBridge(plat) {
      if (plat === 'spotify') {
        localStorage.removeItem(BRIDGE_KEYS.spotifyToken);
        localStorage.removeItem(BRIDGE_KEYS.spotifyExp);
        showToast(t('bridge.disconnectedToast', { platform: 'Spotify' }));
      } else if (plat === 'youtube') {
        localStorage.removeItem(BRIDGE_KEYS.youtubeToken);
        localStorage.removeItem(BRIDGE_KEYS.youtubeExp);
        showToast(t('bridge.disconnectedToast', { platform: 'YouTube' }));
      } else if (plat === 'apple') {
        localStorage.removeItem(BRIDGE_KEYS.appleUserToken);
        showToast(t('bridge.disconnectedToast', { platform: 'Apple Music' }));
      }
      updateBridgeUI();
    }

    async function handleOAuthCallbacks() {
      const searchParams = new URLSearchParams(window.location.search);
      const code = searchParams.get('code');
      const searchState = searchParams.get('state');

      if (code && searchState && searchState.startsWith('spotify_pkce.')) {
        const clientId = localStorage.getItem(BRIDGE_KEYS.spotifyClientId);
        const verifier = localStorage.getItem(BRIDGE_KEYS.spotifyVerifier);
        try {
          history.replaceState(null, '', window.location.pathname + '#import');
        } catch (_) {}
        if (!consumeOAuthState('spotify_pkce', searchState)) {
          showToast(t('bridge.syncError', { platform: 'Spotify' }), 'error');
          return;
        }

        if (clientId && verifier) {
          try {
            const body = new URLSearchParams({
              client_id: clientId,
              grant_type: 'authorization_code',
              code,
              redirect_uri: getBridgeRedirectUri(),
              code_verifier: verifier
            });
            const resp = await fetch('https://accounts.spotify.com/api/token', {
              method: 'POST',
              headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
              body: body.toString()
            });
            const data = await resp.json();
            if (data.access_token) {
              localStorage.setItem(BRIDGE_KEYS.spotifyToken, data.access_token);
              localStorage.setItem(BRIDGE_KEYS.spotifyExp, String(Date.now() + (Number(data.expires_in || 3600) * 1000)));
              localStorage.removeItem(BRIDGE_KEYS.spotifyVerifier);
              await syncSpotifyRecent();
            } else {
              showToast(t('bridge.syncError', { platform: 'Spotify' }), 'error');
            }
          } catch (err) {
            console.error('Spotify PKCE token error:', err);
            showToast(t('bridge.syncError', { platform: 'Spotify' }), 'error');
          }
        }
        return;
      }

      if (window.location.hash && window.location.hash.includes('access_token=')) {
        const hashParams = new URLSearchParams(window.location.hash.slice(1));
        const accessToken = hashParams.get('access_token');
        const hashState = hashParams.get('state');
        const expiresIn = Number(hashParams.get('expires_in') || 3600);
        if (accessToken && hashState && hashState.startsWith('youtube_oauth.')) {
          try {
            history.replaceState(null, '', window.location.pathname + '#import');
          } catch (_) {}
          if (!consumeOAuthState('youtube_oauth', hashState)) {
            showToast(t('bridge.syncError', { platform: 'YouTube' }), 'error');
            return;
          }
          localStorage.setItem(BRIDGE_KEYS.youtubeToken, accessToken);
          localStorage.setItem(BRIDGE_KEYS.youtubeExp, String(Date.now() + expiresIn * 1000));
          await syncYouTubeLiked();
        }
      }
    }

    // ----------------------------------------------------------------------------
    // 9. EVENT LISTENERS INICIALES
    // ----------------------------------------------------------------------------
    window.addEventListener('DOMContentLoaded', async () => {
      await vault.open();
      const savedImages = await vault.getAllImages();
      for (const imgRec of savedImages) {
        if (imgRec && imgRec.artistKey && imgRec.url) {
          artistImageCache.set(imgRec.artistKey, imgRec.url);
        }
      }
      state.allRecords = await vault.getAll();
      applyLanguage(currentLang, false);
      await handleOAuthCallbacks();
      updateYearDropdown();
      applyFiltersAndCompute();
      updateBridgeUI();
      switchTab(resolveInitialTab(), false);

      document.getElementById('langSelect').addEventListener('change', (e) => {
        applyLanguage(e.target.value, true);
      });

      window.addEventListener('hashchange', () => {
        const nextTab = resolveInitialTab();
        if (nextTab !== state.activeTab) switchTab(nextTab, false);
      });

      // Navegación pestañas (Desktop + Móvil inferior)
      document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
      });
      document.querySelectorAll('[data-jump]').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.jump));
      });
      document.getElementById('goToConnectQuickBtn').addEventListener('click', () => switchTab('import'));
      document.getElementById('goToImportQuickBtn').addEventListener('click', () => switchTab('import'));

      // Puente de Conexión Directa (Spotify / Apple Music / YouTube / Amazon)
      document.querySelectorAll('[data-bridge-direct]').forEach(link => {
        link.addEventListener('click', () => {
          const plat = link.dataset.bridgeDirect;
          const platName = PLATFORMS[plat]?.name || plat;
          showToast(t('bridge.directToast', { platform: platName }));
        });
      });
      document.querySelectorAll('[data-bridge]').forEach(btn => {
        btn.addEventListener('click', () => openBridgeModal(btn.dataset.bridge));
      });
      document.getElementById('bridgeSync-spotify').addEventListener('click', syncSpotifyRecent);
      document.getElementById('bridgeSync-youtube').addEventListener('click', syncYouTubeLiked);
      document.getElementById('bridgeSync-apple').addEventListener('click', syncAppleRecent);
      document.getElementById('bridgeDisconnect-spotify').addEventListener('click', () => disconnectBridge('spotify'));
      document.getElementById('bridgeDisconnect-youtube').addEventListener('click', () => disconnectBridge('youtube'));
      document.getElementById('bridgeDisconnect-apple').addEventListener('click', () => disconnectBridge('apple'));

      const bridgeModal = document.getElementById('bridgeModal');
      document.getElementById('closeBridgeModalBtn').addEventListener('click', () => bridgeModal.classList.add('hidden'));
      document.getElementById('cancelBridgeBtn').addEventListener('click', () => bridgeModal.classList.add('hidden'));
      bridgeModal.addEventListener('click', (e) => {
        if (e.target === bridgeModal) bridgeModal.classList.add('hidden');
      });
      document.getElementById('copyRedirectUriBtn').addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(getBridgeRedirectUri());
          showToast(t('bridge.copied'));
        } catch (_) {}
      });
      document.getElementById('authorizeBridgeBtn').addEventListener('click', async () => {
        const val = document.getElementById('bridgeCredentialInput').value.trim();
        if (!val) {
          showToast(t('bridge.missingCred'), 'error');
          return;
        }
        if (activeBridgePlatform === 'spotify') await connectSpotifyPKCE(val);
        else if (activeBridgePlatform === 'youtube') connectYouTubeOAuth(val);
        else if (activeBridgePlatform === 'apple') await connectAppleMusicKit(val);
      });

      // Filtros de Plataforma
      document.querySelectorAll('.plat-pill').forEach(pill => {
        pill.addEventListener('click', () => {
          document.querySelectorAll('.plat-pill').forEach(p => {
            p.classList.remove('active', 'bg-[#1DB954]', 'text-black', 'font-bold');
            p.classList.add('bg-[#18181c]', 'border', 'border-[#27272a]', 'text-zinc-300', 'font-semibold');
          });
          pill.classList.add('active', 'bg-[#1DB954]', 'text-black', 'font-bold');
          pill.classList.remove('bg-[#18181c]', 'border', 'border-[#27272a]', 'text-zinc-300', 'font-semibold');
          state.platform = pill.dataset.platform;
          applyFiltersAndCompute();
        });
      });

      // Filtro Periodo
      const periodSelect = document.getElementById('periodSelect');
      const yearSelect = document.getElementById('yearSelect');
      periodSelect.addEventListener('change', (e) => {
        state.period = e.target.value;
        yearSelect.classList.toggle('hidden', state.period !== 'year');
        if (state.period === 'year' && yearSelect.value) {
          state.selectedYear = yearSelect.value;
        }
        applyFiltersAndCompute();
      });

      yearSelect.addEventListener('change', (e) => {
        state.selectedYear = e.target.value;
        applyFiltersAndCompute();
      });

      // Buscador instantáneo
      const searchInput = document.getElementById('searchInput');
      const clearSearchBtn = document.getElementById('clearSearchBtn');
      searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        clearSearchBtn.classList.toggle('hidden', !state.searchQuery);
        applyFiltersAndCompute();
      });
      clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        state.searchQuery = '';
        clearSearchBtn.classList.add('hidden');
        applyFiltersAndCompute();
      });

      // Ordenamientos rankings
      document.getElementById('artistOrderSelect').addEventListener('change', (e) => {
        state.artistOrder = e.target.value;
        renderAll();
      });
      document.getElementById('trackOrderSelect').addEventListener('change', (e) => {
        state.trackOrder = e.target.value;
        renderAll();
      });

      // Drag & Drop e Input de Archivos
      const dropZone = document.getElementById('dropZone');
      const fileInput = document.getElementById('fileInput');
      dropZone.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', (e) => processUploadedFiles(e.target.files));

      dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('border-[#1DB954]', 'bg-[#1DB954]/10');
      });
      dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('border-[#1DB954]', 'bg-[#1DB954]/10');
      });
      dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('border-[#1DB954]', 'bg-[#1DB954]/10');
        if (e.dataTransfer.files.length) processUploadedFiles(e.dataTransfer.files);
      });

      // Cerrar Modal Perfil Artista
      const artistModal = document.getElementById('artistProfileModal');
      document.getElementById('closeArtistModalBtn').addEventListener('click', () => {
        artistModal.classList.add('hidden');
      });
      artistModal.addEventListener('click', (e) => {
        if (e.target === artistModal) artistModal.classList.add('hidden');
      });

      // Modal Instalar App en Móvil
      const installModal = document.getElementById('installAppModal');
      const openInstall = () => installModal.classList.remove('hidden');
      const closeInstall = () => installModal.classList.add('hidden');
      document.getElementById('desktopInstallAppBtn').addEventListener('click', openInstall);
      document.getElementById('mobileInstallAppBtn').addEventListener('click', openInstall);
      document.getElementById('closeInstallModalBtn').addEventListener('click', closeInstall);
      document.getElementById('doneInstallModalBtn').addEventListener('click', closeInstall);

      // Exportar Copia JSON
      document.getElementById('exportBackupBtn').addEventListener('click', () => {
        if (!state.allRecords.length) {
          showToast(t('toast.vaultEmpty'), 'error');
          return;
        }
        const blob = new Blob([JSON.stringify(state.allRecords)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `omnipulse-backup-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast(t('toast.backupDownloaded'));
      });

      // Vaciar Bóveda Local
      const confirmModal = document.getElementById('confirmClearModal');
      document.getElementById('openClearConfirmBtn').addEventListener('click', () => confirmModal.classList.remove('hidden'));
      document.getElementById('cancelClearBtn').addEventListener('click', () => confirmModal.classList.add('hidden'));
      document.getElementById('confirmClearBtn').addEventListener('click', async () => {
        await vault.clear();
        state.allRecords = [];
        state.filteredRecords = [];
        confirmModal.classList.add('hidden');
        applyFiltersAndCompute();
        showToast(t('toast.vaultCleared'));
      });

      // Controles interactivos de OmniPulsed
      document.getElementById('wrappedPeriodSelect').addEventListener('change', (e) => {
        state.wrapped.period = e.target.value;
        syncWrappedArtistOptions();
        renderWrappedCanvas();
      });

      document.querySelectorAll('.wmode-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.wrapped.mode = btn.dataset.wmode;
          document.querySelectorAll('.wmode-btn').forEach(b => {
            const active = b === btn;
            b.classList.toggle('active', active);
            b.classList.toggle('bg-[#1DB954]', active);
            b.classList.toggle('text-black', active);
            b.classList.toggle('font-extrabold', active);
            b.classList.toggle('bg-[#18181c]', !active);
            b.classList.toggle('border', !active);
            b.classList.toggle('border-[#27272a]', !active);
            b.classList.toggle('text-zinc-300', !active);
          });
          document.getElementById('wrappedArtistControls').classList.toggle('hidden', state.wrapped.mode !== 'artist');
          document.getElementById('wrappedTopControls').classList.toggle('hidden', state.wrapped.mode !== 'top');
          document.getElementById('wrappedTopControls').classList.toggle('flex', state.wrapped.mode === 'top');
          renderWrappedCanvas();
        });
      });

      document.getElementById('wrappedArtistSelect').addEventListener('change', (e) => {
        state.wrapped.selectedArtist = e.target.value;
        renderWrappedCanvas();
      });

      document.querySelectorAll('.wcount-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.wrapped.topCount = Number(btn.dataset.wcount);
          document.querySelectorAll('.wcount-btn').forEach(b => {
            const active = b === btn;
            b.classList.toggle('active', active);
            b.classList.toggle('bg-[#1DB954]', active);
            b.classList.toggle('text-black', active);
            b.classList.toggle('font-extrabold', active);
            b.classList.toggle('bg-[#18181c]', !active);
            b.classList.toggle('border', !active);
            b.classList.toggle('border-[#27272a]', !active);
            b.classList.toggle('text-zinc-300', !active);
          });
          renderWrappedCanvas();
        });
      });

      document.querySelectorAll('.wcat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.wrapped.topCategory = btn.dataset.wcat;
          document.querySelectorAll('.wcat-btn').forEach(b => {
            const active = b === btn;
            b.classList.toggle('active', active);
            b.classList.toggle('bg-[#1DB954]', active);
            b.classList.toggle('text-black', active);
            b.classList.toggle('font-extrabold', active);
            b.classList.toggle('bg-[#18181c]', !active);
            b.classList.toggle('border', !active);
            b.classList.toggle('border-[#27272a]', !active);
            b.classList.toggle('text-zinc-300', !active);
          });
          renderWrappedCanvas();
        });
      });

      document.querySelectorAll('.wformat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.wrapped.format = btn.dataset.wformat;
          document.querySelectorAll('.wformat-btn').forEach(b => {
            const active = b === btn;
            b.classList.toggle('active', active);
            b.classList.toggle('bg-[#1DB954]', active);
            b.classList.toggle('text-black', active);
            b.classList.toggle('font-extrabold', active);
            b.classList.toggle('bg-[#18181c]', !active);
            b.classList.toggle('border', !active);
            b.classList.toggle('border-[#27272a]', !active);
            b.classList.toggle('text-zinc-300', !active);
          });
          renderWrappedCanvas();
        });
      });

      document.querySelectorAll('.wtheme-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.wrapped.theme = btn.dataset.wtheme;
          document.querySelectorAll('.wtheme-btn').forEach(b => {
            const active = b === btn;
            b.classList.toggle('active', active);
            b.classList.toggle('border-2', active);
            b.classList.toggle('border-[#1DB954]', active);
            b.classList.toggle('text-white', active);
            b.classList.toggle('border', !active);
            b.classList.toggle('border-[#27272a]', !active);
            b.classList.toggle('text-zinc-300', !active);
          });
          renderWrappedCanvas();
        });
      });

      document.getElementById('downloadWrappedBtn').addEventListener('click', downloadWrappedPNG);
      document.getElementById('shareWrappedBtn').addEventListener('click', shareWrappedPNG);
    });

    // Acciones de las listas generadas (sin atributos on* en el HTML)
    document.addEventListener('click', (event) => {
      for (let el = event.target instanceof Element ? event.target : null; el; el = el.parentElement) {
        if (el.dataset.artistProfile !== undefined) window.openArtistProfile(el.dataset.artistProfile);
        if (el.dataset.clockHour !== undefined) window.showClockHourDetail(Number(el.dataset.clockHour), Number(el.dataset.clockCount));
        if (el.dataset.yearFilter !== undefined) window.filterBySpecificYear(Number(el.dataset.yearFilter));
      }
    });

    document.addEventListener('mouseover', (event) => {
      const el = event.target instanceof Element ? event.target.closest('[data-clock-hour]') : null;
      if (!el || (event.relatedTarget instanceof Node && el.contains(event.relatedTarget))) return;
      window.showClockHourDetail(Number(el.dataset.clockHour), Number(el.dataset.clockCount));
    });

    document.addEventListener('load', (event) => {
      const el = event.target;
      if (el instanceof HTMLImageElement && el.dataset.artistImg !== undefined) window.markArtistImageLoaded(el.dataset.artistImg);
    }, true);

    document.addEventListener('error', (event) => {
      const el = event.target;
      if (el instanceof HTMLImageElement && el.dataset.artistImg !== undefined) window.handleArtistImageError(el.dataset.artistImg);
    }, true);
