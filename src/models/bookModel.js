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

    static list(){
        return db('books')
            .select('*');
    }

    static async findById(id){
        const bookData = await db('books')
            .select('*')
            .where({ id }).first();
            
        if (!bookData) return null;

        return new BookModel(bookData);
    }

    async create(){
        const [id] = await db('books')
            .insert({
                user_id: this.user_id,
                title: this.title,
                pages: this.pages,
                quantity: this.quantity,
                is_available: this.is_available   
            });

        this.id = id;
    }

    async update(data){   
        await db('books')
            .where({ id: this.id })
            .update(data);            
        return await BookModel.findById(this.id);
    }

    //delete(){}

}

export default BookModel;