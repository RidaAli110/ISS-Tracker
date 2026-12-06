import NavBar from '../components/Navbar';
import StatsBar from '../components/home-page/StatsBar';
import IssMap from '../components/home-page/map-and-graph/Map';
import AltitudeGraph from '../components/home-page/map-and-graph/Line-Graph';
import { useEffect, useState } from 'react';
import { fetchIssData } from '../services/issApi';

export default function Home() {
  const [issData, setIssData] = useState(null);

  const [altitudeData, setAltitudeData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const fetchedData = await fetchIssData();
      if (!fetchedData) {
        return;
      }
      console.log(fetchedData);
      setIssData(fetchedData);

      setAltitudeData((prevData) =>
        [
          ...prevData,
          {
           time: new Date().toLocaleTimeString(),
            altitude: Math.round(fetchedData.altitude),
          },
        ].slice(-30),
      );
    };

    fetchData();

    const intervalId = setInterval(async () => {
      fetchData();
    }, 5000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return (
    <>
      <NavBar />
      <main>
        <h1 className='text-2xl md:text-3xl text-(--text) text-center mt-12 md:mt-17'>
          Track the International Space Station
        </h1>

        <StatsBar issData={issData} />
        <IssMap issData={issData} />
        <AltitudeGraph altitudeData={altitudeData} />
      </main>
    </>
  );
}
