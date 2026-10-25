import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import CreatePost from './pages/CreatePost.jsx';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/create-post" replace />} />
        <Route path="/create-post" element={<CreatePost />} />
      </Routes>
    </Router>
  );
};

export default App;