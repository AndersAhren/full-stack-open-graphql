# library-backend skeleton

Chapter 2 GraphQL backend skeleton for the library exercises.

## Run

```bash
npm install
npm run dev
```

Open Apollo Explorer at:

```txt
http://localhost:4000
```

## Test query

```graphql
query {
  bookCount
  authorCount
  allAuthors {
    name
    born
    bookCount
  }
  allBooks {
    title
    author
    published
    genres
  }
}
```
