<template>
  <ul>
    <li v-for="education in educationContent" :key="education.id">
      <div class="icon">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
          <path d="M7 5V2C7 1.44772 7.44772 1 8 1H16C16.5523 1 17 1.44772 17 2V5H21C21.5523 5 22 5.44772 22 6V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V6C2 5.44772 2.44772 5 3 5H7ZM4 16V19H20V16H4ZM4 14H20V7H4V14ZM9 3V5H15V3H9ZM11 11H13V13H11V11Z"></path>
        </svg>
      </div>
      <span class="time open-sans-font text-uppercase">{{ education.year }}</span>
      <h5 class="poppins-font text-uppercase">
        {{ education.degree }}
        <span class="place open-sans-font">{{ education.institute }}</span>
      </h5>
      <p class="open-sans-font">{{ education.details }}</p>
    </li>
  </ul>
</template>

<script>
export default {
  data() {
    return {
      educationContent: [
        {
          id: 1,
          year: "2021 - ",
          degree: "BACHELOR DEGREE",
          institute: "JOHANNES KEPLER UNIVERSITY",
          details: `Artificial intelligence`,
        },
        {
          id: 2,
          year: "2016 - 2021",
          degree: "HTL",
          institute: "TGM - Technologisches Gewerbemuseum",
          details: `Matura - Industrial engineering`,
        }
      ],
    };
  },
};
</script>

<style lang="scss" scoped>
/* Optional: Adjust the size of the SVG icon */
.icon svg {
  width: 22px;
  height: 22px;
}
</style>
