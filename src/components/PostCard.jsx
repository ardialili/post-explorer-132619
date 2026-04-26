export default function PostCard({ post }) {
    return (
        <div style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <small>User ID: {post.userId}</small>
            <br />
            <small>Post ID: {post.id}</small>
        </div>
    );
}