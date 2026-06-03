import SwitchView from './components/SwitchView';
import AccordionView from './components/AccordionView';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col items-center py-12 px-4">
      <header className="text-center mb-12 max-w-xl">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-indigo-600 mb-3">
          Render Delegation Pattern
        </h1>
        <p className="text-slate-600">
          One logical component (`ToggleLogic.jsx`) powering two entirely different visual layouts using children-as-a-function.
        </p>
      </header>

      <main className="flex flex-col md:flex-row gap-8 w-full max-w-4xl justify-center items-start">
        <SwitchView />
        <AccordionView />
      </main>
    </div>
  );
}

export default App;