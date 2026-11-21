const fs = require('fs');

// Read the compiled dist/client/index.html
let distHtml = fs.readFileSync('d:/web projects/omnioedge/dist/client/index.html', 'utf8');

// Ensure stylesheet and asset links work if opened directly or via live server
distHtml = distHtml.replace(/href="\/_astro\//g, 'href="./dist/client/_astro/');
distHtml = distHtml.replace(/src="\/_astro\//g, 'src="./dist/client/_astro/');

fs.writeFileSync('d:/web projects/omnioedge/index.html', distHtml, 'utf8');
console.log('Successfully synchronized root index.html with dist/client/index.html');
