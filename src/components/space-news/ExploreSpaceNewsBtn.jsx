import { ArrowDown } from 'lucide-react';

export default function ExploreSpaceNewsBtn() {
  return (
    <button
      className=' flex items-center gap-2 max-w-fit bg-(--explore-btn-bg) px-3 py-3 rounded-md
    hover:bg-(--explore-btn-hover) text-(--explore-btn-text) font-semibold border border-(--btn-border)'
    >
      <p>Explore Space News</p>
      <ArrowDown color='#d7e2ff' size={20} />
    </button>
  );
}
