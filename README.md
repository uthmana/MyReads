# MyReads

MyReads is a bookshelf app that lets you select and categorize books you have read, are currently reading, or want to read. It is built with React as the 7th project of a Udacity Nanodegree program.

**[Live demo](https://my-reads-coral.vercel.app)**

[![MyReads home page with books on the Currently Reading, Want to Read and Read shelves](docs/screenshot.jpg)](https://my-reads-coral.vercel.app)

## Features

* See your books on three shelves: Currently Reading, Want to Read and Read.
* Move a book to another shelf, or take it off your shelves, from the menu on its cover.
* Search for new books and add them to a shelf.

## About the project

The project started from a static web page, and the task was to make it interactive by refactoring the static code into React components. Udacity provides the API server and client library that store your shelves.

## Requirements

* [Node.js](https://nodejs.org/en/) 22 (22.22.2 or later) or 24 (24.15 or later)
* npm, which comes with Node.js

## Launch the project

```sh
git clone https://github.com/uthmana/MyReads.git
cd MyReads
npm install
npm start
```

Then open <http://localhost:5173/MyReads/>.

Other commands:

* `npm test` runs the tests.
* `npm run build` builds the app into the `build` folder.
* `npm run preview` serves that build locally.

## Backend Server

Here are the following requests used to get the books or update them:

* [`getAll`](#getall)
* [`update`](#update)
* [`search`](#search)

### `getAll`

Method Signature:

```js
getAll()
```

* Returns a Promise which resolves to a JSON object containing a collection of book objects.
* This collection represents the books currently in the bookshelves in your app.

### `update`

Method Signature:

```js
update(book, shelf)
```

* book: `<Object>` containing at minimum an `id` attribute
* shelf: `<String>` contains one of ["wantToRead", "currentlyReading", "read"]  
* Returns a Promise which resolves to a JSON object containing the response data of the POST request

### `search`

Method Signature:

```js
search(query)
```

* query: `<String>`
* Returns a Promise which resolves to a JSON object containing a collection of a maximum of 20 book objects.
* These books do not know which shelf they are on. They are raw results only. You'll need to make sure that books have the correct state while on the search page.

## Important
The backend API uses a fixed set of cached search results and is limited to a particular set of search terms, which can be found in [SEARCH_TERMS.md](SEARCH_TERMS.md). That list of terms are the _only_ terms that will work with the backend, so don't be surprised if your searches for Basket Weaving or Bubble Wrap don't come back with any results.

## Contributing

Feel free to clone it and use it as the starter of your own project.

## Deployment

* **Vercel** hosts the [live demo](https://my-reads-coral.vercel.app) and builds the app from this repository using the settings in [vercel.json](vercel.json).
* **GitHub Pages** is published with `npm run deploy`, which serves the app from `/MyReads/`.
