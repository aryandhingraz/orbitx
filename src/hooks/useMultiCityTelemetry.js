import { useState, useEffect } from 'react';
import { celsiusToFahrenheit, kmhToMph } from '../utils/unitConversion.js';
import { useSettings } from '../context/SettingsContext.jsx';
import { fetchWithRetry } from '../utils/fetchWithRetry.js';

export function useMultiCityTelemetry(cities = []) {
  const { units } = useSettings();
  const [telemetryMap, setTelemetryMap] = useState({});

  useEffect(() => {
    if (!cities || cities.length === 0) {
      setTelemetryMap({});
      return;
    }
    let cancelled = false;
    const controller = new AbortController();

    async function fetchCityData(city) {
      const { latitude: lat, longitude: lon, id } = city;
      try {
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,surface_pressure&timezone=auto`;
        const aqiUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi&forecast_days=1`;

        const [wResult, aResult] = await Promise.allSettled([
          fetchWithRetry(
            weatherUrl,
            { signal: controller.signal },
            2,
            500,
            `Compare Weather (${city.name})`
          ),
          fetchWithRetry(
            aqiUrl,
            { signal: controller.signal },
            2,
            500,
            `Compare AQI (${city.name})`
          ),
        ]);

        let weatherData = null;
        let aqiData = null;

        if (wResult.status === 'fulfilled' && wResult.value?.ok) {
          const wJson = await wResult.value.json();
          const currentTempC = wJson.current.temperature_2m;
          const currentWindKmh = wJson.current.wind_speed_10m;
          weatherData = {
            temperature: units === 'imperial' ? celsiusToFahrenheit(currentTempC) : currentTempC,
            humidity: wJson.current.relative_humidity_2m,
            windSpeed: units === 'imperial' ? kmhToMph(currentWindKmh) : currentWindKmh,
            pressure: wJson.current.surface_pressure,
            weatherCode: wJson.current.weather_code,
          };
        }

        if (aResult.status === 'fulfilled' && aResult.value?.ok) {
          const aJson = await aResult.value.json();
          const usAqi = aJson.current.us_aqi ?? 25;
          let category = 'GOOD AQI';
          let statusColor = 'var(--color-success-bright)';

          if (usAqi > 50 && usAqi <= 100) {
            category = 'MODERATE AQI';
            statusColor = 'var(--color-info)';
          } else if (usAqi > 100 && usAqi <= 150) {
            category = 'UNHEALTHY (SENSITIVE) AQI';
            statusColor = 'var(--color-info)';
          } else if (usAqi > 150) {
            category = 'UNHEALTHY AQI';
            statusColor = 'var(--color-sale)';
          }

          aqiData = {
            aqi: usAqi,
            category,
            statusColor,
          };
        }

        return { id, weather: weatherData, airQuality: aqiData };
      } catch (err) {
        return { id, weather: null, airQuality: null, error: err };
      }
    }

    async function fetchAll() {
      const results = await Promise.all(cities.map(fetchCityData));
      if (!cancelled) {
        const resultMap = {};
        results.forEach((res) => {
          resultMap[res.id] = res;
        });
        setTelemetryMap(resultMap);
      }
    }

    fetchAll();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [cities, units]);

  return telemetryMap;
}
