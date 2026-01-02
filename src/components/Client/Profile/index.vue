<template>
	<div class="profile-page container py-4">
		<div class="row">
			<div class="col-md-4">
				<div class="card text-center">
					<div class="card-body">
						<div class="avatar mb-3">
							<img :src="profile.avatarUrl || placeholder" class="rounded-circle" alt="avatar" width="150" height="150">
						</div>
						<h5 class="card-title">{{ profile.ho_ten }}</h5>
						<p class="text-muted mb-1">{{ profile.email }}</p>
						<p class="text-muted">{{ profile.sdt }}</p>
						<div v-if="!editMode" class="mt-3">
							<button class="btn btn-primary btn-sm" @click="editMode = true">Chỉnh sửa</button>
						</div>
						<div v-else class="mt-3">
							<label class="btn btn-outline-secondary btn-sm">
								<input type="file" accept="image/*" @change="onFileChange" hidden>
								Tải ảnh
							</label>
							<button class="btn btn-secondary btn-sm ms-2" @click="cancelEdit">Hủy</button>
						</div>
					</div>
				</div>
			</div>
			<div class="col-md-8">
				<div class="card">
					<div class="card-body">
						<h5 class="mb-4">Thông tin cá nhân</h5>
						<form @submit.prevent="saveProfile">
							<div class="mb-3 row">
								<label class="col-sm-3 col-form-label">Họ và tên</label>
								<div class="col-sm-9">
									<input type="text" class="form-control" v-model="profile.ho_ten" :disabled="!editMode">
								</div>
							</div>
							<div class="mb-3 row">
								<label class="col-sm-3 col-form-label">Email</label>
								<div class="col-sm-9">
									<input type="email" class="form-control" v-model="profile.email" :disabled="!editMode">
								</div>
							</div>
							<div class="mb-3 row">
								<label class="col-sm-3 col-form-label">Số điện thoại</label>
								<div class="col-sm-9">
									<input type="tel" class="form-control" v-model="profile.sdt" :disabled="!editMode">
								</div>
							</div>
							<div class="mb-3 row">
								<label class="col-sm-3 col-form-label">Địa chỉ</label>
								<div class="col-sm-9">
									<input type="text" class="form-control" v-model="profile.dia_chi" :disabled="!editMode">
								</div>
							</div>
							<div class="d-flex justify-content-end">
								<button v-if="editMode" type="submit" class="btn btn-success">Lưu thay đổi</button>
							</div>
						</form>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>
<script>
import axios from 'axios'

export default {
	name: 'ClientProfile',
	data() {
		return {
			profile: {
				id: null,
				ho_ten: '',
				email: '',
				sdt: '',
				dia_chi: '',
				avatarUrl: ''
			},
			editMode: false,
			avatarFile: null,
			placeholder: '/src/assets/images/avatars/default-avatar.png'
		}
	},
	created() {
		this.fetchProfile()
	},
	methods: {
		async fetchProfile() {
			try {
				const res = await axios.get('/api/khachhang/profile')
				if (res && res.data) {
					this.profile = Object.assign(this.profile, res.data)
				}
			} catch (err) {
				this.profile = {
					id: 1,
					ho_ten: 'Người Dùng Mẫu',
					email: 'user@example.com',
					sdt: '0123456789',
					dia_chi: 'Hà Nội',
					avatarUrl: this.placeholder
				}
			}
		},
		onFileChange(e) {
			const file = e.target.files[0]
			if (!file) return
			this.avatarFile = file
			const reader = new FileReader()
			reader.onload = (ev) => {
				this.profile.avatarUrl = ev.target.result
			}
			reader.readAsDataURL(file)
		},
		cancelEdit() {
			this.editMode = false
			this.avatarFile = null
			this.fetchProfile()
		},
		async saveProfile() {
			try {
				const token = localStorage.getItem('token')
				let config = {}
				if (token) config.headers = { Authorization: `Bearer ${token}` }

				if (this.avatarFile) {
					const form = new FormData()
					form.append('ho_ten', this.profile.ho_ten)
					form.append('email', this.profile.email)
					form.append('sdt', this.profile.sdt)
					form.append('dia_chi', this.profile.dia_chi)
					form.append('avatar', this.avatarFile)
					await axios.post('/api/khachhang/update-with-avatar', form, config)
				} else {
					await axios.put('/api/khachhang/update', this.profile, config)
				}

				alert('Cập nhật thông tin thành công')
				this.editMode = false
				this.avatarFile = null
				this.fetchProfile()
			} catch (err) {
				console.error(err)
				alert('Lưu thông tin thất bại')
			}
		}
	}
}
</script>

<style scoped>
.profile-page .card { box-shadow: 0 0 0.5rem rgba(0,0,0,0.05); }
.avatar img { object-fit: cover; }
</style>
