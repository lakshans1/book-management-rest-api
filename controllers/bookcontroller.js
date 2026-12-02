import { books } from "../data/book.js";

export const getbooks = (req,res) =>{
    res.status(200).json(books);
};

export const getbooksById = (req,res) =>{
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);

    if(!book){
        res.status(404).json({
            message : "Book Not Found"
        });
    }else{
        res.status(200).json(book);
    }
};

export const createBook = (req,res) =>{
    const newbook = {
        id : books.length+1 ,
        titel : req.body.titel,
        author : req.body.author,
        category : req.body.category,
        price : req.body.price
    };

    books.push(newbook);

    res.status(201).json({
        message : "Book Create Successfuly",
        book : newbook
    });

};

export const updateBook = (req,res) =>{
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);

    if(!book){
        res.status(404).json({
            message : "Book not Found"
        });
    }else{
        book.title = req.body.titel;
        book.author = req.body.author;
        book.category = req.body.category;
        book.price = req.body.price;

        res.status(200).json({
            message : "Book Update Successfuly",
            book
        });
    }
};

export const patchBook = (req,res) =>{
    const id = parseInt(req.params.id);
    const book = books.find (b => b.id === id);

    if(!book){
        res.status(404).json({
            message : "Book Not Found"
        });
    }else{

        if(req.body.titel !== undefined){
            book.title = req.body.titel;
        } 
        
        if(req.body.author !== undefined){
            book.author = req.body.author;
        }

        if(req.body.category !== undefined){
            book.category = req.body.category;
        }

        if(req.body.price !== undefined){
            book.price = req.body.price;
        }

        res.status(200).json({
            message : "Book Partially Update",
            book
        });
    }
};

export const deleteBook = (req,res) =>{
    const id =parseInt(req.params.id);
    const index = books.findIndex(b => b.id === id);

    if(index === -1){
        res.status(404).json({
            message : "Book not found"
        });
    }

    const deletedBook = books.splice(index,1);

    res.status(200).json({
        message : "Deleted Successs",
        book : deletedBook[0]
    });
};
