import React from 'react';
import DestinationPage from '../DestinationPage';
import { destinations } from '../../data/destinations';

const NewZealand = () => {
  const data = destinations.find(d => d.id === 'new-zealand');
  if (!data) return <div>Data not found</div>;
  return <DestinationPage {...data} />;
};

export default NewZealand;
