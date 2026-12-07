
class BooksController {

    static create(req, res) {
        res.status(201).json({
            "status": "Criado",
            "code": 201,
            "message": "The book has been added."
        });
    }
    
    static list(req, res) {
        res.status(200).json({
            "status": "OK",
            "code": 200,
            "message": "Product list:",
            "products": []
        });
    }
}

export default BooksController;