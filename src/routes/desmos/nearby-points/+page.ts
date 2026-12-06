import { load as loadParent } from "../+page";
import { defineData } from "#common/pagedata"

export const load = defineData( loadParent, {
	title: "Nearby Points",
	thumbnail: "integralabuse.png"
} )