import ToggleLogic from './ToggleLogic';

function AccordionView() {
  return (
    <div className="p-6 bg-white rounded-xl shadow-md border border-slate-100 max-w-sm w-full">
      <h3 className="text-lg font-semibold text-slate-800 mb-3">Example 2: FAQ Accordion</h3>
      
      <ToggleLogic>
        {({ isOn, toggle }) => (
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <button
              onClick={toggle}
              className="w-full flex justify-between items-center p-4 bg-slate-50 hover:bg-slate-100 transition-colors text-left font-medium text-slate-700"
            >
              <span>What is Render Delegation?</span>
              <span className={`transform transition-transform duration-200 ${isOn ? 'rotate-180' : ''}`}>
                ▼
              </span>
            </button>
            
            <div
              className={`transition-all duration-300 ease-in-out overflow-hidden ${
                isOn ? 'max-h-40 p-4 border-t border-slate-200 text-slate-600 text-sm' : 'max-h-0'
              }`}
            >
              It's a pattern where a component passes its state and behaviors straight to a function child, letting you paint whatever UI you want!
            </div>
          </div>
        )}
      </ToggleLogic>
    </div>
  );
}

export default AccordionView;