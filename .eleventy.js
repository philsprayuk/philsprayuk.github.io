module.exports = function (eleventyConfig) {
	eleventyConfig.addPassthroughCopy("css");
	eleventyConfig.addPassthroughCopy("fonts");

	return {
		dir: {
			input: ".",
			includes: "_layouts",
			output: "_site"
		}
	};
};