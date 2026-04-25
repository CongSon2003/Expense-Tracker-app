import Category from '~/models/category.model.js'

export const categoryRepository = {
  create: (data: any) => Category.create(data),

  findByUser: (userId: string) => Category.find({ userId }),

  findOne: (userId: string, categoryId: string) => Category.findOne({ _id: categoryId, userId }),
  findByName: (userId: string, name: string) => Category.findOne({ userId, name }),
  findById: (id: string) => Category.findById(id),

  update: (id: string, data: any) => Category.findByIdAndUpdate(id, data, { new: true }),

  delete: (id: string) => Category.findByIdAndDelete(id)
}
