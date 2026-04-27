// TabBar — bottom navigation, 4 tabs, amber accent on active tab

const TAB_ICONS = {
  home: (active, color) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M3 11l9-7 9 7v9a2 2 0 01-2 2h-4v-7h-6v7H5a2 2 0 01-2-2v-9z"
        stroke={color} strokeWidth={active ? 2 : 1.4} strokeLinejoin="round"
        fill={active ? color + '22' : 'none'} />
    </svg>
  ),
  stats: (active, color) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="13" width="4" height="8" rx="1" stroke={color} strokeWidth={active ? 2 : 1.4} fill={active ? color + '22' : 'none'}/>
      <rect x="10" y="8" width="4" height="13" rx="1" stroke={color} strokeWidth={active ? 2 : 1.4} fill={active ? color + '22' : 'none'}/>
      <rect x="17" y="3" width="4" height="18" rx="1" stroke={color} strokeWidth={active ? 2 : 1.4} fill={active ? color + '22' : 'none'}/>
    </svg>
  ),
  moon: (active, color) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M20 14.5A8 8 0 119.5 4a6.5 6.5 0 0010.5 10.5z"
        stroke={color} strokeWidth={active ? 2 : 1.4} strokeLinejoin="round"
        fill={active ? color + '22' : 'none'} />
    </svg>
  ),
  sun: (active, color) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="4" stroke={color} strokeWidth={active ? 2 : 1.4} fill={active ? color + '22' : 'none'}/>
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
        stroke={color} strokeWidth={active ? 2 : 1.4} strokeLinecap="round"/>
    </svg>
  ),
};

const TAB_DEFS = [
  { id: 'home',    label: 'Routine', icon: 'home'  },
  { id: 'stats',   label: 'Stats',   icon: 'stats' },
  { id: 'before',  label: 'Tonight', icon: 'moon'  },
  { id: 'morning', label: 'Morning', icon: 'sun'   },
];

function TabBar({ active, onChange, accent = '#FFB357', tone = 'dark' }) {
  const bg = tone === 'sunrise'
    ? 'linear-gradient(180deg, rgba(28,15,0,0.6), rgba(28,15,0,0.95))'
    : tone === 'warm'
    ? 'linear-gradient(180deg, rgba(13,11,10,0.6), rgba(13,11,10,0.98))'
    : 'linear-gradient(180deg, rgba(11,11,13,0.6), rgba(11,11,13,0.98))';

  const inactive = 'rgba(245,245,245,0.45)';

  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 20,
      paddingBottom: 28, paddingTop: 12,
      background: bg,
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderTop: '0.5px solid rgba(255,255,255,0.06)',
      display: 'flex', justifyContent: 'space-around', alignItems: 'center',
    }}>
      {TAB_DEFS.map(t => {
        const isActive = active === t.id;
        const color = isActive ? accent : inactive;
        return (
          <button key={t.id} onClick={() => onChange?.(t.id)} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            padding: '4px 16px', minWidth: 60,
          }}>
            {TAB_ICONS[t.icon](isActive, color)}
            <span style={{
              fontSize: 10.5, fontWeight: isActive ? 600 : 500,
              color, letterSpacing: 0.3, fontFamily: 'inherit',
            }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

window.TabBar = TabBar;
