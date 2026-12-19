import db from '../database/database.js';

class BookModel {
    constructor ({ id, title, author, pages } ={}) {
        this.id = id;
        this.title = title;
        this.author = author; // needs an update to new table
        this.pages = pages;
    };

    async create(){

        if (!this.title || !this.author) {
            const err = new Error('Title and author are required.');
            err.statusCode =  400;
            throw err;
        };

        if (this.pages !== undefined && (!Number.isInteger(this.pages) || this.pages <= 0)) {
            const err = new Error('"Pages" must be a positive integer.');
            err.statusCode = 400;
            throw err;
        };


        const result = await db('books')
            .insert({
                title: this.title,
                author: this.author,
                pages: this.pages    
            });

            this.id = result[0];
            return this;
    }

    findById(){
        return db('books')
            .select('id', 'title', 'author', 'pages')
            .where({ id: this.id }).first();
    }

    async update(){
        const currentBook = await this.findById();

        const updatedBook = {}

        if (!currentBook) {
            const err = new Error('Book not found.')
            err.statusCode = 404;
            throw err;
        }

        if (this.title !== undefined) {
            updatedBook.title = this.title;
        }

        if (this.author !== undefined) {
            updatedBook.author = this.author;
        }

        if (this.pages !== undefined) {
            if (!Number.isInteger(this.pages) || this.pages <= 0) {
                const err = new Error('"Pages" must be a positive integer.');
                err.statusCode = 400;
                throw err;
            }
    
            updatedBook.pages = this.pages;
        }

        if (Object.keys(updatedBook).length === 0) {
            const err = new Error('At least one valid field is required for update.'); 
            err.statusCode = 400;  
            throw err;
        } 

        await db('books')
            .where({ id: this.id })
            .update(updatedBook);
        return await this.findById();
    }

    delete(){}

    static list(){
        return db('books')
            .select('id', 'title', 'author', 'pages');
    }
}

export default BookModel;