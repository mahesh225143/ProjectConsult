import React from 'react';
import DestinationPage from '../DestinationPage';
import { destinations } from '../../data/destinations';

const UK = () => {
  const data = destinations.find(d => d.id === 'uk');
  if (!data) return <div>Data not found</div>;
  return <DestinationPage {...data} />;
};

export default UK;
