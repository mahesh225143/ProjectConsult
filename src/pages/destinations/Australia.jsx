import React from 'react';
import DestinationPage from '../DestinationPage';
import { destinations } from '../../data/destinations';

const Australia = () => {
  const data = destinations.find(d => d.id === 'australia');
  if (!data) return <div>Data not found</div>;
  return <DestinationPage {...data} />;
};

export default Australia;
