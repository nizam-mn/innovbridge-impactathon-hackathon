import { useState } from "react";
import uiux from '../assets/uiux.png'

export default function CommunityDetail({ onClose }) {
  const [activeTab, setActiveTab] = useState("discussions");
  const [postText, setPostText] = useState("");

  const [posts, setPosts] = useState([
  {
    id: 1,
    user: "Sayush",
    avatar: "https://i.pravatar.cc/40?img=1",
    time: "5 min ago",
    text: "How do I structure React projects professionally?",
    likes: 12,
    replies: 3
  },
  {
    id: 2,
    user: "Aisha",
    avatar: "https://i.pravatar.cc/40?img=2",
    time: "20 min ago",
    text: "Best tools for UX research in 2025?",
    likes: 8,
    replies: 5
  },
  {
    id: 3,
    user: "Rahul",
    avatar: "https://i.pravatar.cc/40?img=3",
    time: "1 hr ago",
    text: "Sharing my latest Figma portfolio template 🚀",
    likes: 20,
    replies: 7
  }
]);


  const handlePost = () => {
  if (!postText.trim()) return;

  const newPost = {
    id: Date.now(),
    user: "You",
    avatar: "https://i.pravatar.cc/40?img=12",
    time: "Just now",
    text: postText,
    likes: 0,
    replies: 0
  };

  setPosts((prev) => [newPost, ...prev]);
  setPostText("");
};


  return (
    <div className="community-layout">

      {/* HEADER */}
      <div className="community-header border-b border-b-gray-400 pb-6">
        <div className="community-info">
          <img style={{width:"50px"}} src={uiux} alt="logo" />
          <div>
            <h1>UI/UX Designers Hub</h1>
            <p>Discuss design systems, Figma, UX research and portfolios.</p>
            <span>👥 3,100 members</span>
          </div>
        </div>
        <button className="join-btn">Join Community</button>
      </div>

      {/* TABS */}
      {/* <div className="community-tabs">
        <button onClick={() => setActiveTab("discussions")} className={activeTab==="discussions"?"active":""}>
          💬 Discussions (34)
        </button>
        <button onClick={() => setActiveTab("achievements")} className={activeTab==="achievements"?"active":""}>
          🏆 Achievements (12)
        </button>
        <button onClick={() => setActiveTab("opportunities")} className={activeTab==="opportunities"?"active":""}>
          💼 Opportunities (5)
        </button>
      </div> */}

      <div className="community-body">

        {/* MAIN CONTENT */}
        <div className="community-main">

          {/* POST COMPOSER */}
          <div className="post-composer border border-gray-400">
            <div className="greenProfile">N</div>
            <textarea
            className="border border-gray-400"
              placeholder="Ask a question, share an idea, or post an achievement..."
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
            />
            <button onClick={handlePost}>
  Post
</button>
          </div>

          {/* POSTS */}
          {posts.map((post) => (
            <div key={post.id} className="post-card">
              <div className="post-header">
                <img src={post.avatar} alt="user" />
                <div>
                  <strong>{post.user}</strong>
                  <span>{post.time}</span>
                </div>
              </div>

              <p className="post-text">{post.text}</p>

              <div className="post-actions">
                <button>👍 {post.likes}</button>
                <button>💬 {post.replies} Replies</button>
                <button>🔖 Save</button>
              </div>
            </div>
          ))}
        </div>

        {/* SIDEBAR */}
        <div className="community-sidebar">
          <h3>About Community</h3>
          <p>
            A place for UI/UX designers to share knowledge, get feedback, and grow together.
          </p>

          <hr />

          <h4>Community Rules</h4>
          <ul>
            <li>Be respectful</li>
            <li>No spam</li>
            <li>Stay on topic</li>
          </ul>

          <hr />

          <h4>Top Contributors</h4>
          <ul>
            <li>⭐ Aisha</li>
            <li>⭐ Rahul</li>
            <li>⭐ Hani</li>
          </ul>
        </div>

      </div>
    </div>
  );
}