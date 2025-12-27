<template>
    <div class="card">
        <div class="card-header">
            <div class="d-flex justify-content-between mt-2">
                <span>
                    <h4><b>DANH SÁCH NHÂN VIÊN</b></h4>
                </span>
                <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#ThemMoi">Thêm Mới</button>
            </div>
        </div>
        <div class="card-body">
            <div class="table-responsive">
                <table class="table table-hover table-bordered">
                    <thead>
                        <tr>
                            <th class="text-center align-middle">#</th>
                            <th class="text-center align-middle">Họ Và Tên</th>
                            <th class="text-center align-middle">Email</th>
                            <th class="text-center align-middle">Tình Trạng</th>
                            <th class="text-center align-middle">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="(value, index) in list_nhan_vien" :key="index">
                            <td class="text-center align-middle">{{ index + 1 }}</td>
                            <td class="text-center align-middle">{{ value.ho_va_ten }}</td>
                            <td class="text-center align-middle">
                                {{ value.email }}
                            </td>
                            <td class="text-center align-middle">
                                <button v-on:click="doiTrangThai(value)" v-if="value.is_block == 0"
                                    class="btn btn-success me-1">Hoạt Động</button>
                                <button v-on:click="doiTrangThai(value)" v-else class="btn btn-warning ">Tạm
                                    Dừng</button>
                            </td>
                            <td class="text-center align-middle">
                                <button v-on:click="Object.assign(edit_nhan_vien, value)" class="btn btn-primary me-1"
                                    data-bs-toggle="modal" data-bs-target="#capNhat">Cập Nhật</button>
                                <button v-on:click="Object.assign(delete_nhan_vien, value)" class="btn btn-danger "
                                    data-bs-toggle="modal" data-bs-target="#xoa">Xóa</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <!-- Modal thêm mới -->
            <div class="modal fade" id="ThemMoi" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h1 class="modal-title fs-5" id="exampleModalLabel">Thêm Mới Nhân Viên</h1>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <div class="col-lg-12">
                                <label class="mb-1 mt-2">Họ Và Tên</label>
                                <input v-model="create.ho_va_ten" type="text" class="form-control"
                                    placeholder="Nhập Họ Và Tên">
                            </div>
                            <div class="col-lg-12">
                                <label class="mb-1 mt-2">Email</label>
                                <input v-model="create.email" type="text" class="form-control" placeholder="Nhập Email">
                            </div>
                            <div class="col-lg-12">
                                <label class="mb-1 mt-2">Password</label>
                                <input v-model="create.password" type="text" class="form-control"
                                    placeholder="Nhập Password">
                            </div>
                            <div class="col-lg-12">
                                <label class="mb-1 mt-2">Tình Trạng</label>
                                <select v-model="create.is_block" class="form-control">
                                    <option value="0">Hoạt Động</option>
                                    <option value="1">Tạm Dừng</option>
                                </select>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button v-on:click="themMoiNhanVien()" type="button" class="btn btn-primary"
                                data-bs-dismiss="modal">Thêm Mới</button>
                        </div>
                    </div>
                </div>
            </div>
            <!-- Modal cập nhật -->
            <div class="modal fade" id="capNhat" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h1 class="modal-title fs-5" id="exampleModalLabel">Cập Nhật Nhân Viên</h1>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <div class="col-lg-12">
                                <label class="mb-1 mt-2">Họ Và Tên</label>
                                <input v-model="edit_nhan_vien.ho_va_ten" type="text" class="form-control"
                                    placeholder="Nhập Họ Và Tên">
                            </div>
                            <div class="col-lg-12">
                                <label class="mb-1 mt-2">Email</label>
                                <input v-model="edit_nhan_vien.email" type="text" class="form-control"
                                    placeholder="Nhập Email">
                            </div>
                            <div class="col-lg-12">
                                <label class="mb-1 mt-2">Password</label>
                                <input v-model="edit_nhan_vien.password" type="text" class="form-control"
                                    placeholder="Nhập Password">
                            </div>
                            <div class="col-lg-12">
                                <label class="mb-1 mt-2">Tình Trạng</label>
                                <select v-model="edit_nhan_vien.is_block" class="form-control">
                                    <option value="0">Hoạt Động</option>
                                    <option value="1">Tạm Dừng</option>
                                </select>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button v-on:click="capNhatNhanVien()" type="button" class="btn btn-primary"
                                data-bs-dismiss="modal">Cập Nhật</button>
                        </div>
                    </div>
                </div>
            </div>
            <!-- Modal xóa -->
            <div class="modal fade" id="xoa" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h1 class="modal-title fs-5" id="exampleModalLabel">Xóa Nhân Viên</h1>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body bg-warning">
                            <div class="row">
                                <div class="col-lg-2 mt-3">
                                    <i class="fa-3x fa-solid fa-circle-info"></i>
                                </div>
                                <div class="col-lg-10">
                                    <span><b>Warning</b></span><br>
                                    <span>Bạn có muốn xóa Nhân Viên <b> {{ delete_nhan_vien.ho_va_ten }}</b> này
                                        không?</span>
                                    <br>
                                    <b>Lưu ý: </b>Điều này không thể hoàn tác!
                                </div>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button v-on:click="xoaNhanVien()" type="button" class="btn btn-danger"
                                data-bs-dismiss="modal">Xóa</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
import axios from 'axios';
export default {
    data() {
        return {
            create: {},
            edit_nhan_vien: {

            },
            delete_nhan_vien: {},
            list_nhan_vien: []
        }
    },
    mounted() {
        this.loadNhanVien();
    },
    methods: {
        loadNhanVien() {
            axios
                .get('http://127.0.0.1:8000/api/admin/nhan-vien/data', {
                    headers: {
                        Authorization: 'Bearer ' + localStorage.getItem('key_admin')
                    }
                })
                .then((res) => {
                    this.list_nhan_vien = res.data.data;
                })
        },
        themMoiNhanVien() {
            axios
                .post("http://127.0.0.1:8000/api/admin/nhan-vien/create", this.create, {
                    headers: {
                        Authorization: 'Bearer ' + localStorage.getItem('key_admin')
                    }
                })
                .then((res) => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        this.loadNhanVien();
                        this.create = {

                        }
                    }
                })
                .catch((res) => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                })
        },
        xoaNhanVien() {
            axios
                .post("http://127.0.0.1:8000/api/admin/nhan-vien/delete", this.delete_nhan_vien, {
                    headers: {
                        Authorization: 'Bearer ' + localStorage.getItem('key_admin')
                    }
                })
                .then((res) => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        this.loadNhanVien();
                    }
                })
                .catch((res) => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                })
        },
        capNhatNhanVien() {
            axios
                .post("http://127.0.0.1:8000/api/admin/nhan-vien/update", this.edit_nhan_vien, {
                    headers: {
                        Authorization: 'Bearer ' + localStorage.getItem('key_admin')
                    }
                })
                .then((res) => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        this.loadNhanVien();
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
                .post("http://127.0.0.1:8000/api/admin/nhan-vien/change-status", value, {
                    headers: {
                        Authorization: 'Bearer ' + localStorage.getItem('key_admin')
                    }
                })
                .then((res) => {
                    if (res.data.status) {
                        this.loadNhanVien();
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
}
</script>
<style></style>