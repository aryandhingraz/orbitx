import { useRef, useEffect, useState } from 'react';
import { useSettings } from '../context/SettingsContext.jsx';
import { playTelemetryPing } from '../utils/soundSynthesizer.js';
import { COLOR_TOKENS } from '../utils/colorTokens.js';
import '../styles/components/canvasChart.css';

export function SeismicScatterChart({ quakes = [] }) {
  const canvasRef = useRef(null);
  const { soundEnabled } = useSettings();

  const [activeQuake, setActiveQuake] = useState(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = (canvas.width = canvas.parentElement.clientWidth * 2);
    const height = (canvas.height = canvas.parentElement.clientHeight * 2);

    ctx.clearRect(0, 0, width, height);

    const padding = 70;
    const chartW = width - padding * 2;
    const chartH = height - padding * 2;

    ctx.strokeStyle = 'rgba(202, 202, 203, 0.2)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    ctx.fillStyle = COLOR_TOKENS.mute.hexStr;
    ctx.font = '20px IBM Plex Mono';
    ctx.textAlign = 'center';
    ctx.fillText('Magnitude (M 0 .. 8)', width / 2, height - 15);

    ctx.save();
    ctx.translate(25, height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Depth (0 .. 300 km)', 0, 0);
    ctx.restore();

    if (!quakes || quakes.length === 0) {
      ctx.fillStyle = COLOR_TOKENS.mute.hexStr;
      ctx.font = '22px IBM Plex Mono';
      ctx.fillText('Awaiting seismic telemetry...', width / 2, height / 2);
      return;
    }

    quakes.forEach((q) => {
      const mag = Math.min(8, Math.max(0, q.mag || 1));
      const depth = Math.min(300, Math.max(0, q.coordinates?.[2] || 10));

      const x = padding + (mag / 8) * chartW;
      const y = padding + (depth / 300) * chartH;
      const isSelected = activeQuake?.id === q.id;

      const radius = isSelected ? Math.max(8, mag * 3.5) : Math.max(4, mag * 2.5);
      const color =
        mag >= 5.0
          ? COLOR_TOKENS.sale.hexStr
          : mag >= 3.5
            ? COLOR_TOKENS.info.hexStr
            : COLOR_TOKENS.success.hexStr;

      ctx.fillStyle = isSelected ? COLOR_TOKENS.white.hexStr : color;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = color;
      ctx.lineWidth = isSelected ? 3 : 1;
      ctx.beginPath();
      ctx.arc(x, y, radius + (isSelected ? 6 : 3), 0, Math.PI * 2);
      ctx.stroke();
    });

    if (activeQuake) {
      const mag = Math.min(8, Math.max(0, activeQuake.mag || 1));
      const depth = Math.min(300, Math.max(0, activeQuake.coordinates?.[2] || 10));

      const x = padding + (mag / 8) * chartW;
      const magStr = `Magnitude: M ${activeQuake.mag.toFixed(1)}`;
      const placeStr = `Location: ${activeQuake.place || 'Unknown'}`;
      const depthStr = `Depth: ${depth.toFixed(1)} km`;

      ctx.font = '700 20px Space Grotesk, sans-serif';
      const wMag = ctx.measureText(magStr).width;
      ctx.font = '600 18px IBM Plex Mono, monospace';
      const wPlace = ctx.measureText(placeStr).width;
      const wDepth = ctx.measureText(depthStr).width;

      const boxW = Math.max(wMag, wPlace, wDepth, 280) + 36;
      const boxH = 96;

      let boxX = x + 20;
      if (boxX + boxW > width - 16) {
        boxX = x - boxW - 20;
      }
      if (boxX < 16) boxX = 16;

      let boxY = padding + 10;
      if (boxY + boxH > height - 16) {
        boxY = height - boxH - 16;
      }

      ctx.fillStyle = 'rgba(10, 13, 24, 0.96)';
      ctx.strokeStyle = COLOR_TOKENS.alertRed.hexStr;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(boxX, boxY, boxW, boxH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = COLOR_TOKENS.coralSoft.hexStr;
      ctx.font = '700 20px Space Grotesk, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(magStr, boxX + 18, boxY + 28);

      ctx.fillStyle = COLOR_TOKENS.white.hexStr;
      ctx.font = '600 18px IBM Plex Mono, monospace';
      ctx.fillText(placeStr, boxX + 18, boxY + 56);
      ctx.fillText(depthStr, boxX + 18, boxY + 82);
    }
  }, [quakes, activeQuake]);

  function handlePointerMove(e) {
    if (!quakes || quakes.length === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = (e.clientX || e.touches?.[0]?.clientX) - rect.left;
    const clientY = (e.clientY || e.touches?.[0]?.clientY) - rect.top;

    const normX = (clientX / rect.width) * canvas.width;
    const normY = (clientY / rect.height) * canvas.height;

    const padding = 70;
    const chartW = canvas.width - padding * 2;
    const chartH = canvas.height - padding * 2;

    let closest = null;
    let minDist = Infinity;

    quakes.forEach((q) => {
      const mag = Math.min(8, Math.max(0, q.mag || 1));
      const depth = Math.min(300, Math.max(0, q.coordinates?.[2] || 10));

      const qx = padding + (mag / 8) * chartW;
      const qy = padding + (depth / 300) * chartH;

      const dist = Math.hypot(normX - qx, normY - qy);
      if (dist < minDist) {
        minDist = dist;
        closest = q;
      }
    });

    if (minDist < 60 && closest?.id !== activeQuake?.id) {
      setActiveQuake(closest);
      playTelemetryPing(soundEnabled);
    }
  }

  return (
    <div className="chart-card">
      <div className="chart-card__header">
        <div>
          <h2 className="chart-card__title">Seismic Energy & Depth Matrix</h2>
          <span className="chart-card__subtitle">
            👆 Move cursor / touch over dots to inspect epicenter details
          </span>
        </div>
        {activeQuake && (
          <span className="chart-tracking-pill">
            <span
              className="chart-tracking-dot"
              style={{ backgroundColor: COLOR_TOKENS.alertRed.hexStr }}
            ></span>
            TRACKING: M {activeQuake.mag} • {activeQuake.place}
          </span>
        )}
      </div>
      <div className="chart-canvas-container">
        <canvas
          ref={canvasRef}
          className="chart-canvas"
          style={{ cursor: 'crosshair' }}
          onMouseMove={handlePointerMove}
          onTouchStart={handlePointerMove}
          onTouchMove={handlePointerMove}
          onMouseLeave={() => setActiveQuake(null)}
          onTouchEnd={() => setActiveQuake(null)}
        />
      </div>
    </div>
  );
}
