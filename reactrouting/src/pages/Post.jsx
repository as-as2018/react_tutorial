import { useNavigate} from "react-router-dom";

export default function Post() {
    const posts=[
    {id:1,title:"Post 1",content:"This is the content of post 1"},
    {id:2,title:"Post 2",content:"This is the content of post   2"},    
]
  return (
    <>
    <div>
        <h1>Post Page</h1>
        {posts.map((post) => (
            <PostCard key={post.id} id={post.id} title={post.title} content={post.content} />
        ))}

    </div>
    </>
  );
}


const PostCard=({id, title,content})=>{
    const navigate=useNavigate();

    return(
        <div className="post-card">
            <h2>{title}</h2>
            <p>{content}</p>
            <button onClick={() => navigate(`/post/${id}`)}>Read More</button>
        </div>
    )
}