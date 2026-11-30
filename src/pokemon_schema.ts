import * as z from "zod";

export const urlSchema = z.object({
    name: z.string(),
    url: z.string(),
});

const gameIndexSchema = z.object({
    game_index: z.number(),
    version: urlSchema
});

const abilitySchema = z.object({
    is_hidden: z.boolean(),
    slot: z.number(),
    ability: z.object({
        name: z.string(),
        url: z.string(),
    }).nullable(),
});

const pastAbilitySchema = z.object({
    generation: urlSchema,
    abilities: z.array(abilitySchema),
});

const versionDetailsSchema = z.object({
    rarity: z.number(),
    version: urlSchema,
});

const pokemonItemSchema = z.object({
    item: urlSchema,
    version_details: z.array(versionDetailsSchema),
});

const versionGroupDetailSchema = z.object({
    level_learned_at: z.number(),
    version_group: urlSchema,
    move_learn_method: urlSchema,
    order: z.number().nullable(),
    enhancement_level: z.number().nullable(),
});

const moveSchema = z.object({
    move: urlSchema,
    version_group_details: z.array(versionGroupDetailSchema),
});

const crySchema = z.object({
    latest: z.string(),
    legacy: z.string(),
});

const statSchema = z.object({
    base_stat: z.number(),
    effort: z.number(),
    stat: urlSchema,
});

const pastStatSchema = z.object({
    generation: urlSchema,
    stats: z.array(statSchema),
});

const typeSchema = z.object({
    slot: z.number(),
    type: urlSchema,
});

const pastTypeSchema = z.object({
    generation: urlSchema,
    types: z.array(typeSchema),
});

export const pokemonSchema = z.object({
    id: z.number(),
    name: z.string(),
    base_experience: z.number(),
    height: z.number(),
    is_default: z.boolean(),
    order: z.number(),
    weight: z.number(),
    abilities: z.array(abilitySchema),
    past_abilities: z.array(pastAbilitySchema),
    forms: z.array(urlSchema),
    game_indices: z.array(gameIndexSchema),
    held_items: z.array(pokemonItemSchema),
    location_area_encounters: z.string(),
    moves: z.array(moveSchema),
    species: urlSchema,
    sprites: z.any(),
    cries: crySchema,
    stats: z.array(statSchema),
    past_stats: z.array(pastStatSchema),
    types: z.array(typeSchema),
    past_types: z.array(pastTypeSchema),
});

