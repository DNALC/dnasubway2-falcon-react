export async function getEOLData(taxon) {
    const eolApiUrl = `https://eol.org/api/search/1.0.json?q=${encodeURIComponent(taxon)}&page=1&per_page=10`;
    try {
      const response = await fetch(eolApiUrl);
      const data = await response.json();

      if (data && data.results && data.results.length > 0) {
        const result = data.results.map((item) => ({
          link: item.link,
          title: item.title.replace(/<\/?[^>]+(>|$)/g, ""),
        }));
        displayEOLLinks(taxon, result);
      }
    } catch (error) {
      console.error('Error fetching EOL data:', error);
    }
  } 