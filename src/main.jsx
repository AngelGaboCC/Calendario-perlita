import { StrictMode, useEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Download, ExternalLink, Gift, Heart, LockKeyhole, Play, Sparkles, Snowflake, Trash2, X } from 'lucide-react'
import './styles.css'
import './christmas-video.css'
import { supabase } from './lib/supabase'

const assetUrl = (name) => `${import.meta.env.BASE_URL}assets/${name}`

const surprises = [
  { day: 1, type: 'Canción', title: 'Perfecta — Miranda!', text: 'Para empezar este calendario con una canción que me hace pensar en ti. Dale play y escucha nuestra primera sorpresa.', accent: 'pink', youtubeUrl: 'https://www.youtube.com/watch?v=x432t2voAXw' },
  { day: 2, type: 'Poema', title: 'Para Perlita', text: 'Perlita, pequeña luz de mi camino,\ncontigo todo se vuelve más bonito.\nSi diciembre tiene magia y alegría,\nes porque tú iluminas cada día.', accent: 'gold' },
  { day: 3, type: 'Foto', title: 'El momento en que empecé a quererte', text: 'No sé exactamente en qué momento dejaste de ser alguien especial para convertirte en alguien imprescindible. Tal vez fue en una conversación, en una mirada o en alguna de esas pequeñas cosas que haces sin darte cuenta. Solo sé que, poco a poco, empecé a buscarte en mis días y a imaginarte en mis planes. Y cuando quise darme cuenta, ya estabas viviendo en una parte de mí.', accent: 'blue', imageUrl: assetUrl('dia-3-cocinando.jpg') },
  { day: 4, type: 'Foto', title: 'Un recuerdo para guardar', text: 'Guardemos este día para los dos.', accent: 'purple' },
  { day: 5, type: 'Foto', title: 'Nuestro rincón favorito', text: 'Guardemos aquí un instante que siempre queramos volver a mirar.', accent: 'pink' },
  { day: 6, type: 'Foto', title: 'Un detalle para siempre', text: 'Esta imagen será otra forma de decirte cuánto te quiero.', accent: 'gold' },
  { day: 7, type: 'Nota', title: 'Mi lugar favorito', text: 'He conocido lugares hermosos, pero ninguno se parece a la paz que siento cuando estoy contigo. En tu abrazo se apaga el ruido, en tu mirada encuentro descanso y en tu risa recuerdo que la vida también puede ser sencilla. No sé dónde nos llevará el tiempo, Perlita, pero sé algo: mientras pueda volver a ti, siempre voy a tener un hogar.', accent: 'blue' },
  { day: 8, type: 'Foto', title: 'Uno de mis días favoritos', text: 'Hay días que no necesitan ser perfectos para volverse inolvidables. Este es uno de mis favoritos porque en él estás tú, estamos nosotros y existe ese instante que quisiera guardar para siempre.', accent: 'purple', imageUrl: assetUrl('dia-8-favorito.jpg') },
  { day: 9, type: 'Canción', title: 'El Loco — Javier Solís', text: 'Una canción intensa para este calendario, porque hay amores que se sienten tan grandes que solo la música puede explicarlos.', accent: 'pink', youtubeUrl: 'https://www.youtube.com/watch?v=G3HX4A8VnI0' },
  { day: 10, type: 'Pista', title: 'Una historia para ti', text: 'Hay regalos que no se terminan cuando se abren: se quedan contigo, te acompañan en silencio y te llevan a lugares nuevos. Hoy empieza una pequeña aventura que elegí pensando en ti.', accent: 'gold' },
  { day: 11, type: 'Foto', title: 'Lo que quiero recordar', text: 'Guarde­mos aquí una sonrisa que nos pertenezca.', accent: 'blue' },
  { day: 12, type: 'Foto', title: 'Mitad del camino', text: 'Doce días, muchos recuerdos y toda una vida por guardar.', accent: 'purple' },
  ...Array.from({ length: 12 }, (_, index) => {
    const day = index + 13
    const notes = {
      14: { day, type: 'Canción', title: 'Toda una vida — Los Panchos', text: 'Una canción para decirte que quiero seguir compartiendo contigo cada Navidad, cada etapa y cada pequeño momento que nos regale la vida.', accent: 'pink', youtubeUrl: 'https://www.youtube.com/watch?v=pwqeUmyLZh4' },
      16: { day, type: 'Nota', title: 'Qué suerte encontrarte', text: 'Antes de ti yo no sabía que una persona podía sentirse como una coincidencia y, al mismo tiempo, como algo que la vida llevaba mucho tiempo preparando. Llegaste sin hacer ruido y terminaste ocupando un lugar enorme dentro de mí. Desde entonces, hay recuerdos que tienen tu nombre y futuros que ya no puedo imaginar sin tu risa. Si el mundo volviera a empezar, volvería a buscarte.', accent: 'pink' },
      15: { day, type: 'Canción', title: 'Cada vez — Javier Solís', text: 'Una canción para esos sentimientos que vuelven una y otra vez, porque contigo siempre encuentro una nueva razón para quererte.', accent: 'gold', youtubeUrl: 'https://www.youtube.com/watch?v=vzonh9n_Io0' },
      17: { day, type: 'Canción', title: 'Sabor a mí — Los Panchos', text: 'Un bolero para decirte que, después de todo lo vivido, llevas algo de ti en cada parte de mí.', accent: 'gold', youtubeUrl: 'https://www.youtube.com/watch?v=Gb1FrnjlXoo' },
      21: { day, type: 'Canción', title: 'Te quiero así — Pedro Infante', text: 'Porque no te quiero de una manera perfecta o inventada: te quiero completa, real, con todo lo que eres y todo lo que aún estás descubriendo.', accent: 'blue', youtubeUrl: 'https://www.youtube.com/watch?v=PMLX2T466HU' },
      22: { day, type: 'Nota', title: 'Mi promesa', text: 'No te prometo que todos los días serán fáciles ni que nunca tendremos miedo. Te prometo algo más verdadero: que no voy a querer solo la parte luminosa de la vida contigo. Voy a quedarme también cuando haya dudas, cansancio o tormentas. Voy a aprenderte una y otra vez, a cuidar lo que construyamos y a recordarte, cuando lo olvides, que para mí sigues siendo el lugar al que siempre quiero volver.', accent: 'purple' },
      13: { day, type: 'Foto', title: 'Un recuerdo nuestro', text: 'Lo que guardemos aquí, lo llevaremos siempre en el corazón.', accent: 'blue' },
      18: { day, type: 'Foto', title: 'Un instante contigo', text: 'Guardemos este momento para volver a sentirlo juntos.', accent: 'pink' },
      19: { day, type: 'Foto', title: 'Pequeñas memorias', text: 'Cada foto contigo se convierte en un tesoro.', accent: 'gold' },
      20: { day, type: 'Foto', title: 'Para volver a nosotros', text: 'Guardemos aquí un día al que siempre queramos regresar.', accent: 'purple' },
      23: { day, type: 'Foto', title: 'La luz de nuestra Navidad', text: 'Entre todas las luces de diciembre, hay una que siempre brilla más para mí: la que aparece cuando estoy contigo. Esta Navidad no quiero recordar solo el árbol, las canciones o las calles iluminadas; quiero recordar que, en medio de todo ese resplandor, estábamos nosotros eligiéndonos una vez más.', accent: 'blue', imageUrl: assetUrl('dia-23-navidad.jpg') },
      24: { day, type: 'Foto', title: 'Nuestra Navidad juntos', text: 'Guardemos esta Navidad: es nuestra y quiero recordarla contigo para siempre.', accent: 'pink' },
    }
    return notes[day] ?? { day, type: 'Sorpresa', title: 'Todavía por descubrir', text: 'Esta sorpresa está esperando su momento. Pronto tendrá una historia solo nuestra.', accent: ['pink', 'gold', 'blue', 'purple'][index % 4] }
  }),
]

function getToday() {
  const now = new Date()
  return now.getMonth() === 11 ? Math.min(Math.max(now.getDate(), 1), 24) : 0
}

function LoginScreen({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function submit(event) {
    event.preventDefault()
    const credentials = {
      perlita123: { password: 'perlita123', role: 'user' },
      admin123: { password: 'admin123', role: 'admin' },
    }
    const account = credentials[username.trim().toLowerCase()]
    if (!account || account.password !== password) {
      setError('El usuario o la contraseña no son correctos.')
      return
    }
    setError('')
    onLogin(account.role)
  }

  return (
    <main className="login-shell">
      <div className="login-stars" aria-hidden="true">✦　❄　✧　❄　✦</div>
      <section className="login-card" aria-labelledby="login-title">
        <div className="login-icon"><Heart size={25} fill="currentColor" /></div>
        <p className="section-kicker">Nuestro diciembre</p>
        <h1 id="login-title">Un calendario<br /><em>solo para nosotros.</em></h1>
        <p className="login-copy">Entra para descubrir la sorpresa de cada día.</p>
        <form className="login-form" onSubmit={submit}>
          <label htmlFor="username">Usuario</label>
          <input id="username" value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" required />
          <label htmlFor="password">Contraseña</label>
          <input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required />
          {error && <p className="login-error" role="alert">{error}</p>}
          <button className="login-button" type="submit"><Heart size={16} fill="currentColor" /> Entrar al calendario</button>
        </form>
        <p className="login-footer">Con amor, para ti <Heart size={13} fill="currentColor" /></p>
      </section>
    </main>
  )
}

function ChristmasVideo({ musicRef, setMusicOn }) {
  const dialog = useRef(null)
  const resumeMusic = useRef(false)
  const [links, setLinks] = useState(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!attempt) return
    let active = true
    const bucket = supabase.storage.from('calendario-perlita')
    const file = 'Navidad-Perlita-2026.mp4'
    const path = 'videos/' + file
    Promise.all([
      bucket.createSignedUrl(path, 3600),
      bucket.createSignedUrl(path, 3600, { download: file }),
    ]).then(([stream, download]) => {
      if (!active) return
      if (stream.error || download.error) return setFailed(true)
      setLinks({ stream: stream.data.signedUrl, download: download.data.signedUrl })
    }).catch(() => { if (active) setFailed(true) })
    return () => { active = false }
  }, [attempt])

  function open() {
    if (!dialog.current.open) dialog.current.showModal()
    setLinks(null)
    setFailed(false)
    setAttempt(value => value + 1)
  }

  function pauseMusic() {
    const music = musicRef.current
    if (music && !music.paused) {
      resumeMusic.current = true
      music.pause()
    }
  }

  function close() {
    setAttempt(0)
    setLinks(null)
    if (resumeMusic.current) {
      resumeMusic.current = false
      musicRef.current?.play().catch(() => setMusicOn(false))
    }
  }

  return <>
    <button className="letter-button" type="button" onClick={open} aria-haspopup="dialog">
      <Play size={16} fill="currentColor" /> Ver nuestro video
    </button>
    <dialog className="christmas-video" ref={dialog} onClose={close} aria-labelledby="video-title">
      <button className="close-button" type="button" aria-label="Cerrar video" onClick={() => dialog.current.close()}><X size={19} /></button>
      <h3 id="video-title">Nuestra Navidad</h3>
      {failed ? <div role="alert">
        <p>No se pudo reproducir el video.</p>
        <button type="button" className="letter-button" onClick={open}>Reintentar</button>
      </div> : links ? (
        <video src={links.stream} controls playsInline preload="metadata" onPlay={pauseMusic}
          onError={() => setFailed(true)} aria-label="Nuestra Navidad 2026" />
      ) : <p role="status">Cargando video…</p>}
      {links && <a className="upload-button" href={links.download} download="Navidad-Perlita-2026.mp4">
        <Download size={16} /> Descargar video
      </a>}
    </dialog>
  </>
}

function App() {
  const [role, setRole] = useState(() => sessionStorage.getItem('adviento-role') || '')
  const [selected, setSelected] = useState(null)
  const [christmasLetterOpen, setChristmasLetterOpen] = useState(false)
  const [preview, setPreview] = useState(() => sessionStorage.getItem('adviento-role') === 'admin')
  const [musicOn, setMusicOn] = useState(false)
  const musicRef = useRef(null)
  const [celebration, setCelebration] = useState(false)
  const [secretMessage, setSecretMessage] = useState('')
  const [uploadedImages, setUploadedImages] = useState({})
  const [uploadedPaths, setUploadedPaths] = useState({})
  const [imagesLoading, setImagesLoading] = useState(true)
  const today = getToday()
  const unlocked = preview ? 24 : today
  const remaining = useMemo(() => Math.max(0, 25 - new Date().getDate()), [])
  const imageDays = [4, 5, 6, 11, 12, 13, 18, 19, 20, 24]

  async function getStoredImageUrl(path) {
    const { data, error } = await supabase.storage.from('calendario-perlita').createSignedUrl(path, 60 * 60 * 24 * 30)
    if (!error && data?.signedUrl) return data.signedUrl
    const { data: publicData } = supabase.storage.from('calendario-perlita').getPublicUrl(path)
    return publicData.publicUrl
  }

  useEffect(() => {
    if (!role) return
    window.history.scrollRestoration = 'manual'
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [role])

  useEffect(() => {
    let active = true
    async function loadImages() {
      const { data, error } = await supabase.from('calendar_images').select('day, file_path')
      if (error) {
        console.error('No se pudieron cargar las imágenes:', error)
        if (active) setImagesLoading(false)
        return
      }
      const nextImages = {}
      const nextPaths = {}
      await Promise.all(data.map(async ({ day, file_path }) => {
        nextImages[day] = await getStoredImageUrl(file_path)
        nextPaths[day] = file_path
      }))
      if (active) {
        setUploadedImages(nextImages)
        setUploadedPaths(nextPaths)
        setImagesLoading(false)
      }
    }
    if (role) loadImages()
    return () => { active = false }
  }, [role])

  function handleLogin(nextRole) {
    sessionStorage.setItem('adviento-role', nextRole)
    setRole(nextRole)
    setPreview(nextRole === 'admin')
  }

  function logout() {
    sessionStorage.removeItem('adviento-role')
    setRole('')
    setPreview(false)
    setSelected(null)
    musicRef.current?.pause()
    if (musicRef.current) musicRef.current.currentTime = 0
    setMusicOn(false)
  }

  function toggleMusic() {
    const audio = musicRef.current
    if (!audio) return
    if (musicOn) {
      audio.pause()
      setMusicOn(false)
      return
    }
    audio.currentTime = 50
    audio.volume = 0.7
    audio.play().then(() => setMusicOn(true)).catch(() => {
      window.alert('El navegador bloqueó la música. Pulsa de nuevo el botón para activarla.')
    })
  }

  async function handleImageUpload(event, day) {
    const file = event.target.files?.[0]
    if (!file || !file.type.startsWith('image/')) return
    const previousPath = uploadedPaths[day]
    if (previousPath) {
      await supabase.storage.from('calendario-perlita').remove([previousPath])
    }
    const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-')
    const uniqueId = window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`
    const filePath = `dia-${day}/${uniqueId}-${cleanName}`
    const { error: uploadError } = await supabase.storage.from('calendario-perlita').upload(filePath, file, { upsert: false, contentType: file.type })
    if (uploadError) {
      window.alert(`No se pudo subir la imagen: ${uploadError.message}`)
      return
    }
    const { error: rowError } = await supabase.from('calendar_images').upsert({ day, file_path: filePath }, { onConflict: 'day' })
    if (rowError) {
      await supabase.storage.from('calendario-perlita').remove([filePath])
      window.alert(`No se pudo guardar la referencia: ${rowError.message}`)
      return
    }
    const imageUrl = await getStoredImageUrl(filePath)
    setUploadedImages((current) => ({ ...current, [day]: imageUrl }))
    setUploadedPaths((current) => ({ ...current, [day]: filePath }))
  }

  async function removeImage(day) {
    const path = uploadedPaths[day]
    if (path) await supabase.storage.from('calendario-perlita').remove([path])
    const { error } = await supabase.from('calendar_images').delete().eq('day', day)
    if (error) {
      window.alert(`No se pudo quitar la imagen: ${error.message}`)
      return
    }
    setUploadedImages((current) => {
      const next = { ...current }
      delete next[day]
      return next
    })
    setUploadedPaths((current) => {
      const next = { ...current }
      delete next[day]
      return next
    })
  }

  function playBell() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext
      const audio = new AudioContext()
      const oscillator = audio.createOscillator()
      const gain = audio.createGain()
      oscillator.type = 'sine'
      oscillator.frequency.setValueAtTime(880, audio.currentTime)
      oscillator.frequency.exponentialRampToValueAtTime(660, audio.currentTime + 0.35)
      gain.gain.setValueAtTime(0.0001, audio.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.08, audio.currentTime + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.45)
      oscillator.connect(gain).connect(audio.destination)
      oscillator.start()
      oscillator.stop(audio.currentTime + 0.5)
    } catch {
      // El calendario funciona aunque el navegador no permita audio.
    }
  }

  function openDoor(item) {
    setSelected(item)
    setChristmasLetterOpen(false)
    setCelebration(true)
    playBell()
    window.setTimeout(() => setCelebration(false), 1200)
  }

  function closeSurprise() {
    setSelected(null)
    setChristmasLetterOpen(false)
  }

  if (!role) return <LoginScreen onLogin={handleLogin} />

  return (
    <main className="app-shell">
      <div className="star-field" aria-hidden="true">
        {Array.from({ length: 28 }, (_, i) => <span key={i} className={`star star-${i % 5}`} />)}
      </div>
      <div className="holiday-decor" aria-hidden="true">
        <div className="string-lights string-lights-top">{Array.from({ length: 18 }, (_, i) => <span key={i} style={{ '--light-delay': `${i * -0.18}s` }} />)}</div>
        <div className="garland garland-top">🌿　✦　🌿　✦　🌿　✦　🌿</div>
        {Array.from({ length: 38 }, (_, i) => <span key={i} className="falling-snow" style={{ '--snow-left': `${(i * 17) % 100}%`, '--snow-delay': `${(i % 13) * -0.9}s`, '--snow-duration': `${8 + (i % 7)}s`, '--snow-size': `${10 + (i % 5) * 4}px` }}>❄</span>)}
        <span className="edge-sparkle edge-sparkle-left">✦</span>
        <span className="edge-sparkle edge-sparkle-right">✦</span>
        <div className="santa-peek">🎅<span>¡jo, jo, jo!</span></div>
        <span className="candy-cane candy-cane-left">🍭</span>
        <span className="candy-cane candy-cane-right">🍭</span>
        <span className="edge-gift edge-gift-left">🎁</span>
        <span className="edge-bell edge-bell-right">🔔</span>
        <span className="snowman snowman-left">⛄</span>
        <span className="snowman snowman-right">⛄</span>
        <span className="sleigh" aria-label="Santa Claus viajando con sus renos">🦌🦌🛷🎅</span>
        <div className="reindeer-tracks">·　·　·　·　·　·</div>
      </div>
      {celebration && <div className="confetti-burst" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <span key={i} style={{ '--confetti-angle': `${i * 15}deg`, '--confetti-delay': `${(i % 6) * 0.03}s`, '--confetti-color': ['#e9b9ad', '#d8b46b', '#8db4c9', '#f4eee0'][i % 4] }} />)}</div>}
      <button className="secret-sparkle" type="button" aria-label="Descubrir mensaje secreto" onClick={() => setSecretMessage('Mi lugar favorito siempre será donde estemos juntos.')}>
        ✧
      </button>
      {secretMessage && <button className="secret-message" type="button" onClick={() => setSecretMessage('')}>
        {secretMessage}
      </button>}
      <header className="topbar">
        <div className="brand"><span className="brand-mark"><Heart size={15} fill="currentColor" /></span><span>Diciembre contigo</span><span className="crown" aria-hidden="true">♕</span></div>
        <div className="topbar-actions">
           <button className={`music-toggle ${musicOn ? 'is-playing' : ''}`} onClick={toggleMusic} aria-pressed={musicOn}>
             {musicOn ? '♫ Música activa' : '♫ Activar música'}
           </button>
          {role === 'admin' && <button className="preview-toggle" onClick={() => setPreview((value) => !value)} aria-pressed={preview}>
            {preview ? 'Salir de vista previa' : 'Vista previa'}
          </button>}
          <button className="logout-button" onClick={logout}>Cerrar sesión</button>
        </div>
      </header>
      <audio ref={musicRef} className="music-audio" src={`${import.meta.env.BASE_URL}audio/mariah-carey.mp3`} loop preload="metadata" aria-label="Música navideña" />

      <section className="hero">
        <div className="eyebrow"><Snowflake size={15} /> Nuestro diciembre <Snowflake size={15} /></div>
        <h1>24 días para<br /><em>quererte un poquito más.</em></h1>
        <p className="intro">Una pequeña cuenta atrás llena de recuerdos, planes y detalles para la persona que hace especial cada día.</p>
        <div className="hero-meta"><span><Sparkles size={16} /> Hecho para ti</span><span className="meta-dot" /><span>{preview ? 'Modo preview' : remaining > 0 ? `${remaining} días para Navidad` : 'Feliz Navidad'}</span></div>
      <img className="tree-illustration" src={assetUrl('duendes-adornando-arbol.png')} alt="Dos duendes adornando un árbol de Navidad" />
      </section>

      <section className="calendar-section" aria-label="Calendario de Adviento">
        <div className="section-heading"><div><p className="section-kicker">Abre una puerta</p><h2>Tu calendario</h2></div><span className="progress-label">{unlocked} / 24 desbloqueados</span></div>
        <div className="calendar-grid">
          {surprises.map((item) => {
            const isOpen = item.day <= unlocked
            return <button key={item.day} className={`door door-${item.accent} ${isOpen ? 'is-open' : 'is-locked'}`} onClick={() => isOpen && openDoor(item)} disabled={!isOpen}>
              {[1, 2, 6, 12, 18, 24].includes(item.day) && <img className="door-couple" src={assetUrl('duendes-perlita-navidad.png')} alt="" aria-hidden="true" />}
              {[8, 16, 23].includes(item.day) && <img className="door-couple door-tree" src={assetUrl('duendes-adornando-arbol.png')} alt="" aria-hidden="true" />}
              {[5, 10, 15, 20].includes(item.day) && <img className="door-couple door-gifts" src={assetUrl('duendes-abriendo-regalos.png')} alt="" aria-hidden="true" />}
              {uploadedImages[item.day] && <img className="saved-thumb" src={uploadedImages[item.day]} alt="Imagen guardada" />}
              <span className="door-top"><span>DICIEMBRE</span>{isOpen ? <Gift size={16} /> : <LockKeyhole size={15} />}</span>
              <strong>{String(item.day).padStart(2, '0')}</strong>
              <span className="door-label">{isOpen ? (uploadedImages[item.day] ? 'Foto guardada' : imageDays.includes(item.day) ? 'Añade una foto' : item.type) : 'Próximamente'}</span>
              {isOpen && <span className="door-glow" />}
            </button>
          })}
        </div>
      </section>

      <footer><span className="fireplace" aria-hidden="true">🔥</span><span>Con amor, para ti</span><Heart size={14} fill="currentColor" /><span>2026</span><span className="fireplace" aria-hidden="true">🔥</span></footer>

      {selected && <div className="modal-backdrop" role="presentation" onClick={closeSurprise}>
        <article className={`surprise-modal modal-${selected.accent}`} role="dialog" aria-modal="true" aria-labelledby="surprise-title" onClick={(event) => event.stopPropagation()}>
          <button className="close-button" onClick={closeSurprise} aria-label="Cerrar"><X size={19} /></button>
          <div className="modal-day">Día {String(selected.day).padStart(2, '0')} <span>·</span> {selected.type}</div>
          <div className="modal-icon"><Gift size={26} /></div>
          <h2 id="surprise-title">{selected.title}</h2>
          <p>{selected.text}</p>
          {selected.imageUrl && <img className="uploaded-preview" src={selected.imageUrl} alt="Recuerdo del día 3" />}
          {selected.youtubeUrl && <a className="youtube-button" href={selected.youtubeUrl} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Escuchar en YouTube</a>}
          {imageDays.includes(selected.day) && <div className="upload-panel">
            <p className="upload-caption">{imagesLoading ? 'Cargando tus recuerdos...' : 'Guarda una foto especial en este día'}</p>
            {uploadedImages[selected.day] && <img className="uploaded-preview" src={uploadedImages[selected.day]} alt={`Foto guardada del día ${selected.day}`} />}
            <div className="upload-actions">
              <label className="upload-button" htmlFor={`image-upload-${selected.day}`}><Gift size={16} /> {uploadedImages[selected.day] ? 'Cambiar imagen' : 'Elegir imagen'}</label>
              <input id={`image-upload-${selected.day}`} className="file-input" type="file" accept="image/*" onChange={(event) => handleImageUpload(event, selected.day)} />
              {uploadedImages[selected.day] && <button className="remove-image-button" type="button" onClick={() => removeImage(selected.day)}><Trash2 size={15} /> Quitar imagen</button>}
            </div>
          </div>}
          {selected.day === 24 && <ChristmasVideo musicRef={musicRef} setMusicOn={setMusicOn} />}
          {selected.day === 24 && <div className="letter-panel">
            <button className="letter-button" type="button" onClick={() => setChristmasLetterOpen((value) => !value)}>
              <Heart size={16} fill="currentColor" /> {christmasLetterOpen ? 'Cerrar carta navideña' : 'Abrir carta navideña'}
            </button>
            {christmasLetterOpen && <div className="christmas-letter">
              <p className="letter-kicker">Para mi amor, esta Navidad</p>
              <h3>Mi amor:</h3>
              <p>Esta Navidad tiene un brillo distinto porque puedo celebrarla contigo. Entre las luces, los regalos y todos los detalles de diciembre, mi parte favorita sigues siendo tú: tu forma de mirarme, tu risa y la tranquilidad de saber que estamos compartiendo nuestra propia historia.</p>
              <p>Gracias por cada recuerdo que hemos construido y por todos los que todavía nos esperan. Si pudiera pedir un solo deseo para esta noche, pediría seguir encontrándote en cada etapa, cuidar lo nuestro con paciencia y llenar muchos diciembres más de abrazos, conversaciones y momentos que solo sean nuestros.</p>
              <p>Te quiero con todo lo que soy. Feliz Navidad, mi amor. Gracias por hacer que este año tenga un lugar tan bonito en mi corazón.</p>
              <p className="letter-signature">Siempre tuyo,<br />con todo mi amor ♥</p>
            </div>}
          </div>}
          <div className="modal-signoff">Con todo mi amor <Heart size={15} fill="currentColor" /></div>
        </article>
      </div>}
    </main>
  )
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
