import type { Book, GoogleBooksResponse, GoogleBookItem } from "../types/book";

const GOOGLE_BOOKS_API = "https://www.googleapis.com/books/v1/volumes";

const transformGoogleBook = (item: GoogleBookItem): Book => {
  return {
    id: item.id,
    title: item.volumeInfo.title || "Untitled",
    author: item.volumeInfo.authors?.join(", ") || "Unknown Author",
    genre: item.volumeInfo.categories?.join(", ") || "Uncategorized",
    averageRating: item.volumeInfo.averageRating || 0,
    thumbnail: item.volumeInfo.imageLinks?.thumbnail || item.volumeInfo.imageLinks?.smallThumbnail,
    description: item.volumeInfo.description,
    publishedDate: item.volumeInfo.publishedDate,
    pageCount: item.volumeInfo.pageCount,
    language: item.volumeInfo.language,
    publisher: item.volumeInfo.publisher,
    categories: item.volumeInfo.categories,
  };
};

export const fetchBooks = async (): Promise<Book[]> => {
  try {
    const urls: string[] = [];

    const popularSubjects = ["fiction", "mystery", "fantasy", "thriller", "romance"];

    popularSubjects.forEach((subject) => {
      urls.push(
        `${GOOGLE_BOOKS_API}?q=subject:${subject}&orderBy=relevance&maxResults=20&langRestrict=en`
      );
    });

    const responses = await Promise.all(urls.map((url) => fetch(url)));

    responses.forEach((res) => {
      if (!res.ok) {
        throw new Error(`Failed request: ${res.statusText}`);
      }
    });

    const results = await Promise.all(
      responses.map((res) => res.json() as Promise<GoogleBooksResponse>)
    );

    const allRawBooks = results.flatMap((result) => result.items || []);

    const transformedBooks = allRawBooks.map(transformGoogleBook);

    return transformedBooks;
  } catch (error) {
    console.error("Error fetching books:", error);
    throw error;
  }
};
