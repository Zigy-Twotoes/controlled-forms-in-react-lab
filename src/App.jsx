import { useState } from 'react'
import './App.css'
import Bookshelf from './components/Bookshelf/Bookshelf'

const defaultFormState = {
    title: '',
    author: '',
  }

function App() {
  const [books, setBooks] = useState([
    { title: 'Fourth Wing', author: 'Rebecca Yarros' },
    { title: 'The Lion, the Witch and the Wardrobe', author: 'C.S. Lewis' },
  ]);
  const [newBook, setNewBook] = useState(defaultFormState);

  return (
    <>
      <h1>My Bookshelf</h1>;
      <Bookshelf 
        newBook={newBook}
        setNewBook={setNewBook}
        books={books}
        setBooks={setBooks}
        defaultFormState={defaultFormState}
      />
    </>
  )
}

export default App
