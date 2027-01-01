// APOD stands for Astronomy Picture Of The Day

export async function fetchAPOD() {
  try {
    const res = await fetch(
      `https://science.nasa.gov/wp-json/wp/v2/apod-basic?page=1&per_page=1`,
    );

    if (!res.ok) {
      throw new Error('Failed to fetch APOD data');
    }

    const data = await res.json();
    return data[0];
  } catch (error) {
    console.error(error);
  }
}
