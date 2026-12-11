import type { FC } from 'react';

import AynsleyNeufeldImage from './images/aynsley-neufeld.jpg';
import { ImageCircle } from '@/components/imageCircle';

interface Props {
  size?: number;
}

export const AynsleyNeufeld: FC<Props> = ({ size = 96 }) => <ImageCircle src={AynsleyNeufeldImage} alt="Aynsley Neufeld" size={size} />;
