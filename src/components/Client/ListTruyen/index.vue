<template>
	<div class="list-truyen container py-4">
		<div class="d-flex mb-3">
			<input v-model="query" @keyup.enter="fetchList" class="form-control me-2" placeholder="Tìm truyện theo tên hoặc tác giả...">
			<button class="btn btn-primary" @click="fetchList">Tìm</button>
		</div>

		<div v-if="loading" class="text-center py-5">Đang tải...</div>

		<div v-else>
			<div v-if="items.length === 0" class="text-center text-muted py-4">Không tìm thấy truyện</div>

			<div class="row">
				<div class="col-md-4 mb-3" v-for="item in items" :key="item.id">
					<div class="card h-100">
						<img :src="item.avatar || placeholder" class="card-img-top" alt="thumb" style="height:200px;object-fit:cover">
						<div class="card-body d-flex flex-column">
							<h5 class="card-title">{{ item.tieu_de }}</h5>
							<p class="card-text text-muted mb-2">{{ item.tac_gia }}</p>
							<p class="card-text text-truncate">{{ item.mo_ta }}</p>
							<div class="mt-3">
								<router-link :to="`/truyen/${item.id}`" class="btn btn-sm btn-outline-primary">Chi tiết</router-link>
							</div>
						</div>
					</div>
				</div>
			</div>

			<nav v-if="totalPages > 1" class="d-flex justify-content-center mt-4">
				<ul class="pagination">
					<li :class="['page-item', {disabled: page === 1}]">
						<a class="page-link" href="#" @click.prevent="changePage(page-1)">Trước</a>
					</li>
					<li v-for="p in pagesToShow" :key="p" :class="['page-item', {active: p === page}]">
						<a class="page-link" href="#" @click.prevent="changePage(p)">{{ p }}</a>
					</li>
					<li :class="['page-item', {disabled: page === totalPages}]">
						<a class="page-link" href="#" @click.prevent="changePage(page+1)">Sau</a>
					</li>
				</ul>
			</nav>
		</div>
	</div>
</template>

<script>
import axios from 'axios'

export default {
	name: 'ListTruyen',
	data() {
		return {
			items: [],
			loading: false,
			query: '',
			page: 1,
			perPage: 9,
			total: 0,
			placeholder: '/src/assets/images/products/default.png'
		}
	},
	computed: {
		totalPages() {
			return Math.max(1, Math.ceil(this.total / this.perPage))
		},
		pagesToShow() {
			const pages = []
			const start = Math.max(1, this.page - 2)
			const end = Math.min(this.totalPages, this.page + 2)
			for (let i = start; i <= end; i++) pages.push(i)
			return pages
		}
	},
	created() {
		this.fetchList()
	},
	methods: {
		async fetchList() {
			this.loading = true
			try {
				const params = { q: this.query, page: this.page, perPage: this.perPage }
				const res = await axios.get('/api/truyen', { params })
				// Kỳ vọng API trả: { items: [...], total: 100 }
				if (res && res.data) {
					this.items = res.data.items || res.data || []
					this.total = res.data.total != null ? res.data.total : (this.items.length || 0)
				} else {
					this.items = []
					this.total = 0
				}
			} catch (err) {
				console.error(err)
				// fallback mock data
				this.items = [
					{ id: 1, tieu_de: 'Truyện Mẫu 1', tac_gia: 'Tác giả A', mo_ta: 'Mô tả ngắn...', avatar: this.placeholder },
					{ id: 2, tieu_de: 'Truyện Mẫu 2', tac_gia: 'Tác giả B', mo_ta: 'Mô tả ngắn...', avatar: this.placeholder }
				]
				this.total = this.items.length
			} finally {
				this.loading = false
			}
		},
		changePage(p) {
			if (p < 1 || p > this.totalPages) return
			this.page = p
			this.fetchList()
		}
	}
}
</script>

<style scoped>
.list-truyen .card { box-shadow: 0 0 0.5rem rgba(0,0,0,0.04); }
.text-truncate { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
</style>

