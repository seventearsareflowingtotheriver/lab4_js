import { useState } from 'react';

function PostList({ posts, onDelete, onEdit, onToggleTrack }) {
  const [editingId, setEditingId] = useState(null);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftTopic, setDraftTopic] = useState('');
  const [draftBody, setDraftBody] = useState('');

  const startEdit = (post) => {
    setEditingId(post.id);
    setDraftTitle(post.title);
    setDraftTopic(post.topic);
    setDraftBody(post.body);
  };

  const saveEdit = (id) => {
    if (!draftTitle.trim() || !draftBody.trim()) return;
    onEdit(id, {
      title: draftTitle.trim(),
      topic: draftTopic,
      body: draftBody.trim(),
    });
    setEditingId(null);
  };

  if (posts.length === 0) {
    return (
      <div className="forum-panel empty-box">
        У цій категорії поки немає повідомлень.
      </div>
    );
  }

  return (
    <div className="forum-panel">
      <div className="table-header">
        <span>АВТОР</span>
        <span>ТЕМА ТА ПОВІДОМЛЕННЯ</span>
      </div>

      {posts.map((post) => (
        <article
          key={post.id}
          className={`post-row ${post.tracked ? 'is-tracked' : ''}`}
        >
          <div className="author-col">
            <div className="author-name">{post.author}</div>
            <div className="author-meta">ID: #{post.id}</div>
            <div className="author-meta">
              Статус: {post.tracked ? 'Відстежується' : 'Звичайна'}
            </div>
          </div>

          <div className="content-col">
            <div className="post-meta-bar">
              <span className="topic-badge">[{post.topic}]</span>
              <button
                type="button"
                className={`track-btn ${post.tracked ? 'tracked' : ''}`}
                onClick={() => onToggleTrack(post)}
              >
                {post.tracked ? '★ Відстежується' : '☆ Відстежувати'}
              </button>
            </div>

            {editingId === post.id ? (
              <div className="edit-box">
                <div className="edit-top">
                  <input
                    type="text"
                    value={draftTitle}
                    onChange={(e) => setDraftTitle(e.target.value)}
                  />
                  <select
                    value={draftTopic}
                    onChange={(e) => setDraftTopic(e.target.value)}
                  >
                    <option value="Загальне">Загальне</option>
                    <option value="Розробка">Розробка</option>
                    <option value="Залізо та ОС">Залізо та ОС</option>
                    <option value="Ігри">Ігри</option>
                    <option value="Оффтоп">Оффтоп</option>
                  </select>
                </div>
                <textarea
                  rows="3"
                  value={draftBody}
                  onChange={(e) => setDraftBody(e.target.value)}
                />
                <div className="post-controls">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => saveEdit(post.id)}
                  >
                    Зберегти
                  </button>
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() => setEditingId(null)}
                  >
                    Скасувати
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h3 className="post-title">{post.title}</h3>
                <p className="post-body">{post.body}</p>
                <div className="post-controls">
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() => startEdit(post)}
                  >
                    Редагувати
                  </button>
                  <button
                    type="button"
                    className="btn-danger"
                    onClick={() => onDelete(post.id)}
                  >
                    Видалити
                  </button>
                </div>
              </>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

export default PostList;