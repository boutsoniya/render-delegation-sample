import ToggleLogic from './ToggleLogic';

function SwitchView() {
  return (
    <div className="p-6 bg-white rounded-xl shadow-md border border-slate-100 max-w-sm w-full">
      <h3 className="text-lg font-semibold text-slate-800 mb-3">Example 1: Toggle Switch</h3>
      
      <ToggleLogic>
        {({ isOn, toggle }) => (
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">
              System Status: <span className={isOn ? "text-emerald-600 font-bold" : "text-slate-400"}>{isOn ? "ACTIVE" : "INACTIVE"}</span>
            </span>
            <button
              onClick={toggle}
              className={`w-14 h-8 flex items-center rounded-full p-1 duration-300 ease-in-out ${
                isOn ? 'bg-emerald-500 justify-end' : 'bg-slate-300 justify-start'
              }`}
            >
              <div className="bg-white w-6 h-6 rounded-full shadow-md transform duration-300"></div>
            </button>
          </div>
        )}
      </ToggleLogic>
    </div>
  );
}

export default SwitchView;