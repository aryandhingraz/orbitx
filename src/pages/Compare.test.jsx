import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter } from 'react-router-dom';
import { compareCitiesReducer } from '../store/compareCitiesSlice.js';
import { uiReducer } from '../store/uiSlice.js';
import { SettingsProvider } from '../context/SettingsContext.jsx';
import { Compare } from './Compare.jsx';

describe('Compare page Gauge View and Table View data consistency regression', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    localStorage.clear();
  });

  it('derives identical AQI category and numeric values in both Gauge View and Table View from shared telemetry', async () => {
    const testCities = [
      { id: 101, name: 'New Delhi', country: 'India', latitude: 28.6139, longitude: 77.209 },
    ];
    localStorage.setItem('orbitx-compare-cities', JSON.stringify(testCities));

    const testStore = configureStore({
      reducer: {
        compareCities: compareCitiesReducer,
        ui: uiReducer,
      },
      preloadedState: {
        compareCities: {
          cities: testCities,
          maxCities: 4,
        },
        ui: {
          toasts: [],
        },
      },
    });

    vi.stubGlobal(
      'fetch',
      vi.fn((url) => {
        if (url.includes('api.open-meteo.com/v1/forecast')) {
          return Promise.resolve({
            ok: true,
            status: 200,
            json: async () => ({
              current: {
                temperature_2m: 34,
                relative_humidity_2m: 45,
                wind_speed_10m: 18,
                surface_pressure: 1008,
                weather_code: 1,
              },
            }),
          });
        }
        if (url.includes('air-quality-api.open-meteo.com')) {
          return Promise.resolve({
            ok: true,
            status: 200,
            json: async () => ({
              current: {
                us_aqi: 168,
              },
            }),
          });
        }
        if (url.includes('sunrise-sunset.org')) {
          return Promise.resolve({
            ok: true,
            status: 200,
            json: async () => ({
              results: {
                sunrise: '2026-12-13T01:35:00+00:00',
                sunset: '2026-12-13T11:55:00+00:00',
                day_length: 37200,
                solar_noon: '2026-12-13T06:45:00+00:00',
              },
            }),
          });
        }
        return Promise.reject(new Error(`Unexpected URL: ${url}`));
      })
    );

    render(
      <Provider store={testStore}>
        <SettingsProvider>
          <MemoryRouter>
            <Compare />
          </MemoryRouter>
        </SettingsProvider>
      </Provider>
    );

    // 1. Verify Gauge View displays the fetched AQI number (168) and category (UNHEALTHY AQI)
    expect(await screen.findByText('168')).toBeInTheDocument();
    expect(screen.getByText('UNHEALTHY AQI')).toBeInTheDocument();
    expect(screen.getByText('34°C')).toBeInTheDocument();

    // 2. Switch to Table View and verify identical telemetry values & category are shown
    fireEvent.click(screen.getByRole('button', { name: /Table View/i }));

    const tableBadge = await screen.findByText(/168 AQI — UNHEALTHY AQI/i);
    expect(tableBadge).toBeInTheDocument();
    expect(screen.getByText('34°')).toBeInTheDocument();
  });
});
