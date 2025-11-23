const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

(async () => {
    try {
        const base = path.join(__dirname, '..', 'public', 'images', 'ampcore');
        const fname = 'ElectricalWrokAutodrome-2.jpg';
        const inPath = path.join(base, fname);
        const outPath = path.join(base, 'ElectricalWrokAutodrome-2-fixed.jpg');

        if (!fs.existsSync(inPath)) {
            console.error('input not found', inPath);
            process.exit(1);
        }

        console.log('Reading and re-encoding', inPath);
        // Re-encode to a fresh JPEG to normalize compression/plugins
        await sharp(inPath)
            .jpeg({ quality: 90 })
            .toFile(outPath);

        console.log('Wrote re-encoded image to', outPath);
        // Optionally replace original after verifying
        // Backup original
        const backup = path.join(base, fname + '.bak');
        if (!fs.existsSync(backup)) {
            fs.copyFileSync(inPath, backup);
            console.log('Backed up original to', backup);
        }

        // Replace original
        fs.renameSync(outPath, inPath);
        console.log('Replaced original with re-encoded image.');
    } catch (err) {
        console.error('repair failed', err);
        process.exit(2);
    }
})();
