import { createRouter, createWebHistory } from "vue-router";

const names = ["rotate", "polt", "city", "fly", "search", "bridge", "measure"];
let routes = names.map((name) => {
  if (name === "measure") {
    return {
      path: `/${name}/:type`,
      component: () => import(`@/views/${name}.vue`),
    };
  }

  return {
    path: `/${name}`,
    component: () => import(`@/views/${name}.vue`),
  };
});

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;