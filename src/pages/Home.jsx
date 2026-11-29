import NavBar from '../components/Navbar';
import StatsBar from '../components/home-page/StatsBar';
import IssMap from '../components/map-and-graph/Map';
import AltitudeGraph from '../components/map-and-graph/Line-Graph';
import { useEffect, useState } from 'react';
import { fetchIssData } from '../services/issApi';


export default function Home() {
//   const [issData, setIssData] = useState(null);
  
//  useEffect(async () => {

//  })
  
  return (
    <>
      <NavBar />
      <main>
        <h1 className='text-2xl md:text-3xl text-(--text) text-center mt-12 md:mt-17'>
          Track the International Space Station
        </h1>

        <StatsBar />
        <IssMap />
        <AltitudeGraph />
      </main>
    </>
  );
}
