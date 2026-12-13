import db from '../database/database.js';

class BookModel {
    constructor ({
        id,
        title,
        author,
        pages
    } ={}) {
        this.id = id,
        this.title = title,
        this.author = author,
        this.pages = pages
    }

    async create(){

        if (!this.title || !this.author) {
            const err = new Error('Title and author are required.');
            err.statusCode =  400;
            throw err;
        }

        if (!Number.isInteger(this.pages) || this.pages <= 0) {
            const err = new Error('"Pages" must be a positive integer.');
            err.statusCode = 400;
            throw err;
        }

        const result = await db('books')
            .insert({
                title: this.title,
                author: this.author,
                pages: this.pages    
            });

            this.id = result[0];
            return this;
    }

    update(){}
    delete(){}

    static list(){
        return db("books")
            .select('id', 'title', 'author', 'pages')
    }
}

export default BookModel