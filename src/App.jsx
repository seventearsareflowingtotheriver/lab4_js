import { useState, useEffect } from 'react';
import axios from 'axios';
import PostForm from './components/PostForm';
import PostList from './components/PostList';
import './App.css';

const apiUrl = 'https://jsonplaceholder.typicode.com/posts';
const topics = ['Загальне', 'Розробка', 'Залізо та ОС', 'Ігри', 'Оффтоп'];
const demoAuthors = ['root_user', 'night_owl', 'dev_null', 'kernel_panic', 'sysadmin'];

function App() {
  const [posts, setPosts] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState('Всі теми');
  const [onlyTracked, setOnlyTracked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get(`${apiUrl}?_limit=5`);
        const formatted = res.data.map((item, index) => ({
          id: item.id,
          title: item.title,
          body: item.body,
          topic: topics[index % topics.length],
          author: demoAuthors[index % demoAuthors.length],
          tracked: index === 0,
        }));
        setPosts(formatted);
      } catch (err) {
        setError('Помилка завантаження постів з API');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const addPost = async (newPostData) => {
    try {
      const res = await axios.post(apiUrl, {
        title: newPostData.title,
        body: newPostData.body,
        userId: 1,
      });

      const createdPost = {
        id: Date.now(),
        title: res.data.title,
        body: res.data.body,
        topic: newPostData.topic,
        author: newPostData.author,
        tracked: false,
      };

      setPosts((prev) => [createdPost, ...prev]);
    } catch (err) {
      setError('Помилка при створенні поста');
    }
  };

  const editPost = async (id, updatedFields) => {
    const targetApiId = id <= 100 ? id : 1;
    try {
      await axios.put(`${apiUrl}/${targetApiId}`, {
        title: updatedFields.title,
        body: updatedFields.body,
      });

      setPosts((prev) =>
        prev.map((post) =>
          post.id === id ? { ...post, ...updatedFields } : post
        )
      );
    } catch (err) {
      setError('Помилка при редагуванні поста');
    }
  };

  const toggleTrack = async (targetPost) => {
    const targetApiId = targetPost.id <= 100 ? targetPost.id : 1;
    const nextTracked = !targetPost.tracked;
    try {
      await axios.put(`${apiUrl}/${targetApiId}`, {
        ...targetPost,
        tracked: nextTracked,
      });

      setPosts((prev) =>
        prev.map((post) =>
          post.id === targetPost.id ? { ...post, tracked: nextTracked } : post
        )
      );
    } catch (err) {
      setError('Помилка оновлення статусу трекінгу');
    }
  };

  const deletePost = async (id) => {
    const targetApiId = id <= 100 ? id : 1;
    try {
      await axios.delete(`${apiUrl}/${targetApiId}`);
      setPosts((prev) => prev.filter((post) => post.id !== id));
    } catch (err) {
      setError('Помилка при видаленні поста');
    }
  };

  const visiblePosts = posts.filter((post) => {
    const matchesTopic =
      selectedTopic === 'Всі теми' || post.topic === selectedTopic;
    const matchesTrack = !onlyTracked || post.tracked;
    return matchesTopic && matchesTrack;
  });

  const trackedCount = posts.filter((post) => post.tracked).length;

  return (
    <div className="forum-container">
      <header className="forum-header">
        <div>
          <h1>4ROOM</h1>
        </div>
        <div className="stats-box">
          <span>Всього постів: <b>{posts.length}</b></span>
          <span>Відстежується: <b>{trackedCount}</b></span>
        </div>
      </header>

      <nav className="topics-bar">
        {['Всі теми', ...topics].map((topicItem) => (
          <button
            key={topicItem}
            type="button"
            className={selectedTopic === topicItem ? 'topic-tab active' : 'topic-tab'}
            onClick={() => setSelectedTopic(topicItem)}
          >
            {topicItem}
          </button>
        ))}
      </nav>

      <div className="tracker-bar">
        <label className="track-filter">
          <input
            type="checkbox"
            checked={onlyTracked}
            onChange={(e) => setOnlyTracked(e.target.checked)}
          />
          Показувати тільки відстежувані теми ({trackedCount})
        </label>
      </div>

      <PostForm topics={topics} onAddPost={addPost} />

      {error && <div className="error-box">{error}</div>}

      {loading ? (
        <div className="forum-panel empty-box">Завантаження тем...</div>
      ) : (
        <PostList
          posts={visiblePosts}
          onDelete={deletePost}
          onEdit={editPost}
          onToggleTrack={toggleTrack}
        />
      )}
    </div>
  );
}

export default App;