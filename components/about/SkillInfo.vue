<template>
  <div
    ref="skillAnchor"
    class="col-6 col-md-3 mb-3 mb-sm-5"
    :key="skills.id"
    v-for="skills in skillsContent"
  >
    <div :class="`c100 ${skills.skillClass}`">
      <span>{{ skills.skillPercent }}%</span>
      <div class="slice">
        <div class="bar"></div>
        <div class="fill"></div>
      </div>
    </div>
    <h6 class="text-uppercase open-sans-font text-center mt-2 mt-sm-4">
      {{ skills.skillName }}
    </h6>
  </div>
</template>

<script setup>
import { ref, onMounted, onActivated, onBeforeUnmount } from "vue";

const skillsConfig = [
  { name: "HTML" },
  { name: "TYPESCRIPT" },
  { name: "CSS" },
  { name: "SCRUM" },
  { name: "PYTHON" },
  { name: "GITHUB & GITLAB" },
  { name: "ANGULAR" },
  { name: "REACT" },
  { name: "MATERIAL DESIGN" },
  { name: "DJANGO" },
  { name: "SQL / Postgresql", min: 60, max: 70 },
  { name: "SVELTE" },
  { name: "NODEJS" },
  { name: "DOCKER & CI/CD" },
  { name: "NX MONOREPO" },
  { name: "PowerBI", min: 50, max: 70 },
  { name: "Databricks", min: 60, max: 70 },
  { name: "Azure", min: 50, max: 60 },
];

const DEFAULT_RANGE = { min: 90, max: 99 };

const getRandomInt = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const generateSkills = (defaultPercent = null) =>
  skillsConfig.map(({ name, min = DEFAULT_RANGE.min, max = DEFAULT_RANGE.max }, index) => {
    const percent =
      defaultPercent !== null ? defaultPercent : getRandomInt(min, max);

    return {
      id: index + 1,
      skillClass: `p${percent}`,
      skillPercent: String(percent),
      skillName: name,
    };
  });

const skillsContent = ref(generateSkills(90));
const skillAnchor = ref([]);

const refreshSkills = () => {
  skillsContent.value = generateSkills();
};

let tabBtn = null;
let modalEl = null;

onMounted(() => {
  // Refresh on every browser reload or component mount
  refreshSkills();

  const el = Array.isArray(skillAnchor.value)
    ? skillAnchor.value[0]
    : skillAnchor.value;
  if (!el) return;

  // Refresh whenever the Bootstrap "About" tab is opened again
  const tabPane = el.closest(".tab-pane");
  if (tabPane?.id) {
    tabBtn = document.querySelector(`[data-bs-target="#${tabPane.id}"]`);
    tabBtn?.addEventListener("show.bs.tab", refreshSkills);
    tabBtn?.addEventListener("click", refreshSkills);
  }

  // Refresh whenever the Hero "More About Me" Bootstrap modal is opened again
  modalEl = el.closest(".modal");
  if (modalEl) {
    modalEl.addEventListener("show.bs.modal", refreshSkills);
  }
});

onActivated(() => {
  refreshSkills();
});

onBeforeUnmount(() => {
  tabBtn?.removeEventListener("show.bs.tab", refreshSkills);
  tabBtn?.removeEventListener("click", refreshSkills);
  modalEl?.removeEventListener("show.bs.modal", refreshSkills);
});
</script>

<style lang="scss" scoped></style>
