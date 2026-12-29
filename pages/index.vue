<template>
  <main class="yellow" :class="{ dark: darkMode }">
    <!-- Dark Mode Toggle Button (Fixed in Upper Right Corner) -->
    <button
      class="dark-mode-toggle"
      @click="toggleDarkMode"
      :class="{ 'dark-mode-active': darkMode }"
    >
      <svg
        v-if="!darkMode"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 384 512"
        class="dark-mode-icon"
      >
        <path
          d="M144.7 98.7c-21 34.1-33.1 74.3-33.1 117.3c0 98 62.8 181.4 150.4 211.7c-12.4 2.8-25.3 4.3-38.6 4.3C126.6 432 48 353.3 48 256c0-68.9 39.4-128.4 96.8-157.3zm62.1-66C91.1 41.2 0 137.9 0 256C0 379.7 100 480 223.5 480c47.8 0 92-15 128.4-40.6c1.9-1.3 3.7-2.7 5.5-4c4.8-3.6 9.4-7.4 13.9-11.4c2.7-2.4 5.3-4.8 7.9-7.3c5-4.9 6.3-12.5 3.1-18.7s-10.1-9.7-17-8.5c-3.7 .6-7.4 1.2-11.1 1.6c-5 .5-10.1 .9-15.3 1c-1.2 0-2.5 0-3.7 0l-.3 0c-96.8-.2-175.2-78.9-175.2-176c0-54.8 24.9-103.7 64.1-136c1-.9 2.1-1.7 3.2-2.6c4-3.2 8.2-6.2 12.5-9c3.1-2 6.3-4 9.6-5.8c6.1-3.5 9.2-10.5 7.7-17.3s-7.3-11.9-14.3-12.5c-3.6-.3-7.1-.5-10.7-.6c-2.7-.1-5.5-.1-8.2-.1c-3.3 0-6.5 .1-9.8 .2c-2.3 .1-4.6 .2-6.9 .4z"
        />
      </svg>
      <svg
        v-else
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 512 512"
        class="light-mode-icon"
      >
        <path
          d="M375.7 19.7c-1.5-8-6.9-14.7-14.4-17.8s-16.1-2.2-22.8 2.4L256 61.1 173.5 4.2c-6.7-4.6-15.3-5.5-22.8-2.4s-12.9 9.8-14.4 17.8l-18.1 98.5L19.7 136.3c-8 1.5-14.7 6.9-17.8 14.4s-2.2 16.1 2.4 22.8L61.1 256 4.2 338.5c-4.6 6.7-5.5 15.3-2.4 22.8s9.8 13 17.8 14.4l98.5 18.1 18.1 98.5c1.5 8 6.9 14.7 14.4 17.8s16.1 2.2 22.8-2.4L256 450.9l82.5 56.9c6.7 4.6 15.3 5.5 22.8 2.4s12.9-9.8 14.4-17.8l18.1-98.5 98.5-18.1c8-1.5 14.7-6.9 17.8-14.4s2.2-16.1-2.4-22.8L450.9 256l56.9-82.5c4.6-6.7 5.5-15.3 2.4-22.8s-9.8-12.9-17.8-14.4l-98.5-18.1L375.7 19.7zM269.6 110l65.6-45.2 14.4 78.3c1.8 9.8 9.5 17.5 19.3 19.3l78.3 14.4L402 242.4c-5.7 8.2-5.7 19 0 27.2l45.2 65.6-78.3 14.4c-9.8 1.8-17.5 9.5-19.3 19.3l-14.4 78.3L269.6 402c-8.2-5.7-19-5.7-27.2 0l-65.6 45.2-14.4-78.3c-1.8-9.8-9.5-17.5-19.3-19.3L64.8 335.2 110 269.6c5.7-8.2 5.7-19 0-27.2L64.8 176.8l78.3-14.4c9.8-1.8 17.5-9.5 19.3-19.3l14.4-78.3L242.4 110c8.2 5.7 19 5.7 27.2 0zM256 368a112 112 0 1 0 0-224 112 112 0 1 0 0 224zM192 256a64 64 0 1 1 128 0 64 64 0 1 1 -128 0z"
        />
      </svg>
    </button>

    <!-- Rest of your template remains the same -->
    <header class="header">
      <ul
        class="nav nav-tabs icon-menu d-lg-block revealator-slideup revealator-once revealator-delay1"
        id="myTab"
        role="tablist"
      >
        <li class="icon-box" role="presentation">
          <button class="active" data-bs-toggle="tab" data-bs-target="#home">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" :class="['icon-svg', { 'icon-dark': darkMode }]">
              <path d="M21 20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V9.48907C3 9.18048 3.14247 8.88917 3.38606 8.69972L11.3861 2.47749C11.7472 2.19663 12.2528 2.19663 12.6139 2.47749L20.6139 8.69972C20.8575 8.88917 21 9.18048 21 9.48907V20ZM19 19V9.97815L12 4.53371L5 9.97815V19H19Z"/>
            </svg>
            <h2>Home</h2>
          </button>
        </li>
        <!-- End icon-box -->

        <li class="icon-box" role="presentation">
          <button data-bs-toggle="tab" data-bs-target="#about">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" :class="['icon-svg', { 'icon-dark': darkMode }]">
              <path d="M4 22C4 17.5817 7.58172 14 12 14C16.4183 14 20 17.5817 20 22H18C18 18.6863 15.3137 16 12 16C8.68629 16 6 18.6863 6 22H4ZM12 13C8.685 13 6 10.315 6 7C6 3.685 8.685 1 12 1C15.315 1 18 3.685 18 7C18 10.315 15.315 13 12 13ZM12 11C14.21 11 16 9.21 16 7C16 4.79 14.21 3 12 3C9.79 3 8 4.79 8 7C8 9.21 9.79 11 12 11Z"/>
            </svg>
            <h2>About</h2>
          </button>
        </li>
        <!-- End icon-box -->

        <li class="icon-box" role="presentation">
          <button data-bs-toggle="tab" data-bs-target="#portfolio">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" :class="['icon-svg', { 'icon-dark': darkMode }]">
              <path d="M7 5V2C7 1.44772 7.44772 1 8 1H16C16.5523 1 17 1.44772 17 2V5H21C21.5523 5 22 5.44772 22 6V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V6C2 5.44772 2.44772 5 3 5H7ZM4 16V19H20V16H4ZM4 14H20V7H4V14ZM9 3V5H15V3H9ZM11 11H13V13H11V11Z"/>
            </svg>
            <h2>Portfolio</h2>
          </button>
        </li>
        <!-- End icon-box -->

        <li class="icon-box" role="presentation">
          <button data-bs-toggle="tab" data-bs-target="#contact">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" :class="['icon-svg', { 'icon-dark': darkMode }]">
              <path d="M3 3H21C21.5523 3 22 3.44772 22 4V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V4C2 3.44772 2.44772 3 3 3ZM20 7.23792L12.0718 14.338L4 7.21594V19H20V7.23792ZM4.51146 5L12.0619 11.662L19.501 5H4.51146Z"/>
            </svg>
            <h2>Contact</h2>
          </button>
        </li>
        <!-- End icon-box -->
      </ul>
    </header>
    <!-- End header -->

    <div class="tab-content tab-panel_list home" id="myTabContent">
      <!-- Start Hero content tabs -->
      <div class="tab-pane home fade show active" id="home">
        <div class="container-fluid main-container container-home p-0">
          <div class="color-block d-none d-lg-block"></div>
          <HeroBanner />
        </div>
      </div>
      <!-- End Hero content tabs -->

      <div class="tab-pane fade about" id="about">
        <div>
          <div class="title-section text-left text-sm-center">
            <h1>ABOUT <span>ME</span></h1>
            <span class="title-bg">Resume</span>
          </div>
          <!-- {/* End title */} -->
          <IndexMain />
        </div>
      </div>
      <!-- End about content tabs -->

      <div class="tab-pane fade portfolio professional" id="portfolio">
        <div
          class="title-section text-left text-sm-center"
          data-aos="fade-up"
          data-aos-duration="1200"
        >
          <h1>my <span>portfolio</span></h1>
          <span class="title-bg">works</span>
        </div>
        <!-- {/* End title */} -->
        <PortfolioInfo />
      </div>
      <!-- End portfolio content tabs -->

      <div class="tab-pane fade contact" id="contact">
        <div class="title-section text-left text-sm-center">
          <h1>get in <span>touch</span></h1>
          <span class="title-bg">contact</span>
        </div>
        <div class="container">
          <div class="row">
            <!-- {/* Left Side Starts */} -->
            <div class="col-12 col-lg-4">
              <h3 class="text-uppercase custom-title mb-0 ft-wt-600 pb-3">
                Don't be shy !
              </h3>
              <p class="open-sans-font mb-4">
                Feel free to get in touch with me. I am always open to
                discussing new projects, creative ideas or opportunities to be
                part of your visions.
              </p>
              <AddressInfo />
              <!-- {/* End Address */} -->

              <SocialInfo />
              <!-- {/* End Social */} -->
            </div>
            <!-- {/* Left Side Ends */} -->

            <!-- {/* Contact Form Starts */} -->
            <div class="col-12 col-lg-8">
              <ContactInfo />
            </div>
            <!-- {/* Contact Form Ends */} -->
          </div>
        </div>
        <!-- {/* End .container */} -->
      </div>
      <!-- End contact content tabs -->
    </div>
  </main>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { handleDarkMode } from "~/utlis/modeToggle";

useSeoMeta({
  title: "Web Dev Portfolio",
});

useHead({
  link: [
    { rel: 'icon', type: 'image/x-icon', href: 'favicon.ico' },
 ]
})

// Import components
import HeroBanner from "@/components/hero/HeroBanner.vue";
import IndexMain from "@/components/about/IndexMain.vue";
import AddressInfo from "@/components/AddressInfo.vue";
import ContactInfo from "@/components/ContactInfo.vue";
import SocialInfo from "@/components/SocialInfo.vue";
import PortfolioInfo from "@/components/portfolio/PortfolioInfo.vue";

// Dark mode state
const darkMode = ref(false);

// Function to load dark mode preference from localStorage
const loadDarkModePreference = () => {
  const savedMode = localStorage.getItem('darkMode');
  if (savedMode !== null) {
    darkMode.value = savedMode === 'true';
  }
  handleDarkMode(darkMode.value ? 'dark' : 'light');
};

// Function to save dark mode preference to localStorage
const saveDarkModePreference = () => {
  localStorage.setItem('darkMode', darkMode.value.toString());
};

// Toggle dark mode
const toggleDarkMode = () => {
  darkMode.value = !darkMode.value;
  handleDarkMode(darkMode.value ? 'dark' : 'light');
  saveDarkModePreference();
};

// Load dark mode preference when the component mounts
onMounted(() => {
  loadDarkModePreference();
});
</script>

<style lang="scss" scoped>
/* Dark Mode Toggle Button Styles */
.dark-mode-toggle {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
  background-color: #ffffff;
  border: 1px solid #ddd;
  border-radius: 25px;
  padding: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  transition: background-color 0.3s, color 0.3s;

  &:hover {
    background-color: #f0f0f0;
  }

  svg {
    width: 24px;
    height: 24px;
    fill: #333;
    transition: fill 0.3s;
  }
}

/* Dark Mode Active State */
.dark-mode-active {
  background-color: #333;
  border-color: #444;

  &:hover {
    background-color: #444;
  }

  svg {
    fill: #fff;
  }
}

/* Add dark mode styles for the rest of the app if needed */
main {
  min-height: 100vh;
}

.dark {
  background-color: #111;
  color: #ffffff;
}

main:not(.dark) {
  background-color: #ffffff;
  color: #666;
}

/* Icon SVG Styles */
.icon-svg {
  width: 24px;
  height: 24px;
  fill: #333; /* Default color for light mode */
  transition: fill 0.3s;
}

.icon-dark {
  fill: #fff; /* Color for dark mode */
}
</style>