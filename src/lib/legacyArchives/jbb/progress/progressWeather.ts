import { observedMomentOf } from './progressDates';

const keptText = (fields: Record<string, string>, name: string) => (fields[name] ?? '').trim();

/**
 * The weather recorded on an update as the progress card's one compact line, only the parts recorded:
 * "Partly cloudy · 17°C / 9°C · Wind 6 mph · observed Mon 14 Sep, 08:00"; '' when none was recorded.
 */
export function weatherLineOf(fields: Record<string, string>): string {
	const humidity = keptText(fields, 'WeatherHumidityPercent');
	const precipitation = keptText(fields, 'WeatherPrecipInches');
	const wind = keptText(fields, 'WeatherWindMph');
	const observed = observedMomentOf(keptText(fields, 'WeatherObservedAt'));
	const parts = [
		keptText(fields, 'WeatherSummary'),
		temperaturesOf(keptText(fields, 'WeatherTempHighC'), keptText(fields, 'WeatherTempLowC')),
		wind === '' ? '' : `Wind ${wind} mph`,
		humidity === '' ? '' : `Humidity ${humidity}%`,
		precipitation === '' ? '' : `Precip ${Number(precipitation)}"`,
		observed === '' ? '' : `observed ${observed}`
	];
	return parts.filter((part) => part !== '').join(' · ');
}

function temperaturesOf(high: string, low: string): string {
	if (high !== '' && low !== '') return `${high}°C / ${low}°C`;
	if (high !== '') return `${high}°C`;
	if (low !== '') return `${low}°C`;
	return '';
}
