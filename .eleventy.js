module.exports = function (eleventyConfig) {
	eleventyConfig.addPassthroughCopy("css");

	return {
		dir: {
			input: ".",
			includes: "_layouts",
			output: "_site"
		}
	};
};