<template>
  <div class="portfolio-main">
    <div class="container">
      <!-- Tab panes -->
      <div class="portfolio-tab-content">
        <ul class="row grid justify-content-center">
          <li v-for="item in portfolios" :key="item.id">
            <figure
              data-bs-toggle="modal"
              data-bs-target="#portfolioModal"
              @click="handleBlogItem(item.id)"
            >
              <nuxt-img :src="item.img" alt="Portolio" />
              <div class="hover-content-wrapper">
                <span class="content-title">{{ item.title }}</span>
              </div>
            </figure>
          </li>
          <!-- Portfolio Item Ends -->
        </ul>
        <!-- End ul grid -->

        <!-- {/* Start portfolioModal */} -->
        <div
          class="modal fade"
          id="portfolioModal"
          tabindex="-1"
          aria-labelledby="portfolioModal"
          aria-hidden="true"
        >
          <div
            class="modal-dialog modal-dialog-centered modal-dialog-scrollable portfolio-modal"
          >
            <div class="modal-content portfolio-modal">
              <button
                class="close-modal"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <nuxt-img src="assets/images/cancel.svg" alt="close image" />
              </button>
              <!-- close modal -->
              <div class="modal-body">
                <div class="box_inner portfolio">
                  <div class="slideshow">
                    <figure>
                      <!-- {/* Project Details Starts */} -->
                      <figcaption>
                        <h3>{{ portfolio.title }}</h3>
                        <div class="row open-sans-font">
                          <div class="col-12 col-sm-6 mb-2">
                            <!-- Replaced Icon (fa-file-text-o) -->
                            <svg
                              class="pr-2"
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              style="width: 26px; height: 26px;"
                            >
                              <path
                                d="M21 8V20.9932C21 21.5501 20.5552 22 20.0066 22H3.9934C3.44495 22 3 21.556 3 21.0082V2.9918C3 2.45531 3.4487 2 4.00221 2H14.9968L21 8ZM19 9H14V4H5V20H19V9ZM8 7H11V9H8V7ZM8 11H16V13H8V11ZM8 15H16V17H8V15Z"
                              ></path>
                            </svg>
                            <span class="project-label">Project </span>:
                            <span class="ft-wt-600 uppercase">
                              {{ portfolio.project }}
                            </span>
                          </div>
                          <!-- {/* End .col */} -->

                          <div class="col-12 col-sm-6 mb-2">
                            <!-- Replaced Icon (fa-user-o) -->
                            <svg
                              class="pr-2"
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              style="width: 26px; height: 26px;"
                            >
                              <path
                                d="M4 22C4 17.5817 7.58172 14 12 14C16.4183 14 20 17.5817 20 22H18C18 18.6863 15.3137 16 12 16C8.68629 16 6 18.6863 6 22H4ZM12 13C8.685 13 6 10.315 6 7C6 3.685 8.685 1 12 1C15.315 1 18 3.685 18 7C18 10.315 15.315 13 12 13ZM12 11C14.21 11 16 9.21 16 7C16 4.79 14.21 3 12 3C9.79 3 8 4.79 8 7C8 9.21 9.79 11 12 11Z"
                              ></path>
                            </svg>
                            <span class="project-label">Client </span>:
                            <span class="ft-wt-600 uppercase">
                              {{ portfolio.client }}
                            </span>
                          </div>
                          <!-- {/* End .col */} -->

                          <div class="col-12 col-sm-6 mb-2">
                            <!-- Replaced Icon (fa-code) -->
                            <svg
                              class="pr-2"
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              style="width: 26px; height: 26px;"
                            >
                              <path
                                d="M24 12L18.3431 17.6569L16.9289 16.2426L21.1716 12L16.9289 7.75736L18.3431 6.34315L24 12ZM2.82843 12L7.07107 16.2426L5.65685 17.6569L0 12L5.65685 6.34315L7.07107 7.75736L2.82843 12ZM9.78845 21H7.66009L14.2116 3H16.3399L9.78845 21Z"
                              ></path>
                            </svg>
                            <span class="project-label">Langages </span>:
                            <span class="ft-wt-600 uppercase">
                              {{ portfolio.language }}
                            </span>
                          </div>
                          <!-- {/* End .col */} -->

                          <div class="col-12 col-sm-6 mb-2">
                            <!-- Replaced Icon (fa-external-link) -->
                            <svg
                              class="pr-2"
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              style="width: 26px; height: 26px;"
                            >
                              <path
                                d="M10 3V5H5V19H19V14H21V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V4C3 3.44772 3.44772 3 4 3H10ZM17.5858 5H13V3H21V11H19V6.41421L12 13.4142L10.5858 12L17.5858 5Z"
                              ></path>
                            </svg>
                            <span class="project-label">Preview </span>:
                            <span class="ft-wt-600 uppercase">
                              <a
                                :href="portfolio.previewLink"
                                target="_blank"
                                rel="noreferrer"
                              >
                                {{ portfolio.preview }}
                              </a>
                            </span>
                          </div>
                          <!-- {/* End .col */} -->
                        </div>
                        <!-- {/* End .row */} -->
                      </figcaption>
                      <!-- {/* Project Details Ends */} -->

                      <!-- {/*  Main Project Content Starts */} -->
                      <img :src="portfolio.img" alt="Portolio" />
                      <!-- {/* Main Project Content Ends */} -->
                    </figure>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- {/* End  portfolioModal */} -->
      </div>
    </div>
  </div>
</template>

<script>
import portfolioMixin from "@/mixin/portfolio-mixin";

export default {
  name: "FancyPortfolio",
  mixins: [portfolioMixin],
  data() {
    return {
      portfolio: {},
    };
  },
  methods: {
    handleBlogItem(id) {
      this.portfolio = this.portfolios.find((item) => item.id == id);
    },
  },
};
</script>

<style lang="scss" scoped>
#portfolioModal figcaption {
  color: #fff;
}
</style>

<style lang="scss">
body.light #portfolioModal figcaption,
main:not(.dark) #portfolioModal figcaption {
  color: #111 !important;
}
</style>
