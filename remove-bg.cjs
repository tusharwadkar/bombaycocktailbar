const Jimp = require('jimp');

async function removeBg() {
  try {
    const image = await Jimp.read('public/soda-cup.png');
    
    // A simple edge-based flood fill to make background transparent
    const w = image.bitmap.width;
    const h = image.bitmap.height;
    
    // We only make pixels transparent if they are near-white AND we assume background is light
    image.scan(0, 0, w, h, function(x, y, idx) {
      const r = this.bitmap.data[idx + 0];
      const g = this.bitmap.data[idx + 1];
      const b = this.bitmap.data[idx + 2];
      
      // Strict white check for outer background
      if (r > 230 && g > 230 && b > 230) {
        // Simple heuristic: if it's white, make it transparent
        // To prevent inner ice from disappearing completely, we only remove very pure white
        if (r > 248 && g > 248 && b > 248) {
           this.bitmap.data[idx + 3] = 0;
        } else {
           // Feathering alpha
           this.bitmap.data[idx + 3] = 255 - ((r - 230) * 10);
        }
      }
    });
    
    await image.writeAsync('public/soda-cup-nobg.png');
    console.log("Background removed!");
  } catch(e) {
    console.error(e);
  }
}
removeBg();
