import db from '../database/database.js';

class BookModel {
    constructor ({
        id, 
        user_id, 
        title, 
        pages, 
        quantity = 1, 
        is_available = true, 
        created_at, 
        updated_at 
    } ={}) {
        this.id = id;
        this.user_id = user_id;
        this.title = title;
        this.pages = pages;
        this.quantity = quantity;
        this.is_available = is_available;
        this.created_at = created_at;
        this.updated_at = updated_at;
    }

    async create(){
        const result = await db('books')
            .insert({
                user_id: this.user_id,
                title: this.title,
                pages: this.pages,
                quantity: this.quantity,
                is_available: this.is_available   
            });

        this.id = result[0];
        return this;
    }

    static async findById(id){
        const bookData = await db('books')
            .select('*')
            .where({ id }).first();

            if (!bookData) return null;
            return bookData;
    }

    async update(){
        const currentBook = await BookModel.findById(this.id);

        if (!currentBook) {
            const err = new Error('Book not found.')
            err.statusCode = 404;
            throw err;
        }
        const updatedBook = {}


        if (this.title !== undefined) updatedBook.title = this.title;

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
        return await BookModel.findById(this.id);
    }

    delete(){}

    static list(){
        return db('books')
            .select('id', 'title', 'pages');
    }
}

export default BookModel;