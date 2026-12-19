/* Campaign interactions enhance source-authored static posts and captions. */
(() => {
  'use strict';
  const page = document.querySelector('.campaign-page');
  if (!page) return;
  const mediaTemplate = page.querySelector('#campaign-media');
  const media = [...mediaTemplate.content.querySelectorAll('img')];
  const proof = page.querySelector('.cm-proof img');
  const groups = [[[0], [1], [2]], [[3]], [[4, 5], [6], [7], [8], [9], [10], [11], [12]], [[13]], [[14]]];
  const stories = [...page.querySelectorAll('[data-campaign-story]')];
  const rail = [...page.querySelectorAll('[data-campaign-post]')];
  const modal = page.querySelector('#campaign-modal');
  let post = 0;
  let image = 1; // Approved initial state: second launch visual.
  let mode = '';
  let returnFocus = null;
  const make = (tag, className, content) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content !== undefined) element.textContent = content;
    return element;
  };
  function pictures(indices, holder) {
    holder.replaceChildren(...indices.map(index => {
      return media[index].cloneNode(true);
    }));
  }
  function updateStory() {
    stories.forEach((story, index) => { story.hidden = index !== post; });
    rail.forEach((button, index) => {
      button.classList.toggle('cm-active', index === post);
      button.setAttribute('aria-pressed', String(index === post));
    });
    const story = stories[post];
    const art = story.querySelector('.cm-art');
    const indices = groups[post][image];
    art.classList.toggle('cm-pair', indices.length === 2);
    pictures(indices, art);
    story.querySelectorAll('[data-campaign-image]').forEach((button, index) => {
      button.classList.toggle('cm-sel', index === image);
    });
  }
  function show(nextMode, trigger) {
    mode = nextMode;
    if (!modal.open) returnFocus = trigger || document.activeElement;
    const story = stories[post];
    const label = story.querySelector('[data-campaign-label]').textContent;
    const hasNavigation = mode === 'photo' && groups[post].length > 1;
    const heading = mode === 'proof' ? mediaTemplate.dataset.proofLabel : label;
    const suffix = !hasNavigation ? '' : ' · ' + (post === 2
      ? (image ? mediaTemplate.dataset.stepLabel + ' ' + image : mediaTemplate.dataset.coverLabel)
      : (image + 1) + ' / ' + groups[post].length);
    modal.querySelector('[data-modal-heading]').textContent = heading + suffix;
    modal.querySelector('[data-modal-navigation]').hidden = !hasNavigation;
    let content;
    if (mode === 'caption') {
      content = make('p', 'cm-caption-view', story.querySelector('[data-campaign-caption]').textContent);
    } else {
      content = make('div', 'cm-zoom');
      if (mode === 'proof') {
        content.append(proof.cloneNode(true));
      } else {
        content.classList.toggle('cm-pair', groups[post][image].length === 2);
        pictures(groups[post][image], content);
      }
    }
    modal.querySelector('[data-modal-content]').replaceChildren(content);
    if (!modal.open) modal.showModal();
  }
  function shiftPhoto(delta) {
    image = (image + delta + groups[post].length) % groups[post].length;
    updateStory();
    show('photo');
  }
  page.addEventListener('click', event => {
    const selection = event.target.closest('[data-campaign-post]');
    if (selection) {
      post = Number(selection.dataset.campaignPost);
      image = 0;
      updateStory();
      selection.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      return;
    }
    const thumbnail = event.target.closest('[data-campaign-image]');
    if (thumbnail) {
      image = Number(thumbnail.dataset.campaignImage);
      updateStory();
      thumbnail.focus({ preventScroll: true });
      return;
    }
    const action = event.target.closest('[data-campaign-action]');
    if (!action) return;
    if (action.dataset.campaignAction === 'cover') {
      post = 0;
      image = 0;
      updateStory();
      show('photo', action);
    } else show(action.dataset.campaignAction, action);
  });
  modal.querySelector('[data-modal-previous]').addEventListener('click', () => shiftPhoto(-1));
  modal.querySelector('[data-modal-next]').addEventListener('click', () => shiftPhoto(1));
  modal.querySelector('[data-modal-close]').addEventListener('click', () => modal.close());
  modal.addEventListener('click', event => { if (event.target === modal) modal.close(); });
  modal.addEventListener('close', () => {
    modal.querySelector('[data-modal-content]').replaceChildren();
    if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
  });
  document.addEventListener('keydown', event => {
    if (!modal.open || mode !== 'photo') return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      shiftPhoto(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  updateStory();
})();
