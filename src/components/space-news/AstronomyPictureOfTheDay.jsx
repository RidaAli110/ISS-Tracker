import DOMPurify from 'dompurify';

export default function AstronomyPictureOfTheDay({ apod }) {
  const cleanCredit = DOMPurify.sanitize(apod?.credit || '', {
    ADD_ATTR: ['target', 'rel'],
  });

  const creditWithTarget = cleanCredit.replace(
    /<a /g,
    '<a target="_blank" rel="noopener noreferrer" ',
  );
  return (
    <>
      <h2 className='text-(--text) font-(family-name:--font-inter) mb-10 font-semibold text-2xl md:text-3xl text-center '>
        Astronomy Picture Of The Day
      </h2>
      <section className='flex flex-col lg:flex-row justify-center md:justify-start gap-7 lg:gap-20'>
        <div className='flex flex-col gap-4 items-start'>
          <img
            className='w-full h-full lg:h-100 object-cover rounded-lg'
            src={apod?.hdurl}
            alt={apod?.title || 'NASA Astronomy Picture of the Day'}
          />
          <p className='text-(--text-2)'>
            Credit & Copyright:{' '}
            <span
              target='_blank'
              rel='noopener noreferrer'
              className='text-(--text-3) hover:underline'
              dangerouslySetInnerHTML={{ __html: creditWithTarget }}
            />
          </p>
        </div>
        <div className='lg:w-1/2 flex flex-col gap-1'>
          <p className='text-(--text-3) lg:mb-5 text-[1.15rem] '>
            {apod?.title}{' '}
          </p>
          <p
            className='text-(--text)'
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(apod?.explanation || ''),
            }}
          ></p>

          <a
            href={apod?.url}
            target='_blank'
            rel='noopener noreferrer'
            className='bg-(--btn-bg) w-fit px-5 py-1.5 mt-4 rounded-xl text-(--btn-text)
             hover:bg-(--btn-hover) border border-(--btn-border)'
          >
            View more
          </a>
        </div>
      </section>
    </>
  );
}
