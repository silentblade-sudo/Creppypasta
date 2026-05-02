// ===== КЛЮЧИ ДЛЯ ХРАНЕНИЯ =====
const STORAGE_KEY = 'creepy_page3_comments';
const USER_TOKEN_KEY = 'creepy_user_token';

// ===== ГЕНЕРАТОРЫ И ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ =====
function generateId() {
    return Date.now() + '-' + Math.random().toString(36).substring(2, 11);
}

function getOrCreateUserToken() {
    let token = localStorage.getItem(USER_TOKEN_KEY);
    if (!token) {
        token = generateId();
        localStorage.setItem(USER_TOKEN_KEY, token);
    }
    return token;
}

function escapeHtml(str) {
    if (!str) return '';
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function formatDate(timestamp) {
    const date = new Date(timestamp);
    return date.toLocaleString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function updateStats() {
    const comments = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    const totalComments = comments.length;
    const totalReplies = comments.reduce((sum, c) => sum + (c.replies?.length || 0), 0);
    const statsElement = document.querySelector('.stats');
    if (statsElement) {
        statsElement.textContent = `📝 ${totalComments} комментариев | 💬 ${totalReplies} ответов`;
    }
}

// ===== ОТОБРАЖЕНИЕ КОММЕНТАРИЕВ И ОТВЕТОВ =====
function displayReplies(commentId, replies) {
    if (!replies || replies.length === 0) return '';
    const currentToken = getOrCreateUserToken();
    let html = '<div class="replies-container">';
    replies.forEach(reply => {
        const date = formatDate(reply.timestamp);
        const isOwner = (reply.authorToken === currentToken);
        const deleteButton = isOwner
            ? `<button class="delete-reply-btn" data-comment-id="${commentId}" data-reply-id="${reply.id}" title="Удалить ответ">✖</button>`
            : '';
        html += `
            <div class="comment reply" data-reply-id="${reply.id}">
                <div class="comment-header">
                    <span class="comment-author">↳ ${escapeHtml(reply.author)}</span>
                    <div>
                        <span class="comment-date">${date}</span>
                        ${deleteButton}
                    </div>
                </div>
                <div class="comment-text">${escapeHtml(reply.text)}</div>
            </div>
        `;
    });
    html += '</div>';
    return html;
}

function loadComments() {
    const allComments = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    const container = document.getElementById('comments-list');
    if (!container) return;

    if (allComments.length === 0) {
        container.innerHTML = '<div class="no-comments">Нет комментариев... Оставь свой комментарий первым, чтобы начать обсуждение.</div>';
        updateStats();
        return;
    }

    allComments.sort((a, b) => b.timestamp - a.timestamp);
    const currentToken = getOrCreateUserToken();
    let html = '';

    allComments.forEach(comment => {
        const date = formatDate(comment.timestamp);
        const isOwner = (comment.authorToken === currentToken);
        const deleteButton = isOwner
            ? `<button class="delete-btn" data-id="${comment.id}" title="Удалить комментарий">✖</button>`
            : '';

        html += `
            <div class="comment" data-id="${comment.id}">
                <div class="comment-header">
                    <span class="comment-author">✠ ${escapeHtml(comment.author)}</span>
                    <div>
                        <span class="comment-date">${date}</span>
                        ${deleteButton}
                    </div>
                </div>
                <div class="comment-text">${escapeHtml(comment.text)}</div>
                <button class="reply-btn" data-id="${comment.id}">✎ Ответить</button>
                <div class="replies" id="replies-${comment.id}">
                    ${displayReplies(comment.id, comment.replies)}
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
    attachReplyEvents();
    attachDeleteEvents();
    attachDeleteReplyEvents();
    updateStats();
}

// ===== ДОБАВЛЕНИЕ КОММЕНТАРИЕВ И ОТВЕТОВ =====
function addComment(author, text) {
    const comments = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    comments.unshift({
        id: generateId(),
        author: author.trim(),
        text: text.trim(),
        timestamp: Date.now(),
        authorToken: getOrCreateUserToken(),
        replies: []
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
    loadComments();
}

function addReply(commentId, author, text) {
    const comments = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    const parent = comments.find(c => c.id === commentId);
    if (parent) {
        if (!parent.replies) parent.replies = [];
        parent.replies.push({
            id: generateId(),
            author: author.trim(),
            text: text.trim(),
            timestamp: Date.now(),
            authorToken: getOrCreateUserToken()
        });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
        loadComments();
    }
}

// ===== УДАЛЕНИЕ (только своих) =====
function deleteComment(commentId) {
    let comments = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    const comment = comments.find(c => c.id === commentId);
    if (comment && comment.authorToken === getOrCreateUserToken()) {
        if (confirm('Удалить этот комментарий навсегда?')) {
            comments = comments.filter(c => c.id !== commentId);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
            loadComments();
        }
    } else {
        alert('Нельзя удалить чужой комментарий!');
    }
}

function deleteReply(commentId, replyId) {
    const comments = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    const parentComment = comments.find(c => c.id === commentId);
    if (parentComment && parentComment.replies) {
        const reply = parentComment.replies.find(r => r.id === replyId);
        if (reply && reply.authorToken === getOrCreateUserToken()) {
            if (confirm('Удалить этот ответ?')) {
                parentComment.replies = parentComment.replies.filter(r => r.id !== replyId);
                localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
                loadComments();
            }
        } else {
            alert('Нельзя удалить чужой ответ!');
        }
    }
}

function clearAllComments() {
    if (confirm('Вы уверены? Все комментарии будут удалены безвозвратно!')) {
        localStorage.removeItem(STORAGE_KEY);
        loadComments();
    }
}

// ===== ПРИВЯЗКА СОБЫТИЙ =====
function attachReplyEvents() {
    document.querySelectorAll('.reply-btn').forEach(btn => {
        btn.removeEventListener('click', handleReplyClick);
        btn.addEventListener('click', handleReplyClick);
    });
}

function attachDeleteEvents() {
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.removeEventListener('click', handleDeleteClick);
        btn.addEventListener('click', handleDeleteClick);
    });
}

function attachDeleteReplyEvents() {
    document.querySelectorAll('.delete-reply-btn').forEach(btn => {
        btn.removeEventListener('click', handleDeleteReplyClick);
        btn.addEventListener('click', handleDeleteReplyClick);
    });
}

function handleDeleteClick(e) {
    e.stopPropagation();
    const commentId = e.target.dataset.id;
    if (commentId) deleteComment(commentId);
}

function handleDeleteReplyClick(e) {
    e.stopPropagation();
    const commentId = e.target.dataset.commentId;
    const replyId = e.target.dataset.replyId;
    if (commentId && replyId) deleteReply(commentId, replyId);
}

function handleReplyClick(e) {
    const commentId = e.target.dataset.id;
    const repliesDiv = document.getElementById(`replies-${commentId}`);
    if (!repliesDiv) return;

    const existingForm = repliesDiv.querySelector('.reply-form');
    if (existingForm) {
        existingForm.remove();
        return;
    }

    const formHtml = `
        <div class="reply-form" data-parent-id="${commentId}">
            <input type="text" class="reply-author" placeholder="Твоё имя..." maxlength="30">
            <textarea class="reply-text" rows="2" placeholder="Твой ответ..." maxlength="500"></textarea>
            <div class="char-counter" style="margin-top: -5px;">
                <span class="reply-char-count">0</span>/500 символов
            </div>
            <button class="submit-reply" data-id="${commentId}">✧ Ответить ✧</button>
            <button class="cancel-reply" style="margin-left: 10px; background: none; border: 1px solid var(--blood); color: var(--text-dim); padding: 8px 15px; cursor: pointer; border-radius: 5px;">Отмена</button>
        </div>
    `;
    repliesDiv.insertAdjacentHTML('beforeend', formHtml);

    const replyTextarea = repliesDiv.querySelector('.reply-text');
    const charCountSpan = repliesDiv.querySelector('.reply-char-count');

    replyTextarea.addEventListener('input', () => {
        charCountSpan.textContent = replyTextarea.value.length;
    });

    const submitBtn = repliesDiv.querySelector('.submit-reply');
    const cancelBtn = repliesDiv.querySelector('.cancel-reply');

    submitBtn.addEventListener('click', () => {
        const author = repliesDiv.querySelector('.reply-author').value.trim();
        const text = replyTextarea.value.trim();

        if (!author) {
            alert('Введи своё имя');
            return;
        }
        if (!text) {
            alert('Напиши что-нибудь...');
            return;
        }
        if (text.length > 500) {
            alert('Сообщение слишком длинное (макс. 500 символов)');
            return;
        }

        submitBtn.disabled = true;
        addReply(commentId, author, text);
    });

    cancelBtn.addEventListener('click', () => {
        const form = repliesDiv.querySelector('.reply-form');
        if (form) form.remove();
    });
}

// ===== ИНИЦИАЛИЗАЦИЯ =====
document.addEventListener('DOMContentLoaded', () => {
    // Счётчик символов для нового комментария
    const commentTextarea = document.getElementById('comment-text');
    const commentCharCount = document.getElementById('comment-char-count');
    if (commentTextarea && commentCharCount) {
        commentTextarea.addEventListener('input', () => {
            commentCharCount.textContent = commentTextarea.value.length;
        });
    }

    // Отправка комментария
    const submitBtn = document.getElementById('submit-comment');
    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            const author = document.getElementById('comment-author').value.trim();
            const text = document.getElementById('comment-text').value.trim();

            if (!author) {
                alert('Введи своё имя');
                return;
            }
            if (!text) {
                alert('Напиши что-нибудь...');
                return;
            }
            if (author.length > 30) {
                alert('Имя слишком длинное (макс. 30 символов)');
                return;
            }
            if (text.length > 500) {
                alert('Сообщение слишком длинное (макс. 500 символов)');
                return;
            }

            submitBtn.disabled = true;
            addComment(author, text);
            document.getElementById('comment-author').value = '';
            document.getElementById('comment-text').value = '';
            if (commentCharCount) commentCharCount.textContent = '0';
            submitBtn.disabled = false;
        });
    }

    // Кнопка очистки всех комментариев
    const clearBtn = document.getElementById('clear-all-comments');
    if (clearBtn) {
        clearBtn.addEventListener('click', clearAllComments);
    }

    loadComments();
});