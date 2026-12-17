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

    const formattedData = data.map((entry) => ({
      time: new Date(entry.timestamp * 1000).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      altitude: Math.round(entry.altitude),
    }));

    console.log(formattedData);
    return formattedData;
  } catch (error) {
    console.error(error);
  }
}

export async function getNextLaunch() {
  try {
    const response = await fetch(
      'https://fdo.rocketlaunch.live/json/launches/next/5',
    );

    if (!response.ok) {
      throw new Error('Failed to fetch upcoming launches');
    }

    const data = await response.json();
    console.log(data.result);
    return data.result;
  } catch (error) {
    console.error(error);
  }
}
getNextLaunch();
