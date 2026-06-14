import React from 'react';
import BibleReader from '../components/BibleReader';

const Home: React.FC = () => {
  return (
    <div className="responsive-padding">
      <h1 className="responsive-text font-bold mb-6">Welcome to Exegesis Bible Software</h1>
      <BibleReader />
    </div>
  );
};

export default Home;

