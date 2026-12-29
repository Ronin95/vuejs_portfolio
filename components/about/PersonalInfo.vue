<template>
  <ul class="about-list list-unstyled open-sans-font">
    <li v-for="personalInfo in personalInfoContent" :key="personalInfo.id">
      <span class="title">{{ personalInfo.meta }}: </span>
      <span
        class="value d-block d-sm-inline-block d-lg-block d-xl-inline-block"
      >
        {{ personalInfo.metaInfo }}
      </span>
    </li>
  </ul>
</template>

<script>
export default {
  data() {
    return {
      personalInfoContent: [
        { id: 1, meta: "first name", metaInfo: "Nikola" },
        { id: 2, meta: "last name", metaInfo: "Badjevic" },
        { id: 3, meta: "Age", metaInfo: "" },  // Will be updated dynamically
        { id: 4, meta: "Nationality", metaInfo: "Serbian" },
        // { id: 5, meta: "Freelance", metaInfo: "Available" },
        { id: 5, meta: "Address", metaInfo: "Austria" },
        // { id: 7, meta: "phone", metaInfo: "+21621184010" },
        { id: 6, meta: "Email", metaInfo: "n.badjevic@gmail.com" },
        // { id: 9, meta: "Skype", metaInfo: "steve.milner" },
        { id: 7, meta: "Austria Working Permit", metaInfo: "Free access to the labour market"},
        { id: 8, meta: "langages", metaInfo: "German, Serbian, English, Russian" },
      ],
    };
  },
  methods: {
    calculateAge() {
      const birthDate = new Date(1995, 9, 24);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDifference = today.getMonth() - birthDate.getMonth();
      
      if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      return age;
    },
  },
  created() {
    this.personalInfoContent = this.personalInfoContent.map(item => {
      if (item.meta === "Age") {
        return { ...item, metaInfo: this.calculateAge() + " Years" };
      }
      return item;
    });
  },
};
</script>

<style lang="scss" scoped></style>
