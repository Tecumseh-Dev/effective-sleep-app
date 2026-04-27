// Screen 04 — Morning Review

function MorningScreen({ accent = '#FFB357' }) {
  const [quality,   setQuality]   = React.useState(6);
  const [comment1,  setComment1]  = React.useState('');
  const [comment2,  setComment2]  = React.useState('');
  const [submitted, setSubmitted] = React.useState(false);
  const trackRef = React.useRef(null);
  const dragRef  = React.useRef(false);

  const updateFromX = (clientX) => {
    if (!trackRef.current) return;
    const r = trackRef.current.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
    setQuality(Math.round(pct * 10));
  };
  const handleDown = (e) => {
    dragRef.current = true;
    updateFromX(e.touches ? e.touches[0].clientX : e.clientX);
    e.preventDefault();
  };
  const handleMove = (e) => {
    if (!dragRef.current) return;
    updateFromX(e.touches ? e.touches[0].clientX : e.clientX);
  };
  const handleUp = () => { dragRef.current = false; };

  React.useEffect(() => {
    window.addEventListener('mousemove',  handleMove);
    window.addEventListener('mouseup',   handleUp);
    window.addEventListener('touchmove', handleMove, { passive: false });
    window.addEventListener('touchend',  handleUp);
    return () => {
      window.removeEventListener('mousemove',  handleMove);
      window.removeEventListener('mouseup',   handleUp);
      window.removeEventListener('touchmove', handleMove);
      window.removeEventListener('touchend',  handleUp);
    };
  }, []);

  const pct = (quality / 10) * 100;
  const qualityLabel = quality <= 3 ? 'Bad' : quality <= 6 ? 'Ok' : 'Great';

  return (
    <div style={{
      width: '100%', height: '100%', overflowY: 'auto',
      paddingTop: 54, paddingBottom: 100, color: '#F5F5F5',
      position: 'relative',
      background: 'linear-gradient(180deg, #2E1A00 0%, #1C0F00 60%, #120800 100%)',
    }}>
      {/* sunrise bloom at top */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 320,
        background: `
          radial-gradient(ellipse 70% 100% at 50% 0%, rgba(255,179,87,0.28), transparent 70%),
          radial-gradient(ellipse 50% 60% at 50% 0%, rgba(255,210,140,0.18), transparent 70%)
        `,
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ padding: '24px 24px 0', textAlign: 'center' }}>
          <h1 style={{
            margin: 0, fontSize: 30, fontWeight: 400, letterSpacing: -0.3,
            color: 'rgba(255,245,230,0.98)',
            textShadow: '0 2px 20px rgba(255,179,87,0.2)',
          }}>Good morning</h1>
          <div style={{
            marginTop: 6, fontSize: 19, fontWeight: 500, color: accent,
            fontFamily: '"Newsreader", Georgia, serif', fontStyle: 'italic',
            letterSpacing: 0.3,
          }}>James</div>
        </div>

        {/* Sleep quality slider */}
        <div style={{ padding: '52px 28px 0' }}>
          <div style={{
            fontSize: 10.5, fontWeight: 600, letterSpacing: 1.5,
            textTransform: 'uppercase', color: 'rgba(255,235,210,0.55)',
            textAlign: 'center', marginBottom: 36,
          }}>How did you sleep</div>

          <div style={{ position: 'relative', height: 40 }}>
            {/* floating numeric value */}
            <div style={{
              position: 'absolute',
              left: `calc(${pct}% - 16px)`,
              top: -28, width: 32, textAlign: 'center',
              fontSize: 16, fontWeight: 500, color: '#FFF8EE',
              fontVariantNumeric: 'tabular-nums',
              textShadow: '0 1px 8px rgba(0,0,0,0.4)',
            }}>{quality}</div>

            {/* draggable track */}
            <div ref={trackRef}
              onMouseDown={handleDown}
              onTouchStart={handleDown}
              style={{
                position: 'absolute', top: 18, left: 0, right: 0, height: 4,
                background: 'rgba(255,255,255,0.12)', borderRadius: 2,
                cursor: 'pointer',
              }}>
              {/* filled portion */}
              <div style={{
                position: 'absolute', left: 0, top: 0, bottom: 0,
                width: `${pct}%`,
                background: `linear-gradient(90deg, ${accent}88, ${accent})`,
                borderRadius: 2,
                boxShadow: `0 0 12px ${accent}66`,
                transition: 'width 0.08s',
              }} />
              {/* thumb dot */}
              <div style={{
                position: 'absolute',
                left: `${pct}%`, top: '50%',
                transform: 'translate(-50%, -50%)',
                width: 22, height: 22, borderRadius: 11,
                background: accent,
                boxShadow: `0 0 0 4px rgba(255,179,87,0.18), 0 0 20px ${accent}88`,
                transition: 'left 0.08s',
              }} />
            </div>
          </div>

          {/* endpoint labels */}
          <div style={{
            marginTop: 18, display: 'flex', justifyContent: 'space-between',
            fontSize: 11, color: 'rgba(255,235,210,0.4)', letterSpacing: 0.4,
          }}>
            <span>Bad sleep</span>
            <span>Great sleep</span>
          </div>
          <div style={{
            marginTop: 10, textAlign: 'center', fontSize: 13, fontWeight: 500,
            color: 'rgba(255,235,210,0.7)', letterSpacing: 0.3,
          }}>{qualityLabel}</div>
        </div>

        {/* Comment boxes */}
        <div style={{ padding: '36px 20px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <MorningTextarea value={comment1} onChange={setComment1}
            placeholder="How was last night's sleep?" accent={accent} />
          <MorningTextarea value={comment2} onChange={setComment2}
            placeholder="What noticeably changed from the night before?" accent={accent} />
        </div>

        {/* Submit button */}
        <div style={{ padding: '20px 20px 0' }}>
          <button onClick={() => setSubmitted(true)} style={{
            width: '100%',
            background: submitted ? '#3A2A14' : accent,
            border: 'none', borderRadius: 14,
            padding: '18px', cursor: 'pointer', fontFamily: 'inherit',
            color: submitted ? accent : '#1C0F00',
            fontSize: 15, fontWeight: 700, letterSpacing: 0.3,
            boxShadow: submitted ? 'none' : `0 8px 24px ${accent}40, 0 0 0 1px ${accent}`,
            transition: 'all 0.2s',
          }}>
            {submitted ? '✓ Submitted — Have a great day' : 'Submit morning review'}
          </button>
        </div>
      </div>
    </div>
  );
}

function MorningTextarea({ value, onChange, placeholder, accent }) {
  const [focused, setFocused] = React.useState(false);
  return (
    <textarea
      value={value}
      onChange={e => onChange(e.target.value)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      placeholder={placeholder}
      rows={3}
      style={{
        width: '100%', boxSizing: 'border-box', resize: 'none',
        background: 'linear-gradient(180deg, rgba(40,24,8,0.6), rgba(28,15,0,0.8))',
        border: `1px solid ${focused ? accent + '80' : 'rgba(255,179,87,0.1)'}`,
        borderRadius: 14, padding: '16px 18px',
        color: '#FFF8EE', fontSize: 14.5, fontFamily: 'inherit',
        lineHeight: 1.5, outline: 'none',
        transition: 'border 0.2s',
      }}
    />
  );
}

window.MorningScreen = MorningScreen;
