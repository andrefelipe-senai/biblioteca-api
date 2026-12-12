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
        try {
            const result = await db('books')
                .insert({
                    title: this.title,
                    author: this.author,
                    pages: this.pages    
                });

                this.id = result[0];
                return this;

        } catch (err) {
            //next(err))
        }
    }

    update(){}

    delete(){}

    static list(){
        return db("books")
            .select('id', 'title', 'author', 'pages')
    }
}

export default BookModel