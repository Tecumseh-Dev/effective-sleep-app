// Screen 03 — Before Bed

const BEDTIME_HABITS = [
  'Brush teeth',
  'Set alarm',
  'Lights to dim',
  'Phone on silent',
  'Glass of water',
  'Journal one line',
];

const SLEEP_PROBLEM_LEVELS = [
  { label: 'Moderate', detail: 'Quiet breathing, body scan'       },
  { label: 'High',     detail: 'Guided meditation, 10 min'        },
  { label: 'Extreme',  detail: 'Wake reset — get up, dim activity' },
];

function BeforeBedScreen({ accent = '#FFB357' }) {
  const [checked, setChecked] = React.useState(new Set([0, 1]));
  const [problemsOpen, setProblemsOpen] = React.useState(false);
  const [selectedLevel, setSelectedLevel] = React.useState(null);

  const toggle = (i) => {
    const s = new Set(checked);
    if (s.has(i)) s.delete(i); else s.add(i);
    setChecked(s);
  };

  return (
    <div style={{
      width: '100%', height: '100%', overflowY: 'auto',
      paddingTop: 54, paddingBottom: 100, color: '#F5F5F5',
      position: 'relative', background: '#0D0B0A',
    }}>
      {/* warm candlelit vignette */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 100% 60% at 50% 0%,  rgba(255,179,87,0.07), transparent 70%),
          radial-gradient(ellipse 80%  50% at 50% 100%, rgba(120,60,20,0.08),  transparent 70%),
          radial-gradient(ellipse 120% 100% at 50% 50%, transparent 50%, rgba(0,0,0,0.5) 100%)
        `,
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ padding: '14px 24px 0', textAlign: 'center' }}>
          <h1 style={{
            margin: 0, fontSize: 22, fontWeight: 500, letterSpacing: 0.5,
            color: 'rgba(245,245,245,0.95)',
          }}>Before bed</h1>
        </div>

        {/* Weekly quote bubble */}
        <div style={{ padding: '22px 24px 0' }}>
          <div style={{
            background: 'linear-gradient(180deg, rgba(28,18,12,0.7), rgba(18,12,8,0.85))',
            border: `0.5px solid ${accent}40`,
            borderRadius: 20, padding: '20px 22px',
            boxShadow: `0 0 30px ${accent}10, inset 0 1px 0 rgba(255,255,255,0.03)`,
          }}>
            <div style={{
              fontSize: 9.5, fontWeight: 600, color: `${accent}cc`,
              letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 8,
            }}>This week</div>
            <p style={{
              margin: 0,
              fontFamily: '"Newsreader", Georgia, serif',
              fontStyle: 'italic', fontSize: 16, lineHeight: 1.5,
              color: 'rgba(245,245,245,0.95)',
            }}>
              "Each night, when I go to sleep, I die. And the next morning, when I wake up, I am reborn."
            </p>
          </div>
        </div>

        {/* Tappable habit checklist */}
        <div style={{ padding: '24px 20px 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {BEDTIME_HABITS.map((h, i) => {
            const isChecked = checked.has(i);
            return (
              <button key={h} onClick={() => toggle(i)} style={{
                background: 'linear-gradient(180deg, rgba(28,20,15,0.6), rgba(20,14,10,0.7))',
                border: '0.5px solid rgba(255,179,87,0.06)',
                borderRadius: 14, padding: '18px 18px',
                display: 'flex', alignItems: 'center', gap: 14,
                cursor: 'pointer', color: '#F5F5F5', fontFamily: 'inherit',
                textAlign: 'left', transition: 'all 0.2s',
              }}>
                <BedCheckbox checked={isChecked} accent={accent} />
                <span style={{
                  fontSize: 15.5,
                  fontWeight: isChecked ? 400 : 500,
                  color: isChecked ? 'rgba(245,245,245,0.55)' : '#F5F5F5',
                  textDecoration: isChecked ? 'line-through' : 'none',
                  textDecorationColor: `${accent}60`,
                  letterSpacing: 0.1,
                }}>{h}</span>
              </button>
            );
          })}
        </div>

        {/* Good night send-off */}
        <div style={{ padding: '40px 24px 0', textAlign: 'center' }}>
          <div style={{
            fontFamily: '"Newsreader", Georgia, serif',
            fontSize: 28, fontWeight: 300, letterSpacing: 0.3,
            color: 'rgba(245,245,245,0.92)',
          }}>Good night</div>
        </div>

        {/* Problems falling asleep — expandable */}
        <div style={{ padding: '36px 24px 0', textAlign: 'center' }}>
          <button onClick={() => setProblemsOpen(o => !o)} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'rgba(245,245,245,0.32)', fontSize: 11.5,
            fontFamily: 'inherit', letterSpacing: 0.4, padding: 4,
          }}>
            Problems falling asleep?
          </button>
          {problemsOpen && (
            <div style={{
              marginTop: 14, display: 'flex', flexDirection: 'column', gap: 1,
              animation: 'efExpandIn 0.3s ease',
            }}>
              {SLEEP_PROBLEM_LEVELS.map((lv, i) => (
                <button key={lv.label} onClick={() => setSelectedLevel(i)} style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  padding: '10px 12px', fontFamily: 'inherit',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
                  borderTop: i === 0 ? '0.5px solid rgba(255,255,255,0.05)' : 'none',
                  borderBottom: '0.5px solid rgba(255,255,255,0.05)',
                }}>
                  <span style={{
                    fontSize: 13,
                    color: selectedLevel === i ? accent : 'rgba(245,245,245,0.7)',
                    fontWeight: selectedLevel === i ? 600 : 400,
                    letterSpacing: 0.2,
                  }}>{lv.label}</span>
                  <span style={{
                    fontSize: 10.5, color: 'rgba(245,245,245,0.35)',
                    fontStyle: 'italic',
                    fontFamily: '"Newsreader", Georgia, serif',
                  }}>{lv.detail}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes efExpandIn {
          from { opacity: 0; transform: translateY(-4px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
      `}</style>
    </div>
  );
}

function BedCheckbox({ checked, accent }) {
  return (
    <div style={{
      width: 24, height: 24, borderRadius: 7, flexShrink: 0,
      background: checked ? accent : 'transparent',
      border: checked ? 'none' : '1px solid rgba(255,255,255,0.25)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      transition: 'all 0.2s',
      boxShadow: checked ? `0 0 12px ${accent}55` : 'none',
    }}>
      {checked && (
        <svg width="13" height="10" viewBox="0 0 13 10" fill="none">
          <path d="M1 5l3.5 3.5L12 1.5" stroke="#0D0B0A" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )}
    </div>
  );
}

window.BeforeBedScreen = BeforeBedScreen;
