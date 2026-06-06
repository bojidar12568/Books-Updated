const searchBtn = document.getElementById('search-btn');
const searchField = document.getElementById('input-field');
const deleteBtn = document.getElementById('delete-btn');
const resetStorageBtn = document.getElementById('reset-storage-btn');
const addBtn = document.getElementById('add-btn');

class Books {
    constructor(title, author, imageUrl, description, readStatus) {
        this.title = title;
        this.author = author;
        this.imageUrl = imageUrl;
        this.description = description;
        this.readStatus = readStatus;
    }
}

class BookList {
    constructor() {
        this.books = [
            new Books('Re:Zero','Tappei Nagatsuki', 'C:\\Users\\User\\Downloads\\ReZero.jpg', 'A dark fantasy light novel series', false),
            new Books('Berserk','Kentaro Miura', 'C:\\Users\\User\\Downloads\\Berserk.jpg', 'A dark fantasy manga series', false),
            new Books('The Witcher','Andrzej Sapkowski', 'C:\\Users\\User\\Downloads\\TheWitcher.jpg', 'A fantasy novel series', false),
        ];
        console.log(this.books);
    }
    
}


const bookList = new BookList();


class Storage {
    static saveBooks(books) {
        try {
            localStorage.setItem('bookList', JSON.stringify(books));
        } catch (e) {
            console.error('Failed to save books', e);
        }
    }

    static loadBooks() {
        try {
            const data = localStorage.getItem('bookList');
            if (!data) return null;
            return JSON.parse(data);
        } catch (e) {
            console.error('Failed to load books', e);
            return null;
        }
    }
}


const _saved = Storage.loadBooks();
if (_saved && Array.isArray(_saved)) {
    bookList.books = _saved.map(b => new Books(b.title, b.author, b.imageUrl, b.description, b.readStatus));
}

class UI  {
     displayBooks(books) {
       const ul = document.querySelector('ul');

            books.forEach((book) => {
            const li = document.createElement('li');
            li.innerHTML = `
                <h2>${book.title}</h2>
            <img src="${book.imageUrl}" alt="${book.title}">
                
                <p><strong>Description:</strong> ${book.description}</p>
                <p><strong>Author:</strong> ${book.author}</p>
                <label>
                    <input type="checkbox" ${book.readStatus ? 'checked' : ''}>
                    Readed 
                </label>
            `;
            ul.appendChild(li);
                const checkbox = li.querySelector('input[type="checkbox"]');
                checkbox.addEventListener('change', () => {
                    ReadStatus.toggleReadStatus(book);
                });
                 console.log(checkbox);
            });
            
            
    }
    
    
    loadBooks() {
        this.displayBooks(bookList.books);
    }
}

class Search {
    static searchBooks(books, query) {
        return books.filter(book => 
            book.title.toLowerCase().includes(query.toLowerCase()) ||
            book.author.toLowerCase().includes(query.toLowerCase())
         );
        
    }
}

searchBtn.addEventListener('click', () => {
    const query = searchField.value.trim().toLowerCase();
    if (query === '') {
        alert('Please enter a search query.');
        return;
    }
    

    const results = Search.searchBooks(bookList.books, query);
    const ul = document.querySelector('ul');
    ul.innerHTML = '';
        results.forEach((book) => {
            const li = document.createElement('li');
            li.innerHTML = `
                <h2>${book.title}</h2>
            <img src="${book.imageUrl}" alt="${book.title}">
                <p><strong>Description:</strong> ${book.description}</p>
                <p><strong>Author:</strong> ${book.author}</p>
                <label>
                    <input type="checkbox" ${book.readStatus ? 'checked' : ''}>
                    Read
                </label>
            `;
            ul.appendChild(li);
                const checkbox = li.querySelector('input[type="checkbox"]');
                checkbox.addEventListener('change', () => {
                    ReadStatus.toggleReadStatus(book);
                });
                console.log(checkbox);
            });

});

class ReadStatus {
    static toggleReadStatus(book) {
        book.readStatus = !book.readStatus;
    }
}

class Delete {
    static deleteBook(books, bookToDelete) {
        const index = books.indexOf(bookToDelete);
        if (index > -1) {
            books.splice(index, 1);
        }
    }
}

deleteBtn.addEventListener('click', () => {
    const query = searchField.value;
    const results = Search.searchBooks(bookList.books, query); 
    if (results.length > 0) {
        Delete.deleteBook(bookList.books, results[0]);
        // persist changes
        Storage.saveBooks(bookList.books);
        const ul = document.querySelector('ul');
        ul.innerHTML = '';
        const ui = new UI();
        ui.displayBooks(bookList.books);
    }
});

class ReadStatusSave {
    static saveReadStatus(book) {
        Storage.saveBooks(bookList.books);
    }  
    static loadReadStatus(book) {
        return null;
    }

}

ReadStatus.toggleReadStatus = function(book) {
    book.readStatus = !book.readStatus;
    Storage.saveBooks(bookList.books);
}

class AppSave {
    static saveBooks(books) {
        localStorage.setItem('books', JSON.stringify(books));
    }
    static loadBooks() {
        const booksData = localStorage.getItem('books');
        if (booksData) {
            const booksArray = JSON.parse(booksData);
            return booksArray.map(book => new Books(book.title, book.author, book.imageUrl, book.description, book.readStatus));
        }
        return [];
    }
}

resetStorageBtn.addEventListener('click', () => {
    localStorage.removeItem('bookList');
    location.reload();
});

class AddBook {
    constructor(title, author, imageUrl, description, readStatus) {
        this.title = title;
        this.author = author;
        this.imageUrl = imageUrl;
        this.description = description;
        this.readStatus = readStatus;
    }
    createBook() {
        return new Books(this.title, this.author, this.imageUrl, this.description, this.readStatus);
    }
}



addBtn.addEventListener('click', () => {
    const title = prompt('Enter book title:');
    const author = prompt('Enter book author:');
    const imageUrl = prompt('Enter book image URL:');
    const description = prompt('Enter book description:');
    const readStatus = confirm('Have you read this book? Click "OK" for Yes, "Cancel" for No.');

    if (!title || !author || !description) {
        return;
    }

    const newBook = new AddBook(title, author, imageUrl, description, readStatus);
    bookList.books.push(newBook.createBook());
    Storage.saveBooks(bookList.books);
    const ul = document.querySelector('ul');
    ul.innerHTML = '';
    const ui = new UI();
    ui.displayBooks(bookList.books);

    alert('Book added successfully!');
});

    const ui = new UI();
    ui.loadBooks();