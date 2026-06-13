
// export const generateStaticParams = async () => {
//     const res = await fetch('http://localhost:5000/books');
//     const books = await res.json();
//     return books.slice(1,3).map(book => ({bookId : book.id.toString()}));
// }

const BookIdPage = async({ params}) => {
    const { bookId } = await params;
    const res = await fetch(`http://localhost:5000/books/${bookId}`);
    const {title, author, genre, price, rating, published } = await res.json();

    return (
        <div>
            <div className="m-3 font-bold text-2xl">
            Book Id : {bookId}
            </div>
            <div className="card w-96 bg-base-100 card-md shadow-sm">
                <div className="card-body">
                    <h2 className="card-title">{title}</h2>
                    <p>
                        <span className="font-semibold">Author:</span> {author}
                    </p>
                    <p>
                        <span className="font-semibold">Genre:</span> {genre}
                    </p>
                    <p>
                        <span className="font-semibold">Price:</span> {price} $
                    </p>
                    <p>
                        <span className="font-semibold">Rating:</span> {rating}
                    </p>
                    <p>
                        <span className="font-semibold">Published:</span> {published}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default BookIdPage;