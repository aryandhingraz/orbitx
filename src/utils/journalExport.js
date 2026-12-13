import { COLOR_TOKENS } from './colorTokens.js';

export function exportDataAsJSON(data, filename = 'orbitx-backup.json') {
  const jsonStr = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}

export function importDataFromJSON(file, callback) {
  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const parsed = JSON.parse(event.target.result);
      callback(null, parsed);
    } catch (error) {
      callback(error, null);
    }
  };
  reader.readAsText(file);
}

export function exportSnapshotAsImage(entry) {
  const canvas = document.createElement('canvas');
  canvas.width = 800;
  canvas.height = 500;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = COLOR_TOKENS.exportBg.hexStr;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = COLOR_TOKENS.brassGold.hexStr;
  ctx.lineWidth = 4;
  ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

  ctx.fillStyle = COLOR_TOKENS.brassGold.hexStr;
  ctx.font = '700 28px Space Grotesk';
  ctx.fillText('ORBITX — TELEMETRY SNAPSHOT', 50, 70);

  ctx.fillStyle = COLOR_TOKENS.parchmentMute.hexStr;
  ctx.font = '16px IBM Plex Mono';
  ctx.fillText(`Timestamp: ${new Date(entry.timestamp).toLocaleString()}`, 50, 105);
  ctx.fillText(`Station: ${entry.location || 'New Delhi Observatory'}`, 50, 130);

  ctx.strokeStyle = 'rgba(201, 162, 39, 0.3)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(50, 150);
  ctx.lineTo(canvas.width - 50, 150);
  ctx.stroke();

  let y = 190;
  ctx.font = '20px IBM Plex Mono';

  const metrics = [
    `Temperature: ${entry.temp ?? '—'}`,
    `Air Quality: ${entry.aqi ?? '—'} AQI`,
    `Seismic Count: ${entry.quakes ?? '—'} earthquakes (24h)`,
    `ISS Altitude: ${entry.issAltitude ?? '418'} km`,
    `ISS Speed: ${entry.issSpeed ?? '27580'} km/h`,
    `Moon Phase: ${entry.moonPhase ?? 'Full Moon'}`,
  ];

  metrics.forEach((text, index) => {
    const col = index % 2;
    const row = Math.floor(index / 2);
    const x = col === 0 ? 50 : 420;
    const curY = y + row * 60;

    ctx.fillStyle = COLOR_TOKENS.exportCard.hexStr;
    ctx.fillRect(x, curY, 330, 48);
    ctx.strokeStyle = 'rgba(201, 162, 39, 0.2)';
    ctx.strokeRect(x, curY, 330, 48);

    ctx.fillStyle = COLOR_TOKENS.parchmentLight.hexStr;
    ctx.fillText(text, x + 15, curY + 30);
  });

  ctx.fillStyle = COLOR_TOKENS.tealSoft.hexStr;
  ctx.font = '14px Space Grotesk';
  ctx.fillText('SYSTEM OK • OrbitX Planetary Observatory', 50, canvas.height - 40);

  const link = document.createElement('a');
  link.download = `orbitx-snapshot-${Date.now()}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
