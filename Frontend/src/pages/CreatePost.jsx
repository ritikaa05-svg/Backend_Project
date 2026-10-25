const CreatePost = () => {
  return (
    <main className="create-post-section">
      <h1>Create a new post</h1>
      <form>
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