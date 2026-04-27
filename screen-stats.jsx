// Screen 02 — Stats

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const QUALITY_LEVELS = ['Bad', 'Ok', 'Good'];

// 0=bad 1=ok 2=good per day, indexed Mon..Sun
const SLEEP_QUALITY = [1, 2, 1, 0, 2, 2, 1];

// Routine tasks: completion booleans across 7 days
const ROUTINE_TASKS = [
  { name: 'DIM',   done: [1,1,1,0,1,1,1] },
  { name: 'TEA',   done: [1,1,0,0,1,1,1] },
  { name: 'STRCH', done: [0,1,1,0,1,0,1] },
  { name: 'READ',  done: [1,0,0,0,1,1,0] },
];

function StatsScreen({ accent = '#FFB357' }) {
  const [routine, setRoutine] = React.useState([
    { name: 'Dim screens',     mins: 5  },
    { name: 'Herbal tea',      mins: 10 },
    { name: 'Stretch',         mins: 5  },
    { name: 'Read paper book', mins: 15 },
  ]);
  const [sleepTime, setSleepTime] = React.useState({ h: 23, m: 30 });
  const [wakeTime,  setWakeTime]  = React.useState({ h:  7, m:  0 });
  const [editingTime, setEditingTime] = React.useState(null); // 'sleep' | 'wake' | null

  const total = routine.reduce((a, b) => a + b.mins, 0);

  const fmt = (h, m) => {
    const am = h < 12 ? 'am' : 'pm';
    const hh = h % 12 || 12;
    return { hh, mm: String(m).padStart(2, '0'), am };
  };
  const sleep = fmt(sleepTime.h, sleepTime.m);
  const wake  = fmt(wakeTime.h, wakeTime.m);

  // routine starts = sleep time minus total routine minutes
  let startH = sleepTime.h, startM = sleepTime.m - total;
  while (startM < 0) { startM += 60; startH -= 1; }
  if (startH < 0) startH += 24;
  const start = fmt(startH, startM);

  const updateMins = (i, delta) =>
    setRoutine(r => r.map((x, j) => j === i ? { ...x, mins: Math.max(1, x.mins + delta) } : x));
  const removeRow = (i) => setRoutine(r => r.filter((_, j) => j !== i));
  const addRow = () => setRoutine(r => [...r, { name: 'New habit', mins: 5 }]);

  return (
    <div style={{
      width: '100%', height: '100%', overflowY: 'auto',
      paddingTop: 54, paddingBottom: 100, color: '#F5F5F5',
      background: '#1A1A2E',
    }}>
      {/* Header */}
      <div style={{ padding: '14px 24px 0' }}>
        <h1 style={{ margin: 0, fontSize: 32, fontWeight: 700, letterSpacing: -0.8 }}>Stats</h1>
      </div>

      {/* Two side-by-side dot charts */}
      <div style={{ padding: '20px 16px 0', display: 'flex', gap: 10 }}>
        <div style={{
          flex: 1, background: '#22223A', borderRadius: 16, padding: '14px 12px 12px',
          border: '0.5px solid rgba(255,255,255,0.04)',
        }}>
          <div style={{
            fontSize: 11, fontWeight: 600, letterSpacing: 0.3,
            color: 'rgba(245,245,245,0.85)', marginBottom: 10,
          }}>Sleep quality</div>
          <SleepQualityChart accent={accent} />
        </div>
        <div style={{
          flex: 1, background: '#22223A', borderRadius: 16, padding: '14px 12px 12px',
          border: '0.5px solid rgba(255,255,255,0.04)',
        }}>
          <div style={{
            fontSize: 11, fontWeight: 600, letterSpacing: 0.3,
            color: 'rgba(245,245,245,0.85)', marginBottom: 10,
          }}>Routine tasks</div>
          <RoutineTasksChart accent={accent} />
        </div>
      </div>

      {/* Current routine editor */}
      <div style={{ padding: '24px 20px 0' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
          marginBottom: 12, paddingLeft: 4,
        }}>
          <span style={{
            fontSize: 11, fontWeight: 600, letterSpacing: 1.2,
            textTransform: 'uppercase', color: 'rgba(245,245,245,0.5)',
          }}>Current routine</span>
          <span style={{ fontSize: 13, fontWeight: 600, color: accent, letterSpacing: 0.2 }}>
            {total} min
          </span>
        </div>
        <div style={{
          background: '#22223A', borderRadius: 14,
          border: '0.5px solid rgba(255,255,255,0.04)', overflow: 'hidden',
        }}>
          {routine.map((r, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '14px 18px',
              borderTop: i === 0 ? 'none' : '0.5px solid rgba(255,255,255,0.05)',
            }}>
              <span style={{ fontSize: 14.5, fontWeight: 500 }}>{r.name}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <button onClick={() => updateMins(i, -1)} style={{
                  background: 'rgba(255,255,255,0.05)', border: 'none',
                  width: 24, height: 24, borderRadius: 12, color: '#F5F5F5',
                  cursor: 'pointer', fontSize: 14, lineHeight: 1, padding: 0,
                }}>−</button>
                <span style={{
                  fontSize: 13, color: 'rgba(245,245,245,0.75)',
                  minWidth: 42, textAlign: 'center', fontVariantNumeric: 'tabular-nums',
                }}>{r.mins} min</span>
                <button onClick={() => updateMins(i, 1)} style={{
                  background: 'rgba(255,255,255,0.05)', border: 'none',
                  width: 24, height: 24, borderRadius: 12, color: '#F5F5F5',
                  cursor: 'pointer', fontSize: 14, lineHeight: 1, padding: 0,
                }}>+</button>
                <button onClick={() => removeRow(i)} style={{
                  background: 'none', border: 'none', color: 'rgba(245,245,245,0.3)',
                  cursor: 'pointer', fontSize: 14, marginLeft: 4, padding: 4,
                }}>×</button>
              </div>
            </div>
          ))}
          <button onClick={addRow} style={{
            width: '100%', background: 'none', border: 'none',
            borderTop: '0.5px solid rgba(255,255,255,0.05)',
            padding: '14px', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            color: accent, fontSize: 13.5, fontWeight: 600, letterSpacing: 0.2,
            fontFamily: 'inherit',
          }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1.5v11M1.5 7h11" stroke={accent} strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
            Add habit
          </button>
        </div>
      </div>

      {/* Sleep & wake time pickers */}
      <div style={{ padding: '24px 20px 0' }}>
        <div style={{ display: 'flex', gap: 10 }}>
          <TimeBlock label="Sleep" time={sleep}
            active={editingTime === 'sleep'}
            onClick={() => setEditingTime(editingTime === 'sleep' ? null : 'sleep')}
            accent={accent} />
          <TimeBlock label="Wake" time={wake}
            active={editingTime === 'wake'}
            onClick={() => setEditingTime(editingTime === 'wake' ? null : 'wake')}
            accent={accent} />
        </div>
        {editingTime && (
          <TimeAdjuster
            value={editingTime === 'sleep' ? sleepTime : wakeTime}
            onChange={v => editingTime === 'sleep' ? setSleepTime(v) : setWakeTime(v)}
            accent={accent}
          />
        )}
        <div style={{
          marginTop: 12, textAlign: 'center', fontSize: 12, color: accent, letterSpacing: 0.3,
        }}>
          Routine starts at {start.hh}:{start.mm}{start.am}
        </div>
      </div>

      {/* Sleep fact footer */}
      <div style={{ padding: '28px 32px 0', textAlign: 'center' }}>
        <p style={{
          margin: 0,
          fontFamily: '"Newsreader", Georgia, serif',
          fontStyle: 'italic', fontSize: 12, lineHeight: 1.5,
          color: 'rgba(245,245,245,0.4)', letterSpacing: 0.2,
        }}>
          The deepest sleep happens in the first three hours after you fall asleep.
        </p>
      </div>
    </div>
  );
}

function TimeBlock({ label, time, active, onClick, accent }) {
  return (
    <button onClick={onClick} style={{
      flex: 1, background: active ? `${accent}15` : '#22223A',
      border: active ? `1px solid ${accent}` : '0.5px solid rgba(255,255,255,0.04)',
      borderRadius: 16, padding: '18px 16px', cursor: 'pointer',
      color: '#F5F5F5', textAlign: 'left', fontFamily: 'inherit',
      transition: 'all 0.2s',
    }}>
      <div style={{
        fontSize: 10.5, color: 'rgba(245,245,245,0.5)',
        letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8,
      }}>{label}</div>
      <div style={{ fontSize: 30, fontWeight: 300, letterSpacing: -0.6 }}>
        {time.hh}:{time.mm}
        <span style={{ fontSize: 16, marginLeft: 4, fontWeight: 400, opacity: 0.7 }}>{time.am}</span>
      </div>
    </button>
  );
}

function TimeAdjuster({ value, onChange, accent }) {
  const inc = (key, delta) => {
    let v = value[key] + delta;
    if (key === 'h') v = (v + 24) % 24;
    if (key === 'm') v = (v + 60) % 60;
    onChange({ ...value, [key]: v });
  };
  return (
    <div style={{
      marginTop: 10, padding: '14px 18px', background: '#22223A', borderRadius: 14,
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18,
      border: '0.5px solid rgba(255,255,255,0.04)',
    }}>
      <Stepper label="Hours"   value={value.h}
        onUp={() => inc('h',  1)} onDown={() => inc('h', -1)} accent={accent} />
      <Stepper label="Minutes" value={String(value.m).padStart(2, '0')}
        onUp={() => inc('m',  5)} onDown={() => inc('m', -5)} accent={accent} />
    </div>
  );
}

function Stepper({ value, onUp, onDown, accent }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      <button onClick={onUp} style={{
        background: 'none', border: 'none', cursor: 'pointer',
        color: accent, padding: 2, fontSize: 14,
      }}>▲</button>
      <div style={{
        fontSize: 18, fontWeight: 500, fontVariantNumeric: 'tabular-nums',
        minWidth: 36, textAlign: 'center',
      }}>{value}</div>
      <button onClick={onDown} style={{
        background: 'none', border: 'none', cursor: 'pointer',
        color: accent, padding: 2, fontSize: 14,
      }}>▼</button>
    </div>
  );
}

// Sleep quality dot chart — Y axis = days, X axis = Bad/Ok/Good
function SleepQualityChart({ accent }) {
  const W = 150, H = 168;
  const padL = 28, padR = 6, padT = 4, padB = 18;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const colW = innerW / 3;
  const rowH = innerH / 7;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      {/* X axis labels */}
      {QUALITY_LEVELS.map((q, i) => (
        <text key={q} x={padL + colW * (i + 0.5)} y={H - 4}
          fontSize="8" fill="rgba(245,245,245,0.45)" textAnchor="middle"
          fontFamily="Inter Tight, sans-serif">{q}</text>
      ))}
      {/* Y axis labels + horizontal grid lines */}
      {DAYS.map((d, i) => {
        const y = padT + rowH * (i + 0.5);
        return (
          <g key={d}>
            <text x={padL - 6} y={y + 3} fontSize="8" fill="rgba(245,245,245,0.45)"
              textAnchor="end" fontFamily="Inter Tight, sans-serif">{d}</text>
            <line x1={padL} y1={y} x2={W - padR} y2={y}
              stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
          </g>
        );
      })}
      {/* Vertical grid lines */}
      {[0,1,2,3].map(i => (
        <line key={i} x1={padL + colW * i} y1={padT} x2={padL + colW * i} y2={H - padB}
          stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
      ))}
      {/* Connecting polyline */}
      <polyline
        points={SLEEP_QUALITY.map((q, i) =>
          `${padL + colW * (q + 0.5)},${padT + rowH * (i + 0.5)}`).join(' ')}
        fill="none" stroke={`${accent}55`} strokeWidth="1" strokeLinecap="round" />
      {/* Dots */}
      {SLEEP_QUALITY.map((q, i) => (
        <g key={i}>
          <circle cx={padL + colW * (q + 0.5)} cy={padT + rowH * (i + 0.5)} r="6"
            fill={accent} fillOpacity="0.18" />
          <circle cx={padL + colW * (q + 0.5)} cy={padT + rowH * (i + 0.5)} r="3"
            fill={accent} />
        </g>
      ))}
    </svg>
  );
}

// Routine tasks dot chart — Y = task names, X = days
function RoutineTasksChart({ accent }) {
  const W = 150, H = 168;
  const padL = 30, padR = 4, padT = 4, padB = 18;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const colW = innerW / 7;
  const rowH = innerH / 4;
  const dayShort = ['M','T','W','T','F','S','S'];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      {dayShort.map((d, i) => (
        <text key={i} x={padL + colW * (i + 0.5)} y={H - 4}
          fontSize="8" fill="rgba(245,245,245,0.45)" textAnchor="middle"
          fontFamily="Inter Tight, sans-serif">{d}</text>
      ))}
      {ROUTINE_TASKS.map((t, ri) => {
        const y = padT + rowH * (ri + 0.5);
        return (
          <g key={t.name}>
            <text x={padL - 4} y={y + 3} fontSize="7.5" fill="rgba(245,245,245,0.55)"
              textAnchor="end" fontFamily="Inter Tight, sans-serif" fontWeight="600"
              letterSpacing="0.3">{t.name}</text>
            <line x1={padL} y1={y} x2={W - padR} y2={y}
              stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
            {t.done.map((d, ci) => (
              <circle key={ci}
                cx={padL + colW * (ci + 0.5)} cy={y} r="3.5"
                fill={d ? accent : 'none'}
                stroke={d ? 'none' : 'rgba(255,255,255,0.2)'} strokeWidth="1" />
            ))}
          </g>
        );
      })}
    </svg>
  );
}

window.StatsScreen = StatsScreen;
