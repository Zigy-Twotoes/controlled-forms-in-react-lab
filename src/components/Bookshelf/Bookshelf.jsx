import React from 'react'
import '../../index.css'



const Bookshelf = ({newBook, setNewBook, books, setBooks, defaultFormState}) => {
    const handleInputChange = (event) => {
        setNewBook({...newBook, [event.target.id] : event.target.value})
    };
    const handleSubmit = (event) => {
        event.preventDefault();
        console.log(event)
        setBooks([...books, {
            title: newBook.title,
            author: newBook.author,
        }]);
        console.log(books)
        setNewBook(defaultFormState);
    };
  return (
    <div className='bookshelfDiv'>
        <div className='formDiv'>
            <form className='form' onSubmit={handleSubmit}>
                <div>
                <label htmlFor='title'>Title:</label>
                </div>
                <input
                    type='text'
                    id='title'
                    name='title'
                    value={newBook.title}
                    onChange={handleInputChange}
                />
                <div>
                <label htmlFor='author'>Author:</label>
                </div>
                <input
                    type='text'
                    id='author'
                    name='author'
                    value={newBook.author}
                    onChange={handleInputChange}
                />
                <button type='submit'>Add Book</button>
            </form>
        </div>
        <div className='bookCardsDiv'>
            
                {books.map((book, index) => (
                    <div key={index} className='bookCard'>
                        <p><strong>{book.title}</strong></p>
                        <p>by {book.author}</p>
                    </div>
                ))};
            
        </div>
    </div>

  )
}

export default Bookshelf