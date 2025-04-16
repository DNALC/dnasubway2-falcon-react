export function fetchGoogleImages(searchQuery) {
    // Fetch the data from your API (adjust the URL as needed)
    fetch(`https://www.googleapis.com/customsearch/v1?q=${encodeURIComponent(searchQuery)}&key=AIzaSyAPBaSI8KMJog1cue5RJlk6__VuuA3n2EU&cx=018435877264904384749:ir52msyfye4&searchType=image&num=10&safe=high`)
      .then((response) => response.json())
      .then((data) => {
        if (data.items) {
          setSearchData(data);
        }
      })
      .catch((error) => {
        console.error("Error fetching search results:", error);
      });
  }