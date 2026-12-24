import { ExternalLink } from 'lucide-react';

export default function DiscoverSpaceIn3dBtn() {
  return (
    <a
      href='https://eyes.nasa.gov/apps/solar-system/'
      target='_blank'
      rel='noopener noreferrer'
      className=' flex items-center gap-2 max-w-fit bg-(--discover-btn-bg) hover:bg-(--discover-btn-hover)
      text-(--discover-btn-text) font-semibold px-3 py-3 rounded-md border border-(--btn-border)'
    >
      <p>Discover Space in 3D</p>
      <ExternalLink size={20} />
    </a>
  );
}
