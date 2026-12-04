import { useState } from 'react';

function PostForm({ topics, onAddPost }) {
  const [title, setTitle] = useState('');
  const [topic, setTopic] = useState(topics[0]);
  const [author, setAuthor] = useState('');
  const [body, setBody] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;

    onAddPost({
      title: title.trim(),
      topic,
      author: author.trim() || 'Anonymous',
      body: body.trim(),
    });

    setTitle('');
    setBody('');
  };

  return (
    <form onSubmit={handleSubmit} className="forum-panel post-form">
      <div className="panel-header">НОВА ТЕМА НА ФОРУМІ</div>
      <div className="form-row">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Заголовок теми..."
        />
        <select value={topic} onChange={(e) => setTopic(e.target.value)}>
          {topics.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Нікнейм автора"
        />
      </div>
      <textarea
        rows="3"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Текст повідомлення..."
      />
      <div className="form-actions">
        <button type="submit" className="btn-primary">
          Опублікувати пост
        </button>
      </div>
    </form>
  );
}

export default PostForm;