import React from 'react';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';
const CreatePost = () => {
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);

        axios.post('http://localhost:3000/create-posts', formData).then((response) => {
            navigate('/feed');
        }).catch((error) => {
            console.error('Post creation failed:', error);
            alert('Post creation failed. Please try again.');
        });
    }
  return (
    <main className="create-post-section">
      <h1>Create a new post</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="image">Image</label>
        <input id="image" type="file" name="image" accept="image/*" required />
        <label htmlFor="caption">Caption</label>
        <input id="caption" type="text" name="caption" required />
        <button type="submit">Create post</button>
      </form>
    </main>
  );
};

export default CreatePost;