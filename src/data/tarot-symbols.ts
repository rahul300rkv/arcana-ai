import type { LocaleCode } from "@/locales/types";
import { SYMBOLS_UI, type LocalizedSymbolEntry, type TarotSymbolDisplay } from "@/locales/tarot-symbols/types";
import { MAJOR_SYMBOLS } from "@/locales/tarot-symbols/major";
import { WANDS_SYMBOLS } from "@/locales/tarot-symbols/wands";
import { CUPS_SYMBOLS } from "@/locales/tarot-symbols/cups";
import { SWORDS_SYMBOLS } from "@/locales/tarot-symbols/swords";
import { PENTACLES_SYMBOLS } from "@/locales/tarot-symbols/pentacles";

const ALL_SYMBOLS: Record<string, LocalizedSymbolEntry> = {
  ...MAJOR_SYMBOLS,
  ...WANDS_SYMBOLS,
  ...CUPS_SYMBOLS,
  ...SWORDS_SYMBOLS,
  ...PENTACLES_SYMBOLS,
};

export const CARD_SYMBOL_IDS: Record<string, [string, string, string]> = {
  "major-00": ["white_rose", "cliff_sun", "white_dog"],
  "major-01": ["lemniscate", "four_suit_altar", "roses_lilies"],
  "major-02": ["boaz_jachin", "pomegranate_veil", "crescent_tora"],
  "major-03": ["twelve_star_crown", "venus_shield", "wheat_waterfall"],
  "major-04": ["ram_throne", "ankh_orb", "red_mountains"],
  "major-05": ["triple_crown", "crossed_keys", "two_acolytes"],
  "major-06": ["angel_raphael", "tree_of_life", "tree_of_knowledge"],
  "major-07": ["starry_canopy", "black_white_sphinxes", "winged_sun_disk"],
  "major-08": ["tamed_lion", "lemniscate", "flower_garland"],
  "major-09": ["star_lantern", "pilgrim_staff", "snowy_peak"],
  "major-10": ["alchemical_wheel", "four_fixed_creatures", "anubis_typhon_sphinx"],
  "major-11": ["scales_balance", "upright_sword", "purple_veil_pillars"],
  "major-12": ["inverted_suspension", "radiant_halo", "living_tau_cross"],
  "major-13": ["white_banner_rose", "pale_horse_armor", "rising_twin_towers_sun"],
  "major-14": ["flowing_chalices", "iris_triangle", "mountain_crown_path"],
  "major-15": ["loose_chains", "inverted_pentagram", "bat_wings_torch"],
  "major-16": ["lightning_crown", "falling_figures", "rocky_spire"],
  "major-17": ["eight_pointed_star", "pouring_urns", "ibis_tree"],
  "major-18": ["crayfish_pool", "wolf_and_dog", "twin_towers_moon"],
  "major-19": ["radiant_sun_face", "white_horse_child", "sunflowers_wall"],
  "major-20": ["gabriel_trumpet", "rising_figures", "tidal_mountains"],
  "major-21": ["laurel_wreath", "twin_batons_dancer", "four_fixed_creatures"],

  "wands-ace": ["cloud_hand_wand", "sprouting_leaves", "distant_castle"],
  "wands-two": ["miniature_globe", "crenellated_battlement", "crossed_roses_lilies_anchor"],
  "wands-three": ["three_ships_sea", "golden_horizon", "cliff_lookout"],
  "wands-four": ["four_wand_canopy", "harvest_garland", "distant_castle"],
  "wands-five": ["five_crossed_wands", "varied_tunics", "open_field_spar"],
  "wands-six": ["laurel_wreath_wand", "white_horse_parade", "cheering_crowd"],
  "wands-seven": ["elevated_ridge", "mismatched_shoes", "six_challenger_wands"],
  "wands-eight": ["eight_flying_wands", "winding_river", "clear_sky_sprint"],
  "wands-nine": ["bandaged_forehead", "eight_palisade_wands", "watchful_stance"],
  "wands-ten": ["ten_heavy_wands", "distant_village", "bent_posture"],
  "wands-page": ["salamander_tunic", "desert_pyramids", "sprouting_wand_gaze"],
  "wands-knight": ["leaping_red_steed", "plumed_helmet", "salamander_tunic"],
  "wands-queen": ["black_cat_familiar", "sunflower_wand", "twin_lions_throne"],
  "wands-king": ["biting_salamander", "flame_crown", "salamander_tunic"],

  "cups-ace": ["dove_host_chalice", "five_streams_lotus", "cloud_hand_cup"],
  "cups-two": ["winged_lion_caduceus", "exchanged_chalices", "hillside_cottage"],
  "cups-three": ["raised_goblets", "autumn_harvest", "linked_circle_dance"],
  "cups-four": ["folded_arms_tree", "three_grounded_cups", "cloud_offered_cup"],
  "cups-five": ["three_spilled_cups", "black_cloak_grief", "stone_bridge_castle"],
  "cups-six": ["six_starred_chalices", "young_flower_gift", "sheltered_courtyard"],
  "cups-seven": ["seven_cloud_visions", "serpent_wreath_dragon", "shadowed_dreamer"],
  "cups-eight": ["eight_stacked_cups", "eclipse_moon", "rocky_mountain_ascent"],
  "cups-nine": ["nine_arched_goblets", "velvet_drape_bench", "crossed_arms_smile"],
  "cups-ten": ["rainbow_ten_cups", "embracing_couple", "family_cottage"],
  "cups-page": ["fish_emerging_cup", "lotus_tunic", "gentle_ocean_waves"],
  "cups-knight": ["winged_helmet_armor", "gentle_white_horse", "winding_stream_cliff"],
  "cups-queen": ["covered_ornate_cup", "cherub_water_throne", "pebbles_shoreline"],
  "cups-king": ["leaping_fish_ship", "amethyst_robe", "floating_ocean_throne"],

  "swords-ace": ["crown_wreath_blade", "olive_palm_branch", "jagged_peaks"],
  "swords-two": ["blindfold_crossed_blades", "crescent_moon", "rocky_calm_sea"],
  "swords-three": ["three_pierced_heart", "heavy_rain_clouds", "stormy_gray_sky"],
  "swords-four": ["stained_glass_window", "praying_effigy", "three_wall_one_below_swords"],
  "swords-five": ["smirking_victor", "discarded_blades", "choppy_windswept_sky"],
  "swords-six": ["ferryman_pole_boat", "six_upright_swords", "cloaked_passengers"],
  "swords-seven": ["five_stolen_blades", "two_left_blades", "distant_camp_tents"],
  "swords-eight": ["bound_blindfolded_figure", "eight_encircling_swords", "muddy_shore_citadel"],
  "swords-nine": ["weeping_bedside_hands", "nine_horizontal_swords", "zodiac_quilt"],
  "swords-ten": ["ten_swords_back", "black_night_sky", "golden_dawn_horizon"],
  "swords-page": ["windswept_hair_clouds", "alert_two_handed_sword", "flocking_birds"],
  "swords-knight": ["charging_storm_steed", "swept_trees_clouds", "raised_lance_sword"],
  "swords-queen": ["butterfly_throne", "parted_cloud_hand", "raised_vertical_sword"],
  "swords-king": ["butterfly_crown_pillars", "tilted_judgment_sword", "calm_cypress_clouds"],

  "pentacles-ace": ["garden_arch_lilies", "cloud_hand_coin", "distant_peaks"],
  "pentacles-two": ["lemniscate_juggling", "rocking_ships_waves", "tall_red_hat"],
  "pentacles-three": ["gothic_church_arch", "sculptor_bench", "monk_architect_plans"],
  "pentacles-four": ["crown_pentacle_head", "feet_cradled_coins", "walled_city_skyline"],
  "pentacles-five": ["stained_glass_five_coins", "snowy_barefoot_beggars", "crutch_bell_shelter"],
  "pentacles-six": ["balanced_merchant_scales", "kneeling_seekers", "six_falling_coins"],
  "pentacles-seven": ["seven_coin_vine", "leaning_hoe_watch", "patient_harvest_gaze"],
  "pentacles-eight": ["craftsman_bench_chisel", "eight_carved_coins", "distant_town"],
  "pentacles-nine": ["hooded_falcon", "grapevine_trellis", "background_manor_snail"],
  "pentacles-ten": ["archway_patriarch", "loyal_white_hounds", "kabbalistic_ten_coins"],
  "pentacles-page": ["cradled_floating_coin", "plowed_green_meadow", "distant_blue_hills"],
  "pentacles-knight": ["heavy_dark_steed", "plowed_fertile_fields", "oak_leaf_helm"],
  "pentacles-queen": ["rabbit_fertility_throne", "red_rose_archway", "cradled_gold_coin"],
  "pentacles-king": ["carved_bull_throne", "grapevine_emerald_robe", "stone_citadel_castle"],
};

export function getCardSymbols(cardId: string, lang: LocaleCode): TarotSymbolDisplay[] {
  const ids = CARD_SYMBOL_IDS[cardId];
  if (!ids) return [];
  return ids
    .map((id) => {
      const entry = ALL_SYMBOLS[id];
      if (!entry) return null;
      const loc = entry[lang] ?? entry.en;
      return { id, name: loc.name, meaning: loc.meaning };
    })
    .filter((item): item is TarotSymbolDisplay => item !== null);
}

export function getSymbolsUi(lang: LocaleCode) {
  return SYMBOLS_UI[lang] ?? SYMBOLS_UI.en;
}
