function manageBookShelf(bookShelf, action, book) {

    if(action == "add"){
        bookShelf.push(book)
    }else if (action == "remove"){
        var bookPosition = bookShelf.findIndex(item => item === book)
        bookShelf.splice(bookPosition,bookPosition + 1)
    }else if (action == "list"){
        return bookShelf
    }
    return bookShelf
}
