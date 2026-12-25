// Windows 11, December 26, 2026. Each trial records window time (ms),
// private working set (decimal MB) and the number of live processes.
const results = [
  { name: "Micro", edition: "Micro", version: "0.1.0", disk: 17.11, trials: [[733, 120.88, 7], [42, 121.7, 7], [988, 122.89, 7]] },
  { name: "Chrome", edition: "Chrome for Testing", version: "159.0.8154.112", disk: 476.17, trials: [[611, 202.91, 11], [376, 196.01, 10], [403, 203.58, 11]] },
  { name: "Edge", edition: "Microsoft Edge", version: "159.0.4402.78", disk: 1012.32, trials: [[358, 186.07, 12], [344, 143.55, 8], [348, 146.48, 8]] },
  { name: "Firefox", edition: "Firefox", version: "162.0.2", disk: 379.24, trials: [[667, 709.97, 11], [537, 743.54, 11], [634, 760.91, 11]] },
  { name: "Brave", edition: "Brave", version: "1.101.68", disk: 576.17, trials: [[664, 152.54, 7], [448, 150.33, 7], [595, 130.48, 7]] },
  { name: "Helium", edition: "Helium", version: "0.23.4.1", disk: 445.03, trials: [[426, 853.58, 9], [397, 551.1, 10], [493, 690.36, 10]] },
  { name: "Zen", edition: "Zen Browser", version: "1.28b", disk: 457.61, trials: [[738, 554.23, 10], [660, 505.76, 10], [571, 482.82, 10]] },
];

export const browsers = results.map(({ trials, ...browser }) => {
  const sorted = (column: number) => trials.map(row => row[column]).sort((a, b) => a - b);
  const time = sorted(0);
  const ram = sorted(1);
  return {
    ...browser,
    startup: time[1],
    memory: ram[1],
    processes: sorted(2)[1],
    timeRange: time[0] + " to " + time[2],
    ramRange: ram[0] + " to " + ram[2],
  };
});
