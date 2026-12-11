import NavBar from '../components/Navbar';
import spaceBg from '../assets/nasa-Q1p7bh3SHj8-unsplash.jpg';

function SpaceNews() {
  return (
    <>
      <NavBar    />
      <main
        className='min-h-screen bg-fixed bg-center bg-cover bg-no-repeat '
        style={{
          backgroundImage: `
  radial-gradient(
    ellipse at 50% -20%,
    rgba(8, 13, 26, 0.35) 0%,
    rgba(8, 13, 26, 0.65) 55%,
    #080d1a 100%
  ),
  url(${spaceBg})
`,
        }}
      ></main>
    </>
  );
}

export default SpaceNews;
