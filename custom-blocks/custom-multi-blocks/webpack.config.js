const defaultConfig = require(
	'@wordpress/scripts/config/webpack.config'
);

const path = require('path');

module.exports = {
	...defaultConfig,

	entry: {
		accordion: path.resolve(
			process.cwd(),
			'src/accordion/index.js'
		),

		'accordion-item': path.resolve(
			process.cwd(),
			'src/accordion-item/index.js'
		),
	},
};