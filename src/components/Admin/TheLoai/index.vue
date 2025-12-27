<template>
    <div class="row">
        <div class="col-lg-5">
            <div class="card">
                <div class="card-header mt-2">
                    <h4>Thêm Mới Thể Loại</h4>
                </div>
                <div class="card-body">
                    <label class="mb-1 mt-2">Tên Thể Loại</label>
                    <input v-model="create.ten_the_loai" type="text" class="form-control"
                        placeholder="Nhập tên thể loại">
                    <label class="mb-1 mt-2">Slug Thể Loại</label>
                    <input v-model="create.slug_the_loai" type="text" class="form-control"
                        placeholder="Nhập slug thể loại">
                    <label class="mb-1 mt-2">Tình Trạng</label>
                    <select v-model="create.tinh_trang" class="form-control">
                        <option value="1">Hiển Thị</option>
                        <option value="0">Tạm Dừng</option>
                    </select>
                </div>
                <div class="card-footer text-end">
                    <button v-on:click="themMoi()" class="btn btn-primary">Thêm Mới</button>
                </div>
            </div>
        </div>
        <div class="col-lg-7">
            <div class="card">
                <div class="card-header mt-2">
                    <h4>Danh Sách Thể Loại</h4>
                </div>
                <div class="card-body">
                    <div class="table-responsive">
                        <table class="table table-hover table-bordered">
                            <thead>
                                <tr class="text-center align-middle">
                                    <th>#</th>
                                    <th>Tên Thể Loại</th>
                                    <th>Slug Thể Loại</th>
                                    <th>Tình Trạng</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <template v-for="(value, index) in list" :key="index">
                                    <tr class="align-middle">
                                        <th class="text-center">{{ index + 1 }}</th>
                                        <td>{{ value.ten_the_loai }}</td>
                                        <td>{{ value.slug_the_loai }}</td>
                                        <td class="text-center">
                                            <button v-on:click="doiTrangThai(value)" v-if="value.tinh_trang == 1"
                                                class="btn btn-success">Hiển Thị</button>
                                            <button v-on:click="doiTrangThai(value)" v-else class="btn btn-warning">Tạm
                                                Dừng</button>
                                        </td>
                                        <td class="text-center">
                                            <button v-on:click="Object.assign(update_the_loai, value)"
                                                class="btn btn-info me-1" data-bs-toggle="modal"
                                                data-bs-target="#updateModal">Cập Nhật</button>
                                            <button v-on:click="Object.assign(delete_the_loai, value)"
                                                class="btn btn-danger" data-bs-toggle="modal"
                                                data-bs-target="#deleteModal">Xóa</button>
                                        </td>
                                    </tr>
                                </template>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- Modal cập nhật -->
    <div class="modal fade" id="updateModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h1 class="modal-title fs-5" id="exampleModalLabel">Cập Nhật Thể Loại</h1>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <label class="mb-1 mt-2">Tên Thể Loại</label>
                    <input v-model="update_the_loai.ten_the_loai" type="text" class="form-control"
                        placeholder="Nhập tên thể loại">
                    <label class="mb-1 mt-2">Slug Thể Loại</label>
                    <input v-model="update_the_loai.slug_the_loai" type="text" class="form-control"
                        placeholder="Nhập slug thể loại">
                    <label class="mb-1 mt-2">Tình Trạng</label>
                    <select v-model="update_the_loai.tinh_trang" class="form-control">
                        <option value="1">Hiển Thị</option>
                        <option value="0">Tạm Dừng</option>
                    </select>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button v-on:click="capNhatTheLoai()" type="button" class="btn btn-primary"
                        data-bs-dismiss="modal">Cập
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
                    <h1 class="modal-title fs-5" id="exampleModalLabel">Xóa Thể Loại</h1>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body bg-warning">
                    <div class="row">
                        <div class="col-lg-2 mt-3">
                            <i class="fa-3x fa-solid fa-circle-info"></i>
                        </div>
                        <div class="col-lg-10">
                            <span><b>Warning</b></span><br>
                            <span>Bạn có muốn xóa Thể Loại <b>{{ delete_the_loai.ten_the_loai }}</b> này không?</span>
                            <br>
                            <b>Lưu ý: </b>Điều này không thể hoàn tác!
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button v-on:click="xoaTheLoai()" type="button" class="btn btn-danger"
                        data-bs-dismiss="modal">Xóa</button>
                </div>
            </div>
        </div>
    </div>
</template>
<script>

import axios from 'axios'


export default {
    data() {
        return {
            create: {
                'ten_the_loai': "",
                'slug_the_loai': "",
                'tinh_trang': "",
            },
            list: [],
            update_the_loai: {
                'ten_the_loai': "",
                'slug_the_loai': "",
                'tinh_trang': "",
            },
            delete_the_loai: {}
        }
    },
    mounted() {
        this.loadTheLoai()
    },
    methods: {
        loadTheLoai() {
            axios
                .get('http://127.0.0.1:8000/api/admin/the-loai/data')
                .then((res) => {
                    this.list = res.data.data;
                })
        },
        themMoi() {
            axios
                .post("http://127.0.0.1:8000/api/admin/the-loai/create", this.create)
                .then((res) => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        this.loadTheLoai();
                        this.create = {
                            'ten_the_loai': "",
                            'slug_the_loai': "",
                            'tinh_trang': "",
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
        xoaTheLoai() {
            axios
                .post("http://127.0.0.1:8000/api/admin/the-loai/delete", this.delete_the_loai)
                .then((res) => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        this.loadTheLoai();
                    }
                })
                .catch((res) => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                })
        },
        capNhatTheLoai() {
            axios
                .post("http://127.0.0.1:8000/api/admin/the-loai/update", this.update_the_loai)
                .then((res) => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        this.loadTheLoai();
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
                .post("http://127.0.0.1:8000/api/admin/the-loai/change-status", value)
                .then((res) => {
                    if (res.data.status) {
                        this.loadTheLoai();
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