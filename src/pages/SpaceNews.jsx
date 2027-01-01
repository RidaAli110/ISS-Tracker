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
      <section className='relative xl:min-h-screen pb-10 overflow-hidden'>
        <NavBar />
        <HeroSection />
      </section>
      <main className='mt-10 my-5 mx-5 md:mx-6 '>
        <AstronomyPictureOfTheDay apod={apod} />
      </main>
    </>
  );
}

export default SpaceNews;
