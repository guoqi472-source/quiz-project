const Category = require('../models/Category');

async function seedDefaultCategory() {
	const categoryExists = await Category.findOne({ categoryName: 'General' });

	if (!categoryExists) {
		await Category.create({	categoryName: 'General', isDefault: true	});

		console.log('Default category created');
	}
}

module.exports = seedDefaultCategory;