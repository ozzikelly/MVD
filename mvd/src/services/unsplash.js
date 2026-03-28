const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

export const fetchLuminaImages = async (query, count = 10) => {
  try {
    const response = await fetch(
      `https://api.unsplash.com/photos/random?query=${query}&count=${count}&client_id=${ACCESS_KEY}`
    );
    if (!response.ok) throw new Error("Unsplash API Rate Limit Reached");
    const data = await response.json();
    
    // Map the data to the format our App uses
    return data.map(img => ({
      id: img.id,
      url: img.urls.regular, // High quality for Hero/Products
      thumb: img.urls.small, // Fast loading for thumbnails
      alt: img.alt_description
    }));
  } catch (error) {
    console.error("Image Fetch Error:", error);
    return [];
  }
};