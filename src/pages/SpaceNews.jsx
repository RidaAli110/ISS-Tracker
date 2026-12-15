import NavBar from '../components/Navbar';
import astronautBgDesktop from '../assets/images/space-news-bg-desktop.jpg';
import astronautBgMobile from '../assets/images/space-news-bg-mobile.jpg';

function SpaceNews() {
  return (
    <>
      <section className='relative min-h-screen overflow-hidden'>
        <NavBar />

        <picture className='absolute inset-0 -z-10'>
          <source media='(max-width: 760px)' srcSet={astronautBgMobile} />
          <img
            src={astronautBgDesktop}
            alt=''
            className='h-full w-full object-cover'
          />
        </picture>
        <div className='absolute inset-0 -z-10 bg-[#080d1a]/65'></div>
        <div className='mt-15 relative z-10'>
          <h1 className=' text-center md:text-start text-3xl md:text-4xl bg-linear-to-r from-white via-sky-200 to-cyan-400 bg-clip-text text-transparent'>
            Explore the Latest Space News
          </h1>

          <p className='text-white'>
            Stay up to date with the latest discoveries, missions and
            developments in space exploration. Explore articles, reports and
            updates from across the space industry, all in one place.
          </p>
        </div>
      </section>
      <main className='min-h-screen'></main>
    </>
  );
}

export default SpaceNews;
