import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Feed = () => {
  const [posts, setPosts] = useState([
    {
      _id: 1,
      image: 'https://via.placeholder.com/150',
      caption: 'This is a sample post',
    },
  ]);

  useEffect(() => {
    axios.get('http://localhost:3000/create-posts')
      .then((response) => {
        console.log(response.data);
        setPosts(response.data.posts);
      });
  }, []);

  return (
    <main className="feed-section">
      <h1>Post feed</h1>
      {posts.length > 0 ? (
        <div className="feed-list">
          {posts.map((post) => (
            <article key={post._id} className="post">
              <img src={post.image} alt={post.caption} />
              <p>{post.caption}</p>
            </article>
          ))}
        </div>
      ) : (
        <p className="feed-empty">No posts available.</p>
      )}
    </main>
  );
};

export default Feed;