import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import CreatePost from './pages/CreatePost.jsx';
import Feed from './pages/Feed.jsx';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/create-post" replace />} />
        <Route path="/create-post" element={<CreatePost />} />
        <Route path="/feed" element={<Feed />} />
        <Route path="*" element={<Navigate to="/create-post" replace />} />
      </Routes>
    </Router>
  );
};

export default App;