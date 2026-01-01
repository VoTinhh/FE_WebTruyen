<template>
    <div class="row">
        <div class="col-lg-4">
            <div class="card">
                <div class="card-body">
                    <select v-model="truyen.id" v-on:change="getDataChuong()" name="" id="" class="form-control">
                        <template v-for="(value, index) in list_truyen" :key="index">
                            <option :value="value.id">{{ value.ten_truyen }}</option>
                        </template>
                    </select>
                </div>
            </div>
        </div>
    </div>
    <div class="row">
        <div class="col-lg-4">
            <div class="card">
                <div class="card-body">
                    <template v-for="(value, index) in list_chuong" :key="index">
                        <button type="button" class="btn btn-outline-primary mb-2 me-2" v-on:click="getAnh(value)"> {{ value.ten_chuong }}</button>
                    </template>
                </div>
            </div>
        </div>
        <div class="col-lg-3">
            <template v-for="(value, index) in list_anh" :key="index">
                <img :src="value.link_hinh_anh" class="img-fluid" alt="">
            </template>
        </div>
    </div>
</template>
<script>
import axios from 'axios';

export default {
    data() {
        return {
            list_truyen: [],
            list_chuong: [],
            truyen     : {},
            list_anh   : [],
        }
    },
    mounted() {
        this.getDataTruyen();
        // Check if there's a story ID from homepage
        const storyId = this.$route.query.id;
        if (storyId) {
            this.truyen.id = storyId;
            this.$nextTick(() => {
                this.getDataChuong();
            });
        }
    },
    methods: {
        getDataTruyen() {
            axios
                .get("http://127.0.0.1:8000/api/truyen/data-open", {
                    headers: {
                        Authorization: 'Bearer ' + localStorage.getItem('key_khach-hang')
                    }
                })
                .then((res) => {
                    console.log(res);
                    this.list_truyen = res.data.data;
                });
        },
        getDataChuong() {
            axios
                .post("http://127.0.0.1:8000/api/chuong/data-open", this.truyen, {
                    headers: {
                        Authorization: 'Bearer ' + localStorage.getItem('key_khach-hang')
                    }
                })
                .then((res) => {
                    console.log(res);
                    this.list_chuong = res.data.data;
                });
        },
        getAnh(value)
        {
            axios
                .post("http://127.0.0.1:8000/api/chuong/data-anh-open", value, {
                    headers: {
                        Authorization: 'Bearer ' + localStorage.getItem('key_khach-hang')
                    }
                })
                .then((res) => {
                    console.log(res);
                    this.list_anh = res.data.data;
                });
        }
    },
}
</script>
<style></style>