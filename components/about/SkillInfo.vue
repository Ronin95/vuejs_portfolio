<template>
  <div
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

<script>
export default {
  data() {
    return {
      skillsContent: [
        { id: 1, skillClass: "p94", skillPercent: "94", skillName: "HTML" },
        { id: 2, skillClass: "p92", skillPercent: "92", skillName: "TYPESCRIPT" },
        { id: 3, skillClass: "p97", skillPercent: "97", skillName: "CSS" },
        { id: 4, skillClass: "p43", skillPercent: "43", skillName: "SCRUM" },
        { id: 5, skillClass: "p95", skillPercent: "95", skillName: "PYTHON" },
        { id: 6, skillClass: "p68", skillPercent: "68", skillName: "GITHUB & GITLAB" },
        { id: 7, skillClass: "p89", skillPercent: "89", skillName: "ANGULAR" },
        { id: 8, skillClass: "p77", skillPercent: "77", skillName: "REACT" },
        { id: 9, skillClass: "p96", skillPercent: "96", skillName: "MATERIAL DESIGN" },
        { id: 10, skillClass: "p56", skillPercent: "56", skillName: "DJANGO" },
        { id: 11, skillClass: "p42", skillPercent: "42", skillName: "SQL / Postgresql" },
        { id: 12, skillClass: "p67", skillPercent: "67", skillName: "SVELTE" },
        { id: 13, skillClass: "p87", skillPercent: "87", skillName: "NODEJS" },
        { id: 14, skillClass: "p34", skillPercent: "34", skillName: "DOCKER & CI/CD" },
        { id: 15, skillClass: "p51", skillPercent: "51", skillName: "NX MONOREPO" }
      ],
    };
  },
};
</script>

<style lang="scss" scoped></style>
