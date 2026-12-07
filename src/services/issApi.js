export async function fetchIssData() {
  try {
    const res = await fetch('https://api.wheretheiss.at/v1/satellites/25544');
    if (!res.ok) {
      throw new Error('Failed to fetch ISS data');
    }

    const data = await res.json();

    return data;
  } catch (error) {
    console.error(error);
  }
}

export async function fetchPreviousAltitude() {
  const now = Math.floor(Date.now() / 1000);

  const timestamps = Array.from({ length: 10 }, (_, index) => {
    return now - index * 60;
  });

  try {
    const res = await fetch(
      `https://api.wheretheiss.at/v1/satellites/25544/positions?timestamps=${timestamps.join(',')}`,
    );

    if (!res.ok) {
      throw new Error('Failed to fetch historical data');
    }

    const data = await res.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error(error);
  }
}
