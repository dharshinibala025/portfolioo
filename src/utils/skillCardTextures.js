function wrapCanvasText(ctx, text, maxWidth) {
  const words = String(text || '').split(' ');
  const lines = [];
  let line = '';

  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = testLine;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 2);
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function getShortBadge(name) {
  const map = {
    Python: 'PY',
    Java: 'JV',
    C: 'C',
    'Node.js': 'ND',
    'Express.js': 'EX',
    'React.js': 'RE',
    'REST APIs': 'API',
    'Tailwind CSS': 'TW',
    HTML5: 'H5',
    CSS3: 'C3',
    MongoDB: 'MG',
    MySQL: 'SQL',
    SQLite: 'SQ',
    Git: 'GIT',
    GitHub: 'GH',
    Postman: 'PM',
    'VS Code': 'VS',
    'Android Studio': 'AS',
    Canva: 'CV',
    'Generative AI': 'AI',
    'Prompt Engineering': 'PE',
    'Large Language Models (LLMs)': 'LLM',
  };
  return map[name] || name.slice(0, 2).toUpperCase();
}

export function createSkillCardTexture(skill, index) {
  const width = 512;
  const height = 560;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  const accent = skill.color || '#C49545';
  const softBg = skill.bg || '#FAF6F0';
  const level = skill.level || 85;

  // Card background
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);

  // Subtle warm top-to-bottom tint
  const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
  bgGrad.addColorStop(0, '#FFFFFF');
  bgGrad.addColorStop(1, '#F8F5EE');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Soft radial accent glow in bottom-right
  const glow = ctx.createRadialGradient(width * 0.85, height * 0.85, 10, width * 0.85, height * 0.85, 260);
  glow.addColorStop(0, `${accent}24`);
  glow.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Subtle inner frame border
  ctx.strokeStyle = '#E6DFD1';
  ctx.lineWidth = 4;
  drawRoundedRect(ctx, 10, 10, width - 20, height - 20, 24);
  ctx.stroke();

  // Signature gold top accent bar
  const topGrad = ctx.createLinearGradient(40, 0, width - 40, 0);
  topGrad.addColorStop(0, 'rgba(196, 149, 69, 0)');
  topGrad.addColorStop(0.5, '#C49545');
  topGrad.addColorStop(1, 'rgba(196, 149, 69, 0)');
  ctx.fillStyle = topGrad;
  ctx.fillRect(40, 12, width - 80, 6);

  // Category pill (top-left)
  const catLabel = (skill.catLabel || skill.category || 'TECH').toUpperCase();
  ctx.font = '700 18px Inter, system-ui, sans-serif';
  const pillW = Math.min(ctx.measureText(catLabel).width + 36, 280);
  ctx.fillStyle = '#FAF6F0';
  ctx.strokeStyle = 'rgba(196, 149, 69, 0.35)';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 38, 44, pillW, 40, 20);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#9E7328';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText(catLabel, 56, 64);

  // Index pill (top-right)
  const numLabel = String(index + 1).padStart(2, '0');
  ctx.font = '700 20px monospace';
  ctx.fillStyle = '#B8AD9B';
  ctx.textAlign = 'right';
  ctx.fillText(`#${numLabel}`, width - 40, 64);

  // Center emblem badge
  const emblemX = 38;
  const emblemY = 126;
  const emblemSize = 92;
  ctx.fillStyle = softBg;
  ctx.strokeStyle = `${accent}55`;
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, emblemX, emblemY, emblemSize, emblemSize, 24);
  ctx.fill();
  ctx.stroke();

  ctx.font = '800 32px Inter, system-ui, sans-serif';
  ctx.fillStyle = accent === '#000000' ? '#171717' : accent;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(getShortBadge(skill.name), emblemX + emblemSize / 2, emblemY + emblemSize / 2 + 1);

  // Proficiency badge beside emblem
  ctx.textAlign = 'left';
  ctx.font = '600 18px Inter, system-ui, sans-serif';
  ctx.fillStyle = '#9E7328';
  ctx.fillText((skill.proficiency || 'Proficient').toUpperCase(), 150, 158);

  ctx.font = '800 36px Georgia, serif';
  ctx.fillStyle = '#171717';
  ctx.fillText(`${level}%`, 150, 198);

  // Skill Name
  ctx.font = '700 36px Georgia, serif';
  ctx.fillStyle = '#171717';
  ctx.textAlign = 'left';
  const titleLines = wrapCanvasText(ctx, skill.name, width - 76);
  titleLines.forEach((line, i) => {
    ctx.fillText(line, 38, 278 + i * 44);
  });

  // Applied Usage
  const usageY = titleLines.length > 1 ? 378 : 344;
  ctx.font = '500 21px Inter, system-ui, sans-serif';
  ctx.fillStyle = '#57544E';
  const subLines = wrapCanvasText(ctx, skill.usedIn || '', width - 76);
  subLines.forEach((line, i) => {
    ctx.fillText(line, 38, usageY + i * 30);
  });

  // Bottom divider & proficiency bar
  ctx.strokeStyle = '#ECE7DE';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(38, 464);
  ctx.lineTo(width - 38, 464);
  ctx.stroke();

  ctx.font = '600 17px Inter, system-ui, sans-serif';
  ctx.fillStyle = '#8A8275';
  ctx.fillText('PROFICIENCY', 38, 492);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#9E7328';
  ctx.fillText(`${level}%`, width - 38, 492);

  // Progress bar track
  const barX = 38;
  const barY = 514;
  const barW = width - 76;
  const barH = 12;
  ctx.fillStyle = '#EAE4D8';
  drawRoundedRect(ctx, barX, barY, barW, barH, 6);
  ctx.fill();

  const fillGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
  fillGrad.addColorStop(0, '#A87B2C');
  fillGrad.addColorStop(0.6, '#C49545');
  fillGrad.addColorStop(1, accent === '#000000' ? '#C49545' : accent);
  ctx.fillStyle = fillGrad;
  drawRoundedRect(ctx, barX, barY, (barW * level) / 100, barH, 6);
  ctx.fill();

  return canvas.toDataURL('image/png');
}
