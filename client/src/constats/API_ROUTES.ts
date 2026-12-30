const baseUrl = "http://localhost:3000"

export const API_ROUTES = {
  CATEGORIES: {
    GET: `${baseUrl}/api/categories/get`
  },
  BOOKS: {
    GET: `${baseUrl}/api/books/get`,
    GETBYID: (id: string) => `${baseUrl}/api/books/get/${id}`,
    POST: `${baseUrl}/api/books/post`,
    POSTIMGURL: `${baseUrl}/apil/post/bookUrl`
  },
  CHAPTERS: {
    GET: (id: string) => `${baseUrl}/api/chapters/get/${id}`,
    POST: `${baseUrl}/api/chapters/post`
  }
}