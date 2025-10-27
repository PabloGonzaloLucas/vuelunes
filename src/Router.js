import { createRouter, createWebHistory } from "vue-router";
import MenuComponent from "./components/MenuComponent.vue"
import CollatzComponent from "./components/CollatzComponent.vue";
import TablaMultiplicar from "./components/TablaMultiplicar.vue"

const myRoutes = [
    {path: "/", component: MenuComponent},
    {path: "/collatz", component: CollatzComponent},
    {path: "/tabla", component: TablaMultiplicar}
]

const router = createRouter({
    history: createWebHistory(),
    routes: myRoutes
})

export default router