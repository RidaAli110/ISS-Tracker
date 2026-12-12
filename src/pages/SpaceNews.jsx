import NavBar from '../components/Navbar';
import spaceBg from '../assets/nasa-Q1p7bh3SHj8-unsplash.jpg';

function SpaceNews() {
  return (
    <div
      className='min-h-screen bg-cover bg-center bg-no-repeat bg-fixed'
      style={{
        backgroundImage: `
          linear-gradient(
            to bottom,
            rgba(8, 13, 26, 0.75),
            rgba(8, 13, 26, 0.85)
          ),
          url(${spaceBg})
        `,
      }}
    >
      <NavBar />

      <main className='min-h-screen'>
        
      </main>
    </div>
  );
}

export default SpaceNews;
