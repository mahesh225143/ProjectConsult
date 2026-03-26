import React from 'react';
import DestinationPage from '../DestinationPage';
import { destinations } from '../../data/destinations';

const Canada = () => {
  const data = destinations.find(d => d.id === 'canada');
  if (!data) return <div>Data not found</div>;
  return <DestinationPage {...data} />;
};

export default Canada;
