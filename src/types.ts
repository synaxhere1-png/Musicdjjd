export interface Track {
  id: string;
  title: string;
  artists: string;
  album: string;
  year?: string;
  duration: string;
  thumbnail: string;
  download_url: string;
}

export interface Playlist {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  tracks: Track[];
  isCustom?: boolean;
}

export interface DeveloperInfo {
  owner: string;
  telegram: string;
  brand: string;
}

export interface ApiResponse {
  success: boolean;
  query: string;
  developer_info: DeveloperInfo;
  total: number;
  results: Track[];
  disclaimer: string;
}
