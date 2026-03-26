import React from 'react';
import DestinationPage from '../DestinationPage';
import { destinations } from '../../data/destinations';

const USA = () => {
  const data = destinations.find(d => d.id === 'usa');
  if (!data) return <div>Data not found</div>;
  return <DestinationPage {...data} />;
};

export default USA;
