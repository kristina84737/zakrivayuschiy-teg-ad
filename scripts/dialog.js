const saveButton = document.querySelector('.button--save');
const dialog = document.querySelector('.dialog');

saveButton.addEventListener('click', () => {
  dialog.showModal();
});
