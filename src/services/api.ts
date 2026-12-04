import { Track, ApiResponse } from '../types';

const FALLBACK_CATALOG: Track[] = [
  {
    id: "f_1",
    title: "Akhiyaan Gulaab",
    artists: "Mitraz",
    album: "Akhiyaan Gulaab",
    year: "2024",
    duration: "2:55",
    thumbnail: "https://c.saavncdn.com/215/Shershaah-Hindi-2021-20210815161610-500x500.jpg",
    download_url: "https://aac.saavncdn.com/215/096b7720cf1910d50711902c34098ea4_320.mp4"
  },
  {
    id: "f_2",
    title: "Tauba Tauba",
    artists: "Karan Aujla, Badshah",
    album: "Bad Newz",
    year: "2024",
    duration: "3:30",
    thumbnail: "https://c.saavncdn.com/430/Aashiqui-2-Hindi-2013-500x500.jpg",
    download_url: "https://aac.saavncdn.com/430/5c5ea5cc00e3bff45616013226f376fe_320.mp4"
  },
  {
    id: "f_3",
    title: "Sajni",
    artists: "Arijit Singh, Ram Sampath",
    album: "Laapataa Ladies",
    year: "2024",
    duration: "2:50",
    thumbnail: "https://c.saavncdn.com/840/Best-Of-Arijit-Singh-Collection-Of-Romantic-Songs-Hindi-2025-20251203161112-500x500.jpg",
    download_url: "https://aac.saavncdn.com/840/c9e70fb62d66fa6e14f6b7cdbc56cc05_320.mp4"
  },
  {
    id: "f_4",
    title: "Heeriye",
    artists: "Jasleen Royal, Arijit Singh",
    album: "Heeriye",
    year: "2023",
    duration: "3:14",
    thumbnail: "https://c.saavncdn.com/179/World-Music-Day-Best-Of-Bollywood-Hits-Hindi-2026-20260622111029-500x500.jpg",
    download_url: "https://aac.saavncdn.com/179/ee99b14844e2699aad400fa1e946c0ed_320.mp4"
  },
  {
    id: "f_5",
    title: "Alfaaz",
    artists: "Hamza Malik, Zain Zohaib",
    album: "Alfaaz",
    year: "2025",
    duration: "3:40",
    thumbnail: "https://c.saavncdn.com/891/Cocktail-Hindi-2025-20260120201154-500x500.jpg",
    download_url: "https://aac.saavncdn.com/891/e256b2df33aa705ea336506ab77c4466_320.mp4"
  },
  {
    id: "f_6",
    title: "Aarzu",
    artists: "Asim Azhar, Noor Khan",
    album: "Aarzu",
    year: "2025",
    duration: "3:55",
    thumbnail: "https://c.saavncdn.com/598/Saiyaara-Hindi-2025-20250703061754-500x500.jpg",
    download_url: "https://aac.saavncdn.com/598/55a75f7dd5eb4ff90d8c46ba727912ae_320.mp4"
  },
  {
    id: "f_7",
    title: "Jogan",
    artists: "Bhoomi, Manikk",
    album: "UR Debut",
    year: "2025",
    duration: "3:20",
    thumbnail: "https://c.saavncdn.com/223/Jab-We-Met-Hindi-2007-20231016162009-500x500.jpg",
    download_url: "https://aac.saavncdn.com/223/7eddc0f9b56f110ae39a145752fabb34_320.mp4"
  }
];

export async function searchTracks(query: string): Promise<ApiResponse> {
  const cleanQuery = query.trim();
  const searchterm = cleanQuery || "Tum Hi Ho";

  try {
    const res = await fetch(`/api/search?q=${encodeURIComponent(searchterm)}`);
    if (res.ok) {
      const data: ApiResponse = await res.json();
      if (data && data.success && Array.isArray(data.results) && data.results.length > 0) {
        return {
          ...data,
          developer_info: {
            owner: "synaxbaby",
            telegram: "https://t.me/SynaxBotz",
            brand: "synaxbotz"
          }
        };
      }
    }
  } catch (err) {
    console.warn("API proxy fetch failed:", err);
  }

  // Fallback to direct worker or catalog
  try {
    const url = `https://song-downloader.synaxbots.workers.dev/?key=synax&search=${encodeURIComponent(searchterm)}`;
    const response = await fetch(url);
    if (response.ok) {
      const data: ApiResponse = await response.json();
      if (data && data.success && Array.isArray(data.results) && data.results.length > 0) {
        return data;
      }
    }
  } catch (err) {
    console.warn("Direct API fetch failed, using fallback catalog:", err);
  }

  const results = FALLBACK_CATALOG.filter(t => 
    t.title.toLowerCase().includes(searchterm.toLowerCase()) || 
    t.artists.toLowerCase().includes(searchterm.toLowerCase()) ||
    t.album.toLowerCase().includes(searchterm.toLowerCase())
  );

  return {
    success: true,
    query: searchterm,
    developer_info: {
      owner: "synaxbaby",
      telegram: "https://t.me/SynaxBotz",
      brand: "synaxbotz"
    },
    results: results.length > 0 ? results : FALLBACK_CATALOG,
    total: results.length > 0 ? results.length : FALLBACK_CATALOG.length,
    disclaimer: "Powered by synaxbotz API Engine"
  };
}
