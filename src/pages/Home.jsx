import NavBar from '../components/Navbar';
import StatsBar from '../components/home-page/StatsBar';
import IssMap from '../components/home-page/map-and-graph/Map';
import AltitudeGraph from '../components/home-page/map-and-graph/Line-Graph';
import { useEffect, useState, useRef } from 'react';
import { fetchIssData, fetchPreviousAltitude } from '../services/issApi';

export default function Home() {
  const [issData, setIssData] = useState(null);

  const [altitudeData, setAltitudeData] = useState([]);

  const lastMinuteRef = useRef(null);

  useEffect(() => {
    let intervalId;

    const fetchLiveIssData = async () => {
      const liveData = await fetchIssData();

      if (!liveData) {
        return;
      }

      setIssData(liveData);
      return liveData;
    };

    // Historical Altitude data
    const loadPrevAlt = async () => {
      const historicalAltitudeData = await fetchPreviousAltitude();

      if (historicalAltitudeData) {
        setAltitudeData(historicalAltitudeData.reverse());
      }

      lastMinuteRef.current = Math.floor(Date.now() / 60000);
    };

    const getLiveAltData = async () => {
      await fetchLiveIssData();

      intervalId = setInterval(async () => {
        const fetchedData = await fetchLiveIssData();

        if (!fetchedData) return;

        const currentMinute = Math.floor(Date.now() / 60000);
        if (currentMinute !== lastMinuteRef.current) {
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

          lastMinuteRef.current = currentMinute;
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
      <main className='mx-5 md:mx-6'>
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
