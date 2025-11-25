const stations = [
  {
    id: 'popwave',
    name: 'PopWave',
    city: 'İstanbul',
    description: 'Güncel pop hitler ve listeler',
    category: 'pop',
    tags: ['Canlı', 'Top 40', 'Güncel'],
    bitrate: '320kbps',
    stream: 'https://samplelib.com/lib/preview/mp3/sample-6s.mp3',
    cover: 'linear-gradient(135deg, #66e0ff, #9c7bff)'
  },
  {
    id: 'rockpulse',
    name: 'RockPulse',
    city: 'İzmir',
    description: 'Modern rock ve alternatif',
    category: 'rock',
    tags: ['Rock', 'Alternatif'],
    bitrate: '256kbps',
    stream: 'https://samplelib.com/lib/preview/mp3/sample-12s.mp3',
    cover: 'linear-gradient(135deg, #ff8a5c, #ff4370)'
  },
  {
    id: 'lofirest',
    name: 'Lo-Fi Rest',
    city: 'Online',
    description: 'Lo-Fi, chill ve konsantrasyon setleri',
    category: 'chill',
    tags: ['Lo-Fi', 'Chill', 'Focus'],
    bitrate: '192kbps',
    stream: 'https://samplelib.com/lib/preview/mp3/sample-3s.mp3',
    cover: 'linear-gradient(135deg, #5ce1e6, #50c7c7)'
  },
  {
    id: 'newsline',
    name: 'NewsLine',
    city: 'Ankara',
    description: 'Güncel haberler, ekonomi ve gündem',
    category: 'news',
    tags: ['Haber', 'Canlı'],
    bitrate: '128kbps',
    stream: 'https://samplelib.com/lib/preview/mp3/sample-9s.mp3',
    cover: 'linear-gradient(135deg, #9a9cff, #4850ff)'
  },
  {
    id: 'electragroove',
    name: 'Electra Groove',
    city: 'Berlin',
    description: 'Elektronik ve house setleri',
    category: 'electronic',
    tags: ['Elektronik', 'House'],
    bitrate: '256kbps',
    stream: 'https://samplelib.com/lib/preview/mp3/sample-15s.mp3',
    cover: 'linear-gradient(135deg, #7bffb7, #00c9a7)'
  },
  {
    id: 'jazzlane',
    name: 'Jazz Lane',
    city: 'Paris',
    description: 'Çağdaş caz ve smooth seçkiler',
    category: 'chill',
    tags: ['Caz', 'Smooth'],
    bitrate: '192kbps',
    stream: 'https://samplelib.com/lib/preview/mp3/sample-6s.mp3',
    cover: 'linear-gradient(135deg, #f1c27d, #ff9f7c)'
  }
];

const stationGrid = document.getElementById('station-grid');
const filterRow = document.getElementById('filter-row');
const historyList = document.getElementById('history-list');
const playToggle = document.getElementById('play-toggle');
const playIcon = document.getElementById('play-icon');
const pauseIcon = document.getElementById('pause-icon');
const controlLabel = document.getElementById('control-label');
const audio = document.getElementById('radio-audio');
const stationNameEl = document.getElementById('station-name');
const stationCityEl = document.getElementById('station-city');
const stationTagsEl = document.getElementById('station-tags');
const stationCategoryEl = document.getElementById('station-category');
const stationCoverEl = document.getElementById('station-cover');

let currentStation = stations[0];
let history = [];

function renderTags(tags) {
  stationTagsEl.innerHTML = '';
  tags.forEach((tag) => {
    const span = document.createElement('span');
    span.className = 'tag';
    span.textContent = tag;
    stationTagsEl.appendChild(span);
  });
}

function renderPlayer(station) {
  stationNameEl.textContent = station.name;
  stationCityEl.textContent = `${station.city} · ${station.description}`;
  stationCategoryEl.textContent = station.category.toUpperCase();
  renderTags(station.tags);
  stationCoverEl.style.background = station.cover;
  audio.src = station.stream;
}

function renderStations(filter = 'all') {
  stationGrid.innerHTML = '';
  const filtered = stations.filter((station) => filter === 'all' || station.category === filter);
  filtered.forEach((station) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-header">
        <h3>${station.name}</h3>
        <span class="pill">${station.category}</span>
      </div>
      <p class="station-meta">${station.city} · ${station.description}</p>
      <div class="tags">${station.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}</div>
      <div class="station-actions">
        <button class="play-btn" data-id="${station.id}">Çal</button>
        <span class="bitrate">${station.bitrate}</span>
      </div>
    `;
    stationGrid.appendChild(card);
  });
}

function renderHistory() {
  historyList.innerHTML = '';
  if (!history.length) {
    const empty = document.createElement('li');
    empty.className = 'history-item';
    empty.innerHTML = '<span class="muted">Henüz dinlenmiş istasyon yok.</span>';
    historyList.appendChild(empty);
    return;
  }

  history.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'history-item';
    li.innerHTML = `
      <span><strong>${item.name}</strong> · ${item.city}</span>
      <button data-id="${item.id}">Tekrar Çal</button>
    `;
    historyList.appendChild(li);
  });
}

function updateHistory(station) {
  history = [station, ...history.filter((s) => s.id !== station.id)].slice(0, 6);
  renderHistory();
}

function setActiveStation(station) {
  currentStation = station;
  renderPlayer(station);
  updateHistory(station);
  playAudio();
}

function playAudio() {
  audio
    .play()
    .then(() => togglePlayState(true))
    .catch(() => togglePlayState(false));
}

function pauseAudio() {
  audio.pause();
  togglePlayState(false);
}

function togglePlayState(isPlaying) {
  playIcon.classList.toggle('hidden', isPlaying);
  pauseIcon.classList.toggle('hidden', !isPlaying);
  controlLabel.textContent = isPlaying ? 'Duraklat' : 'Oynat';
}

filterRow?.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) return;
  const filter = target.dataset.filter;
  if (!filter) return;

  document.querySelectorAll('.filter').forEach((btn) => btn.classList.remove('active'));
  target.classList.add('active');
  renderStations(filter);
});

stationGrid?.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) return;
  const stationId = target.dataset.id;
  const station = stations.find((item) => item.id === stationId);
  if (!station) return;
  setActiveStation(station);
});

historyList?.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) return;
  const stationId = target.dataset.id;
  const station = stations.find((item) => item.id === stationId);
  if (!station) return;
  setActiveStation(station);
});

playToggle?.addEventListener('click', () => {
  if (audio.paused) {
    playAudio();
  } else {
    pauseAudio();
  }
});

audio.addEventListener('ended', () => togglePlayState(false));

document.addEventListener('DOMContentLoaded', () => {
  renderStations();
  renderPlayer(currentStation);
  renderHistory();
});
