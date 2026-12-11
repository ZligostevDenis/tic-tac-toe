import { FC } from 'react';
import { Button } from '@/shared/ui';

interface RestartButtonProps {
  onClick: () => void;
}

export const RestartButton: FC<RestartButtonProps> = ({ onClick }) => (
  <Button variant="secondary" onClick={onClick}>
    🔄 Новая игра
  </Button>
);