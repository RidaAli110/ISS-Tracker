import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export default function AltitudeGraph({ altitudeData }) {
  return (
    <section
      className='w-full h-75 mt-8 min-[600px]:mt-10'
      aria-labelledby='Altitude-graph-heading'
    >
      <h3
        id='Altitude-graph-heading'
        className='mb-4 flex items-center justify-center gap-3 text-xl sm:text-2xl font-bold text-(--text)'
      >
        <span className=' animate-pulse h-2 w-2 rounded-full bg-(--accent-blue)'></span>
        ISS Altitude
      </h3>

      <ResponsiveContainer width='100%' height='100%'>
        <LineChart
          data={altitudeData.slice(-10)}
          margin={{ top: 5, right: 10, bottom: 5, left: 0 }}
        >
          <CartesianGrid strokeDasharray='3 3' stroke='var(--border-color)' />

          <XAxis
            dataKey='time'
            stroke='var(--text-2)'
            interval='preserveStartEnd'
            padding={{ left: 12, right: 12 }}
          />

          <YAxis
            domain={['dataMin - 2', 'dataMax + 2']}
            stroke='var(--text-3)'
            unit=' km'
          />

          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--bg-2)',
              border: '1px solid var(--border-color)',
              borderRadius: '0.4rem',
              color: 'var(--icon-active)',
              padding: '0.7rem 0.8rem',
            }}
          />

          <Line
            type='monotone'
            dataKey='altitude'
            stroke='white'
            strokeWidth={3}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </section>
  );
}
