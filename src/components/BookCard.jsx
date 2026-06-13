import Link from "next/link";

const BookCard = ({ book }) => {
  const { id, title, author, genre, price, rating, published } = book;
  return (
    <div>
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
          <div className="justify-end card-actions">
            <Link href={`/books/${id}`} className="btn btn-primary">Show Details</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
