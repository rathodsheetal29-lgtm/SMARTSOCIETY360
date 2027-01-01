import React from 'react';
import { SocietyProvider } from './store/societyStore';
import { TownshipWorld } from './components/scene/TownshipWorld';
import { PresentationHUD } from './components/PresentationHUD';

export const App: React.FC = () => {
  return (
    <SocietyProvider>
      <div className="relative w-full h-full overflow-hidden bg-[#0B1F1C]">
        <TownshipWorld />
        <PresentationHUD />
      </div>
    </SocietyProvider>
  );
};

export default App;
