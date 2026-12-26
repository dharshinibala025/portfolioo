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

  const level = skill.level || 85;

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = '#D8D8D5';
  ctx.lineWidth = 4;
  drawRoundedRect(ctx, 10, 10, width - 20, height - 20, 24);
  ctx.stroke();

  ctx.fillStyle = '#F04432';
  ctx.fillRect(40, 12, width - 80, 6);

  const catLabel = (skill.catLabel || skill.category || 'TECH').toUpperCase();
  ctx.font = '700 18px Inter, system-ui, sans-serif';
  const pillW = Math.min(ctx.measureText(catLabel).width + 36, 280);
  ctx.fillStyle = '#F5F5F3';
  ctx.strokeStyle = '#D8D8D5';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 38, 44, pillW, 40, 20);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#111111';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText(catLabel, 56, 64);

  const numLabel = String(index + 1).padStart(2, '0');
  ctx.font = '700 20px monospace';
  ctx.fillStyle = '#777777';
  ctx.textAlign = 'right';
  ctx.fillText(`#${numLabel}`, width - 40, 64);

  const emblemX = 38;
  const emblemY = 126;
  const emblemSize = 92;
  ctx.fillStyle = '#111111';
  drawRoundedRect(ctx, emblemX, emblemY, emblemSize, emblemSize, 20);
  ctx.fill();

  ctx.font = '700 32px "Space Grotesk", Inter, sans-serif';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.fillText(getShortBadge(skill.name), emblemX + emblemSize / 2, emblemY + emblemSize / 2 + 1);

  ctx.textAlign = 'left';
  ctx.font = '600 18px Inter, system-ui, sans-serif';
  ctx.fillStyle = '#F04432';
  ctx.fillText((skill.proficiency || 'Proficient').toUpperCase(), 150, 158);

  ctx.font = '700 36px "Space Grotesk", Inter, sans-serif';
  ctx.fillStyle = '#111111';
  ctx.fillText(`${level}%`, 150, 198);

  ctx.font = '700 36px "Space Grotesk", Inter, sans-serif';
  ctx.fillStyle = '#111111';
  const titleLines = wrapCanvasText(ctx, skill.name, width - 76);
  titleLines.forEach((line, i) => {
    ctx.fillText(line, 38, 278 + i * 44);
  });

  const usageY = titleLines.length > 1 ? 378 : 344;
  ctx.font = '400 21px Inter, system-ui, sans-serif';
  ctx.fillStyle = '#777777';
  const subLines = wrapCanvasText(ctx, skill.usedIn || '', width - 76);
  subLines.forEach((line, i) => {
    ctx.fillText(line, 38, usageY + i * 30);
  });

  ctx.strokeStyle = '#D8D8D5';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(38, 464);
  ctx.lineTo(width - 38, 464);
  ctx.stroke();

  ctx.font = '600 17px Inter, system-ui, sans-serif';
  ctx.fillStyle = '#777777';
  ctx.fillText('PROFICIENCY', 38, 492);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#F04432';
  ctx.fillText(`${level}%`, width - 38, 492);

  const barX = 38;
  const barY = 514;
  const barW = width - 76;
  const barH = 12;
  ctx.fillStyle = '#D8D8D5';
  drawRoundedRect(ctx, barX, barY, barW, barH, 6);
  ctx.fill();

  ctx.fillStyle = '#F04432';
  drawRoundedRect(ctx, barX, barY, (barW * level) / 100, barH, 6);
  ctx.fill();

  return canvas.toDataURL('image/png');
}
