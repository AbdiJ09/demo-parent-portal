<template>
  <div class="progress-view">
    <div class="header-row">
      <div>
        <h1 class="serif">Progress & Reports</h1>
        <p class="subtitle">Daily performance trends and shared reports for {{ activeChild.name }}.</p>
      </div>
      <div class="view-toggle tabs">
        <button :class="{ active: currentTab === 'graph' }" @click="currentTab = 'graph'">Trend Graphs</button>
        <button :class="{ active: currentTab === 'reports' }" @click="currentTab = 'reports'">Clinical Reports</button>
      </div>
    </div>

    <!-- Trend Graphs Tab -->
    <div v-if="currentTab === 'graph'" class="graph-container">
      <div class="graph-layout">
        <!-- Main Graph Card -->
        <div class="card main-graph-card">
          <div class="graph-header">
            <div>
              <h3 class="serif">{{ activeChild.program }} Overview</h3>
              <p class="trend-direction">Trend is {{ trendDirection }}</p>
            </div>
            <div class="dataset-switcher tabs">
              <button 
                v-for="d in datasets" 
                :key="d.id"
                :class="{ active: activeDataset === d.id }"
                @click="activeDataset = d.id"
              >
                {{ d.label }}
              </button>
            </div>
          </div>

          <!-- Dynamic SVG Graph -->
          <div class="svg-container">
            <svg viewBox="0 0 600 240" class="progress-svg">
              <!-- Grid lines -->
              <line x1="40" y1="30" x2="560" y2="30" stroke="#F0EEF8" stroke-width="1" />
              <line x1="40" y1="80" x2="560" y2="80" stroke="#F0EEF8" stroke-width="1" />
              <line x1="40" y1="130" x2="560" y2="130" stroke="#F0EEF8" stroke-width="1" />
              <line x1="40" y1="180" x2="560" y2="180" stroke="#F0EEF8" stroke-width="1" />

              <!-- Y-Axis Labels -->
              <text x="30" y="34" font-size="10" fill="#9A93AD" text-anchor="end">{{ yAxisMax }}</text>
              <text x="30" y="109" font-size="10" fill="#9A93AD" text-anchor="end">{{ Math.round(yAxisMax / 2) }}</text>
              <text x="30" y="184" font-size="10" fill="#9A93AD" text-anchor="end">0</text>

              <!-- Filled Area -->
              <path :d="areaPath" fill="url(#graphAreaGrad)" />

              <!-- Line Path -->
              <path :d="linePath" fill="none" stroke="var(--color-evergreen)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />

              <!-- Data Points (circles) -->
              <circle 
                v-for="(pt, idx) in points" 
                :key="idx" 
                :cx="pt.x" 
                :cy="pt.y" 
                :r="idx === points.length - 1 ? 6 : 4" 
                :fill="idx === points.length - 1 ? 'var(--color-blossom)' : 'var(--color-evergreen)'" 
                stroke="#fff" 
                stroke-width="2" 
              />

              <!-- X-Axis Labels -->
              <text 
                v-for="(w, idx) in progressData.weeks" 
                :key="w" 
                :x="40 + idx * xStep" 
                y="215" 
                font-size="10.5" 
                fill="#9A93AD" 
                text-anchor="middle"
              >
                {{ w }}
              </text>

              <!-- Gradients -->
              <defs>
                <linearGradient id="graphAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#5A4BD4" stop-opacity="0.22" />
                  <stop offset="100%" stop-color="#5A4BD4" stop-opacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        <!-- In Plain Words Explanation Card -->
        <div class="card explanation-card">
          <h3 class="serif">In Plain Words</h3>
          <p class="explanation-text" v-html="explanationHTML"></p>
          <div class="note-box green">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>
            </svg>
            <div>
              Cumulative trials graph visualizes total learning repetitions completed over time.
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Clinical Reports Tab -->
    <div v-else class="reports-container card">
      <div class="reports-header">
        <h3 class="serif">Published Reports</h3>
        <p class="reports-intro">These evaluation reports are prepared by clinical supervisors and shared directly for parent review.</p>
      </div>

      <div class="reports-list">
        <div v-for="r in reports" :key="r.id" class="ritem">
          <div class="rico">{{ r.type }}</div>
          <div class="rinfo">
            <div class="report-title-row">
              <b>{{ r.title }}</b>
              <span v-if="r.shared" class="badge-shared">Shared with Parent</span>
              <span v-if="r.preparing" class="badge-preparing">Preparing</span>
            </div>
            <span>{{ r.date }} · Published by {{ r.by }}</span>
          </div>
          <div class="aside">
            <button 
              v-if="r.downloadable" 
              class="btn btn-ghost btn-sm" 
              @click="downloadReport(r)"
            >
              Download PDF
            </button>
            <button v-else-if="r.preparing" class="btn btn-ghost btn-sm" disabled style="opacity: 0.5;">
              In Progress
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { activeChild, showToast } from '../data/state';
import { progressData, reports } from '../data/mockData';

const currentTab = ref('graph');
const activeDataset = ref('percentage');

const datasets = [
  { id: 'percentage', label: 'Success %' },
  { id: 'frequency', label: 'Frequency' },
  { id: 'cumulative', label: 'Cumulative Trials' }
];

const yAxisMax = computed(() => {
  if (activeDataset.value === 'percentage') return 100;
  if (activeDataset.value === 'frequency') return 20;
  return 80;
});

const trendDirection = computed(() => {
  if (activeDataset.value === 'cumulative') return 'climbing ↗';
  return 'improving ↗';
});

const xStep = computed(() => {
  return (560 - 40) / (progressData.weeks.length - 1);
});

const points = computed(() => {
  const data = progressData[activeDataset.value];
  const maxVal = yAxisMax.value;
  return data.map((val, idx) => {
    const x = 40 + idx * xStep.value;
    // Map maxVal to y=30, 0 to y=180
    const y = 180 - (val / maxVal) * (180 - 30);
    return { x, y };
  });
});

const linePath = computed(() => {
  if (points.value.length === 0) return '';
  return points.value.reduce((acc, pt, idx) => {
    return acc + (idx === 0 ? `M ${pt.x} ${pt.y}` : ` L ${pt.x} ${pt.y}`);
  }, '');
});

const areaPath = computed(() => {
  if (points.value.length === 0) return '';
  const first = points.value[0];
  const last = points.value[points.value.length - 1];
  return `${linePath.value} L ${last.x} 180 L ${first.x} 180 Z`;
});

const explanationHTML = computed(() => {
  if (activeDataset.value === 'percentage') {
    return `During the last 8 weeks, <b>${activeChild.value.name}</b>'s overall target success rate has steadily improved from <b>18%</b> to <b>88%</b>.<br><br>Transitions have reached near-mastery levels, and joint-attention thresholds now exceed 15 minutes.`;
  }
  if (activeDataset.value === 'frequency') {
    return `Average daily frequency of independent mands (spontaneous requests) has increased from <b>3</b> to <b>15</b> times per session.<br><br>The use of vocalizations for prompting transitions is now highly consistent.`;
  }
  return `Total cumulative trials completed across all programs reached <b>66</b> by Week 8.<br><br>Increased density of teaching opportunities has accelerated target acquisition rates.`;
});

function downloadReport(r) {
  showToast('Downloading Report', `${r.title} PDF download initiated.`);
}
</script>

<style scoped>
.progress-view {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.header-row h1 {
  font-size: 26px;
  margin: 0;
}
.subtitle {
  color: var(--color-muted);
  font-size: 14.5px;
  margin: 4px 0 0;
}

.graph-layout {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 20px;
}
@media (max-width: 900px) {
  .graph-layout {
    grid-template-columns: 1fr;
  }
}

.graph-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
}
.graph-header h3 {
  margin: 0;
  font-size: 18px;
}
.trend-direction {
  font-size: 12.5px;
  color: var(--color-evergreen-700);
  font-weight: 700;
  margin: 2px 0 0;
  text-transform: uppercase;
  letter-spacing: 0.02em;
}

.svg-container {
  width: 100%;
  overflow: hidden;
}
.progress-svg {
  width: 100%;
  height: auto;
}

.explanation-card {
  display: flex;
  flex-direction: column;
}
.explanation-card h3 {
  margin: 0 0 12px;
  font-size: 18px;
}
.explanation-text {
  font-size: 14px;
  line-height: 1.6;
  color: var(--color-muted);
  margin: 0 0 16px;
  flex: 1;
}

.reports-header {
  border-bottom: 1px solid var(--color-line);
  padding-bottom: 12px;
  margin-bottom: 8px;
}
.reports-header h3 {
  margin: 0;
  font-size: 18px;
}
.reports-intro {
  margin: 4px 0 0;
  font-size: 14px;
  color: var(--color-muted);
}

.report-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
}
.badge-shared {
  background: var(--color-evergreen-soft);
  color: var(--color-evergreen-700);
  font-size: 10.5px;
  font-weight: 700;
  padding: 1px 7px;
  border-radius: 12px;
}
.badge-preparing {
  background: var(--color-amber-soft);
  color: var(--color-amber);
  font-size: 10.5px;
  font-weight: 700;
  padding: 1px 7px;
  border-radius: 12px;
}
</style>
