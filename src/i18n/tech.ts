import {
  siOpenjdk, siSpringboot, siPostgresql, siTimescale, siReact, siExpo, siFastapi, siDocker, siEclipsemosquitto,
  siOllama, siLaravel, siPhp, siVite, siI18next, siNginx, siGithubactions, siFlyway, siTailwindcss, siLeaflet,
  siSqlite, siVuedotjs, siInertia, siTypescript, siMqtt, siFastify,
} from 'simple-icons';

type Icon = { title: string; path: string };

// Orden importa: la primera coincidencia gana. Los que no tienen ícono en simple-icons usan un glifo neutro.
const RULES: [RegExp, Icon][] = [
  [/^java\b/i, siOpenjdk], [/^spring/i, siSpringboot], [/^postgres/i, siPostgresql], [/^timescale/i, siTimescale],
  [/^react native/i, siReact], [/^react-i18next/i, siI18next], [/^react/i, siReact], [/^expo/i, siExpo],
  [/^fastapi/i, siFastapi], [/^docker/i, siDocker], [/^mosquitto/i, siEclipsemosquitto], [/^ollama/i, siOllama],
  [/^laravel/i, siLaravel], [/^sanctum/i, siLaravel], [/^php\b/i, siPhp], [/^vite/i, siVite], [/^nginx/i, siNginx],
  [/^github actions/i, siGithubactions], [/^flyway/i, siFlyway], [/^tailwind/i, siTailwindcss], [/^leaflet/i, siLeaflet],
  [/^sqlite/i, siSqlite], [/^vue/i, siVuedotjs], [/^inertia/i, siInertia], [/^typescript/i, siTypescript],
  [/^mqtt/i, siMqtt], [/^fastify/i, siFastify],
];

/** Íconos (de una sola tinta) para una etiqueta de stack; "A/B" devuelve los dos. */
export function techIcons(label: string): Icon[] {
  return label.split('/').map((part) => part.trim()).flatMap((part) => {
    const hit = RULES.find(([re]) => re.test(part));
    return hit ? [hit[1]] : [];
  });
}
