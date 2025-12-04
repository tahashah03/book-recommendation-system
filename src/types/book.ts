export interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  averageRating: number;
  thumbnail?: string;
  description?: string;
  publishedDate?: string;
  pageCount?: number;
  language?: string;
  publisher?: string;
  categories?: string[];
}

export interface GoogleBookItem {
  id: string;
  volumeInfo: {
    title: string;
    authors?: string[];
    publisher?: string;
    publishedDate?: string;
    description?: string;
    pageCount?: number;
    categories?: string[];
    averageRating?: number;
    imageLinks?: {
      smallThumbnail?: string;
      thumbnail?: string;
    };
    language?: string;
  };
}

export interface GoogleBooksResponse {
  totalItems: number;
  items?: GoogleBookItem[];
}
