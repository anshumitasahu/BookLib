console.log("Hello via Bun!");

import express, { type Express, type Request, type Response } from 'express';
import cors from 'cors'
import CategoriesRouter from "./routes/categories.routes"
import BooksRouter from "./routes/books.routes"
import ChaptersRouter from "./routes/chapters.routes"

const port = 3000;

const app: Express = express();

app.use(express.json());
app.use(cors());

app.use("/api/categories", CategoriesRouter)
app.use("/api/books", BooksRouter)
app.use("/api/chapters", ChaptersRouter)


app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

// let books: {
//   name: string,
//   author: string,
// }[] = [];

// get route
// app.get('/books', async (req: Request, res: Response): Promise<Response> => {
//   const data = [
//     {
//       name: "harry potter",
//       author: 'harry'
//     },
//     {
//       name: "bible",
//       author: "jesus"
//     },
//     {
//       name: "gita",
//       author: "tata and publisher"
//     }
//   ]

//   return res.status(200).json({
//     success: true,
//     message: "books fetched success",
//     data: books.length == 0 ? data : books
//   })
// })

// app.post("/book", verifyInput(CreateBook) , (req, res) => {
//   const {name, author} = req.body as CreateBookProps;

//   books.push({
//     name, author
//   })

//   return res.status(200).json({
//     success: true,
//     message: "books added successfully"
//   })
// })

app.listen(port, () => {
  console.log(`app listening on port ${port}`);
});