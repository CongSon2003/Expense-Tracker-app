import { categoryRepository } from '~/repository/category.repository.js'

export const categoryService = {
  async createCategory(data: any) {
    const category = await categoryRepository.create(data)
    const result = {
      message: 'Tạo category thành công',
      data: category
    }
    return result
  },

  async getCategories(userId: string) {
    const categoriesData = await categoryRepository.findByUser(userId)
    const result = {
      message: 'Nấy danh sách danh mục thành công',
      data: categoriesData
    }
    return result
  },

  async updateCategory(id: string, data: any) {
    console.log(data)
    const category = await categoryRepository.update(id, data)
    const result = {
      message: 'Cập nhật thành công',
      data: category
    }
    return result
  },

  async deleteCategory(id: string) {
    const categoryDelete = await categoryRepository.delete(id)
    const result = {
      message: 'Xoá category thành công'
    }
    return result
  }
}
