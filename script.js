const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');
const todoForm = document.getElementById('todoForm');
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');

const isValidEmail = email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

contactForm.addEventListener('submit', event => {
  event.preventDefault();

  const name = contactForm.elements.name.value.trim();
  const email = contactForm.elements.email.value.trim();
  const subject = contactForm.elements.subject.value.trim();
  const message = contactForm.elements.message.value.trim();

  if (!name || !email || !subject || !message) {
    formFeedback.textContent = 'Please complete all required fields before sending.';
    formFeedback.style.color = '#d33d3d';
    return;
  }

  if (!isValidEmail(email)) {
    formFeedback.textContent = 'Please enter a valid email address.';
    formFeedback.style.color = '#d33d3d';
    return;
  }

  formFeedback.textContent = `Thank you, ${name}! Your message has been sent successfully.`;
  formFeedback.style.color = '#2d7c4d';
  contactForm.reset();
});

contactForm.addEventListener('reset', () => {
  formFeedback.textContent = '';
});

const createTask = text => {
  const li = document.createElement('li');
  const span = document.createElement('span');
  span.textContent = text;
  const removeBtn = document.createElement('button');
  removeBtn.type = 'button';
  removeBtn.textContent = '🗑';
  removeBtn.setAttribute('aria-label', 'Remove task');

  removeBtn.addEventListener('click', () => {
    li.remove();
  });

  li.appendChild(span);
  li.appendChild(removeBtn);
  return li;
};

todoForm.addEventListener('submit', event => {
  event.preventDefault();
  const taskText = todoInput.value.trim();

  if (!taskText) {
    todoInput.focus();
    return;
  }

  todoList.appendChild(createTask(taskText));
  todoInput.value = '';
  todoInput.focus();
});
