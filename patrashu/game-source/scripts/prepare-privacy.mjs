import fs from 'node:fs';
fs.mkdirSync('public',{recursive:true});
fs.copyFileSync('src/privacy-policy.html','public/privacy.html');
