import React from 'react';
import DestinationPage from '../DestinationPage';
import { destinations } from '../../data/destinations';

const Ireland = () => {
  const data = destinations.find(d => d.id === 'ireland');
  if (!data) return <div>Data not found</div>;
  return <DestinationPage {...data} />;
};

export default Ireland;
