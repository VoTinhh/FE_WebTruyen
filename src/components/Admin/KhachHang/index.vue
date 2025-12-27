<template>
  <div class="card">
    <div class="card-header">
      <h4>Danh Sách Khách Hàng</h4>
    </div>
    <div class="card-body">
      <div class="table-responsive">
        <table class="table table-hover table-bordered">
          <thead>
            <tr>
              <th class="text-center align-middle">#</th>
              <th class="text-center align-middle">Họ Và Tên</th>
              <th class="text-center align-middle">Email</th>
              <th class="text-center align-middle">Trạng Thái</th>
              <th class="text-center align-middle">Kích Hoạt</th>
              <th class="text-center align-middle">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(value, index) in list" :key="index">
              <th class="text-center align-middle">{{ index + 1 }}</th>
              <td class="text-center align-middle">{{ value.ho_va_ten }}</td>
              <td class="text-center align-middle">{{ value.email }}</td>
              <td class="text-center align-middle">
                <button v-on:click="doiTrangThai(value)" v-if="value.is_block" class="btn btn-success me-1">
                  Hoạt Động
                </button>
                <button v-on:click="doiTrangThai(value)" v-else class="btn btn-warning">Tạm Dừng</button>
              </td>
              <td class="text-center align-middle">
                <button v-on:click="doiTrangThaiKichHoat(value)" v-if="value.is_active == 0"
                  class="btn btn-primary me-1">
                  Đã Kích Hoạt
                </button>
                <button v-on:click="doiTrangThaiKichHoat(value)" v-else class="btn btn-warning">Chưa Kích Hoạt</button>
              </td>
              <td class="text-center align-middle">
                <button v-on:click="Object.assign(edit_khach_hang, value)" class="btn btn-info me-1"
                  data-bs-toggle="modal" data-bs-target="#updateModal">
                  Cập Nhật
                </button>
                <button v-on:click="Object.assign(delete_khach_hang, value)" class="btn btn-danger"
                  data-bs-toggle="modal" data-bs-target="#deleteModal">
                  Xóa
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
  <!-- Modal cập nhật -->
  <div class="modal fade" id="updateModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h1 class="modal-title fs-5" id="exampleModalLabel">
            Cập Nhật Khách Hàng
          </h1>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
          <label class="mb-1 mt-2">Họ Và Tên</label>
          <input v-model="edit_khach_hang.ho_va_ten" type="text" class="form-control" />
          <label class="mb-1 mt-2">Email</label>
          <input v-model="edit_khach_hang.email" type="text" class="form-control" />
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
            Close
          </button>
          <button v-on:click="capNhatKhachHang()" type="button" class="btn btn-primary" data-bs-dismiss="modal">Cập
            Nhật</button>
        </div>
      </div>
    </div>
  </div>
  <!-- Modal xóa -->
  <div class="modal fade" id="deleteModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h1 class="modal-title fs-5" id="exampleModalLabel">
            Xóa Khách Hàng
          </h1>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body bg-warning">
          <div class="row">
            <div class="col-lg-2 mt-3">
              <i class="fa-3x fa-solid fa-circle-info"></i>
            </div>
            <div class="col-lg-10">
              <span><b>Warning</b></span><br />
              <span>Bạn có muốn xóa Tài khoản <b>{{ delete_khach_hang.ho_va_ten }}</b> này không?</span>
              <br />
              <b>Lưu ý: </b>Điều này không thể hoàn tác!
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
            Close
          </button>
          <button v-on:click="xoaKhachHang()" type="button" class="btn btn-danger" data-bs-dismiss="modal">Xóa</button>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import axios from "axios";

export default {
  data() {
    return {
      list: [],
      edit_khach_hang: {},
      delete_khach_hang: {},
    };
  },
  mounted() {
    this.loadDataKhachHang();
  },
  methods: {
    loadDataKhachHang() {
      axios
        .get("http://127.0.0.1:8000/api/admin/khach-hang/data")
        .then((res) => {
          this.list = res.data.data;
        });
    },
    capNhatKhachHang() {
      axios
        .post("http://127.0.0.1:8000/api/admin/khach-hang/update", this.edit_khach_hang)
        .then((res) => {
          if (res.data.status) {
            this.$toast.success(res.data.message);
            this.loadDataKhachHang();
          }
        })
        .catch((res) => {
          const list = Object.values(res.response.data.errors);
          list.forEach((v, i) => {
            this.$toast.error(v[0]);
          });
        })
    },
    xoaKhachHang() {
      axios
        .post('http://127.0.0.1:8000/api/admin/khach-hang/delete', this.delete_khach_hang)
        .then((res) => {
          if (res.data.status) {
            this.loadDataKhachHang();
            this.$toast.success(res.data.message);
          }
        })
        .catch((res) => {
          const list = Object.values(res.response.data.errors);
          list.forEach((v, i) => {
            this.$toast.error(v[0]);
          });
        })
    },
    doiTrangThai(value) {
      axios
        .post("http://127.0.0.1:8000/api/admin/khach-hang/change-status", value)
        .then((res) => {
          if (res.data.status) {
            this.loadDataKhachHang();
            this.$toast.success(res.data.message);
          }
        })
        .catch((res) => {
          const list = Object.values(res.response.data.errors);
          list.forEach((v, i) => {
            this.$toast.error(v[0]);
          });
        })
    },
    doiTrangThaiKichHoat(value) {
      axios
        .post("http://127.0.0.1:8000/api/admin/khach-hang/change-status-kich-hoat", value)
        .then((res) => {
          if (res.data.status) {
            this.loadDataKhachHang();
            this.$toast.success(res.data.message);
          }
        })
        .catch((res) => {
          const list = Object.values(res.response.data.errors);
          list.forEach((v, i) => {
            this.$toast.error(v[0]);
          });
        })
    },

  },
};
</script>
<style></style>