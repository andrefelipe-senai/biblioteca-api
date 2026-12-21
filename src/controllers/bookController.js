import BookModel from '../models/bookModel.js'

class BookController {
    static async create(req, res, next) {
        try {
            const { title, pages, quantity, is_available } = req.body;
            const user_id = req.body.user_id || 1;
            const book = new BookModel({
                user_id, 
                title, 
                pages, 
                quantity: quantity !== undefined ? quantity : 1, 
                is_available: is_available !== undefined ? is_available : true
            });

            await book.create();

            return res.status(201).json({
                "status": "Created",
                "code": 201,
                "message": "The book has been created successfully.",
                "book": book
            });
        } catch (err) {
            next(err);
        }
    }

    static async update(req, res, next) {
        try {
            const { id } = req.params;
            const { title, author, pages } = req.body;
            const book = new BookModel({ id, title, author, pages });
            const updatedBook = await book.update();

            return res.status(200).json({
                "status": "Ok",
                "code": 200,
                "message": "The book has been successfully updated.",
                "book": updatedBook
            });
        } catch (err) {
            next(err);
        }   
    }

    static async findById(req, res, next) {
        try {
            const { id } = req.params;
            const bookId = Number(id);

            if (!Number.isInteger(bookId) || bookId <= 0) {
                const err = new Error('The id must be an integer greater than 0.');
                err.statusCode = 400;
                throw err;
            }

            const book = await BookModel.findById(bookId);

            if (!book) {
                const err = new Error('Book not found.');
                err.statusCode = 404;
                throw err;
            }

        return res.status(200).json(book);

        } catch (err) {
            next(err)
        }
    }
    
    static async list(req, res, next) {
        try {
            const books = await BookModel.list();

            return res.status(200).json({
                "status": "OK",
                "code": 200,
                "message": "Books list:",
                "Books": books
            });
        } catch (err) {
            next(err);
        }  
    }

}

export default BookController;