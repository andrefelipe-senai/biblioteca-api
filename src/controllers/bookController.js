import BookModel from '../models/bookModel.js'

class BookController {
    static async create(req, res) {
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
                // next(err)
                }
    }
    
    static async list(req, res) {
        try {
            const books = await BookModel.list();

            return res.status(200).json({
                "status": "OK",
                "code": 200,
                "message": "Books list:",
                "Books": books
            });
        } catch (err) {
            //next(err)
        }
        
    }
}

export default BookController;