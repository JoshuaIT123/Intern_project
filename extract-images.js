// Save this as extract-images.js
// Run this in browser console at https://www.ngamediagroup.com/

(function() {
    const images = [];
    document.querySelectorAll('img').forEach(img => {
        const src = img.src || img.getAttribute('data-src') || img.getAttribute('data-lazy-src');
        if (src && !src.includes('data:image')) {
            images.push({
                src: src,
                alt: img.alt || '',
                width: img.naturalWidth,
                height: img.naturalHeight
            });
        }
    });
    
    // Also check background images
    document.querySelectorAll('*').forEach(el => {
        const style = window.getComputedStyle(el);
        const bg = style.backgroundImage;
        if (bg && bg !== 'none' && bg.includes('url')) {
            const url = bg.match(/url\(["']?(.*?)["']?\)/)?.[1];
            if (url && !images.find(i => i.src === url)) {
                images.push({
                    src: url,
                    alt: 'background',
                    width: 0,
                    height: 0
                });
            }
        }
    });
    
    console.log('=== NEXTGEN AFRICA IMAGES ===');
    console.log(JSON.stringify(images, null, 2));
    
    // Copy to clipboard
    navigator.clipboard.writeText(JSON.stringify(images, null, 2));
    console.log('✅ Image URLs copied to clipboard!');
    
    return images;
})();
