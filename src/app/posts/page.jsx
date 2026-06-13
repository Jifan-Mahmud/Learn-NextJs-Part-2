// const getData = async () => {
//     const res = await fetch('https://jsonplaceholder.typicode.com/posts')
//     const post = await res.json();
//     return post;
// }
const getData = async () => {
    try{
        const res = await fetch('https://jsonplaceholder.typicode.com/posts')
        const post = await res.json();
        return post;
    }catch(error){
        throw new Error(error);
    }
}
const PostPage = async () => {
    
    const post = await getData();
    return (
        <div>
            That is a Post Length: {post.length}
        </div>
    );
};

export default PostPage;