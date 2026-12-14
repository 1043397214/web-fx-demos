export const DEMO_CARDS = [
  {
    name: '路飞 三档',
    grade: 'C',
    rarity: 'common',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=400&h=560&q=80'
  },
  {
    name: '索隆 三刀流',
    grade: 'B',
    rarity: 'rare',
    image: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?auto=format&fit=crop&w=400&h=560&q=80'
  },
  {
    name: '路飞 尼卡',
    grade: 'A',
    rarity: 'epic',
    image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=400&h=560&q=80'
  },
  {
    name: '路飞 特大版',
    grade: 'Last',
    rarity: 'legend',
    image: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?auto=format&fit=crop&w=400&h=560&q=80'
  }
];

export function createCardEl(card, { flipped = false } = {}) {
  const el = document.createElement('div');
  el.className = `card${flipped ? ' flipped' : ''}`;
  el.dataset.rarity = card.rarity;
  el.innerHTML = `
    <div class="card-face card-back">赏</div>
    <div class="card-face card-front glow-${card.rarity}">
      <img src="${card.image}" alt="${card.name}" loading="lazy" />
      <div class="meta">
        <div class="grade color-${card.rarity}">${card.grade}赏</div>
        <div class="name">${card.name}</div>
      </div>
    </div>
  `;
  return el;
}

export function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

export function flashBurst(stage) {
  let burst = stage.querySelector('.burst');
  if (!burst) {
    burst = document.createElement('div');
    burst.className = 'burst';
    stage.appendChild(burst);
  }
  burst.classList.remove('on');
  void burst.offsetWidth;
  burst.classList.add('on');
}
