export async function processPortraitImage(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Not an image file');
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await loadImage(objectUrl);
    const targetW = 300;
    const targetH = 420; // Standard 5:7 1-inch ID photo ratio

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D context unavailable');
    }

    // Crisp white backdrop for transparent PNGs
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, targetW, targetH);

    // Center-crop preserving aspect ratio, biased slightly upward so head isn't clipped
    const srcRatio = img.naturalWidth / img.naturalHeight;
    const dstRatio = targetW / targetH;

    let sx = 0;
    let sy = 0;
    let sw = img.naturalWidth;
    let sh = img.naturalHeight;

    if (srcRatio > dstRatio) {
      // Source is wider than 5:7: crop left & right evenly
      sw = img.naturalHeight * dstRatio;
      sx = (img.naturalWidth - sw) / 2;
    } else {
      // Source is taller than 5:7: crop more from bottom than top
      sh = img.naturalWidth / dstRatio;
      sy = (img.naturalHeight - sh) * 0.25;
    }

    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetW, targetH);
    return canvas.toDataURL('image/jpeg', 0.86);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = src;
  });
}
