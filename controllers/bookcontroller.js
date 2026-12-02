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