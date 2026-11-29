import type { County } from "~/lib/county-data";

export const MAX_COUNTY_MATCHES = 20;

const normalize = (text: string) =>
	text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

export const matchCounties = (counties: County[], query: string) => {
	const terms = normalize(query)
		.split(/[\s,]+/)
		.filter(Boolean);
	if (terms.length === 0) return [];
	return counties
		.filter((county) => {
			const haystack = normalize(`${county.name} ${county.state}`);
			return terms.every((term) => haystack.includes(term));
		})
		.slice(0, MAX_COUNTY_MATCHES);
};
