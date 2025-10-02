function check() {
  const form = document.forms[0];
  const c1 = form.elements[0].checked;
  const c2 = form.elements[1].checked;
  const c3 = form.elements[2].checked;

  const youtubeText = document.getElementById('youtubeText');

  if (c1 && c2 && c3) {
    youtubeText.style.opacity = 1;
  } else {
    youtubeText.style.opacity = 0;
  }
}
