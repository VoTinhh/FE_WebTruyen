<template>
    <div class="card">
        <div class="card-header">
            <div class="row">
                <div class="col-lg-6 mt-2">
                    <h4>Danh Sách Truyện</h4>
                </div>
                <div class="col-lg-6 text-end">
                    <button class="btn btn-outline-primary" data-bs-toggle="modal" data-bs-target="#addModal">Thêm
                        Mới</button>
                </div>
            </div>
        </div>
        <div class="card-body">
            <div class="table-responsive">
                <table class="table table-hover table-bordered">
                    <thead>
                        <tr>
                            <th class="text-center align-middle">#</th>
                            <th class="text-center align-middle">Tên Truyện</th>
                            <th class="text-center align-middle">Slug Truyện</th>
                            <th class="text-center align-middle">Thể Loại</th>
                            <th class="text-center align-middle">Tác Gỉa</th>
                            <th class="text-center align-middle">Hình Ảnh</th>
                            <th class="text-center align-middle">Năm Phát Hành</th>
                            <th class="text-center align-middle">Mô Tả</th>
                            <th class="text-center align-middle">Tình Trạng</th>
                            <th class="text-center align-middle">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <template v-for="(value, index) in list" :key="index">
                            <tr class="align-middle">
                                <th class="text-center align-middle">{{ index + 1 }}</th>
                                <td class="text-center align-middle">{{ value.ten_truyen }}</td>
                                <td class="text-center align-middle">{{ value.slug_truyen }}</td>
                                <td class="text-center align-middle">
                                    <span v-if="value.id_the_loai == 1">Action</span>
                                    <span v-else-if="value.id_the_loai == 2">Adventure</span>
                                    <span v-else-if="value.id_the_loai == 3">Ma quỷ</span>
                                    <span v-else>Anime</span>
                                </td>
                                <td class="text-center align-middle">{{ value.tac_gia }}</td>
                                <td class="text-center align-middle">
                                    <img :src="value.hinh_anh" class="img-fluid" style="width: 140px;">
                                </td>
                                <td class="text-center align-middle">{{ value.nam_phat_hanh }}</td>
                                <td v-on:click="Object.assign(mo_ta_truyen, value)" class="text-center align-middle"
                                    data-bs-toggle="modal" data-bs-target="#MotaModal"><i
                                        class="fa-2x fa-solid fa-circle-info text-success"></i></td>
                                <td class="text-center align-middle">
                                    <button v-on:click="doiTrangThai(value)" v-if="value.tinh_trang == 1" class="btn btn-success">Hiển Thị</button>
                                    <button v-on:click="doiTrangThai(value)" v-else class="btn btn-warning">Tạm Dừng</button>
                                </td>
                                <td class="text-center align-middle">
                                    <button v-on:click="Object.assign(update_truyen, value)" class="btn btn-info me-1"
                                        data-bs-toggle="modal" data-bs-target="#updateModal">Cập Nhật</button>
                                    <button v-on:click="Object.assign(delete_truyen, value)" class="btn btn-danger"
                                        data-bs-toggle="modal" data-bs-target="#deleteModal">Xóa</button>
                                </td>
                            </tr>
                        </template>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
    <!-- Modal mô tả -->
    <div class="modal fade" id="MotaModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h1 class="modal-title fs-5" id="exampleModalLabel">Mô Tả</h1>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <b> {{ mo_ta_truyen.mo_ta }}</b>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                </div>
            </div>
        </div>
    </div>
    <!-- Modal thêm mới -->
    <div class="modal fade" id="addModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-xl">
            <div class="modal-content">
                <div class="modal-header">
                    <h1 class="modal-title fs-5" id="exampleModalLabel">Thêm Mới Truyện</h1>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <div class="row">
                        <div class="col-lg-6">
                            <label class="mb-1 mt-2">Tên Truyện</label>
                            <input v-model="create.ten_truyen" type="text" class="form-control"
                                placeholder="Nhập tên truyện">
                        </div>
                        <div class="col-lg-6">
                            <label class="mb-1 mt-2">Slug Truyện</label>
                            <input v-model="create.slug_truyen" type="text" class="form-control"
                                placeholder="Nhập slug truyện">
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-lg-6">
                            <label class="mb-1 mt-2">Hình Ảnh</label>
                            <input v-model="create.hinh_anh" type="text" class="form-control"
                                placeholder="Nhập hình ảnh">
                        </div>
                        <div class="col-lg-6">
                            <label class="mb-1 mt-2">Tác Gỉa</label>
                            <input v-model="create.tac_gia" type="text" class="form-control" placeholder="Nhập tác giả">
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-lg-6">
                            <label class="mb-1 mt-2">Năm Phát Hành</label>
                            <input v-model="create.nam_phat_hanh" type="text" class="form-control"
                                placeholder="Nhập năm phát hành">
                        </div>
                        <div class="col-lg-6">
                            <label class="mb-1 mt-2">Thể Loại</label>
                            <select v-model="create.id_the_loai" class="form-control">
                                <option value="1">Action</option>
                                <option value="2">Kinh Dị</option>
                                <option value="3">Ma quỷ</option>
                                <option value="4">Romance</option>
                            </select>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-lg-6">
                            <label class="mb-1 mt-2">Tình Trạng</label>
                            <select v-model="create.tinh_trang" class="form-control">
                                <option value="1">Hiển Thị</option>
                                <option value="0">Tạm Dừng</option>
                            </select>
                        </div>
                        <div class="col-lg-6">
                            <label class="mb-1 mt-2">Mô Tả</label>
                            <textarea v-model="create.mo_ta" style="height: 200px" class="form-control"
                                aria-label="With textarea"></textarea>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button v-on:click="themMoiTheLoai()" type="button" class="btn btn-primary" data-bs-dismiss="modal">Thêm Mới</button>
                </div>
            </div>
        </div>
    </div>
    <!-- Modal cập nhật -->
    <div class="modal fade" id="updateModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-xl">
            <div class="modal-content">
                <div class="modal-header">
                    <h1 class="modal-title fs-5" id="exampleModalLabel">Cập Nhật Truyện</h1>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <div class="row">
                        <div class="col-lg-6">
                            <label class="mb-1 mt-2">Tên Truyện</label>
                            <input v-model="update_truyen.ten_truyen" type="text" class="form-control"
                                placeholder="Nhập tên truyện">
                        </div>
                        <div class="col-lg-6">
                            <label class="mb-1 mt-2">Slug Truyện</label>
                            <input v-model="update_truyen.slug_truyen" type="text" class="form-control"
                                placeholder="Nhập slug truyện">
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-lg-6">
                            <label class="mb-1 mt-2">Hình Ảnh</label>
                            <input v-model="update_truyen.hinh_anh" type="text" class="form-control"
                                placeholder="Nhập hình ảnh">
                        </div>
                        <div class="col-lg-6">
                            <label class="mb-1 mt-2">Tác Gỉa</label>
                            <input v-model="update_truyen.tac_gia" type="text" class="form-control"
                                placeholder="Nhập tác giả">
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-lg-6">
                            <label class="mb-1 mt-2">Năm Phát Hành</label>
                            <input v-model="update_truyen.nam_phat_hanh" type="text" class="form-control"
                                placeholder="Nhập năm phát hành">
                        </div>
                        <div class="col-lg-6">
                            <label class="mb-1 mt-2">Thể Loại</label>
                            <select v-model="update_truyen.id_the_loai" class="form-control">
                                <option value="1">Action</option>
                                <option value="2">Adventure</option>
                                <option value="3">Lãng Mạn</option>
                                <option value="4">Romance</option>
                            </select>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-lg-6">
                            <label class="mb-1 mt-2">Tình Trạng</label>
                            <select v-model="update_truyen.tinh_trang" class="form-control">
                                <option value="1">Hiển Thị</option>
                                <option value="0">Tạm Dừng</option>
                            </select>
                        </div>
                        <div class="col-lg-6">
                            <label class="mb-1 mt-2">Mô Tả</label>
                            <textarea v-model="update_truyen.mo_ta" style="height: 200px" class="form-control"
                                aria-label="With textarea"></textarea>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button v-on:click="capNhatTruyen()" type="button" class="btn btn-primary"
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
                    <h1 class="modal-title fs-5" id="exampleModalLabel">Xóa Truyện</h1>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body bg-warning">
                    <div class="row">
                        <div class="col-lg-2 mt-3">
                            <i class="fa-3x fa-solid fa-circle-info"></i>
                        </div>
                        <div class="col-lg-10">
                            <span><b>Warning</b></span><br>
                            <span>Bạn có muốn xóa Truyện <b> {{ delete_truyen.ten_truyen }}</b> này không?</span>
                            <br>
                            <b>Lưu ý: </b>Điều này không thể hoàn tác!
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button v-on:click="xoaTruyen()" type="button" class="btn btn-danger"
                        data-bs-dismiss="modal">Xóa</button>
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
            create: {
                'id_the_loai': "",
                'ten_truyen': "",
                'slug_truyen': "",
                'hinh_anh': "",
                'tac_gia': "",
                'mo_ta': "",
                'nam_phat_hanh': "",
                'tinh_trang': "",
            },
            list: [],
            mo_ta_truyen: {
                mo_ta: ""
            },
            delete_truyen: {},
            update_truyen: {},
        }
    },
    mounted() {
        this.loadTruyen()
    },
    methods: {
        loadTruyen() {
            axios
                .get('http://127.0.0.1:8000/api/admin/truyen/data')
                .then((res) => {
                    this.list = res.data.data;
                })
        },
        themMoiTheLoai() {
            axios
                .post("http://127.0.0.1:8000/api/admin/truyen/create", this.create)
                .then((res) => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        this.loadTruyen();
                        this.create = {
                            'id_the_loai': "",
                            'ten_truyen': "",
                            'slug_truyen': "",
                            'hinh_anh': "",
                            'tac_gia': "",
                            'mo_ta': "",
                            'nam_phat_hanh': "",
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
        xoaTruyen() {
            axios
                .post("http://127.0.0.1:8000/api/admin/truyen/delete", this.delete_truyen)
                .then((res) => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        this.loadTruyen();
                    }
                })
                .catch((res) => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                })
        },
        capNhatTruyen() {
            axios
                .post("http://127.0.0.1:8000/api/admin/truyen/update", this.update_truyen)
                .then((res) => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        this.loadTruyen();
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
                .post("http://127.0.0.1:8000/api/admin/truyen/change-status", value)
                .then((res) => {
                    if (res.data.status) {
                        this.loadTruyen();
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