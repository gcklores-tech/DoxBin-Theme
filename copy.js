// Click to copy for .content-area pre
document.addEventListener('click', function(e) {
  const pre = e.target.closest('.content-area pre');
  if (!pre) return;

  const text = pre.innerText || pre.textContent;

  navigator.clipboard.writeText(text).then(() => {
    pre.classList.add('copied');
    setTimeout(() => pre.classList.remove('copied'), 1500);
  }).catch(err => {
    console.error('Copy failed:', err);
    // Fallback
    const range = document.createRange();
    range.selectNode(pre);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    document.execCommand('copy');
    window.getSelection().removeAllRanges();
    pre.classList.add('copied');
    setTimeout(() => pre.classList.remove('copied'), 1500);
  });
});