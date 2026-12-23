import astronautBgDesktop from '../../assets/images/space-news-bg-desktop.jpg';
import astronautBgMobile from '../../assets/images/space-news-bg-mobile.jpg';
// import astronautBgMobile from '../../assets/images/Untitled design(2).jpg';
import DiscoverSpaceIn3dBtn from './DiscoverSpaceIn3dBtn';
import ExploreSpaceNewsBtn from './ExploreSpaceNewsBtn';
export default function HeroSection() {
  return (
    <>
      <picture className='absolute inset-0 -z-1'>
        <source media='(max-width: 760px)' srcSet={astronautBgMobile} />
        <img
          src={astronautBgDesktop}
          alt=''
          className='xl:h-full w-full object-cover'
        />
      </picture>

      <span className='absolute inset-0 -z-1 bg-[#080d1a]/65'></span>

      <section className='flex flex-col items-center md:items-start gap-12 lg:gap-20 mt-12 md:mt-32 mx-5 md:mx-12 '>
        <div className='relative flex flex-col gap-8 md:gap-12 z-10 max-w-148 text-center md:text-left'>
          <h1
            className='text-4xl md:text-5xl lg:text-6xl bg-linear-to-r from-white via-sky-200 to-cyan-400
           bg-clip-text text-transparent '
          >
            Explore the Latest Space News
          </h1>

          <p className='text-(--text-3) md:text-[1.15rem] font-medium '>
            Discover the latest stories in space exploration, from
            groundbreaking discoveries and scientific breakthroughs to upcoming
            missions and developments beyond Earth.
          </p>
        </div>
        <div className='flex gap-4 flex-col md:flex-row'>
          <ExploreSpaceNewsBtn />
          <DiscoverSpaceIn3dBtn />
        </div>
      </section>
    </>
  );
}
