# MMM-RunningPBs

A simple [MagicMirror²](https://magicmirror.builders/) module that shows your running personal bests (PBs) in a table: distance, time, and the date you set it.

You enter the PBs yourself in `config.js`. The module doesn't connect to Strava, Garmin or any other service, so it works offline and needs no API keys. When you set a new PB, update the config and restart MagicMirror.

```
Distance   | Time      | Date
-----------|-----------|-----------
5K         | 21:45     | 2026-04-12
10K        | 45:30     | 2025-10-05
Half       | 1:42:10   | 2026-03-22
Marathon   | 3:45:00   | 2025-11-02
```

## Installation

```bash
cd ~/MagicMirror/modules
git clone https://github.com/BerkSmash1984/MMM-RunningPBs.git
```

No `npm install` needed.

## Configuration

Add the module to `config/config.js`:

```js
{
    module: "MMM-RunningPBs",
    position: "top_left",
    header: "Personal Bests",
    config: {
        personalBests: {
            "5K":       { time: "21:45",   date: "2026-04-12" },
            "10K":      { time: "45:30",   date: "2025-10-05" },
            "Half":     { time: "1:42:10", date: "2026-03-22" },
            "Marathon": { time: "3:45:00", date: "2025-11-02" }
        }
    }
},
```

### Options

| Option | Default | Description |
|---|---|---|
| `personalBests` | `{}` | Your PBs. Each entry's **name** becomes the Distance column, and its `time` and `date` fill the other two columns. |

Notes:
- The names, times and dates are shown exactly as you type them, so use whatever format you like (`"5 km"`, `"Mile"`, `"Apr 12, 2026"`).
- Rows appear in the order you list them.
- Use quotes around names that start with a number or contain spaces, such as `"5K"` or `"Half Marathon"`.
- The table heading comes from MagicMirror's standard `header` setting.

## Styling

The table uses the `pb-table` CSS class. To change its look, override it in `~/MagicMirror/css/custom.css`. For example, for a light-on-dark header that matches most mirrors:

```css
.pb-table th {
    background-color: transparent;
    color: #fff;
    border-bottom: 1px solid #666;
}
```

## License

MIT
