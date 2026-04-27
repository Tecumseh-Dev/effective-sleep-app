// PhoneFrame — iPhone 16 Pro chrome with per-screen background support
// Provides status bar, dynamic island, home indicator.

function StatusBar({ color = '#F5F5F5', time = '11:24' }) {
  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, zIndex: 30,
      height: 54, display: 'flex', alignItems: 'center', padding: '0 32px 0 30px',
      pointerEvents: 'none',
    }}>
      <div style={{
        flex: 1,
        fontFamily: '"Inter Tight", -apple-system, system-ui, sans-serif',
        fontWeight: 600, fontSize: 16, color, letterSpacing: 0.2,
      }}>{time}</div>
      <div style={{ flex: 1 }} />
      <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 6 }}>
        {/* signal bars */}
        <svg width="17" height="11" viewBox="0 0 17 11">
          <rect x="0" y="7" width="2.6" height="4" rx="0.6" fill={color}/>
          <rect x="4.2" y="5" width="2.6" height="6" rx="0.6" fill={color}/>
          <rect x="8.4" y="3" width="2.6" height="8" rx="0.6" fill={color}/>
          <rect x="12.6" y="0" width="2.6" height="11" rx="0.6" fill={color}/>
        </svg>
        {/* wifi */}
        <svg width="15" height="11" viewBox="0 0 15 11">
          <path d="M7.5 2.7C9.5 2.7 11.4 3.5 12.7 4.8L13.7 3.9C12.1 2.4 9.9 1.4 7.5 1.4C5.1 1.4 2.9 2.4 1.3 3.9L2.3 4.8C3.6 3.5 5.5 2.7 7.5 2.7Z" fill={color}/>
          <path d="M7.5 5.9C8.7 5.9 9.8 6.4 10.6 7.2L11.5 6.3C10.4 5.2 9 4.6 7.5 4.6C6 4.6 4.6 5.2 3.5 6.3L4.4 7.2C5.2 6.4 6.3 5.9 7.5 5.9Z" fill={color}/>
          <circle cx="7.5" cy="9.4" r="1.3" fill={color}/>
        </svg>
        {/* battery */}
        <svg width="25" height="12" viewBox="0 0 25 12">
          <rect x="0.5" y="0.5" width="21" height="11" rx="3" stroke={color} strokeOpacity="0.5" fill="none"/>
          <rect x="2" y="2" width="18" height="8" rx="1.6" fill={color}/>
          <path d="M23 4v4c0.7-0.3 1.3-1 1.3-2C24.3 5 23.7 4.3 23 4z" fill={color} fillOpacity="0.5"/>
        </svg>
      </div>
    </div>
  );
}

function PhoneFrame({ children, background = '#0B0B0D', statusColor = '#F5F5F5', time = '11:24' }) {
  return (
    <div style={{
      width: 393, height: 852, borderRadius: 54, overflow: 'hidden',
      position: 'relative', background,
      boxShadow: '0 0 0 10px #1a1a1d, 0 0 0 11px #2a2a2d, 0 50px 100px rgba(0,0,0,0.6), 0 0 80px rgba(0,0,0,0.4)',
      fontFamily: '"Inter Tight", -apple-system, system-ui, sans-serif',
      WebkitFontSmoothing: 'antialiased',
      color: '#F5F5F5',
      flexShrink: 0,
    }}>
      {/* dynamic island */}
      <div style={{
        position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)',
        width: 124, height: 36, borderRadius: 22, background: '#000', zIndex: 40,
      }} />
      <StatusBar color={statusColor} time={time} />
      <div style={{ width: '100%', height: '100%', position: 'relative' }}>
        {children}
      </div>
      {/* home indicator */}
      <div style={{
        position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)',
        width: 134, height: 5, borderRadius: 100,
        background: 'rgba(245,245,245,0.85)', zIndex: 50,
      }} />
    </div>
  );
}

window.PhoneFrame = PhoneFrame;
window.StatusBar = StatusBar;
