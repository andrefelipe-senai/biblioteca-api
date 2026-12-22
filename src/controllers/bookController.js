import BookModel from '../models/bookModel.js'

class BookController {
    static async create(req, res, next) {
        try {
            const { title, pages, quantity, is_available } = req.body || {};
            const user_id = req.body.user_id || 1; // will be updated after login

            if (typeof title !== 'string' || !title.trim()) {
                const err = new Error('The title must be a valid string.');
                err.statusCode = 400;
                throw err;
            }

            if (!Number.isInteger(pages) || pages <= 0) {
                const err = new Error('Pages must be an integer greater than 0');
                err.statusCode = 400;
                throw err;
            }
            
            if (quantity !== undefined && (!Number.isInteger(quantity) || quantity < 0)) {
                const err = new Error('Quantity must be an integer greater than or equal to 0');
                err.statusCode = 400;
                throw err;
            }   
            
            if (is_available !== undefined && typeof is_available !== 'boolean') {
                const err = new Error('is_available must be a boolean.');
                err.statusCode = 400;
                throw err;
            }

            const finalQuantity = quantity !== undefined ? quantity : 1;
            
            let finalIsAvailable;
            if (finalQuantity === 0) {
                finalIsAvailable = false;
            } else if (is_available !== undefined) {
                finalIsAvailable = is_available;
            } else {
                finalIsAvailable = true;
            }

            const book = new BookModel({
                user_id, 
                title: title.trim(), 
                pages, 
                quantity: finalQuantity, 
                is_available: finalIsAvailable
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
            const bookId = Number(id);

            if (!Number.isInteger(bookId) || bookId <= 0) {
                const err = new Error('The id must be an integer greater than 0.');
                err.statusCode = 400;
                throw err;
            }

            const existingBook = await BookModel.findById(bookId);
            if (!existingBook) {
                const err = new Error('Book not found.');
                err.statusCode = 404;
                throw err;
            }

            const { title, pages, quantity, is_available } = req.body || {};
            const updateData = {};

            if (title !== undefined) {
                if (typeof title !== 'string' || !title.trim()) {
                    const err = new Error('The title must be a valid string.');
                    err.statusCode = 400;
                    throw err;
                }   
                updateData.title = title.trim();
            }
            
            if (pages !== undefined) {
                if (typeof pages !== 'number' || !Number.isInteger(pages) || pages <= 0) {
                    const err = new Error('Pages must be an integer greater than 0.');
                    err.statusCode = 400;
                    throw err;
                }
                updateData.pages = pages;
            }

            if (quantity !== undefined) {
                if (typeof quantity !== 'number' || !Number.isInteger(quantity) || quantity < 0) {
                    const err = new Error('Quantity must be an integer greater than or equal to 0.');
                    err.statusCode = 400;
                    throw err;
                }
                updateData.quantity = quantity;
            }

            if (is_available !== undefined) {
                if (typeof is_available !== 'boolean') {
                    const err = new Error('is_available must be a boolean.')
                    err.statusCode = 400;
                    throw err;
                }
                updateData.is_available = is_available;
            }

            if (Object.keys(updateData).length === 0) {
                const err = new Error('At least one field is required to update.');
                err.statusCode = 400;
                throw err;
            }

            const finalQuantity = updateData.quantity !== undefined ? updateData.quantity : existingBook.quantity; 
            if (finalQuantity === 0) {
                updateData.is_available = false;
            }

            const book = new BookModel({ id: bookId });
            const updatedBook = await book.update(updateData);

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

    static async getById(req, res, next) {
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
            next(err);
        }
    }
    
    static async list(req, res, next) {
        try {
            const books = await BookModel.list();

            return res.status(200).json({
                "status": "OK",
                "code": 200,
                "message": "Books list.",
                "Books": books
            });
        } catch (err) {
            next(err);
        }  
    }

}

export default BookController;