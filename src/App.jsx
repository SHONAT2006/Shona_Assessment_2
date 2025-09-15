import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();
  return (
    <div className="page">
      <h1>Post Blogging</h1>
      <button onClick={() => navigate("/create")}>Create Post</button>
      <button onClick={() => navigate("/view")}>View Posts</button>
    </div>
  );
}

function CreatePost({ posts, setPosts }) {
  const [caption, setCaption] = useState("");
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result); 
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePost = () => {
    if (caption || image) {
      setPosts([...posts, { caption, image }]);
      setCaption("");
      setImage(null);
      navigate("/view");
    }
  };

  return (
    <div className="page">
      <h2>Post Something</h2>
      <input
        type="text"
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        placeholder="Enter caption"
      />
      <br />
      <input type="file" accept="image/*" onChange={handleFileChange} />
      {image && <img src={image} alt="preview" className="preview" />}
      <br />
      <button onClick={handlePost}>Post</button>
    </div>
  );
}

function ViewPosts({ posts }) {
  const navigate = useNavigate();

  return (
    <div className="page">
      <h2>All Posts</h2>
      {posts.length === 0 && <p>No posts yet.</p>}
      {posts.map((p, index) => (
        <div key={index} className="post">
          {p.image && <img src={p.image} alt="post" className="post-img" />}
          <p>{p.caption}</p>
          <button onClick={() => navigate(`/post/${index}`)}>Details</button>
        </div>
      ))}
      <button onClick={() => navigate("/")}>Back</button>
    </div>
  );
}

function PostDetail({ posts }) {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    setPost(posts[id]);
  }, [id, posts]);

  if (!post) return <p>Post not found</p>;

  return (
    <div className="page">
      <h2>Post Detail</h2>
      {post.image && <img src={post.image} alt="detail" className="post-img" />}
      <p>{post.caption}</p>
      <Link to="/view">Back to Posts</Link>
    </div>
  );
}

export default function App() {
  const [posts, setPosts] = useState([]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/create" element={<CreatePost posts={posts} setPosts={setPosts} />} />
        <Route path="/view" element={<ViewPosts posts={posts} />} />
        <Route path="/post/:id" element={<PostDetail posts={posts} />} />
      </Routes>
    </Router>
  );
}
