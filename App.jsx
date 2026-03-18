import React, { useEffect, useMemo, useState } from 'react'

const gifs = {
  jalon: 'https://media.tenor.com/2o7z9p7Q1xQAAAAC/lat-pulldown.gif',
  press: 'https://media.tenor.com/0AVbKGY_MxMAAAAC/dumbbell-bench-press.gif',
  remo: 'https://media.tenor.com/I3XG9rX6p5QAAAAC/seated-row.gif',
  hombro: 'https://media.tenor.com/6R6Q1dV0t5sAAAAC/lateral-raise.gif',
  biceps: 'https://media.tenor.com/2k0Kz5l1Z0sAAAAC/bicep-curl.gif',
  triceps: 'https://media.tenor.com/0h9Zp7nQq6kAAAAC/tricep-pushdown.gif',
  abs: 'https://media.tenor.com/y7x8Qw6c5WMAAAAC/crunch.gif',
  piernas: 'https://media.tenor.com/8XK6p7nQ0w8AAAAC/squat.gif',
  femoral: 'https://media.tenor.com/7ohTQ4vF4pYAAAAC/romanian-deadlift.gif',
  plancha: 'https://media.tenor.com/0v8xKx4j8WkAAAAC/plank.gif'
}

const routine = [
  {
    id: 'dia1',
    title: 'Día 1',
    subtitle: 'Fuerza · empuje + tirón',
    color: '#f97316',
    exercises: [
      { name: 'Jalón al pecho', reps: '8-10 reps', sets: 4, body: 'Espalda', gif: gifs.jalon },
      { name: 'Press pecho con mancuernas', reps: '8-10 reps', sets: 4, body: 'Pecho', gif: gifs.press },
      { name: 'Remo en polea baja', reps: '10 reps', sets: 3, body: 'Espalda', gif: gifs.remo },
      { name: 'Elevaciones laterales', reps: '12 reps', sets: 3, body: 'Hombros', gif: gifs.hombro },
      { name: 'Curl bíceps con mancuernas', reps: '10 reps', sets: 3, body: 'Bíceps', gif: gifs.biceps },
      { name: 'Extensión tríceps en polea', reps: '10 reps', sets: 3, body: 'Tríceps', gif: gifs.triceps },
      { name: 'Crunch en banco', reps: '15 reps', sets: 3, body: 'Core', gif: gifs.abs }
    ]
  },
  {
    id: 'dia2',
    title: 'Día 2',
    subtitle: 'Piernas + core',
    color: '#0891b2',
    exercises: [
      { name: 'Sentadilla con mancuernas', reps: '10 reps', sets: 4, body: 'Piernas', gif: gifs.piernas },
      { name: 'Extensión de piernas', reps: '12 reps', sets: 3, body: 'Cuádriceps', gif: gifs.piernas },
      { name: 'Curl femoral', reps: '12 reps', sets: 3, body: 'Femoral', gif: gifs.femoral },
      { name: 'Peso muerto rumano con mancuernas', reps: '10 reps', sets: 3, body: 'Glúteos/Femorales', gif: gifs.femoral },
      { name: 'Elevación de talones', reps: '15 reps', sets: 4, body: 'Pantorrillas', gif: gifs.piernas },
      { name: 'Elevaciones de piernas en banco', reps: '15 reps', sets: 3, body: 'Core', gif: gifs.abs },
      { name: 'Plancha', reps: '30-45 seg', sets: 3, body: 'Core', gif: gifs.plancha }
    ]
  },
  {
    id: 'dia3',
    title: 'Día 3',
    subtitle: 'Hipertrofia superior',
    color: '#ef4444',
    exercises: [
      { name: 'Jalón al pecho agarre estrecho', reps: '12 reps', sets: 3, body: 'Espalda', gif: gifs.jalon },
      { name: 'Press inclinado con mancuernas', reps: '12 reps', sets: 3, body: 'Pecho', gif: gifs.press },
      { name: 'Remo unilateral con mancuerna', reps: '12 reps', sets: 3, body: 'Espalda', gif: gifs.remo },
      { name: 'Face pull', reps: '15 reps', sets: 3, body: 'Hombro posterior', gif: gifs.hombro },
      { name: 'Curl martillo', reps: '12 reps', sets: 3, body: 'Bíceps', gif: gifs.biceps },
      { name: 'Fondos en banco', reps: '12 reps', sets: 3, body: 'Tríceps', gif: gifs.triceps },
      { name: 'Crunch en polea', reps: '15 reps', sets: 3, body: 'Core', gif: gifs.abs }
    ]
  },
  {
    id: 'dia4',
    title: 'Día 4',
    subtitle: 'Full body ligero',
    color: '#3b82f6',
    exercises: [
      { name: 'Jalón al pecho', reps: '12 reps', sets: 3, body: 'Espalda', gif: gifs.jalon },
      { name: 'Sentadilla goblet', reps: '12 reps', sets: 3, body: 'Piernas', gif: gifs.piernas },
      { name: 'Press hombros con mancuernas', reps: '12 reps', sets: 3, body: 'Hombros', gif: gifs.hombro },
      { name: 'Remo en polea', reps: '12 reps', sets: 3, body: 'Espalda', gif: gifs.remo },
      { name: 'Curl bíceps + extensión tríceps', reps: '12 reps', sets: 3, body: 'Brazos', gif: gifs.biceps },
      { name: 'Abdominales en banco', reps: '20 reps', sets: 3, body: 'Core', gif: gifs.abs }
    ]
  },
  {
    id: 'dia5',
    title: 'Día 5',
    subtitle: 'Full body intenso · circuito',
    color: '#f59e0b',
    exercises: [
      { name: 'Jalón al pecho', reps: '12 reps', sets: 4, body: 'Espalda', gif: gifs.jalon },
      { name: 'Press pecho con mancuernas', reps: '12 reps', sets: 4, body: 'Pecho', gif: gifs.press },
      { name: 'Sentadilla con mancuernas', reps: '15 reps', sets: 4, body: 'Piernas', gif: gifs.piernas },
      { name: 'Peso muerto con mancuernas', reps: '12 reps', sets: 4, body: 'Cadena posterior', gif: gifs.femoral },
      { name: 'Curl bíceps', reps: '12 reps', sets: 4, body: 'Bíceps', gif: gifs.biceps },
      { name: 'Tríceps en polea', reps: '12 reps', sets: 4, body: 'Tríceps', gif: gifs.triceps },
      { name: 'Crunch', reps: '20 reps', sets: 4, body: 'Core', gif: gifs.abs }
    ]
  }
]

const getKey = (dayId, exIndex, setIndex) => `${dayId}-${exIndex}-${setIndex}`
const getWeightKey = (dayId, exIndex, setIndex) => `peso-${dayId}-${exIndex}-${setIndex}`
const getNotesKey = (dayId, exerciseName) => `${dayId}-${exerciseName}`

function useWide() {
  const [wide, setWide] = useState(typeof window !== 'undefined' ? window.innerWidth >= 1024 : false)
  useEffect(() => {
    const onResize = () => setWide(window.innerWidth >= 1024)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return wide
}

const styles = {
  page: { minHeight:'100vh', background:'#f1f5f9', padding:'16px', fontFamily:'Inter, system-ui, sans-serif', color:'#0f172a' },
  container: { maxWidth:'1200px', margin:'0 auto', display:'grid', gap:'16px' },
  card: { background:'#fff', borderRadius:'24px', padding:'16px', boxShadow:'0 8px 24px rgba(15,23,42,0.08)', border:'1px solid #e2e8f0' },
  buttonPrimary: { width:'100%', border:'none', background:'#0f172a', color:'#fff', borderRadius:'16px', padding:'12px 14px', cursor:'pointer', fontWeight:700 },
  buttonSecondary: { width:'100%', border:'1px solid #cbd5e1', background:'#fff', color:'#0f172a', borderRadius:'16px', padding:'12px 14px', cursor:'pointer', fontWeight:700 },
  input: { width:'100%', padding:'10px 12px', borderRadius:'12px', border:'1px solid #cbd5e1', boxSizing:'border-box', marginTop:'8px' }
}

export default function App() {
  const wide = useWide()
  const [activeDay, setActiveDay] = useState('dia1')
  const [checked, setChecked] = useState(() => {
    try { return JSON.parse(localStorage.getItem('fullpro-checked') || '{}') } catch { return {} }
  })
  const [weights, setWeights] = useState(() => {
    try { return JSON.parse(localStorage.getItem('fullpro-weights') || '{}') } catch { return {} }
  })
  const [notes, setNotes] = useState(() => {
    try { return JSON.parse(localStorage.getItem('fullpro-notes') || '{}') } catch { return {} }
  })
  const [history, setHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem('fullpro-history') || '[]') } catch { return [] }
  })
  const [defaultRest, setDefaultRest] = useState(() => {
    const value = Number(localStorage.getItem('fullpro-default-rest') || 90)
    return Number.isFinite(value) && value > 0 ? value : 90
  })
  const [restSeconds, setRestSeconds] = useState(defaultRest)
  const [timerId, setTimerId] = useState(null)
  const [installPrompt, setInstallPrompt] = useState(null)
  const [isInstalled, setIsInstalled] = useState(false)

  const day = useMemo(() => routine.find((d) => d.id === activeDay), [activeDay])

  useEffect(() => { localStorage.setItem('fullpro-checked', JSON.stringify(checked)) }, [checked])
  useEffect(() => { localStorage.setItem('fullpro-weights', JSON.stringify(weights)) }, [weights])
  useEffect(() => { localStorage.setItem('fullpro-notes', JSON.stringify(notes)) }, [notes])
  useEffect(() => { localStorage.setItem('fullpro-history', JSON.stringify(history)) }, [history])
  useEffect(() => { localStorage.setItem('fullpro-default-rest', String(defaultRest)) }, [defaultRest])

  useEffect(() => {
    const onBeforeInstallPrompt = (e) => {
      e.preventDefault()
      setInstallPrompt(e)
    }
    const onInstalled = () => {
      setIsInstalled(true)
      setInstallPrompt(null)
    }
    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt)
    window.addEventListener('appinstalled', onInstalled)
    if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) setIsInstalled(true)
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  const totalSets = day.exercises.reduce((acc, ex) => acc + ex.sets, 0)
  const doneSets = day.exercises.reduce((acc, ex, exIndex) => {
    let done = 0
    for (let i = 0; i < ex.sets; i += 1) if (checked[getKey(day.id, exIndex, i)]) done += 1
    return acc + done
  }, 0)
  const progress = totalSets ? Math.round((doneSets / totalSets) * 100) : 0

  const totalVolume = day.exercises.reduce((acc, ex, exIndex) => {
    let local = 0
    for (let i = 0; i < ex.sets; i += 1) {
      const value = Number(weights[getWeightKey(day.id, exIndex, i)] || 0)
      if (Number.isFinite(value)) local += value
    }
    return acc + local
  }, 0)

  const toggleSet = (exIndex, setIndex) => {
    const key = getKey(day.id, exIndex, setIndex)
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const updateWeight = (exIndex, setIndex, value) => {
    const key = getWeightKey(day.id, exIndex, setIndex)
    setWeights((prev) => ({ ...prev, [key]: value }))
  }

  const updateNote = (exerciseName, value) => {
    const key = getNotesKey(day.id, exerciseName)
    setNotes((prev) => ({ ...prev, [key]: value }))
  }

  const resetDay = () => {
    const nextChecked = { ...checked }
    const nextWeights = { ...weights }
    day.exercises.forEach((ex, exIndex) => {
      for (let i = 0; i < ex.sets; i += 1) {
        delete nextChecked[getKey(day.id, exIndex, i)]
        delete nextWeights[getWeightKey(day.id, exIndex, i)]
      }
    })
    setChecked(nextChecked)
    setWeights(nextWeights)
  }

  const startTimer = () => {
    if (timerId) clearInterval(timerId)
    let remaining = defaultRest
    setRestSeconds(remaining)
    const id = setInterval(() => {
      remaining -= 1
      setRestSeconds(remaining)
      if (remaining <= 0) {
        clearInterval(id)
        setTimerId(null)
        try {
          const audio = new Audio('https://actions.google.com/sounds/v1/alarms/beep_short.ogg')
          audio.play().catch(() => {})
        } catch {}
        alert('Descanso terminado. Vamos con la siguiente serie.')
      }
    }, 1000)
    setTimerId(id)
  }

  const pauseTimer = () => {
    if (timerId) clearInterval(timerId)
    setTimerId(null)
  }

  const resetTimer = () => {
    if (timerId) clearInterval(timerId)
    setTimerId(null)
    setRestSeconds(defaultRest)
  }

  const saveWorkout = () => {
    const entry = {
      date: new Date().toLocaleString(),
      day: day.title,
      subtitle: day.subtitle,
      progress,
      doneSets,
      totalSets,
      volume: totalVolume
    }
    setHistory((prev) => [entry, ...prev].slice(0, 30))
  }

  const installApp = async () => {
    if (!installPrompt) return
    await installPrompt.prompt()
    await installPrompt.userChoice
    setInstallPrompt(null)
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:'16px', flexWrap:'wrap' }}>
          <div>
            <h1 style={{ margin:0, fontSize:'32px' }}>Rutina Full Body Pro</h1>
            <p style={{ color:'#475569', marginTop:'8px' }}>
              GIFs, checklist por series, pesos, descanso, notas, historial y PWA instalable.
            </p>
          </div>
          <div style={{ display:'grid', gap:'12px', width:'100%', maxWidth:'320px' }}>
            <div style={styles.card}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'8px' }}>
                <span>Progreso</span>
                <strong>{doneSets}/{totalSets}</strong>
              </div>
              <div style={{ width:'100%', height:'12px', background:'#e2e8f0', borderRadius:'999px', overflow:'hidden' }}>
                <div style={{ width:`${progress}%`, height:'100%', background:'#0f172a' }} />
              </div>
              <div style={{ fontSize:'28px', fontWeight:700, marginTop:'10px' }}>{progress}%</div>
              <div style={{ color:'#64748b', marginTop:'6px' }}>Kg registrados hoy: {totalVolume}</div>
            </div>
            {isInstalled ? (
              <div style={{ ...styles.card, background:'#dcfce7', color:'#166534', fontWeight:700 }}>
                App instalada en este dispositivo
              </div>
            ) : installPrompt ? (
              <button style={styles.buttonPrimary} onClick={installApp}>Instalar app</button>
            ) : (
              <div style={{ ...styles.card, color:'#475569' }}>
                Cuando la publiques con HTTPS, aquí aparecerá el botón para instalar.
              </div>
            )}
          </div>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(150px, 1fr))', gap:'12px' }}>
          {routine.map((d) => (
            <button
              key={d.id}
              onClick={() => setActiveDay(d.id)}
              style={{
                background:'#fff',
                borderRadius:'18px',
                border: activeDay === d.id ? '2px solid #0f172a' : '1px solid #cbd5e1',
                padding:'14px',
                textAlign:'left',
                cursor:'pointer'
              }}
            >
              <div style={{ height:'8px', borderRadius:'999px', background:d.color, marginBottom:'10px' }} />
              <div style={{ fontWeight:700 }}>{d.title}</div>
              <div style={{ fontSize:'12px', color:'#64748b', marginTop:'4px' }}>{d.subtitle}</div>
            </button>
          ))}
        </div>

        <div style={{ display:'grid', gridTemplateColumns: wide ? 'minmax(0,1fr) 320px' : '1fr', gap:'16px' }}>
          <div style={{ display:'grid', gap:'16px' }}>
            {day.exercises.map((ex, exIndex) => (
              <div key={ex.name} style={{ background:'#fff', borderRadius:'24px', overflow:'hidden', boxShadow:'0 8px 24px rgba(15,23,42,0.08)', border:'1px solid #e2e8f0' }}>
                <div style={{ display:'grid', gridTemplateColumns: wide ? '260px minmax(0,1fr)' : '1fr' }}>
                  <img src={ex.gif} alt={ex.name} style={{ width:'100%', height:'220px', objectFit:'cover', background:'#e2e8f0' }} />
                  <div style={{ padding:'16px' }}>
                    <h2 style={{ margin:'0 0 6px 0', fontSize:'24px' }}>{ex.name}</h2>
                    <div style={{ color:'#64748b' }}>Trabaja: {ex.body}</div>
                    <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(190px, 1fr))', gap:'12px', marginTop:'14px' }}>
                      {Array.from({ length: ex.sets }).map((_, setIndex) => {
                        const cKey = getKey(day.id, exIndex, setIndex)
                        const wKey = getWeightKey(day.id, exIndex, setIndex)
                        const done = !!checked[cKey]
                        return (
                          <div
                            key={cKey}
                            style={{
                              borderRadius:'18px',
                              border: done ? '1px solid #34d399' : '1px solid #cbd5e1',
                              background: done ? '#ecfdf5' : '#f8fafc',
                              padding:'12px'
                            }}
                          >
                            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', gap:'8px' }}>
                              <div>
                                <div style={{ fontWeight:700 }}>Serie {setIndex + 1}</div>
                                <div style={{ fontSize:'12px', color:'#64748b' }}>{ex.reps}</div>
                              </div>
                              <button
                                onClick={() => toggleSet(exIndex, setIndex)}
                                style={{
                                  width:'40px',
                                  height:'40px',
                                  borderRadius:'999px',
                                  border: done ? '1px solid #10b981' : '1px solid #cbd5e1',
                                  background: done ? '#10b981' : '#fff',
                                  color: done ? '#fff' : '#94a3b8',
                                  cursor:'pointer',
                                  fontWeight:700
                                }}
                              >
                                ✓
                              </button>
                            </div>
                            <input
                              value={weights[wKey] || ''}
                              onChange={(e) => updateWeight(exIndex, setIndex, e.target.value)}
                              placeholder="Peso usado (kg)"
                              style={styles.input}
                            />
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display:'grid', gap:'16px' }}>
            <div style={styles.card}>
              <h3 style={{ marginTop:0 }}>Descanso</h3>
              <div style={{ fontSize:'40px', fontWeight:700 }}>{restSeconds}s</div>
              <input
                type="number"
                value={defaultRest}
                onChange={(e) => {
                  const n = Number(e.target.value)
                  setDefaultRest(Number.isFinite(n) && n > 0 ? n : 90)
                }}
                placeholder="Descanso en segundos"
                style={styles.input}
              />
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:'10px', marginTop:'10px' }}>
                <button style={styles.buttonPrimary} onClick={startTimer}>Start</button>
                <button style={styles.buttonSecondary} onClick={pauseTimer}>Pause</button>
                <button style={styles.buttonSecondary} onClick={resetTimer}>Reset</button>
              </div>
            </div>

            <div style={styles.card}>
              <h3 style={{ marginTop:0 }}>Acciones</h3>
              <div style={{ display:'grid', gap:'10px' }}>
                <button style={styles.buttonSecondary} onClick={resetDay}>Reiniciar día</button>
                <button style={styles.buttonPrimary} onClick={saveWorkout}>Guardar entreno</button>
              </div>
              <div style={{ marginTop:'12px', padding:'12px', borderRadius:'16px', background:'#f8fafc', color:'#475569' }}>
                Consejo: registra los pesos para comparar semana a semana.
              </div>
            </div>

            <div style={styles.card}>
              <h3 style={{ marginTop:0 }}>Historial reciente</h3>
              <div style={{ display:'grid', gap:'10px' }}>
                {history.length === 0 ? (
                  <div style={{ color:'#64748b' }}>Aún no has guardado entrenos.</div>
                ) : (
                  history.map((item, idx) => (
                    <div key={idx} style={{ borderRadius:'16px', border:'1px solid #e2e8f0', padding:'12px', background:'#f8fafc' }}>
                      <div style={{ fontWeight:700 }}>{item.day}</div>
                      <div style={{ fontSize:'12px', color:'#64748b', marginTop:'4px' }}>{item.date}</div>
                      <div style={{ marginTop:'6px' }}>{item.doneSets}/{item.totalSets} series · {item.progress}% · {item.volume} kg</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        <div style={styles.card}>
          <h3 style={{ marginTop:0 }}>Notas rápidas del día</h3>
          <div style={{ display:'grid', gap:'12px', gridTemplateColumns:'repeat(auto-fit, minmax(260px, 1fr))' }}>
            {day.exercises.map((ex) => {
              const noteKey = getNotesKey(day.id, ex.name)
              return (
                <div key={ex.name} style={{ borderRadius:'16px', border:'1px solid #e2e8f0', background:'#f8fafc', padding:'12px' }}>
                  <div style={{ fontWeight:600, marginBottom:'8px' }}>{ex.name}</div>
                  <input
                    value={notes[noteKey] || ''}
                    onChange={(e) => updateNote(ex.name, e.target.value)}
                    placeholder="Ej: subir 2 kg la próxima semana"
                    style={{ ...styles.input, marginTop:0 }}
                  />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
