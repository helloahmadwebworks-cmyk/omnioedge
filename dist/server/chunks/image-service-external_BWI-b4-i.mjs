globalThis.process ??= {};
globalThis.process.env ??= {};
import { g as joinPaths, h as isRemotePath, i as isESMImportedImage, n as baseService, o as matchHostname, s as matchPattern } from "./assets_CKWj3yey.mjs";
// node_modules/@astrojs/cloudflare/dist/utils/assets.js
function isRemoteAllowed(src, { domains = [], remotePatterns = [] }) {
	if (!isRemotePath(src)) return false;
	const url = new URL(src);
	return domains.some((domain) => matchHostname(url, domain)) || remotePatterns.some((remotePattern) => matchPattern(url, remotePattern));
}
// node_modules/@astrojs/cloudflare/dist/entrypoints/image-service-external.js
var service = {
	...baseService,
	getURL: (options, imageConfig) => {
		const resizingParams = ["onerror=redirect"];
		if (options.width) resizingParams.push(`width=${options.width}`);
		if (options.height) resizingParams.push(`height=${options.height}`);
		if (options.quality) resizingParams.push(`quality=${options.quality}`);
		if (options.fit) resizingParams.push(`fit=${options.fit}`);
		if (options.format) resizingParams.push(`format=${options.format}`);
		let imageSource = "";
		if (isESMImportedImage(options.src)) imageSource = options.src.src;
		else if (isRemoteAllowed(options.src, imageConfig)) imageSource = options.src;
		else return options.src;
		return joinPaths("/", "/cdn-cgi/image", resizingParams.join(","), imageSource);
	}
};
export { service as default };

//# sourceMappingURL=image-service-external_BWI-b4-i.mjs.map