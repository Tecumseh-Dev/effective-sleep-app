// App — main router. Hosts the interactive phone with bottom tab navigation.

const { useState } = React;

const ACCENT = '#FFB357';

function App() {
  const [tab, setTab] = useState('home');

  const bg = tab === 'home'    ? '#0B0B0D'
           : tab === 'stats'   ? '#1A1A2E'
           : tab === 'before'  ? '#0D0B0A'
           : '#2E1A00'; // morning

  const tabTone = tab === 'morning' ? 'sunrise'
                : tab === 'before'  ? 'warm'
                : 'dark';

  const screen = (() => {
    if (tab === 'home')    return <HomeScreen    accent={ACCENT} onTabChange={setTab} onEditRoutine={() => setTab('stats')} />;
    if (tab === 'stats')   return <StatsScreen   accent={ACCENT} />;
    if (tab === 'before')  return <BeforeBedScreen accent={ACCENT} />;
    if (tab === 'morning') return <MorningScreen  accent={ACCENT} />;
  })();

  return (
    <>
      <style>{`
        * { font-family: "Inter Tight", -apple-system, system-ui, sans-serif; }
        button { font-family: inherit; }
        ::placeholder { color: rgba(255,235,210,0.3); }
        ::-webkit-scrollbar { display: none; }
      `}</style>
      <PhoneFrame background={bg}>
        {screen}
        <TabBar active={tab} onChange={setTab} accent={ACCENT} tone={tabTone} />
      </PhoneFrame>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
