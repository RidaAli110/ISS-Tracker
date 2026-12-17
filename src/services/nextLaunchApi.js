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
