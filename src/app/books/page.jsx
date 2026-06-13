import BookCard from "@/components/BookCard";


const BooksPage = async() => {
    const res = await fetch('http://localhost:5000/books',{next : {revalidate : 20}});
    const books = await res.json();
    return (
        <div>
            Books : {books.length}
            <div className="grid grid-cols-3 gap-3 m-3">
                {
                    books.map(book => (
                        <BookCard key={book.id} book={book} />
                    ))
                }
            </div>
        </div>
    );
};

export default BooksPage;