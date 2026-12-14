import NavBar from '../components/Navbar';
import spaceBg from '../assets/pexels-zelch-12498786.jpg';

function SpaceNews() {
  return (
    <div
      className='min-h-screen bg-cover bg-center bg-no-repeat bg-fixed'
      style={{
        backgroundImage: `
         linear-gradient(
  to bottom,
  rgba(8, 13, 26, 0.55),
  rgba(8, 13, 26, 0.70)
),
          url(${spaceBg})
        `,
      }}
    >
      <NavBar />

      <main className='min-h-screen'>
        <h1
          className='text-center text-3xl md:text-4xl
        bg-linear-to-r from-white via-sky-200 to-cyan-400 bg-clip-text text-transparent'
        >
          Explore the Latest Space News
        </h1>
        <p className=''>
          Stay up to date with the latest discoveries, missions and developments
          in space exploration. Explore articles, reports and updates from
          across the space industry, all in one place.
        </p>
      </main>
    </div>
  );
}

export default SpaceNews;
