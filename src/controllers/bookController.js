import BookModel from '../models/bookModel.js'

class BookController {
    static create(req, res) {
        let book = new BookModel(req.body)

        book.create()
            .then((result) => {
                res.status(201).json({
                    "status": "Created",
                    "code": 201,
                    "message": "The book has been created successfully.",
                    "book": book
                });
            }) 
            .catch((err) => {
                console.log('Failed to create the book:', err);
                res.status(500).json({
                    "status": "Error",
                    "code": 500,
                    "message": "Failed to create the book"
                })
            })
    }
    
    static list(req, res) {
        res.status(200).json({
            "status": "OK",
            "code": 200,
            "message": "Books list:",
            "Books": []
        });
    }
}

export default BookController;