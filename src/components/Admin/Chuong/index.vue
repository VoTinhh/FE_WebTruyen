<template>
    <div class="row">
        <div class="col-lg-4">
            <div class="card">
                <div class="card-header mt-2">
                    <h4>Thêm Mới Chương</h4>
                </div>
                <div class="card-body">
                    <label class="mb-1 mt-2">Chọn Truyện</label>
                    <select v-model="create.id_truyen" class="form-control">
                        <template v-for="(value, index) in list_truyen" :key="index">
                            <option v-bind:value="value.id">{{ value.ten_truyen }}</option>
                        </template>
                    </select>
                    <label class="mb-1 mt-2">Tên Chương</label>
                    <input v-model="create.ten_chuong" type="text" class="form-control" placeholder="Nhập tên Chương">
                    <label class="mb-1 mt-2">Slug Chương</label>
                    <input v-model="create.slug_chuong" type="text" class="form-control" placeholder="Nhập slug Chương">
                    <label class="mb-1 mt-2">Tình Trạng</label>
                    <select v-model="create.tinh_trang" class="form-control">
                        <option value="1">Hiển Thị</option>
                        <option value="0">Tạm Dừng</option>
                    </select>
                </div>
                <div class="card-footer text-end">
                    <button v-on:click="themMoiChuong()" class="btn btn-primary">Thêm Mới</button>
                </div>
            </div>
        </div>
        <div class="col-lg-8">
            <div class="card">
                <div class="card-header mt-2">
                    <h4>Danh Sách Chương</h4>
                </div>
                <div class="card-body">
                    <div class="table-responsive">
                        <table class="table table-hover table-bordered">
                            <thead>
                                <tr>
                                    <th class="text-center align-middle">#</th>
                                    <th class="text-center align-middle">Tên Truyện</th>
                                    <th class="text-center align-middle">Tên Chương</th>
                                    <th class="text-center align-middle">Slug Chương</th>
                                    <th class="text-center align-middle">Tình Trạng</th>
                                    <th class="text-center align-middle">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <template v-for="(value, index) in list_chuong" :key="index">
                                    <tr>
                                        <th class="text-center align-middle">{{ index + 1 }}</th>
                                        <td class="text-center align-middle">{{ value.ten_truyen }}</td>
                                        <td class="text-center align-middle">{{ value.ten_chuong }}</td>
                                        <td class="text-center align-middle">{{ value.slug_chuong }}</td>
                                        <td class="text-center align-middle">
                                            <button v-on:click="doiTrangThai(value)" v-if="value.tinh_trang == 1"
                                                class="btn btn-success me-1">Hiển
                                                Thị</button>
                                            <button v-on:click="doiTrangThai(value)" v-else class="btn btn-warning">Tạm
                                                Dừng</button>
                                        </td>
                                        <td class="text-center align-middle">
                                            <button v-on:click="Object.assign(chuong , value); getAnh(value)" class="btn btn-secondary me-1" data-bs-toggle="modal"
                                                data-bs-target="#themHinhAnh">Thêm Ảnh</button>
                                            <button v-on:click="Object.assign(edit_chuong, value)"
                                                class="btn btn-info me-1" data-bs-toggle="modal"
                                                data-bs-target="#updateModal">Cập Nhật</button>
                                            <button v-on:click="Object.assign(delete_chuong, value)"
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
            <!-- Modal cập nhật -->
            <div class="modal fade" id="updateModal" tabindex="-1" aria-labelledby="exampleModalLabel"
                aria-hidden="true">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h1 class="modal-title fs-5" id="exampleModalLabel">
                                Cập Nhật Chương cho {{ edit_chuong.ten_truyen }}
                            </h1>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <label class="mb-1 mt-2">Chọn Truyện</label>
                            <select v-model="edit_chuong.id_truyen" class="form-control">
                                <template v-for="(value, index) in list_truyen" :key="index">
                                    <option v-bind:value="value.id">{{ value.ten_truyen }}</option>
                                </template>
                            </select>
                            <label class="mb-1 mt-2">Tên Chương</label>
                            <input v-model="edit_chuong.ten_chuong" type="text" class="form-control"
                                placeholder="Nhập tên Chương">
                            <label class="mb-1 mt-2">Slug Chương</label>
                            <input v-model="edit_chuong.slug_chuong" type="text" class="form-control"
                                placeholder="Nhập slug Chương">
                            <label class="mb-1 mt-2">Tình Trạng</label>
                            <select v-model="edit_chuong.tinh_trang" class="form-control">
                                <option value="1">Hiển Thị</option>
                                <option value="0">Tạm Dừng</option>
                            </select>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                                Close
                            </button>
                            <button v-on:click="capNhatChuong()" type="button" class="btn btn-primary"
                                data-bs-dismiss="modal">Cập Nhật</button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal fade" id="deleteModal" tabindex="-1" aria-labelledby="exampleModalLabel"
                aria-hidden="true">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h1 class="modal-title fs-5" id="exampleModalLabel">
                                Xóa Chương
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
                                    <span>Bạn có muốn xóa Chương <b>{{ delete_chuong.ten_chuong }}</b> này
                                        không?</span>
                                    <br />
                                    <b>Lưu ý: </b>Điều này không thể hoàn tác!
                                </div>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                                Close
                            </button>
                            <button v-on:click="xoaChuong()" type="button" class="btn btn-danger"
                                data-bs-dismiss="modal">Xóa</button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal fade" id="themHinhAnh" tabindex="-1" aria-labelledby="exampleModalLabel"
                aria-hidden="true">
                <div class="modal-dialog modal-xl">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h1 class="modal-title fs-5" id="exampleModalLabel">Thêm Hình Ảnh Cho <b>{{ chuong .ten_chuong }}</b> Truyện
                                <b>{{ chuong .ten_truyen }}</b></h1>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <div class="row">
                                <div class="col-lg-6">
                                    <label class="form-label mt-3">Link Hình Ảnh</label>
                                    <input v-model="chuong .link_hinh_anh" type="text" class="form-control" placeholder="Nhập Link Hình Ảnh">
                                </div>
                                <div class="col-lg-6">
                                    <label class="form-label mt-3">Số Thứ Tự</label>
                                    <input v-model="chuong .thu_tu" type="number" class="form-control" placeholder="Nhập Số Thứ Tự">
                                </div>
                            </div>
                            <hr>
                            <div class="row">
                                <template v-for="(value, index) in list_anh" :key="index">
                                    <div class="col-lg-2 text-center mt-2">
                                    <label>STT: {{ value.thu_tu }}</label>
                                    <img class="img-fluid"
                                        :src="value.link_hinh_anh"
                                        alt="">
                                </div>
                                </template>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" class="btn btn-primary" v-on:click="themAnhChuong()">Cập Nhật</button>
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
            create: {
                'id_truyen': "",
                'ten_chuong': "",
                'slug_chuong': "",
                'tinh_trang': "",
            },
            edit_chuong: {},
            delete_chuong: {},
            list_truyen: [],
            list_chuong: [],
            chuong : {},
            list_anh : [],
        }
    },
    mounted() {
        this.loadDataTruyen();
        this.loadDataChuong();
        this.getAnh();
    },
    methods: {
        getAnh(value){
            axios
                .post("http://127.0.0.1:8000/api/admin/chuong/data-anh", value)
                .then((res) => {
                    this.list_anh = res.data.data;
                });
        },
        themAnhChuong(){
            axios
                .post("http://127.0.0.1:8000/api/admin/chuong/them-anh-chuong", this.chuong )
                .then((res) => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        this.chuong.link_hinh_anh = '';
                        this.chuong.thu_tu        = '';
                        this.getAnh(this.chuong)
                    } else {
                        this.$toast.error(res.data.message);
                    }
                })
                .catch((res) => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                })
        },
        loadDataTruyen() {
            axios
                .get("http://127.0.0.1:8000/api/admin/truyen/data")
                .then((res) => {
                    console.log(res);
                    this.list_truyen = res.data.data;
                });
        },
        loadDataChuong() {
            axios
                .get("http://127.0.0.1:8000/api/admin/chuong/data")
                .then((res) => {
                    console.log(res);
                    this.list_chuong = res.data.data_chuong;
                });
        },
        doiTrangThai(value) {
            axios
                .post("http://127.0.0.1:8000/api/admin/chuong/change-status", value)
                .then((res) => {
                    if (res.data.status) {
                        this.loadDataChuong();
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
        capNhatChuong() {
            axios
                .post("http://127.0.0.1:8000/api/admin/chuong/update", this.edit_chuong)
                .then((res) => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        this.loadDataChuong();
                    }
                })
                .catch((res) => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                })
        },
        xoaChuong() {
            axios
                .post('http://127.0.0.1:8000/api/admin/chuong/delete', this.delete_chuong)
                .then((res) => {
                    if (res.data.status) {
                        this.loadDataChuong();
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
                .post("http://127.0.0.1:8000/api/admin/chuong/change-status", value)
                .then((res) => {
                    if (res.data.status) {
                        this.loadDataChuong();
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
        themMoiChuong() {
            axios
                .post("http://127.0.0.1:8000/api/admin/chuong/create", this.create)
                .then((res) => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        this.loadDataChuong();
                        this.create = {
                            'id_truyen': "",
                            'ten_chuong': "",
                            'slug_chuong': "",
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
    },


}
</script>
<style></style>