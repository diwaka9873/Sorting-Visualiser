// ===== Sorting Visualizer — Main Application =====
// Author: Diwakar | Final Year Project
// Algorithms: Bubble Sort, Insertion Sort, Merge Sort, Quick Sort

(function () {
  'use strict';

  // ===== State =====
  let array = [];
  let arraySize = 50;
  let speed = 3;
  let selectedAlgo = 'bubble';
  let isSorting = false;
  let stopRequested = false;
  let comparisons = 0;
  let swaps = 0;
  let startTime = 0;

  // Speed mapping (delay in ms)
  const speedMap = { 1: 200, 2: 80, 3: 30, 4: 10, 5: 2 };
  const speedLabels = { 1: 'Slowest', 2: 'Slow', 3: 'Medium', 4: 'Fast', 5: 'Fastest' };

  // ===== DOM Elements =====
  const barsWrapper = document.getElementById('bars-wrapper');
  const sizeSlider = document.getElementById('size-slider');
  const speedSlider = document.getElementById('speed-slider');
  const sizeValue = document.getElementById('size-value');
  const speedValue = document.getElementById('speed-value');
  const btnGenerate = document.getElementById('btn-generate');
  const btnSort = document.getElementById('btn-sort');
  const btnStop = document.getElementById('btn-stop');
  const algoButtons = document.querySelectorAll('.algo-btn');
  const statusDot = document.querySelector('.status-dot');
  const statusText = document.getElementById('status-text');
  const metricComparisons = document.getElementById('metric-comparisons');
  const metricSwaps = document.getElementById('metric-swaps');
  const metricTime = document.getElementById('metric-time');

  // ===== Particle Background =====
  function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    const count = 60;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.4 + 0.1
      });
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99,102,241,${p.alpha})`;
        ctx.fill();
        // Draw connections
        for (let j = i + 1; j < particles.length; j++) {
          const dx = p.x - particles[j].x;
          const dy = p.y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(99,102,241,${0.06 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });
      requestAnimationFrame(draw);
    }
    draw();
  }

  // ===== Array Generation & Rendering =====
  function generateArray() {
    array = [];
    for (let i = 0; i < arraySize; i++) {
      array.push(Math.floor(Math.random() * 340) + 10);
    }
    renderBars();
    resetMetrics();
    setStatus('idle', 'Ready');
  }

  function renderBars() {
    barsWrapper.innerHTML = '';
    const maxVal = Math.max(...array);
    const containerWidth = barsWrapper.clientWidth - 16;
    const barWidth = Math.max(2, Math.floor((containerWidth / arraySize) - 2));

    array.forEach((val, i) => {
      const bar = document.createElement('div');
      bar.classList.add('bar', 'default');
      bar.style.height = `${(val / maxVal) * 100}%`;
      bar.style.width = `${barWidth}px`;
      bar.dataset.index = i;
      barsWrapper.appendChild(bar);
    });
  }

  function getBars() {
    return document.querySelectorAll('.bar');
  }

  // ===== Utility Functions =====
  function delay() {
    return new Promise(resolve => setTimeout(resolve, speedMap[speed]));
  }

  function resetMetrics() {
    comparisons = 0; swaps = 0;
    metricComparisons.textContent = '0';
    metricSwaps.textContent = '0';
    metricTime.textContent = '0ms';
  }

  function updateMetrics() {
    metricComparisons.textContent = comparisons.toLocaleString();
    metricSwaps.textContent = swaps.toLocaleString();
    metricTime.textContent = `${Date.now() - startTime}ms`;
  }

  function setStatus(type, text) {
    statusDot.className = 'status-dot ' + type;
    statusText.textContent = text;
  }

  function setBarState(bar, state) {
    bar.className = 'bar ' + state;
  }

  function swapBars(bars, i, j) {
    const tempH = bars[i].style.height;
    bars[i].style.height = bars[j].style.height;
    bars[j].style.height = tempH;
  }

  function lockUI(locked) {
    isSorting = locked;
    btnSort.disabled = locked;
    btnGenerate.disabled = locked;
    sizeSlider.disabled = locked;
    btnStop.disabled = !locked;
    algoButtons.forEach(b => b.disabled = locked);
    if (locked) {
      btnSort.style.opacity = '0.5';
      btnGenerate.style.opacity = '0.5';
    } else {
      btnSort.style.opacity = '1';
      btnGenerate.style.opacity = '1';
    }
  }

  async function markAllSorted() {
    const bars = getBars();
    for (let i = 0; i < bars.length; i++) {
      setBarState(bars[i], 'sorted');
      await new Promise(r => setTimeout(r, 8));
    }
  }

  // ===== Sorting Algorithms =====

  // --- Bubble Sort ---
  async function bubbleSort() {
    const bars = getBars();
    const n = array.length;
    for (let i = 0; i < n - 1; i++) {
      let swapped = false;
      for (let j = 0; j < n - i - 1; j++) {
        if (stopRequested) return;
        setBarState(bars[j], 'comparing');
        setBarState(bars[j + 1], 'comparing');
        comparisons++;
        updateMetrics();
        await delay();

        if (array[j] > array[j + 1]) {
          setBarState(bars[j], 'swapping');
          setBarState(bars[j + 1], 'swapping');
          [array[j], array[j + 1]] = [array[j + 1], array[j]];
          swapBars(bars, j, j + 1);
          swaps++;
          updateMetrics();
          await delay();
          swapped = true;
        }
        setBarState(bars[j], 'default');
        setBarState(bars[j + 1], 'default');
      }
      setBarState(bars[n - 1 - i], 'sorted');
      if (!swapped) break;
    }
    setBarState(bars[0], 'sorted');
  }

  // --- Insertion Sort ---
  async function insertionSort() {
    const bars = getBars();
    const n = array.length;
    setBarState(bars[0], 'sorted');

    for (let i = 1; i < n; i++) {
      if (stopRequested) return;
      let key = array[i];
      let keyHeight = bars[i].style.height;
      setBarState(bars[i], 'comparing');
      await delay();

      let j = i - 1;
      while (j >= 0 && array[j] > key) {
        if (stopRequested) return;
        comparisons++;
        setBarState(bars[j], 'swapping');
        array[j + 1] = array[j];
        bars[j + 1].style.height = bars[j].style.height;
        swaps++;
        updateMetrics();
        await delay();
        setBarState(bars[j], 'sorted');
        setBarState(bars[j + 1], 'default');
        j--;
      }
      if (j >= 0) { comparisons++; updateMetrics(); }
      array[j + 1] = key;
      bars[j + 1].style.height = keyHeight;
      setBarState(bars[j + 1], 'sorted');

      // Mark all up to i as sorted
      for (let k = 0; k <= i; k++) setBarState(bars[k], 'sorted');
    }
  }

  // --- Merge Sort ---
  async function mergeSort() {
    await mergeSortHelper(0, array.length - 1);
  }

  async function mergeSortHelper(left, right) {
    if (left >= right || stopRequested) return;
    const mid = Math.floor((left + right) / 2);
    await mergeSortHelper(left, mid);
    await mergeSortHelper(mid + 1, right);
    await merge(left, mid, right);
  }

  async function merge(left, mid, right) {
    const bars = getBars();
    const leftArr = array.slice(left, mid + 1);
    const rightArr = array.slice(mid + 1, right + 1);
    let i = 0, j = 0, k = left;

    while (i < leftArr.length && j < rightArr.length) {
      if (stopRequested) return;
      comparisons++;
      setBarState(bars[k], 'comparing');
      await delay();

      if (leftArr[i] <= rightArr[j]) {
        array[k] = leftArr[i];
        i++;
      } else {
        array[k] = rightArr[j];
        j++;
        swaps++;
      }
      const maxVal = Math.max(...array);
      bars[k].style.height = `${(array[k] / maxVal) * 100}%`;
      setBarState(bars[k], 'swapping');
      updateMetrics();
      await delay();
      setBarState(bars[k], 'default');
      k++;
    }

    while (i < leftArr.length) {
      if (stopRequested) return;
      array[k] = leftArr[i];
      const maxVal = Math.max(...array);
      bars[k].style.height = `${(array[k] / maxVal) * 100}%`;
      setBarState(bars[k], 'swapping');
      await delay();
      setBarState(bars[k], 'default');
      i++; k++;
    }

    while (j < rightArr.length) {
      if (stopRequested) return;
      array[k] = rightArr[j];
      const maxVal = Math.max(...array);
      bars[k].style.height = `${(array[k] / maxVal) * 100}%`;
      setBarState(bars[k], 'swapping');
      await delay();
      setBarState(bars[k], 'default');
      j++; k++;
    }
  }

  // --- Quick Sort ---
  async function quickSort() {
    await quickSortHelper(0, array.length - 1);
  }

  async function quickSortHelper(low, high) {
    if (low >= high || stopRequested) return;
    const pi = await partition(low, high);
    if (stopRequested) return;
    const bars = getBars();
    setBarState(bars[pi], 'sorted');
    await quickSortHelper(low, pi - 1);
    await quickSortHelper(pi + 1, high);
  }

  async function partition(low, high) {
    const bars = getBars();
    const pivot = array[high];
    setBarState(bars[high], 'pivot');
    let i = low - 1;

    for (let j = low; j < high; j++) {
      if (stopRequested) return -1;
      setBarState(bars[j], 'comparing');
      comparisons++;
      updateMetrics();
      await delay();

      if (array[j] < pivot) {
        i++;
        [array[i], array[j]] = [array[j], array[i]];
        swapBars(bars, i, j);
        swaps++;
        updateMetrics();
        setBarState(bars[i], 'swapping');
        await delay();
        if (i !== j) setBarState(bars[i], 'default');
      }
      setBarState(bars[j], 'default');
    }

    [array[i + 1], array[high]] = [array[high], array[i + 1]];
    swapBars(bars, i + 1, high);
    swaps++;
    updateMetrics();
    setBarState(bars[high], 'default');
    setBarState(bars[i + 1], 'sorted');

    return i + 1;
  }

  // ===== Sort Dispatcher =====
  async function startSort() {
    if (isSorting) return;
    lockUI(true);
    stopRequested = false;
    resetMetrics();
    startTime = Date.now();
    setStatus('sorting', `Running ${getAlgoName(selectedAlgo)}...`);

    // Reset bar states
    getBars().forEach(b => setBarState(b, 'default'));

    switch (selectedAlgo) {
      case 'bubble': await bubbleSort(); break;
      case 'insertion': await insertionSort(); break;
      case 'merge': await mergeSort(); break;
      case 'quick': await quickSort(); break;
    }

    updateMetrics();
    if (!stopRequested) {
      await markAllSorted();
      setStatus('done', 'Sorting Complete!');
    } else {
      setStatus('idle', 'Stopped');
    }
    lockUI(false);
  }

  function getAlgoName(key) {
    const names = { bubble: 'Bubble Sort', insertion: 'Insertion Sort', merge: 'Merge Sort', quick: 'Quick Sort' };
    return names[key] || key;
  }

  // ===== Event Listeners =====
  sizeSlider.addEventListener('input', (e) => {
    arraySize = parseInt(e.target.value);
    sizeValue.textContent = arraySize;
    if (!isSorting) generateArray();
  });

  speedSlider.addEventListener('input', (e) => {
    speed = parseInt(e.target.value);
    speedValue.textContent = speedLabels[speed];
  });

  algoButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (isSorting) return;
      algoButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedAlgo = btn.dataset.algo;
    });
  });

  btnGenerate.addEventListener('click', () => { if (!isSorting) generateArray(); });
  btnSort.addEventListener('click', startSort);
  btnStop.addEventListener('click', () => { stopRequested = true; });

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (link) {
        if (scrollY >= top && scrollY < top + height) {
          document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  });

  // ===== Initialize =====
  initParticles();
  generateArray();
})();
