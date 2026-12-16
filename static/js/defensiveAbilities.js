/**
 * @typedef { "Normal" | "Fighting" | "Fire"| "Ice" | "Electric" | "Bug" | "Flying" | "Steel" | "Grass" | "Ground" | "Poison" | "Dark" | "Water" | "Psychic" | "Rock" | "Dragon" | "Ghost" | "Fairy" | "Mystery" | "None" | "Stellar" } PokeTypes
 */

/**
 * @typedef { "Physical" | "Special" | "Contact"} DamageSource
 */

/**
 * @typedef DefensiveAbilityAddedTypes
 * @property {PokeTypes} addedType
 */

/**
 * @typedef DefensiveAbilityConditionalCondition
 * @property {string} type
 * @property {string} value
 */
/**
 * @typedef DefensiveAbilityConditional
 * @property {DefensiveAbilityConditionalCondition} condition
 * @property {DefensiveAbilityResist} resistance
 */

/**
 * @typedef DefensiveAbilityConditionalArray
 * @property {Array.<DefensiveAbilityConditional>} conditionalResistances
 */
/**
 * @typedef {Object} DefensiveAbilityResist
 * @property {PokeTypes | DamageSource} damageSource
 * @property {number} multiplier
 * @property {string} [bonusEffect]
 */

/**
 * @typedef {Object} DefensiveAbilityResistArray
 * @property {Array.<DefensiveAbilityResist>} resists
 */
/**
 * @typedef {DefensiveAbilityResistArray | DefensiveAbilityConditionalArray | DefensiveAbilityAddedTypes } DefensiveAbility
 */
/**
 * @typedef {Object} DefensiveAbilitiesExport
 * @property {Object.<string, DefensiveAbility>} effects
 */
/**
 * @type {DefensiveAbilitiesExport}
 */
const defensiveAbilities = {
  "effects": {
    "Water Bubble": {
      "resists": [
        {
          "damageSource": "Fire",
          "multiplier": 0.5
        }
      ]
    },
    "Heatproof": {
      "resists": [
        {
          "damageSource": "Fire",
          "multiplier": 0.5
        }
      ]
    },
    "Thick Fat": {
      "resists": [
        {
          "damageSource": "Fire",
          "multiplier": 0.5
        },
        {
          "damageSource": "Ice",
          "multiplier": 0.5
        }
      ]
    },
    "Immunity": {
      "resists": [
        {
          "damageSource": "Poison",
          "multiplier": 0.5
        }
      ]
    },
    "Fossilized": {
      "resists": [
        {
          "damageSource": "Rock",
          "multiplier": 0.5
        }
      ]
    },
    "Raw Wood": {
      "resists": [
        {
          "damageSource": "Grass",
          "multiplier": 0.5
        }
      ]
    },
    "Water Compaction": {
      "resists": [
        {
          "damageSource": "Water",
          "multiplier": 0.5,
          "bonusEffect": "+2 Def"
        }
      ]
    },
    "Old Mariner": {
      "resists": [
        {
          "damageSource": "Fire",
          "multiplier": 0.5
        }
      ]
    },
    "Flame Bubble": {
      "resists": [
        {
          "damageSource": "Fire",
          "multiplier": 0.5
        }
      ]
    },
    "Deep Freeze": {
      "resists": [
        {
          "damageSource": "Fire",
          "multiplier": 0.5
        }
      ]
    },
    "Thermal Entropy": {
      "resists": [
        {
          "damageSource": "Fire",
          "multiplier": 0.5
        }
      ]
    },
    "Strong Foundation": {
      "resists": [
        {
          "damageSource": "Water",
          "multiplier": 0.5
        },
        {
          "damageSource": "Ground",
          "multiplier": 0.5
        }
      ]
    },
    "Sumo Guard": {
      "resists": [
        {
          "damageSource": "Fire",
          "multiplier": 0.5
        },
        {
          "damageSource": "Ice",
          "multiplier": 0.5
        }
      ]
    },
    "Tummyache": {
      "resists": [
        {
          "damageSource": "Fire",
          "multiplier": 0.5
        },
        {
          "damageSource": "Ice",
          "multiplier": 0.5
        }
      ]
    },
    "Purifying Salt": {
      "resists": [
        {
          "damageSource": "Ghost",
          "multiplier": 0.5
        }
      ]
    },
    "Heavy Metal": {
      "resists": [
        {
          "damageSource": "Ghost",
          "multiplier": 0.5
        },
        {
          "damageSource": "Dark",
          "multiplier": 0.5
        }
      ]
    },
    "Aegis Ward": {
      "resists": [
        {
          "damageSource": "Dark",
          "multiplier": 0.5
        },
        {
          "damageSource": "Ghost",
          "multiplier": 0.5
        },
        {
          "damageSource": "Psychic",
          "multiplier": 0.5
        }
      ]
    },
    "Elemental Aegis": {
      "resists": [
        {
          "damageSource": "Fire",
          "multiplier": 0.5
        },
        {
          "damageSource": "Electric",
          "multiplier": 0.5
        },
        {
          "damageSource": "Water",
          "multiplier": 0.5
        }
      ]
    },
    "Magma Armor": {
      "resists": [
        {
          "damageSource": "Water",
          "multiplier": 0.7
        },
        {
          "damageSource": "Ice",
          "multiplier": 0.7
        }
      ]
    },
    "Hyper Cleanse": {
      "resists": [
        {
          "damageSource": "Poison",
          "multiplier": 0.5
        }
      ]
    },
    "Thick Blubber": {
      "resists": [
        {
          "damageSource": "Fire",
          "multiplier": 0.25
        },
        {
          "damageSource": "Ice",
          "multiplier": 0.25
        }
      ]
    },
    "Dry Skin": {
      "resists": [
        {
          "damageSource": "Water",
          "multiplier": 0,
          "bonusEffect": "heals from Water"
        },
        {
          "damageSource": "Fire",
          "multiplier": 1.25
        }
      ]
    },
    "Iron Giant": {
      "resists": [
        {
          "damageSource": "Fire",
          "multiplier": 0.5
        },
        {
          "damageSource": "Physical",
          "multiplier": 0.8
        },
        {
          "damageSource": "Special",
          "multiplier": 0.8
        },
        {
          "damageSource": "Contact",
          "multiplier": 0.8
        }
      ]
    },
    "Droideka": {
      "resists": [
        {
          "damageSource": "Fire",
          "multiplier": 0.5
        },
        {
          "damageSource": "Physical",
          "multiplier": 0.8
        },
        {
          "damageSource": "Special",
          "multiplier": 0.8
        },
        {
          "damageSource": "Contact",
          "multiplier": 0.8
        }
      ]
    },
    "Fluffy": {
      "resists": [
        {
          "damageSource": "Fire",
          "multiplier": 2
        },
        {
          "damageSource": "Contact",
          "multiplier": 0.5
        }
      ]
    },
    "Puffy": {
      "resists": [
        {
          "damageSource": "Fire",
          "multiplier": 2
        },
        {
          "damageSource": "Contact",
          "multiplier": 0.5
        }
      ]
    },
    "Liquified": {
      "resists": [
        {
          "damageSource": "Water",
          "multiplier": 2
        },
        {
          "damageSource": "Contact",
          "multiplier": 0.5
        }
      ]
    },
    "Massive Pelt": {
      "resists": [
        {
          "damageSource": "Fire",
          "multiplier": 2
        },
        {
          "damageSource": "Contact",
          "multiplier": 0.5
        }
      ]
    },
    "Fluffiest": {
      "resists": [
        {
          "damageSource": "Fire",
          "multiplier": 4
        },
        {
          "damageSource": "Contact",
          "multiplier": 0.25
        }
      ]
    },
    "Fur Coat": {
      "resists": [
        {
          "damageSource": "Physical",
          "multiplier": 0.5
        }
      ]
    },
    "Apple Enlightenment": {
      "resists": [
        {
          "damageSource": "Physical",
          "multiplier": 0.5
        }
      ]
    },
    "Prismatic Fur": {
      "resists": [
        {
          "damageSource": "Physical",
          "multiplier": 0.5
        },
        {
          "damageSource": "Special",
          "multiplier": 0.5
        }
      ]
    },
    "Ice Scales": {
      "resists": [
        {
          "damageSource": "Special",
          "multiplier": 0.5
        }
      ]
    },
    "Fire Scales": {
      "resists": [
        {
          "damageSource": "Special",
          "multiplier": 0.5
        }
      ]
    },
    "Rainbow Scales": {
      "resists": [
        {
          "damageSource": "Special",
          "multiplier": 0.5
        }
      ]
    },
    "Ice Plumes": {
      "resists": [
        {
          "damageSource": "Special",
          "multiplier": 0.5
        }
      ]
    },
    "Prism Scales": {
      "resists": [
        {
          "damageSource": "Special",
          "multiplier": 0.7
        }
      ]
    },
    "Dead Bark": {
      "resists": [
        {
          "damageSource": "Physical",
          "multiplier": 0.85
        },
        {
          "damageSource": "Special",
          "multiplier": 0.85
        },
        {
          "damageSource": "Contact",
          "multiplier": 0.85
        }
      ],
      "addedType": "Ghost"
    },
    "Rock Armor": {
      "resists": [
        {
          "damageSource": "Physical",
          "multiplier": 0.9
        },
        {
          "damageSource": "Special",
          "multiplier": 0.9
        },
        {
          "damageSource": "Contact",
          "multiplier": 0.9
        }
      ],
      "addedType": "Rock"
    },
    "Battle Armor": {
      "resists": [
        {
          "damageSource": "Physical",
          "multiplier": 0.8
        },
        {
          "damageSource": "Special",
          "multiplier": 0.8
        },
        {
          "damageSource": "Contact",
          "multiplier": 0.8
        }
      ]
    },
    "Shell Armor": {
      "resists": [
        {
          "damageSource": "Physical",
          "multiplier": 0.8
        },
        {
          "damageSource": "Special",
          "multiplier": 0.8
        },
        {
          "damageSource": "Contact",
          "multiplier": 0.8
        }
      ]
    },
    "Dream State": {
      "resists": [
        {
          "damageSource": "Physical",
          "multiplier": 0.8
        },
        {
          "damageSource": "Special",
          "multiplier": 0.8
        },
        {
          "damageSource": "Contact",
          "multiplier": 0.8
        }
      ]
    },
    "Crust Coat": {
      "resists": [
        {
          "damageSource": "Physical",
          "multiplier": 0.8
        },
        {
          "damageSource": "Special",
          "multiplier": 0.8
        },
        {
          "damageSource": "Contact",
          "multiplier": 0.8
        }
      ]
    },
    "Parry": {
      "resists": [
        {
          "damageSource": "Physical",
          "multiplier": 0.8
        },
        {
          "damageSource": "Special",
          "multiplier": 0.8
        },
        {
          "damageSource": "Contact",
          "multiplier": 0.8
        }
      ]
    },
    "Deflect": {
      "resists": [
        {
          "damageSource": "Physical",
          "multiplier": 0.8
        },
        {
          "damageSource": "Special",
          "multiplier": 0.8
        },
        {
          "damageSource": "Contact",
          "multiplier": 0.8
        }
      ]
    },
    "Feathercoat": {
      "resists": [
        {
          "damageSource": "Physical",
          "multiplier": 0.9
        },
        {
          "damageSource": "Special",
          "multiplier": 0.9
        },
        {
          "damageSource": "Contact",
          "multiplier": 0.9
        }
      ]
    },
    "Mucus Membrane": {
      "resists": [
        {
          "damageSource": "Physical",
          "multiplier": 0.7
        },
        {
          "damageSource": "Special",
          "multiplier": 0.7
        },
        {
          "damageSource": "Contact",
          "multiplier": 0.7
        }
      ]
    },
    "Faraday Cage": {
      "resists": [
        {
          "damageSource": "Physical",
          "multiplier": 0.8
        },
        {
          "damageSource": "Special",
          "multiplier": 0.8
        },
        {
          "damageSource": "Contact",
          "multiplier": 0.8
        }
      ]
    },
    "Toxic Shell": {
      "resists": [
        {
          "damageSource": "Physical",
          "multiplier": 0.8
        },
        {
          "damageSource": "Special",
          "multiplier": 0.8
        },
        {
          "damageSource": "Contact",
          "multiplier": 0.8
        }
      ]
    },
    "Shattered Armor": {
      "resists": [
        {
          "damageSource": "Physical",
          "multiplier": 0.8
        },
        {
          "damageSource": "Special",
          "multiplier": 0.8
        },
        {
          "damageSource": "Contact",
          "multiplier": 0.8
        }
      ]
    },
    "Fortress": {
      "resists": [
        {
          "damageSource": "SE",
          "multiplier": 0.65
        },
        {
          "damageSource": "Physical",
          "multiplier": 0.8
        },
        {
          "damageSource": "Special",
          "multiplier": 0.8
        },
        {
          "damageSource": "Contact",
          "multiplier": 0.8
        }
      ]
    },
    "Filter": {
      "resists": [
        {
          "damageSource": "SE",
          "multiplier": 0.65
        }
      ]
    },
    "Solid Rock": {
      "resists": [
        {
          "damageSource": "SE",
          "multiplier": 0.65
        }
      ]
    },
    "Prism Armor": {
      "resists": [
        {
          "damageSource": "SE",
          "multiplier": 0.65
        }
      ]
    },
    "Permafrost": {
      "resists": [
        {
          "damageSource": "SE",
          "multiplier": 0.65
        }
      ]
    },
    "Thick Skin": {
      "resists": [
        {
          "damageSource": "SE",
          "multiplier": 0.65
        }
      ]
    },
    "Flame Shield": {
      "resists": [
        {
          "damageSource": "SE",
          "multiplier": 0.65
        }
      ]
    },
    "Primal Armor": {
      "resists": [
        {
          "damageSource": "SE",
          "multiplier": 0.5
        }
      ]
    },
    "Refrigerator": {
      "resists": [
        {
          "damageSource": "SE",
          "multiplier": 0.65
        }
      ]
    },
    "Steelworker": {
      "conditionalResistances": [
        {
          "condition": {
            "type": "type",
            "value": "Steel"
          },
          "resistance": [
            {
              "damageSource": "Ghost",
              "multiplier": 0.5
            },
            {
              "damageSource": "Dark",
              "multiplier": 0.5
            }
          ]
        }
      ]
    },
    "Seaweed": {
      "conditionalResistances": [
        {
          "condition": {
            "type": "type",
            "value": "Grass"
          },
          "resistance": [
            {
              "damageSource": "Fire",
              "multiplier": 0.5
            }
          ]
        }
      ]
    },
    "Sand Guard": {
      "conditionalResistances": [
        {
          "condition": {
            "type": "weather",
            "value": "Sand"
          },
          "resistance": [
            {
              "damageSource": "Special",
              "multiplier": 0.5
            }
          ]
        }
      ]
    },
    "Sun Basking": {
      "conditionalResistances": [
        {
          "condition": {
            "type": "weather",
            "value": "Sun"
          },
          "resistance": [
            {
              "damageSource": "Physical",
              "multiplier": 0.5
            }
          ]
        }
      ]
    },
    "Christmas Spirit": {
      "conditionalResistances": [
        {
          "condition": {
            "type": "weather",
            "value": "Hail"
          },
          "resistance": [
            {
              "damageSource": "Physical",
              "multiplier": 0.5
            },
            {
              "damageSource": "Special",
              "multiplier": 0.5
            },
            {
              "damageSource": "Contact",
              "multiplier": 0.5
            }
          ]
        }
      ]
    },
    "Flash Fire": {
      "resists": [
        {
          "damageSource": "Fire",
          "multiplier": 0,
          "bonusEffect": "x1.5 Fire moves after hit"
        }
      ]
    },
    "Sap Sipper": {
      "resists": [
        {
          "damageSource": "Grass",
          "multiplier": 0,
          "bonusEffect": "redirects, +Atk"
        }
      ]
    },
    "Volt Absorb": {
      "resists": [
        {
          "damageSource": "Electric",
          "multiplier": 0,
          "bonusEffect": "heals 25% HP"
        }
      ]
    },
    "Lightning Rod": {
      "resists": [
        {
          "damageSource": "Electric",
          "multiplier": 0,
          "bonusEffect": "redirects, +Atk"
        }
      ]
    },
    "Motor Drive": {
      "resists": [
        {
          "damageSource": "Electric",
          "multiplier": 0,
          "bonusEffect": "+Speed"
        }
      ]
    },
    "Water Absorb": {
      "resists": [
        {
          "damageSource": "Water",
          "multiplier": 0,
          "bonusEffect": "heals 25% HP"
        }
      ]
    },
    "Storm Drain": {
      "resists": [
        {
          "damageSource": "Water",
          "multiplier": 0,
          "bonusEffect": "redirects, +Atk"
        }
      ]
    },
    "Evaporate": {
      "resists": [
        {
          "damageSource": "Water",
          "multiplier": 0,
          "bonusEffect": "sets Mist"
        }
      ]
    },
    "Levitate": {
      "resists": [
        {
          "damageSource": "Ground",
          "multiplier": 0
        }
      ]
    },
    "Dragonfly": {
      "resists": [
        {
          "damageSource": "Ground",
          "multiplier": 0
        }
      ],
      "addedType": "Dragon"
    },
    "Mountaineer": {
      "resists": [
        {
          "damageSource": "Rock",
          "multiplier": 0
        }
      ]
    },
    "Poison Absorb": {
      "resists": [
        {
          "damageSource": "Poison",
          "multiplier": 0,
          "bonusEffect": "redirects, heals 25% HP"
        }
      ]
    },
    "Aerodynamics": {
      "resists": [
        {
          "damageSource": "Flying",
          "multiplier": 0,
          "bonusEffect": "+Speed"
        }
      ]
    },
    "Well Baked Body": {
      "resists": [
        {
          "damageSource": "Fire",
          "multiplier": 0,
          "bonusEffect": "+Def sharply"
        }
      ]
    },
    "Elemental Vortex": {
      "resists": [
        {
          "damageSource": "Fire",
          "multiplier": 0,
          "bonusEffect": "Fire: x1.5 Fire moves | Water: heals 25% HP"
        },
        {
          "damageSource": "Water",
          "multiplier": 0
        }
      ]
    },
    "Justified": {
      "resists": [
        {
          "damageSource": "Dark",
          "multiplier": 0,
          "bonusEffect": "+Atk"
        }
      ]
    },
    "Ice Dew": {
      "resists": [
        {
          "damageSource": "Ice",
          "multiplier": 0,
          "bonusEffect": "redirects, +Atk"
        }
      ]
    },
    "Earth Eater": {
      "resists": [
        {
          "damageSource": "Ground",
          "multiplier": 0,
          "bonusEffect": "heals 25% HP"
        }
      ]
    },
    "Hover": {
      "resists": [
        {
          "damageSource": "Ground",
          "multiplier": 0
        }
      ],
      "addedType": "Psychic"
    },
    "Aerialist": {
      "resists": [
        {
          "damageSource": "Ground",
          "multiplier": 0
        }
      ]
    },
    "Imposing Wings": {
      "resists": [
        {
          "damageSource": "Ground",
          "multiplier": 0
        }
      ]
    },
    "Desolate Sun": {
      "resists": [
        {
          "damageSource": "Ground",
          "multiplier": 0,
          "bonusEffect": "heals 25% HP"
        }
      ],
      "conditionalResistances": [
        {
          "condition": {
            "type": "weather",
            "value": "Sun"
          },
          "resistance": [
            {
              "damageSource": "Water",
              "multiplier": 0
            }
          ]
        }
      ]
    },
    "Reservoir": {
      "resists": [
        {
          "damageSource": "Water",
          "multiplier": 0,
          "bonusEffect": "Water: heals 25% HP, redirects"
        }
      ]
    },
    "Desolate Land": {
      "conditionalResistances": [
        {
          "condition": {
            "type": "weather",
            "value": "Sun"
          },
          "resistance": [
            {
              "damageSource": "Water",
              "multiplier": 0
            }
          ]
        }
      ]
    },
    "Primordial Sea": {
      "conditionalResistances": [
        {
          "condition": {
            "type": "weather",
            "value": "Rain"
          },
          "resistance": [
            {
              "damageSource": "Fire",
              "multiplier": 0
            }
          ]
        }
      ]
    },
    "Fey Flight": {
      "resists": [
        {
          "damageSource": "Ground",
          "multiplier": 0
        }
      ],
      "addedType": "Fairy"
    },
    "Radiance": {
      "resists": [
        {
          "damageSource": "Dark",
          "multiplier": 0
        }
      ]
    },
    "Heat Sink": {
      "resists": [
        {
          "damageSource": "Fire",
          "multiplier": 0,
          "bonusEffect": "redirects, +Atk"
        }
      ]
    },
    "Gifted Mind": {
      "resists": [
        {
          "damageSource": "Ghost",
          "multiplier": 0
        },
        {
          "damageSource": "Bug",
          "multiplier": 0
        },
        {
          "damageSource": "Dark",
          "multiplier": 0
        }
      ]
    },
    "Fearless": {
      "resists": [
        {
          "damageSource": "Ghost",
          "multiplier": 0.5,
        }
      ]
    },
    "Beachball": {
      "resists": [
        {
          "damageSource": "Normal",
          "multiplier": 0.5,
        }
      ]
    },
    "Phantom": {
      "addedType": "Ghost"
    },
    "Metallic": {
      "addedType": "Steel"
    },
    "Half Drake": {
      "addedType": "Dragon"
    },
    "Ice Age": {
      "addedType": "Ice"
    },
    "Grounded": {
      "addedType": "Ground"
    },
    "Aquatic": {
      "addedType": "Water"
    },
    "Turboblaze": {
      "addedType": "Fire"
    },
    "Teravolt": {
      "addedType": "Electric"
    },
    "Fairy Tale": {
      "addedType": "Fairy"
    },
    "Aquatic Dweller": {
      "addedType": "Water"
    },
    "Metallic Jaws": {
      "addedType": "Steel"
    },
    "Bruiser": {
      "addedType": "Fighting"
    },
    "Rocky Exterior": {
      "addedType": "Rock"
    },
    "Lightning Born": {
      "addedType": "Electric"
    },
    "Komodo": {
      "addedType": "Dragon"
    },
    "Lightsaber": {
      "addedType": "Fire"
    },
    "Ominous Shroud": {
      "addedType": "Ghost"
    },
    // only true in 2.65.5
    /* "Voltron": {
      "addedType": "Steel"
    }, */
    // true only in 2.65.4
    /* "Waterborne": {
      "addedType": "Water"
    }, */
    "Atlantic Ruler": {
      "addedType": "Water"
    },
    "Draconic Might": {
      "addedType": "Dragon"
    },
    "Dragonfruit": {
      "addedType": "Dragon"
    },
    "Witch Broom": {
      "addedType": "Psychic"
    },
    "Bioluminescent": {
      "addedType": "Electric"
    },
    "Chlorophyllo": {
      "addedType": "Grass"
    },
    "Charge Spores": {
      "addedType": "Electric"
    },
    "Da Vinci": {
      "addedType": "Flying"
    },
    "Dune Terror": {
      "conditionalResistances": [
        {
          "condition": {
            "type": "weather",
            "value": "Sand"
          },
          "resistance": [
            {
              "damageSource": "Physical",
              "multiplier": 0.65
            },
            {
              "damageSource": "Special",
              "multiplier": 0.65
            },
            {
              "damageSource": "Contact",
              "multiplier": 0.65
            }
          ]
        }
      ]
    },
    "Madness Enhancement": {
      "conditionalResistances": [
        {
          "condition": {
            "type": "weather",
            "value": "Fog"
          },
          "resistance": [
            {
              "damageSource": "Physical",
              "multiplier": 0.5
            },
            {
              "damageSource": "Special",
              "multiplier": 0.5
            },
            {
              "damageSource": "Contact",
              "multiplier": 0.5
            }
          ]
        }
      ]
    },
    "Foggy Eye": {
      "conditionalResistances": [
        {
          "condition": {
            "type": "weather",
            "value": "Fog"
          },
          "resistance": [
            {
              "damageSource": "Ghost",
              "multiplier": 0.5
            }
          ]
        }
      ]
    },
    "Dragonfruit": {
      "addedType": "Dragon"
    },
    "Rock Armor": {
      "addedType": "Rock"
    },
    "Bad Guy": {
      "addedType": "Dark"
    },
    "Ignition": {
      "addedType": "Fire"
    },
    "Smarty Pants": {
      "addedType": "Psychic"
    },
    "Bird Type": {
      "addedType": "Flying"
    },
    "Creepy Crawlie": {
      "addedType": "Bug"
    },
    "Blistering Sun": {
      "resists": [
        {
          "damageSource": "Water",
          "multiplier": 0
        }
      ]
    },
    "Fire Aspect": {
      "resists": [
        {
          "damageSource": "Fire",
          "multiplier": 0
        }
      ]
    },
    "Heavy Metal": {
      "resists": [
        {
          "damageSource": "Dark",
          "multiplier": 0.5
        },
        {
          "damageSource": "Ghost",
          "multiplier": 0.5
        },
      ]
    },
    "Hyper Cleanse": {
      "resists": [
        {
          "damageSource": "Poison",
          "multiplier": 0.5
        }
      ]
    },
    "Lightning Aspect": {
      "resists": [
        {
          "damageSource": "Electric",
          "multiplier": 0
        }
      ]
    },
    "Petroleum Jelly": {
      "resists": [
        {
          "damageSource": "Poison",
          "multiplier": 0.5
        },
        {
          "damageSource": "Water",
          "multiplier": 2
        },
      ]
    },
    "Massive Pelt": {
      "resists": [
        {
          "damageSource": "Fire",
          "multiplier": 1.5
        }
      ]
    },
    "Molten Core": {
      "resists": [
        {
          "damageSource": "Rock",
          "multiplier": 0
        }
      ]
    },
    "Purifying Salt": {
      "resists": [
        {
          "damageSource": "Ghost",
          "multiplier": 0.5
        }
      ]
    },
    "Stainless Steel": {
      "conditionalResistances": [
        {
          "condition": {
            "type": "type",
            "value": "Steel"
          },
          "resistance": [
            {
              "damageSource": "Ghost",
              "multiplier": 0.5
            },
            {
              "damageSource": "Dark",
              "multiplier": 0.5
            }
          ]
        }
      ]
    },
    "Stone Cutter": {
      "resists": [
        {
          "damageSource": "Rock",
          "multiplier": 0.5
        }
      ]
    },
    "Strong Foundation": {
      "resists": [
        {
          "damageSource": "Ground",
          "multiplier": 0.5
        },
        {
          "damageSource": "Water",
          "multiplier": 0.5
        },
      ]
    },
    "Sumo Guard": {
      "resists": [
        {
          "damageSource": "Fire",
          "multiplier": 0.5
        },
        {
          "damageSource": "Ice",
          "multiplier": 0.5
        },
      ]
    },
    "Tummyache": {
      "resists": [
        {
          "damageSource": "Fire",
          "multiplier": 0.5
        },
        {
          "damageSource": "Ice",
          "multiplier": 0.5
        },
      ]
    },
    "Witch Broom": {
      "resists": [
        {
          "damageSource": "Ground",
          "multiplier": 0
        }
      ]
    },
    "Thermal Dweller": {
      "resists": [
        {
          "damageSource": "Fire",
          "multiplier": 0
        }
      ]
    },
    "Packed Ice": {
      "resists": [
        {
          "damageSource": "Ice",
          "multiplier": 0
        }
      ]
    },
    "Sour Apple": {
      "resists": [
        {
          "damageSource": "Ground",
          "multiplier": 0
        }
      ]
    },
    "High Rise": {
      "conditionalResistances": [
        {
          "condition": {
            "type": "type",
            "value": "Steel"
          },
          "resistance": [
            {
              "damageSource": "Ghost",
              "multiplier": 0.5
            },
            {
              "damageSource": "Dark",
              "multiplier": 0.5
            }
          ]
        }
      ]
    },
  }
}

export default defensiveAbilities