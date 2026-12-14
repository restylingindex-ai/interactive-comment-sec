
document.querySelectorAll('.comment').forEach(comment => {
  const score = comment.querySelector('.score');
  const plus = comment.querySelector('.plus');
  const minus = comment.querySelector('.minus');

  plus.addEventListener('click', () => {
    score.textContent = parseInt(score.textContent) + 1;
  });

  minus.addEventListener('click', () => {
    score.textContent = parseInt(score.textContent) - 1;
  });
});

const sendBtn = document.getElementById('sendBtn');
const newComment = document.getElementById('newComment');

sendBtn.addEventListener('click', () => {
  const text = newComment.value.trim();
  if(text === '') return;

  const newDiv = document.createElement('div');
  newDiv.className = 'comment';
  newDiv.innerHTML = `
    <div class="vote">
      <button class="plus">+</button>
      <span class="score">0</span>
      <button class="minus">-</button>
    </div>
    <div class="content">
      <div class="header">
        <div class="user">
          <img src="https://i.pravatar.cc/64?img=11">
          <strong>juliusomo</strong>
          <span class="you">you</span>
          <span>just now</span>
        </div>
        <div class="actions">
          <button class="deleteBtn">🗑 Delete</button>
          <button class="editBtn">✎ Edit</button>
        </div>
      </div>
      <p class="myText">${text}</p>
    </div>
  `;

  document.querySelector('.container').insertBefore(newDiv, document.querySelector('.add-comment'));
  newComment.value = '';
  attachEvents(newDiv);
});

// 3. DELETE AND EDIT - for any comment
function attachEvents(comment){
  const del = comment.querySelector('.deleteBtn');
  const edit = comment.querySelector('.editBtn');

  if(del){
    del.addEventListener('click', () => {
      comment.remove();
    });
  }

  if(edit){
    edit.addEventListener('click', () => {
      const p = comment.querySelector('.myText');
      const newText = prompt('Edit your comment:', p.innerText);
      if(newText !== null && newText.trim() !== ''){
        p.innerText = newText;
      }
    });
  }

  // vote for new comments
  const score = comment.querySelector('.score');
  const plus = comment.querySelector('.plus');
  const minus = comment.querySelector('.minus');
  if(plus){
    plus.onclick = () => score.textContent = parseInt(score.textContent) + 1;
    minus.onclick = () => score.textContent = parseInt(score.textContent) - 1;
  }
}

// Attach to the existing YOU comment
document.querySelectorAll('.comment').forEach(c => attachEvents(c));

// 4. REPLY BUTTON
document.addEventListener('click', (e) => {
  if(e.target.classList.contains('replyBtn')){
    const name = e.target.closest('.comment').querySelector('strong').innerText;
    newComment.value = '@' + name + ' ';
    newComment.focus();
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  }
});