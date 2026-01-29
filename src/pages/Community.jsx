import { useState } from "react";
import { Link } from "react-router-dom";
import uiux from '../assets/uiux.png'
import frontend from '../assets/frontend.png'
import cyber from '../assets/cyber.png'


function Community() {
  const communities = [
  {
    id: "uiux",
    title: "UI/UX Designers Hub",
    members: 353,
    description: "Discuss design systems, Figma, UX research and portfolios.",
    image: uiux
  },
  {
    id: "frontend",
    title: "Frontend Builders Community",
    members: 273,
    description: "React, Next.js, projects, startup problem-solving support.",
    image: frontend
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity Circle",
    members: 249,
    description: "CTFs, security fundamentals, real-world threat discussions.",
    image: cyber
  }]
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCommunities = communities.filter((group) =>
    group.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="community-section">
      {/* <SideMenu /> */}

      <section className="community-mainSection">
        {/* Header */}
        <div className="community-header">
          <div>
            <h2>Community Channels</h2>
            <p>
              Join skill-focused communities to share doubts, progress and
              opportunities.
            </p>
          </div>

          <button className="bg-sky-600 p-2 px-3.5 rounded-md text-white" >Create Community <i class="fa-solid fa-users"></i></button>
        </div>

        {/* Search */}
        <div className="searchDiv">
          <input
            placeholder="Search communities..."
            className="search-bar"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Community Cards */}
        <div className="community-list">
          {filteredCommunities.length > 0 ? (
            filteredCommunities.map((group) => (
              <div key={group.id} className="community-card">
                {/* Image */}
                <div className="community-badge">
                  <img src={group.image} alt={group.title}/>
                </div>

                {/* Info */}
                <div className="community-info">
                  <h3>{group.title}</h3>
                  <p className="desc">{group.description}</p>
                  <p className="members">
                    {group.members.toLocaleString()} members
                  </p>
                </div>

                {/* Button */}
                <Link to={`/community/${group.id}`} className="join-btn">
                  Enter Channel <i class="fa-solid fa-circle-arrow-right"></i>
                </Link>
              </div>
            ))
          ) : (
            <p className="no-result">No communities found.</p>
          )}
        </div>
      </section>
    </section>
  );
}

export default Community;