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

    create(){
        return db('books').insert({
            title: this.title,
            author: this.author,
            pages: this.pages
        
        }).then((result) => {
            this.id = result[0];
            return this;
        })
    }

    update(){}

    delete(){}

    static list(){
        return db("books")
            .select()
    }
}

export default BookModel