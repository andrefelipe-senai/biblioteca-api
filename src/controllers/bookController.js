import BookModel from '../models/bookModel.js'

class BookController {
    static async create(req, res, next) {
        try {
            let book = new BookModel(req.body);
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
    };

    static async update(req, res, next) {
        try {
            let { id } = req.params;
            let { title, author, pages } = req.body;
            let book = new BookModel({ id, title, author, pages});
            let updatedBook = await book.update();

            return res.status(200).json({
                "status": "Ok",
                "code": 200,
                "message": "The book has been successfully updated.",
                "book": updatedBook
            });
        } catch (err) {
            next(err);
        }   
    };
    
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
    };

}

export default BookController;