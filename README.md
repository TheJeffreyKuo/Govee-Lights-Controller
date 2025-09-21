# Govee Lights Controller

A simple and functional web interface for controlling my Govee smart lights
([Visit Website Here](https://lights.imjeffreykuo.com))

## Features

- **Power Control**: Turn lights on/off with a simple toggle
- **Brightness Control**: Adjust brightness from 1-100%
- **Color Control**: RGB color picker with preset colors and manual sliders
- **Color Temperature**: Adjust warmth from 2000K to 9000K
- **Rate Limiting**: Built-in rate limiting with visual countdown notifications
- **Real-time Status**: Live device status and connection monitoring

## API Endpoints

- `GET /api/govee/state` - Get current device state
- `POST /api/govee/control` - Control device (power, brightness, color, temperature)

## Rate Limiting

The Govee API has a rate limit of 10 requests per minute and a cooldown of 5 seconds. The app automatically:
- Tracks request timing
- Shows countdown notifications when rate limited
- Disables controls during cooldown periods
- Provides visual feedback with progress bars
