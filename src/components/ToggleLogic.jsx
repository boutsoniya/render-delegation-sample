import { useState } from 'react';

function ToggleLogic({ children }) {
  const [isOn, setIsOn] = useState(false);

  const toggle = () => setIsOn(prev => !prev);

  // We call the children function and pass the state + helper
  return children({ isOn, toggle });
}

export default ToggleLogic;