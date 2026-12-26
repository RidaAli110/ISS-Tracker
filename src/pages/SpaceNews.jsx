import { useState } from 'react';
import NavBar from '../components/Navbar';
import HeroSection from '../components/space-news/HeroSection';
import { fetchAPOD } from '../services/apodApi';
import { useEffect } from 'react';
import AstronomyPictureOfTheDay from '../components/space-news/AstronomyPictureOfTheDay';

function SpaceNews() {
  const [apod, setApod] = useState(null);

  useEffect(() => {
    const getPictureData = async () => {
      const pictureData = await fetchAPOD();
      console.log(pictureData);
      setApod(pictureData);
    };
    getPictureData();
  }, []);

  return (
    <>
      <section className='relative min-h-screen overflow-hidden'>
        <NavBar />
        <HeroSection />
      </section>
      <main className=''>
        <AstronomyPictureOfTheDay apod={apod} />
      </main>
    </>
  );
}

export default SpaceNews;
