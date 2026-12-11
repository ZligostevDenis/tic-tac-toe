import { FC } from 'react';
import { GamePage } from '@/pages/game-page';
import '@/app/styles/globals.css';

export const App: FC = () => (
  <div className="app-root">
    <GamePage />
  </div>
);