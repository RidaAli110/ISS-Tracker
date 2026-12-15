import issImage from '../../../assets/icons/satelite_5821348.png';

export default function LocateIssButton({ locateIss }) {
  return (
    <button
      onClick={locateIss}
      className='flex gap-2 items-center m-2 z-10 text-(--btn-text) font-(family-name:--font-oxanium) 
       font-semibold bg-(--bg-card) border border-(--border-color)  hover:bg-(--locate-iss-hover) 
       py-1 px-2 rounded-md '
    >
      <img className='w-4 h-4 brightness-0 invert' src={issImage} alt='' />
      Locate ISS
    </button>
  );
}
