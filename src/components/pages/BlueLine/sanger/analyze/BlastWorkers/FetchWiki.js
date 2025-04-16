export function fetchWikipediaIntro(term) {
    const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(term)}&prop=extracts&format=json&exintro=&explaintext=&redirects=true&origin=*`;
    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        const pages = data.query.pages;
        const pageId = Object.keys(pages)[0];
        if (pageId === '-1') {
          console.log('No article found for this term.');
        } else {
          const introText = pages[pageId].extract;
          const articleUrl = `https://en.wikipedia.org/wiki/${encodeURIComponent(term)}`;
          const limitedIntroText = limitIntroText(introText);

          // Set the modal content with fetched data
          setModalContent((prevContent) => ({
            ...prevContent,
            wiki: { introText: limitedIntroText, articleUrl },
          }));
        }
      })
      .catch((error) => {
        console.error('Error fetching Wikipedia content:', error);
      });
  }
