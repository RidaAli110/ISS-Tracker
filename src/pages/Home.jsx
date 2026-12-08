import NavBar from '../components/Navbar';
import StatsBar from '../components/home-page/StatsBar';
import IssMap from '../components/home-page/map-and-graph/Map';
import AltitudeGraph from '../components/home-page/map-and-graph/Line-Graph';
import { useEffect, useState, useRef } from 'react';
import { fetchIssData, fetchPreviousAltitude } from '../services/issApi';

export default function Home() {
  const [issData, setIssData] = useState(null);

  const [altitudeData, setAltitudeData] = useState([]);

  const lastAltitudeDataRef = useRef(0);

  useEffect(() => {
    let intervalId;

    const fetchLiveData = async () => {
      const fetchedData = await fetchIssData();

      if (!fetchedData) {
        return;
      }

      setIssData(fetchedData);
      return fetchedData;
    };

    // Historical Altitude data
    const loadPrevAlt = async () => {
      const historicalAltitudeData = await fetchPreviousAltitude();

      if (historicalAltitudeData) {
        setAltitudeData(historicalAltitudeData.reverse());
      }
    };

    const getLiveAltData = async () => {
      await fetchLiveData();

      lastAltitudeDataRef.current = Date.now();

      intervalId = setInterval(async () => {
        const fetchedData = await fetchLiveData();

        if (!fetchedData) return;

        if (Date.now() - lastAltitudeDataRef.current >= 60000) {
          setAltitudeData((prevData) =>
            [
              ...prevData,
              {
                time: new Date().toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                }),
                altitude: Math.round(fetchedData.altitude),
              },
            ].slice(-10),
          );

          lastAltitudeDataRef.current = Date.now();
        }
      }, 5000);
    };

    const initializeTracker = async () => {
      await loadPrevAlt();
      await getLiveAltData();
    };

    initializeTracker();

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
