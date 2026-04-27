// Screen 01 — Home / James' Routine

const SLEEP_FACTS = [
  "Sleeping in a cool room (16–19°C) deepens slow-wave sleep.",
  "Consistent wake times stabilize your circadian rhythm faster than bedtime alone.",
  "Most adults cycle through REM every 90 minutes — five cycles is the goal.",
  "Morning light exposure within 30 minutes of waking shifts melatonin earlier that night.",
  "Caffeine has a 6-hour half-life. A 2pm coffee is still 25% active at 8pm.",
];

function HomeScreen({ accent = '#FFB357', onTabChange, onEditRoutine }) {
  const [factIdx, setFactIdx] = React.useState(0);
  const [routine] = React.useState([
    { name: 'Dim screens',      active: true  },
    { name: 'Herbal tea',       active: true  },
    { name: 'Stretch 5 min',    active: true  },
    { name: 'Read paper book',  active: false },
  ]);

  React.useEffect(() => {
    const t = setInterval(() => setFactIdx(i => (i + 1) % SLEEP_FACTS.length), 7000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{
      width: '100%', height: '100%', overflowY: 'auto',
      paddingTop: 54, paddingBottom: 100,
      color: '#F5F5F5', position: 'relative',
    }}>
      {/* Header */}
      <div style={{ padding: '14px 24px 0' }}>
        <div style={{
          fontSize: 13, fontWeight: 500, color: accent,
          letterSpacing: 0.4, textTransform: 'uppercase',
        }}>James' Routine</div>
      </div>

      {/* Atmospheric image — top ~40% */}
      <div style={{
        margin: '18px 20px 0',
        height: 290, borderRadius: 20, position: 'relative', overflow: 'hidden',
        background: `
          radial-gradient(ellipse 60% 50% at 50% 50%, rgba(11,11,13,0.95), rgba(11,11,13,0.4) 60%, transparent 100%),
          radial-gradient(ellipse 80% 70% at 20% 100%, rgba(255,179,87,0.18), transparent 60%),
          radial-gradient(ellipse 80% 70% at 100% 0%, rgba(255,179,87,0.12), transparent 60%),
          linear-gradient(135deg, #1a1530 0%, #0d0f1f 50%, #1a1020 100%)
        `,
        boxShadow: 'inset 0 0 60px rgba(0,0,0,0.5)',
      }}>
        {/* subtle stars */}
        <div style={{
          position: 'absolute', inset: 0,
          background: `
            radial-gradient(circle at 22% 28%, rgba(255,255,255,0.5) 0.5px, transparent 1px),
            radial-gradient(circle at 78% 18%, rgba(255,255,255,0.4) 0.5px, transparent 1px),
            radial-gradient(circle at 35% 70%, rgba(255,255,255,0.3) 0.5px, transparent 1px),
            radial-gradient(circle at 88% 65%, rgba(255,255,255,0.5) 0.5px, transparent 1px),
            radial-gradient(circle at 12% 85%, rgba(255,255,255,0.3) 0.5px, transparent 1px),
            radial-gradient(circle at 55% 42%, rgba(255,255,255,0.35) 0.5px, transparent 1px),
            radial-gradient(circle at 68% 55%, rgba(255,255,255,0.25) 0.5px, transparent 1px)
          `,
        }} />
        {/* warm border glow */}
        <div style={{
          position: 'absolute', inset: 0,
          boxShadow: `inset 0 0 0 1px rgba(255,179,87,0.15), inset 0 0 40px rgba(255,179,87,0.08)`,
          borderRadius: 20,
        }} />
        {/* personal goal quote */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '0 36px',
        }}>
          <p style={{
            margin: 0,
            fontFamily: '"Newsreader", Georgia, serif',
            fontStyle: 'italic', fontWeight: 400, fontSize: 19, lineHeight: 1.45,
            color: '#F5F5F5', textAlign: 'center', letterSpacing: 0.2,
            textShadow: '0 2px 10px rgba(0,0,0,0.6)',
          }}>
            "Sleep is the chain that<br/>ties health and our body together."
          </p>
        </div>
      </div>

      {/* Routine checklist — view only, tappable to edit */}
      <div style={{ padding: '28px 20px 0' }}>
        <div style={{
          fontSize: 11, fontWeight: 600, color: 'rgba(245,245,245,0.5)',
          letterSpacing: 1.2, textTransform: 'uppercase',
          marginBottom: 12, paddingLeft: 4,
        }}>Tonight's routine</div>
        <div style={{
          background: '#14141A', borderRadius: 14,
          border: '0.5px solid rgba(255,255,255,0.05)',
        }}>
          {routine.map((r, i) => (
            <div key={r.name} onClick={onEditRoutine} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '16px 18px', cursor: 'pointer',
              borderTop: i === 0 ? 'none' : '0.5px solid rgba(255,255,255,0.05)',
            }}>
              <span style={{ fontSize: 15, fontWeight: 500, letterSpacing: 0.1 }}>{r.name}</span>
              <div style={{
                width: 8, height: 8, borderRadius: 4,
                background: r.active ? accent : 'rgba(255,255,255,0.15)',
                boxShadow: r.active ? `0 0 8px ${accent}88` : 'none',
              }} />
            </div>
          ))}
        </div>
      </div>

      {/* Sleep times */}
      <div style={{ padding: '24px 20px 0' }}>
        <div style={{
          background: '#14141A', borderRadius: 14, padding: '22px 20px',
          border: '0.5px solid rgba(255,255,255,0.05)',
        }}>
          <div style={{ display: 'flex', gap: 16 }}>
            <div style={{ flex: 1 }}>
              <div style={{
                fontSize: 10.5, color: 'rgba(245,245,245,0.45)',
                letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6,
              }}>Sleep time</div>
              <div style={{ fontSize: 26, fontWeight: 300, letterSpacing: -0.5 }}>
                11:30<span style={{ fontSize: 16, marginLeft: 3, fontWeight: 400, opacity: 0.7 }}>pm</span>
              </div>
            </div>
            <div style={{ width: 0.5, background: 'rgba(255,255,255,0.08)' }} />
            <div style={{ flex: 1, paddingLeft: 16 }}>
              <div style={{
                fontSize: 10.5, color: 'rgba(245,245,245,0.45)',
                letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6,
              }}>Wake up</div>
              <div style={{ fontSize: 26, fontWeight: 300, letterSpacing: -0.5 }}>
                7:00<span style={{ fontSize: 16, marginLeft: 3, fontWeight: 400, opacity: 0.7 }}>am</span>
              </div>
            </div>
          </div>
          <div style={{
            marginTop: 16, paddingTop: 14,
            borderTop: '0.5px solid rgba(255,255,255,0.06)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
          }}>
            <span style={{ fontSize: 12, color: accent, letterSpacing: 0.2 }}>
              Routine starts 10:45pm
            </span>
            <span style={{ fontSize: 13, fontWeight: 500, color: 'rgba(245,245,245,0.85)' }}>
              7h 30m
            </span>
          </div>
        </div>
      </div>

      {/* Benefits — rotating sleep fact with amber left border */}
      <div style={{ padding: '20px 20px 0' }}>
        <div style={{
          background: '#14141A', borderRadius: 14,
          padding: '18px 20px 18px 22px',
          border: '0.5px solid rgba(255,255,255,0.05)',
          borderLeftWidth: 2, borderLeftColor: accent,
        }}>
          <div style={{
            fontSize: 10.5, color: accent, letterSpacing: 1.2,
            textTransform: 'uppercase', marginBottom: 8, fontWeight: 600,
          }}>Tonight's benefit</div>
          <p key={factIdx} style={{
            margin: 0, fontSize: 14, lineHeight: 1.5,
            color: 'rgba(245,245,245,0.92)',
            animation: 'efFadeIn 0.6s ease',
          }}>{SLEEP_FACTS[factIdx]}</p>
        </div>
      </div>

      <style>{`
        @keyframes efFadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to   { opacity: 1; transform: translateY(0);   }
        }
      `}</style>
    </div>
  );
}

window.HomeScreen = HomeScreen;
