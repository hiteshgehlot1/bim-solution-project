import Home from "./pages/Home";

function App() {
  return (
    <div className="relative bg-slate-50">
      {/* BLUEPRINT GRID BACKGROUND - SUBTLE ENGINEERING THEME */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(#0F172A_1px,transparent_1px),linear-gradient(90deg,#0F172A_1px,transparent_1px)] bg-[size:60px_60px]"></div>
      </div>

      {/* MAIN CONTENT */}
      <Home />
    </div>
  );
}

export default App;