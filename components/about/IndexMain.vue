<template>
  <section class="main-content">
    <div class="container">
      <div class="row">
        <!-- Personal Info Starts -->
        <div class="col-xl-6 col-lg-5 col-12">
          <div class="row">
            <div class="col-12">
              <h3 class="text-uppercase custom-title mb-0 ft-wt-600">
                personal infos
              </h3>
            </div>
            <!-- End .col -->

            <div class="col-12 d-block d-sm-none">
              <nuxt-img
                src="assets/images/hero/img-mobile.jpg"
                class="img-fluid main-img-mobile"
                alt="about avatar"
              />
            </div>
            <!-- image for mobile menu -->

            <div class="col-12">
              <PersonalInfo />
            </div>
            <!-- End personal info -->
            <div class="col-12 mt-1">
              <a class="button" href="CV_Badjevic.pdf" download="CV_Badjevic.pdf">
                <span class="button-text">Download CV</span>
                <span class="button-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13 12H16L12 16L8 12H11V8H13V12ZM15 4H5V20H19V8H15V4ZM3 2.9918C3 2.44405 3.44749 2 3.9985 2H16L20.9997 7L21 20.9925C21 21.5489 20.5551 22 20.0066 22H3.9934C3.44476 22 3 21.5447 3 21.0082V2.9918Z"></path>
                  </svg>
                </span>
              </a>
            </div>
            <!-- End download button -->
          </div>
        </div>
        <!-- Personal Info Ends -->

        <!-- Boxes Starts -->
        <div class="col-xl-6 col-lg-7 col-12 mt-5 mt-lg-0">
          <AchievementsInfo />
        </div>
        <!-- Achievements Ends -->
      </div>
      <!-- End .row -->

      <hr class="separator" />

      <!-- Skills Starts -->
      <div class="row">
        <div class="col-12">
          <h3
            class="text-uppercase pb-4 pb-sm-5 mb-3 mb-sm-0 text-left text-sm-center custom-title ft-wt-600"
          >
            My Skills
          </h3>
        </div>
        <SkillInfo />
      </div>
      <!-- Skills Ends -->

      <hr class="separator mt-1" />

      <!-- Experience & Education Starts -->
      <div class="row">
        <div class="col-12">
          <h3
            class="text-uppercase pb-5 mb-0 text-left text-sm-center custom-title ft-wt-600"
          >
            Experience <span>&</span> Education
          </h3>
        </div>
        <div class="col-lg-6 m-15px-tb">
          <div class="resume-box">
            <ExperienceInfo />
          </div>
        </div>
        <div class="col-lg-6 m-15px-tb">
          <div class="resume-box">
            <EducationInfo />
          </div>
        </div>
      </div>
      <!-- Experience & Education Ends -->
    </div>
  </section>
</template>

<script>
import AchievementsInfo from "./AchievementsInfo";
import EducationInfo from "./EducationInfo";
import ExperienceInfo from "./ExperienceInfo";
import PersonalInfo from "./PersonalInfo";
import SkillInfo from "./SkillInfo";

export default {
  components: {
    AchievementsInfo,
    EducationInfo,
    ExperienceInfo,
    PersonalInfo,
    SkillInfo,
  },
};
</script>

<style scoped>
.button-icon svg {
  width: 26px;
  height: 26px;
}
</style>
