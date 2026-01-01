import { createRouter, createWebHistory } from "vue-router"; // cài vue-router: npm install vue-router@next --save
import checkLoginAdmin from "./checkLoginAdmin";
import checkLoginKhachHang from "./checkLoginKhachHang";
const routes = [
  {
    path: '/',
    component: () => import('../components/Client/HomePage/homepage.vue'),
    meta: { layout: "client" }
  },
  {
    path: '/home',
    component: () => import('../components/Client/HomePage/homepage.vue'),
    meta: { layout: "client" }
  },
  {
    path: '/admin/the-loai',
    component: () => import('../components/Admin/TheLoai/index.vue')
  },
  {
    path: '/admin/chuong',
    component: () => import('../components/Admin/Chuong/index.vue')
  },
  {
    path: '/admin/truyen',
    component: () => import('../components/Admin/Truyen/index.vue')
  },
  {
    path: '/admin/khach-hang',
    component: () => import('../components/Admin/KhachHang/index.vue')
  },
  {
    path: '/admin/nhan-vien',
    component: () => import('../components/Admin/NhanVien/index.vue'),
    beforeEnter: checkLoginAdmin
  },
  {
    path: '/admin/dang-nhap',
    component: () =>
      import('../components/Admin/DangNhap/index.vue'),
    meta: { layout: "Blank" }
  },
  {
    path: '/khach-hang/dang-nhap',
    component: () =>
      import('../components/KhachHang/DangNhap/index.vue'),
    meta: { layout: "Blank" }
  },
  {
    path: '/khach-hang/dang-ky',
    component: () =>
      import('../components/KhachHang/DangKy/index.vue'),
    meta: { layout: "Blank" },
  },
  {
    path: '/chi-tiet-truyen',
    component: () =>
      import('../components/Client/ChiTietTruyen/index.vue'),
    meta: { layout: "client" },
    beforeEnter: checkLoginKhachHang
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes: routes,
});

export default router