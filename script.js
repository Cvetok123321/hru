const quiz = document.querySelector('#pig-quiz');
const result = document.querySelector('#quiz-result');

quiz.addEventListener('submit', (event) => {
  event.preventDefault();
  const answer = new FormData(quiz).get('answer');

  if (!answer) {
    result.textContent = 'Сначала выбери один вариант.';
    result.style.color = '#c96578';
    return;
  }

  if (answer === 'right') {
    result.textContent = 'Верно! Отличное обоняние помогает свиньям искать трюфели.';
    result.style.color = '#667a5b';
  } else {
    result.textContent = 'Не совсем. Подумай ещё: что помогает найти трюфель под землей?';
    result.style.color = '#c96578';
  }
});
