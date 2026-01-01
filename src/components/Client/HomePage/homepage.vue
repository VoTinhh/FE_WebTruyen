<template>
    <div class="homepage-wrapper">
        <!-- Banner Section -->
        <div class="banner-section mb-5">
            <div class="banner-content">
                <h1 class="banner-title">Chào Mừng Đến WebTruyện</h1>
                <p class="banner-subtitle">Khám phá những câu chuyện tuyệt vời</p>
                <div class="banner-search mt-4">
                    <input 
                        v-model="searchQuery"
                        type="text" 
                        class="form-control form-control-lg"
                        placeholder="Tìm kiếm truyện yêu thích..."
                        @keyup="performSearch"
                    >
                </div>
            </div>
        </div>

        <!-- Filters Section -->
        <div class="filters-section mb-4">
            <div class="container-fluid">
                <div class="row align-items-center">
                    <div class="col-md-8">
                        <div class="filter-group">
                            <label class="me-3">Lọc theo thể loại:</label>
                            <select v-model="selectedCategory" @change="filterByCategory" class="form-select form-select-sm d-inline-block w-auto">
                                <option value="">Tất cả thể loại</option>
                                <option v-for="category in categories" :key="category.id" :value="category.id">
                                    {{ category.ten_the_loai }}
                                </option>
                            </select>
                        </div>
                    </div>
                    <div class="col-md-4 text-end">
                        <div class="sort-group">
                            <label class="me-3">Sắp xếp:</label>
                            <select v-model="sortBy" @change="performSearch" class="form-select form-select-sm d-inline-block w-auto">
                                <option value="new">Mới nhất</option>
                                <option value="popular">Phổ biến nhất</option>
                                <option value="rating">Đánh giá cao nhất</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Featured Stories Section -->
        <div class="featured-section mb-5" v-if="!searchQuery && featured_truyen.length > 0">
            <div class="container-fluid">
                <h2 class="section-title mb-4">
                    <i class="fas fa-fire me-2"></i>Truyện Nổi Bật
                </h2>
                <div class="row g-4">
                    <div v-for="truyen in featured_truyen.slice(0, 3)" :key="truyen.id" class="col-md-4">
                        <div class="featured-card">
                            <div class="featured-image-wrapper">
                                <img :src="truyen.hinh_anh || defaultImage" :alt="truyen.ten_truyen" class="featured-image">
                                <div class="featured-overlay">
                                    <button @click="viewStory(truyen.id)" class="btn btn-danger">
                                        <i class="fas fa-eye me-2"></i>Đọc Ngay
                                    </button>
                                </div>
                            </div>
                            <div class="featured-content">
                                <h5 class="featured-title">{{ truyen.ten_truyen }}</h5>
                                <p class="featured-author">Tác giả: {{ truyen.tac_gia || 'Chưa cập nhật' }}</p>
                                <div class="featured-rating">
                                    <i class="fas fa-star text-warning"></i>
                                    <span class="ms-2">{{ truyen.rating || 'N/A' }}/5</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- All Stories Section -->
        <div class="stories-section">
            <div class="container-fluid">
                <h2 class="section-title mb-4">
                    <i class="fas fa-book me-2"></i>{{ searchQuery ? 'Kết Quả Tìm Kiếm' : 'Tất Cả Truyện' }}
                </h2>

                <!-- Loading State -->
                <div v-if="loading" class="text-center py-5">
                    <div class="spinner-border text-danger" role="status">
                        <span class="visually-hidden">Đang tải...</span>
                    </div>
                    <p class="mt-3">Đang tải dữ liệu...</p>
                </div>

                <!-- Empty State -->
                <div v-else-if="filteredTruyen.length === 0" class="alert alert-info text-center py-5">
                    <i class="fas fa-inbox fa-2x mb-3"></i>
                    <p class="mt-3">Không tìm thấy truyện nào phù hợp. Vui lòng thử tìm kiếm khác!</p>
                </div>

                <!-- Stories Grid -->
                <div v-else class="row g-4">
                    <div v-for="truyen in paginatedTruyen" :key="truyen.id" class="col-lg-3 col-md-4 col-sm-6">
                        <div class="story-card">
                            <div class="story-image-wrapper">
                                <img :src="truyen.hinh_anh || defaultImage" :alt="truyen.ten_truyen" class="story-image">
                                <div class="story-overlay">
                                    <button @click="viewStory(truyen.id)" class="btn btn-sm btn-danger">
                                        <i class="fas fa-eye me-1"></i>Xem Chi Tiết
                                    </button>
                                </div>
                                <span v-if="truyen.is_new" class="badge bg-danger position-absolute top-0 end-0 m-2">Mới</span>
                                <span v-if="truyen.is_hot" class="badge bg-warning text-dark position-absolute top-0 end-0 m-2" style="margin-top: 2.5rem !important;">Nóng</span>
                            </div>
                            <div class="story-content">
                                <h6 class="story-title" :title="truyen.ten_truyen">{{ truyen.ten_truyen }}</h6>
                                <p class="story-author">{{ truyen.tac_gia || 'Chưa cập nhật' }}</p>
                                <p class="story-description">{{ truncateText(truyen.mo_ta, 80) }}</p>
                                <div class="story-footer">
                                    <span class="story-category">{{ truyen.ten_the_loai }}</span>
                                    <span class="story-chapters">
                                        <i class="fas fa-list me-1"></i>{{ truyen.so_chuong || 0 }} chương
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Pagination -->
                <div v-if="totalPages > 1" class="pagination-wrapper mt-5">
                    <nav aria-label="Page navigation">
                        <ul class="pagination justify-content-center">
                            <li :class="['page-item', { disabled: currentPage === 1 }]">
                                <button @click="currentPage--" class="page-link">Trước</button>
                            </li>
                            <li v-for="page in totalPages" :key="page" :class="['page-item', { active: currentPage === page }]">
                                <button @click="currentPage = page" class="page-link">{{ page }}</button>
                            </li>
                            <li :class="['page-item', { disabled: currentPage === totalPages }]">
                                <button @click="currentPage++" class="page-link">Sau</button>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import axios from 'axios';

export default {
    name: 'HomePage',
    data() {
        return {
            // API Configuration
            apiUrl: 'http://127.0.0.1:8000/api',
            defaultImage: 'https://via.placeholder.com/250x350?text=No+Image',

            // Data
            all_truyen: [],
            categories: [],
            featured_truyen: [],
            
            // Filters
            searchQuery: '',
            selectedCategory: '',
            sortBy: 'new',
            
            // Pagination
            currentPage: 1,
            itemsPerPage: 12,
            
            // Loading State
            loading: false,
        }
    },

    computed: {
        // Filter truyen based on search and category
        filteredTruyen() {
            let filtered = this.all_truyen;

            // Filter by search query
            if (this.searchQuery.trim()) {
                const query = this.searchQuery.toLowerCase();
                filtered = filtered.filter(truyen =>
                    truyen.ten_truyen.toLowerCase().includes(query) ||
                    (truyen.tac_gia && truyen.tac_gia.toLowerCase().includes(query)) ||
                    (truyen.mo_ta && truyen.mo_ta.toLowerCase().includes(query))
                );
            }

            // Filter by category
            if (this.selectedCategory) {
                filtered = filtered.filter(truyen => truyen.the_loai_id == this.selectedCategory);
            }

            // Sort
            filtered = this.sortTruyen(filtered);

            return filtered;
        },

        // Paginate filtered results
        paginatedTruyen() {
            const start = (this.currentPage - 1) * this.itemsPerPage;
            const end = start + this.itemsPerPage;
            return this.filteredTruyen.slice(start, end);
        },

        // Calculate total pages
        totalPages() {
            return Math.ceil(this.filteredTruyen.length / this.itemsPerPage);
        }
    },

    methods: {
        // Get all truyen from API
        async fetchTruyen() {
            this.loading = true;
            try {
                const response = await axios.get(`${this.apiUrl}/truyen/data-open`, {
                    headers: {
                        Authorization: 'Bearer ' + localStorage.getItem('key_khach-hang')
                    }
                });
                if (response.data.data) {
                    this.all_truyen = response.data.data;
                    // Get featured truyen (mark first 3 as featured or those with is_featured flag)
                    this.featured_truyen = this.all_truyen.filter(t => t.is_featured).length > 0 
                        ? this.all_truyen.filter(t => t.is_featured)
                        : this.all_truyen.slice(0, 3);
                }
            } catch (error) {
                console.error('Error fetching truyen:', error);
                this.$toast.show('Lỗi khi tải dữ liệu truyện', {
                    type: 'danger',
                    position: 'top-right'
                });
            } finally {
                this.loading = false;
            }
        },

        // Get categories from API
        async fetchCategories() {
            try {
                const response = await axios.get(`${this.apiUrl}/the-loai/data-open`, {
                    headers: {
                        Authorization: 'Bearer ' + localStorage.getItem('key_khach-hang')
                    }
                });
                if (response.data.data) {
                    this.categories = response.data.data;
                }
            } catch (error) {
                console.error('Error fetching categories:', error);
            }
        },

        // Perform search
        performSearch() {
            this.currentPage = 1; // Reset to first page when searching
        },

        // Filter by category
        filterByCategory() {
            this.currentPage = 1; // Reset to first page when filtering
        },

        // Sort truyen
        sortTruyen(truyen) {
            const sorted = [...truyen];
            
            if (this.sortBy === 'new') {
                return sorted.sort((a, b) => {
                    return new Date(b.created_at || 0) - new Date(a.created_at || 0);
                });
            } else if (this.sortBy === 'popular') {
                return sorted.sort((a, b) => {
                    return (b.luot_xem || 0) - (a.luot_xem || 0);
                });
            } else if (this.sortBy === 'rating') {
                return sorted.sort((a, b) => {
                    return (b.rating || 0) - (a.rating || 0);
                });
            }
            
            return sorted;
        },

        // Truncate text
        truncateText(text, length) {
            if (!text) return '';
            return text.length > length ? text.substring(0, length) + '...' : text;
        },

        // Navigate to story detail
        viewStory(truyenId) {
            this.$router.push({
                path: '/chi-tiet-truyen',
                query: { id: truyenId }
            });
        }
    },

    mounted() {
        this.fetchTruyen();
        this.fetchCategories();
    }
}
</script>

<style scoped>
/* Banner Section */
.banner-section {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 4rem 2rem;
    border-radius: 0.5rem;
    margin-bottom: 3rem;
}

.banner-content {
    text-align: center;
}

.banner-title {
    font-size: 3rem;
    font-weight: 700;
    margin-bottom: 1rem;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.banner-subtitle {
    font-size: 1.3rem;
    opacity: 0.95;
    margin-bottom: 2rem;
}

.banner-search {
    max-width: 600px;
    margin: 0 auto;
}

.banner-search .form-control {
    border: none;
    padding: 0.75rem 1.5rem;
    font-size: 1rem;
}

/* Filters Section */
.filters-section {
    background: #f8f9fa;
    padding: 1.5rem;
    border-radius: 0.5rem;
}

.filter-group,
.sort-group {
    display: flex;
    align-items: center;
}

.filter-group label,
.sort-group label {
    font-weight: 600;
    color: #333;
    white-space: nowrap;
}

.form-select {
    border-color: #ddd;
    min-width: 200px;
}

.form-select:focus {
    border-color: #667eea;
    box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
}

/* Section Titles */
.section-title {
    font-size: 1.8rem;
    font-weight: 700;
    color: #333;
    margin-bottom: 2rem;
    padding-bottom: 1rem;
    border-bottom: 3px solid #667eea;
}

/* Featured Section */
.featured-section {
    margin-bottom: 4rem;
}

.featured-card {
    background: white;
    border-radius: 0.75rem;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
    height: 100%;
}

.featured-card:hover {
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
    transform: translateY(-5px);
}

.featured-image-wrapper {
    position: relative;
    overflow: hidden;
    height: 300px;
    background: #f0f0f0;
}

.featured-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
}

.featured-card:hover .featured-image {
    transform: scale(1.05);
}

.featured-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.3s ease;
}

.featured-card:hover .featured-overlay {
    opacity: 1;
}

.featured-overlay .btn {
    transform: scale(0.8);
    transition: transform 0.3s ease;
}

.featured-card:hover .featured-overlay .btn {
    transform: scale(1);
}

.featured-content {
    padding: 1.5rem;
}

.featured-title {
    font-size: 1.2rem;
    font-weight: 700;
    color: #333;
    margin-bottom: 0.5rem;
    line-height: 1.4;
}

.featured-author {
    color: #666;
    font-size: 0.95rem;
    margin-bottom: 1rem;
}

.featured-rating {
    display: flex;
    align-items: center;
    color: #ffc107;
}

/* Stories Grid */
.stories-section {
    margin-bottom: 4rem;
}

.story-card {
    background: white;
    border-radius: 0.75rem;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
    height: 100%;
    display: flex;
    flex-direction: column;
}

.story-card:hover {
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
    transform: translateY(-3px);
}

.story-image-wrapper {
    position: relative;
    overflow: hidden;
    height: 250px;
    background: #f0f0f0;
}

.story-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
}

.story-card:hover .story-image {
    transform: scale(1.08);
}

.story-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.6);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.3s ease;
}

.story-card:hover .story-overlay {
    opacity: 1;
}

.story-overlay .btn {
    transform: scale(0.8);
    transition: transform 0.3s ease;
}

.story-card:hover .story-overlay .btn {
    transform: scale(1);
}

.story-content {
    padding: 1.2rem;
    flex-grow: 1;
    display: flex;
    flex-direction: column;
}

.story-title {
    font-size: 1rem;
    font-weight: 700;
    color: #333;
    margin-bottom: 0.5rem;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    line-height: 1.4;
}

.story-author {
    font-size: 0.85rem;
    color: #999;
    margin-bottom: 0.8rem;
}

.story-description {
    font-size: 0.85rem;
    color: #666;
    margin-bottom: 1rem;
    line-height: 1.4;
    flex-grow: 1;
}

.story-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: auto;
    padding-top: 0.8rem;
    border-top: 1px solid #eee;
}

.story-category {
    display: inline-block;
    background: #f0f0f0;
    color: #667eea;
    padding: 0.25rem 0.75rem;
    border-radius: 20px;
    font-size: 0.75rem;
    font-weight: 600;
}

.story-chapters {
    font-size: 0.85rem;
    color: #999;
}

/* Pagination */
.pagination-wrapper {
    padding: 2rem 0;
}

.pagination .page-link {
    color: #667eea;
    border-color: #ddd;
    transition: all 0.3s ease;
}

.pagination .page-link:hover:not(.disabled) {
    background-color: #667eea;
    border-color: #667eea;
    color: white;
}

.pagination .page-item.active .page-link {
    background-color: #667eea;
    border-color: #667eea;
}

.pagination .page-item.disabled .page-link {
    color: #ccc;
    pointer-events: none;
}

/* Loading & Empty States */
.spinner-border {
    color: #667eea;
}

.alert {
    border: none;
    background: #f8f9fa;
    border-radius: 0.75rem;
}

.alert-info {
    color: #667eea;
}

/* Responsive */
@media (max-width: 768px) {
    .banner-title {
        font-size: 2rem;
    }

    .banner-subtitle {
        font-size: 1rem;
    }

    .section-title {
        font-size: 1.4rem;
    }

    .filter-group,
    .sort-group {
        flex-direction: column;
        align-items: flex-start;
        margin-bottom: 1rem;
    }

    .filter-group label,
    .sort-group label {
        margin-bottom: 0.5rem;
    }

    .form-select {
        width: 100% !important;
    }

    .story-image-wrapper {
        height: 200px;
    }

    .featured-image-wrapper {
        height: 250px;
    }
}

@media (max-width: 576px) {
    .banner-section {
        padding: 2rem 1rem;
    }

    .banner-title {
        font-size: 1.5rem;
    }

    .banner-subtitle {
        font-size: 0.9rem;
    }
}
</style>
