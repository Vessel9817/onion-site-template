const res = await fetch('https://raw.githubusercontent.com/Vessel9817/renovate-config/refs/heads/main/renovate-global.json');
// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
const globalConfig = await res.json();

export default globalConfig;
