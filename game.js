// ============================================================================
// TWO HEARTS – The Ultimate Love Adventure
// Complete 2D Co-op Platformer with 5 Worlds & 20 Levels
// ============================================================================

const SAVE_KEY = 'two_hearts_save_v1';

// --- World Definitions ---
const WORLDS = [
    {
        id: 1,
        name: 'Love Island',
        emoji: '🏝️',
        bgTop: '#72efdd',
        bgBottom: '#48bfe3',
        platformColor: '#f4a261',
        platformTop: '#52b788',
        accent: '#ff477e',
        hazardColor: '#0077b6'
    },
    {
        id: 2,
        name: 'Crazy Kitchen',
        emoji: '🍳',
        bgTop: '#fff1e6',
        bgBottom: '#fde2e4',
        platformColor: '#d4a373',
        platformTop: '#faedcd',
        accent: '#e76f51',
        hazardColor: '#e63946'
    },
    {
        id: 3,
        name: 'Mystery Forest',
        emoji: '🌲',
        bgTop: '#1b4332',
        bgBottom: '#2d6a4f',
        platformColor: '#4a3f35',
        platformTop: '#74c69d',
        accent: '#b5179e',
        hazardColor: '#7209b7'
    },
    {
        id: 4,
        name: 'Sky Adventure',
        emoji: '☁️',
        bgTop: '#4cc9f0',
        bgBottom: '#f72585',
        platformColor: '#e0fbfc',
        platformTop: '#ffffff',
        accent: '#ffb703',
        hazardColor: '#3a0ca3'
    },
    {
        id: 5,
        name: 'Final Castle',
        emoji: '🏰',
        bgTop: '#240046',
        bgBottom: '#5a189a',
        platformColor: '#495057',
        platformTop: '#adb5bd',
        accent: '#ffd166',
        hazardColor: '#d90429'
    }
];

// --- 20 Level Definitions ---
// Each level: { id, world, name, hint, boySpawn, girlSpawn, goal, platforms, hearts, switches, gates, keys, doors, hazards, enemies }
const LEVELS = [
    // ================= WORLD 1: LOVE ISLAND =================
    {
        id: 1, world: 1, name: 'First Meeting',
        hint: 'Move Boy (A/D/W) & Girl (Arrows) together to the Love Portal!',
        boySpawn: { x: 80, y: 420 }, girlSpawn: { x: 840, y: 420 },
        goal: { x: 455, y: 250, w: 50, h: 60 },
        platforms: [
            { x: 0, y: 480, w: 960, h: 60 },
            { x: 160, y: 390, w: 160, h: 20 },
            { x: 640, y: 390, w: 160, h: 20 },
            { x: 360, y: 310, w: 240, h: 22 }
        ],
        hearts: [{ x: 240, y: 350 }, { x: 720, y: 350 }, { x: 480, y: 275 }],
        switches: [], gates: [], keys: [], doors: [], hazards: [], enemies: []
    },
    {
        id: 2, world: 1, name: 'Collect the Hearts',
        hint: 'Grab all glowing hearts and jump across the island!',
        boySpawn: { x: 60, y: 420 }, girlSpawn: { x: 110, y: 420 },
        goal: { x: 860, y: 190, w: 50, h: 60 },
        platforms: [
            { x: 0, y: 480, w: 260, h: 60 },
            { x: 320, y: 410, w: 150, h: 20 },
            { x: 530, y: 340, w: 150, h: 20 },
            { x: 740, y: 250, w: 220, h: 24 },
            { x: 200, y: 270, w: 130, h: 20 }
        ],
        hearts: [{ x: 265, y: 230 }, { x: 395, y: 370 }, { x: 605, y: 300 }, { x: 800, y: 210 }],
        switches: [], gates: [], keys: [], doors: [],
        hazards: [{ x: 260, y: 515, w: 700, h: 25 }],
        enemies: []
    },
    {
        id: 3, world: 1, name: 'Bridge of Love',
        hint: 'Step on the pink switch 🔘 to raise the Bridge of Love!',
        boySpawn: { x: 60, y: 420 }, girlSpawn: { x: 110, y: 420 },
        goal: { x: 860, y: 420, w: 50, h: 60 },
        platforms: [
            { x: 0, y: 480, w: 300, h: 60 },
            { x: 660, y: 480, w: 300, h: 60 },
            { x: 100, y: 380, w: 140, h: 20 },
            { x: 280, y: 290, w: 140, h: 20 }
        ],
        hearts: [{ x: 170, y: 340 }, { x: 480, y: 435 }, { x: 740, y: 440 }],
        switches: [{ x: 330, y: 278, w: 40, h: 12, targetId: 'bridge1' }],
        gates: [{ id: 'bridge1', x: 300, y: 480, w: 360, h: 22, openX: 300, openY: 480, isBridge: true }],
        keys: [], doors: [],
        hazards: [{ x: 300, y: 520, w: 360, h: 20 }],
        enemies: []
    },
    {
        id: 4, world: 1, name: 'Together Forever',
        hint: 'Watch out for the island crab! Use moving platforms to reach the top.',
        boySpawn: { x: 60, y: 420 }, girlSpawn: { x: 860, y: 420 },
        goal: { x: 455, y: 135, w: 50, h: 60 },
        platforms: [
            { x: 0, y: 480, w: 960, h: 60 },
            { x: 140, y: 380, w: 140, h: 20 },
            { x: 680, y: 380, w: 140, h: 20 },
            { x: 340, y: 285, w: 120, h: 20, moveX: 160, speed: 1.5 },
            { x: 380, y: 195, w: 200, h: 22 }
        ],
        hearts: [{ x: 210, y: 340 }, { x: 750, y: 340 }, { x: 480, y: 245 }, { x: 480, y: 155 }],
        switches: [], gates: [], keys: [], doors: [],
        hazards: [],
        enemies: [{ x: 350, y: 452, w: 34, h: 28, minX: 250, maxX: 680, speed: 2.2 }]
    },

    // ================= WORLD 2: CRAZY KITCHEN =================
    {
        id: 5, world: 2, name: 'Food Collection',
        hint: 'Welcome to Crazy Kitchen! Collect all hearts on the countertops.',
        boySpawn: { x: 60, y: 420 }, girlSpawn: { x: 110, y: 420 },
        goal: { x: 860, y: 420, w: 50, h: 60 },
        platforms: [
            { x: 0, y: 480, w: 960, h: 60 },
            { x: 180, y: 380, w: 160, h: 20 },
            { x: 400, y: 290, w: 160, h: 20 },
            { x: 620, y: 380, w: 160, h: 20 }
        ],
        hearts: [{ x: 260, y: 340 }, { x: 480, y: 250 }, { x: 700, y: 340 }],
        switches: [], gates: [], keys: [], doors: [],
        hazards: [{ x: 350, y: 468, w: 260, h: 12 }],
        enemies: []
    },
    {
        id: 6, world: 2, name: 'Cooking Challenge',
        hint: 'Avoid the hot stove burners and use the moving tray!',
        boySpawn: { x: 50, y: 420 }, girlSpawn: { x: 100, y: 420 },
        goal: { x: 860, y: 170, w: 50, h: 60 },
        platforms: [
            { x: 0, y: 480, w: 220, h: 60 },
            { x: 270, y: 400, w: 130, h: 20, moveY: -90, speed: 1.4 },
            { x: 470, y: 320, w: 180, h: 20 },
            { x: 720, y: 230, w: 240, h: 24 }
        ],
        hearts: [{ x: 335, y: 280 }, { x: 560, y: 280 }, { x: 800, y: 190 }],
        switches: [], gates: [], keys: [], doors: [],
        hazards: [{ x: 220, y: 515, w: 740, h: 25 }],
        enemies: [{ x: 500, y: 292, w: 32, h: 28, minX: 475, maxX: 615, speed: 1.8 }]
    },
    {
        id: 7, world: 2, name: 'Kitchen Maze',
        hint: 'One player must press the switch to open the pantry gate!',
        boySpawn: { x: 60, y: 420 }, girlSpawn: { x: 60, y: 200 },
        goal: { x: 860, y: 420, w: 50, h: 60 },
        platforms: [
            { x: 0, y: 480, w: 960, h: 60 },
            { x: 0, y: 260, w: 420, h: 22 },
            { x: 260, y: 370, w: 160, h: 20 },
            { x: 520, y: 330, w: 200, h: 20 }
        ],
        hearts: [{ x: 200, y: 220 }, { x: 340, y: 330 }, { x: 620, y: 290 }],
        switches: [{ x: 340, y: 248, w: 40, h: 12, targetId: 'gateK7' }],
        gates: [{ id: 'gateK7', x: 720, y: 350, w: 24, h: 130, openX: 720, openY: 200 }],
        keys: [], doors: [],
        hazards: [],
        enemies: [{ x: 480, y: 452, w: 34, h: 28, minX: 300, maxX: 680, speed: 2.3 }]
    },
    {
        id: 8, world: 2, name: 'Sweet Surprise',
        hint: 'Grab the golden key 🔑 to unlock the dessert door!',
        boySpawn: { x: 60, y: 420 }, girlSpawn: { x: 110, y: 420 },
        goal: { x: 870, y: 420, w: 50, h: 60 },
        platforms: [
            { x: 0, y: 480, w: 960, h: 60 },
            { x: 160, y: 370, w: 150, h: 20 },
            { x: 390, y: 270, w: 180, h: 20 },
            { x: 650, y: 370, w: 150, h: 20 }
        ],
        hearts: [{ x: 235, y: 330 }, { x: 480, y: 230 }, { x: 725, y: 330 }],
        switches: [], gates: [],
        keys: [{ x: 480, y: 210, targetId: 'doorK8' }],
        doors: [{ id: 'doorK8', x: 790, y: 370, w: 28, h: 110 }],
        hazards: [{ x: 340, y: 468, w: 280, h: 12 }],
        enemies: []
    },

    // ================= WORLD 3: MYSTERY FOREST =================
    {
        id: 9, world: 3, name: 'Lost in Forest',
        hint: 'Explore the glowing Mystery Forest together!',
        boySpawn: { x: 60, y: 420 }, girlSpawn: { x: 110, y: 420 },
        goal: { x: 860, y: 200, w: 50, h: 60 },
        platforms: [
            { x: 0, y: 480, w: 300, h: 60 },
            { x: 360, y: 410, w: 150, h: 20 },
            { x: 570, y: 330, w: 150, h: 20 },
            { x: 760, y: 260, w: 200, h: 24 }
        ],
        hearts: [{ x: 435, y: 370 }, { x: 645, y: 290 }, { x: 820, y: 220 }],
        switches: [], gates: [], keys: [], doors: [],
        hazards: [{ x: 300, y: 515, w: 660, h: 25 }],
        enemies: [{ x: 600, y: 302, w: 32, h: 28, minX: 575, maxX: 685, speed: 1.5 }]
    },
    {
        id: 10, world: 3, name: 'Magic Flowers',
        hint: 'Ride the floating forest platforms and dodge the slime!',
        boySpawn: { x: 60, y: 420 }, girlSpawn: { x: 860, y: 420 },
        goal: { x: 455, y: 120, w: 50, h: 60 },
        platforms: [
            { x: 0, y: 480, w: 960, h: 60 },
            { x: 120, y: 370, w: 130, h: 20, moveY: -80, speed: 1.5 },
            { x: 710, y: 370, w: 130, h: 20, moveY: -80, speed: 1.5 },
            { x: 360, y: 180, w: 240, h: 22 }
        ],
        hearts: [{ x: 185, y: 250 }, { x: 775, y: 250 }, { x: 480, y: 140 }],
        switches: [], gates: [], keys: [], doors: [],
        hazards: [],
        enemies: [{ x: 400, y: 452, w: 34, h: 28, minX: 200, maxX: 740, speed: 2.6 }]
    },
    {
        id: 11, world: 3, name: 'Forest Puzzle',
        hint: 'Activate the moss switch to lower the ancient tree gate!',
        boySpawn: { x: 60, y: 420 }, girlSpawn: { x: 110, y: 420 },
        goal: { x: 870, y: 420, w: 50, h: 60 },
        platforms: [
            { x: 0, y: 480, w: 960, h: 60 },
            { x: 160, y: 370, w: 150, h: 20 },
            { x: 380, y: 270, w: 160, h: 20 },
            { x: 600, y: 370, w: 120, h: 20 }
        ],
        hearts: [{ x: 235, y: 330 }, { x: 460, y: 230 }, { x: 660, y: 330 }],
        switches: [{ x: 440, y: 258, w: 40, h: 12, targetId: 'gateF11' }],
        gates: [{ id: 'gateF11', x: 760, y: 350, w: 26, h: 130, openX: 760, openY: 200 }],
        keys: [], doors: [],
        hazards: [{ x: 320, y: 468, w: 240, h: 12 }],
        enemies: []
    },
    {
        id: 12, world: 3, name: 'Secret Path',
        hint: 'Find the hidden key above and unlock the secret forest exit!',
        boySpawn: { x: 60, y: 420 }, girlSpawn: { x: 110, y: 420 },
        goal: { x: 860, y: 140, w: 50, h: 60 },
        platforms: [
            { x: 0, y: 480, w: 280, h: 60 },
            { x: 340, y: 400, w: 140, h: 20 },
            { x: 160, y: 290, w: 140, h: 20 },
            { x: 420, y: 220, w: 180, h: 20 },
            { x: 700, y: 200, w: 260, h: 24 }
        ],
        hearts: [{ x: 230, y: 250 }, { x: 510, y: 180 }, { x: 780, y: 160 }],
        switches: [], gates: [],
        keys: [{ x: 210, y: 230, targetId: 'doorF12' }],
        doors: [{ id: 'doorF12', x: 790, y: 90, w: 28, h: 110 }],
        hazards: [{ x: 280, y: 515, w: 680, h: 25 }],
        enemies: []
    },

    // ================= WORLD 4: SKY ADVENTURE =================
    {
        id: 13, world: 4, name: 'Cloud Jump',
        hint: 'Hop across the fluffy clouds high in the sky!',
        boySpawn: { x: 60, y: 390 }, girlSpawn: { x: 110, y: 390 },
        goal: { x: 860, y: 150, w: 50, h: 60 },
        platforms: [
            { x: 20, y: 450, w: 200, h: 26 },
            { x: 280, y: 380, w: 140, h: 24 },
            { x: 490, y: 300, w: 140, h: 24 },
            { x: 720, y: 210, w: 220, h: 26 }
        ],
        hearts: [{ x: 350, y: 340 }, { x: 560, y: 260 }, { x: 800, y: 170 }],
        switches: [], gates: [], keys: [], doors: [],
        hazards: [{ x: 0, y: 520, w: 960, h: 20 }],
        enemies: []
    },
    {
        id: 14, world: 4, name: 'Flying Hearts',
        hint: 'Use the moving sky clouds to collect all 4 flying hearts!',
        boySpawn: { x: 60, y: 390 }, girlSpawn: { x: 110, y: 390 },
        goal: { x: 860, y: 390, w: 50, h: 60 },
        platforms: [
            { x: 20, y: 450, w: 180, h: 26 },
            { x: 250, y: 380, w: 130, h: 22, moveX: 150, speed: 1.8 },
            { x: 540, y: 300, w: 130, h: 22, moveY: 90, speed: 1.6 },
            { x: 760, y: 450, w: 180, h: 26 }
        ],
        hearts: [{ x: 320, y: 335 }, { x: 450, y: 280 }, { x: 605, y: 255 }, { x: 820, y: 410 }],
        switches: [], gates: [], keys: [], doors: [],
        hazards: [{ x: 0, y: 520, w: 960, h: 20 }],
        enemies: []
    },
    {
        id: 15, world: 4, name: 'Sky Bridge',
        hint: 'Press the cloud switch to summon the Sky Bridge!',
        boySpawn: { x: 60, y: 390 }, girlSpawn: { x: 110, y: 390 },
        goal: { x: 860, y: 390, w: 50, h: 60 },
        platforms: [
            { x: 0, y: 450, w: 260, h: 30 },
            { x: 700, y: 450, w: 260, h: 30 },
            { x: 120, y: 350, w: 140, h: 22 },
            { x: 320, y: 260, w: 140, h: 22 }
        ],
        hearts: [{ x: 190, y: 310 }, { x: 480, y: 380 }, { x: 780, y: 410 }],
        switches: [{ x: 370, y: 248, w: 40, h: 12, targetId: 'skyBridge' }],
        gates: [{ id: 'skyBridge', x: 260, y: 450, w: 440, h: 22, openX: 260, openY: 450, isBridge: true }],
        keys: [], doors: [],
        hazards: [{ x: 0, y: 520, w: 960, h: 20 }],
        enemies: []
    },
    {
        id: 16, world: 4, name: 'Rainbow Challenge',
        hint: 'Dodge the storm clouds and reach the rainbow summit!',
        boySpawn: { x: 60, y: 410 }, girlSpawn: { x: 860, y: 410 },
        goal: { x: 455, y: 100, w: 50, h: 60 },
        platforms: [
            { x: 0, y: 470, w: 960, h: 70 },
            { x: 140, y: 360, w: 140, h: 22 },
            { x: 680, y: 360, w: 140, h: 22 },
            { x: 360, y: 260, w: 240, h: 22 },
            { x: 380, y: 160, w: 200, h: 22 }
        ],
        hearts: [{ x: 210, y: 320 }, { x: 750, y: 320 }, { x: 480, y: 220 }, { x: 480, y: 115 }],
        switches: [], gates: [], keys: [], doors: [],
        hazards: [],
        enemies: [
            { x: 300, y: 442, w: 36, h: 28, minX: 150, maxX: 780, speed: 2.8 },
            { x: 400, y: 232, w: 32, h: 28, minX: 365, maxX: 565, speed: 2.0 }
        ]
    },

    // ================= WORLD 5: FINAL CASTLE =================
    {
        id: 17, world: 5, name: 'Castle Entrance',
        hint: 'You made it to the Final Castle! Cross the moat carefully.',
        boySpawn: { x: 60, y: 420 }, girlSpawn: { x: 110, y: 420 },
        goal: { x: 860, y: 420, w: 50, h: 60 },
        platforms: [
            { x: 0, y: 480, w: 260, h: 60 },
            { x: 330, y: 420, w: 120, h: 22, moveY: -70, speed: 1.7 },
            { x: 520, y: 380, w: 140, h: 22 },
            { x: 720, y: 480, w: 240, h: 60 }
        ],
        hearts: [{ x: 390, y: 300 }, { x: 590, y: 340 }, { x: 790, y: 440 }],
        switches: [], gates: [], keys: [], doors: [],
        hazards: [{ x: 260, y: 515, w: 460, h: 25 }],
        enemies: [{ x: 540, y: 352, w: 32, h: 28, minX: 525, maxX: 625, speed: 1.8 }]
    },
    {
        id: 18, world: 5, name: 'Magic Keys',
        hint: 'Collect the Magic Key 🔑 high above to open the royal gate!',
        boySpawn: { x: 60, y: 420 }, girlSpawn: { x: 110, y: 420 },
        goal: { x: 870, y: 420, w: 50, h: 60 },
        platforms: [
            { x: 0, y: 480, w: 960, h: 60 },
            { x: 150, y: 370, w: 140, h: 20 },
            { x: 360, y: 270, w: 160, h: 20 },
            { x: 590, y: 180, w: 140, h: 20 }
        ],
        hearts: [{ x: 220, y: 330 }, { x: 440, y: 230 }, { x: 660, y: 140 }],
        switches: [], gates: [],
        keys: [{ x: 660, y: 120, targetId: 'doorC18' }],
        doors: [{ id: 'doorC18', x: 790, y: 370, w: 28, h: 110 }],
        hazards: [{ x: 320, y: 468, w: 240, h: 12 }],
        enemies: [{ x: 600, y: 452, w: 34, h: 28, minX: 570, maxX: 750, speed: 2.2 }]
    },
    {
        id: 19, world: 5, name: 'Final Puzzle',
        hint: 'Combine switch teamwork and key hunting to unlock the throne room!',
        boySpawn: { x: 60, y: 420 }, girlSpawn: { x: 60, y: 200 },
        goal: { x: 870, y: 420, w: 50, h: 60 },
        platforms: [
            { x: 0, y: 480, w: 960, h: 60 },
            { x: 0, y: 260, w: 340, h: 22 },
            { x: 420, y: 380, w: 160, h: 20 },
            { x: 620, y: 290, w: 140, h: 20 }
        ],
        hearts: [{ x: 200, y: 220 }, { x: 500, y: 340 }, { x: 690, y: 250 }],
        switches: [{ x: 260, y: 248, w: 40, h: 12, targetId: 'gateC19' }],
        gates: [{ id: 'gateC19', x: 730, y: 350, w: 26, h: 130, openX: 730, openY: 200 }],
        keys: [{ x: 690, y: 230, targetId: 'doorC19' }],
        doors: [{ id: 'doorC19', x: 800, y: 370, w: 28, h: 110 }],
        hazards: [],
        enemies: [{ x: 380, y: 452, w: 34, h: 28, minX: 250, maxX: 690, speed: 2.6 }]
    },
    {
        id: 20, world: 5, name: 'Forever Together',
        hint: 'The Grand Finale! Reach the Royal Love Portal together!',
        boySpawn: { x: 60, y: 420 }, girlSpawn: { x: 860, y: 420 },
        goal: { x: 455, y: 115, w: 50, h: 60 },
        platforms: [
            { x: 0, y: 480, w: 960, h: 60 },
            { x: 120, y: 370, w: 130, h: 20 },
            { x: 710, y: 370, w: 130, h: 20 },
            { x: 290, y: 270, w: 130, h: 20, moveX: 110, speed: 1.8 },
            { x: 540, y: 270, w: 130, h: 20, moveX: -110, speed: 1.8 },
            { x: 380, y: 175, w: 200, h: 24 }
        ],
        hearts: [{ x: 185, y: 330 }, { x: 775, y: 330 }, { x: 480, y: 225 }, { x: 480, y: 135 }],
        switches: [], gates: [], keys: [], doors: [],
        hazards: [{ x: 360, y: 468, w: 240, h: 12 }],
        enemies: [
            { x: 160, y: 452, w: 34, h: 28, minX: 80, maxX: 320, speed: 2.5 },
            { x: 700, y: 452, w: 34, h: 28, minX: 620, maxX: 860, speed: 2.5 }
        ]
    }
];

// ============================================================================
// Web Audio Sound & Music Manager
// ============================================================================
class SoundManager {
    constructor() {
        this.ctx = null;
        this.musicEnabled = true;
        this.sfxEnabled = true;
        this.musicTimer = null;
        this.noteIndex = 0;
    }

    init() {
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) this.ctx = new AudioCtx();
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    playTone(freq, duration, type = 'sine', volume = 0.12) {
        if (!this.sfxEnabled || !this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        gain.gain.setValueAtTime(volume, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + duration);
    }

    jump() { this.playTone(420, 0.14, 'triangle', 0.14); }
    heart() {
        this.playTone(587, 0.1, 'sine', 0.15);
        setTimeout(() => this.playTone(880, 0.15, 'sine', 0.15), 70);
    }
    switchPress() { this.playTone(330, 0.18, 'square', 0.08); }
    keyPickup() {
        this.playTone(659, 0.1, 'triangle', 0.14);
        setTimeout(() => this.playTone(987, 0.2, 'triangle', 0.14), 80);
    }
    win() {
        [523, 659, 784, 1046].forEach((f, i) => {
            setTimeout(() => this.playTone(f, 0.22, 'triangle', 0.15), i * 110);
        });
    }
    lose() {
        [392, 349, 311, 261].forEach((f, i) => {
            setTimeout(() => this.playTone(f, 0.22, 'sawtooth', 0.08), i * 120);
        });
    }

    startMusic() {
        if (!this.musicEnabled || this.musicTimer) return;
        this.init();
        const melody = [523, 659, 784, 659, 587, 698, 880, 784];
        this.musicTimer = setInterval(() => {
            if (!this.musicEnabled || !this.ctx || gameState.paused || gameState.screen !== 'game') return;
            const freq = melody[this.noteIndex % melody.length];
            this.noteIndex++;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
            gain.gain.setValueAtTime(0.035, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.35);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start();
            osc.stop(this.ctx.currentTime + 0.35);
        }, 420);
    }

    stopMusic() {
        if (this.musicTimer) {
            clearInterval(this.musicTimer);
            this.musicTimer = null;
        }
    }
}

const sound = new SoundManager();

// ============================================================================
// Save Data & Global State
// ============================================================================
let saveData = {
    unlockedLevel: 1,
    totalScore: 0,
    levelScores: {},
    settings: { music: true, sfx: true, touch: false }
};

function loadSave() {
    try {
        const raw = localStorage.getItem(SAVE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            saveData = { ...saveData, ...parsed, settings: { ...saveData.settings, ...(parsed.settings || {}) } };
        }
    } catch (e) { /* ignore */ }
}

function writeSave() {
    try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
    } catch (e) { /* ignore */ }
}

const gameState = {
    screen: 'menu',
    currentLevelIdx: 0,
    paused: false,
    won: false,
    lost: false,
    score: 0,
    heartsCollected: 0,
    totalHearts: 0,
    lives: 3,
    activeTouchChar: 'boy',
    keysDown: {},
    touchDown: { left: false, right: false, jump: false },
    particles: [],
    time: 0
};

// ============================================================================
// DOM Elements
// ============================================================================
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

const screens = {
    menu: document.getElementById('menu-screen'),
    worlds: document.getElementById('world-select-screen'),
    multiplayer: document.getElementById('multiplayer-screen'),
    game: document.getElementById('game-screen')
};

const modals = {
    pause: document.getElementById('pause-modal'),
    win: document.getElementById('win-modal'),
    lose: document.getElementById('lose-modal'),
    settings: document.getElementById('settings-modal'),
    howto: document.getElementById('howto-modal')
};

function showScreen(name) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[name].classList.add('active');
    gameState.screen = name;
    if (name === 'menu') updateMenuStats();
    if (name === 'worlds') renderWorldSelect();
}

function hideAllModals() {
    Object.values(modals).forEach(m => m.classList.add('hidden'));
}

// ============================================================================
// Menu & UI Initialization
// ============================================================================
function initMenuHearts() {
    const container = document.getElementById('menu-hearts-bg');
    const emojis = ['❤️', '💖', '💕', '💗', '💘'];
    for (let i = 0; i < 18; i++) {
        const el = document.createElement('div');
        el.className = 'bg-heart';
        el.textContent = emojis[i % emojis.length];
        el.style.left = Math.random() * 100 + '%';
        el.style.animationDuration = (6 + Math.random() * 8) + 's';
        el.style.animationDelay = (Math.random() * 5) + 's';
        container.appendChild(el);
    }
}

function updateMenuStats() {
    document.getElementById('menu-total-score').textContent = saveData.totalScore;
    document.getElementById('menu-unlocked-count').textContent = saveData.unlockedLevel;
    document.getElementById('select-total-score').textContent = saveData.totalScore;
}

function renderWorldSelect() {
    updateMenuStats();
    const container = document.getElementById('worlds-container');
    container.innerHTML = '';

    WORLDS.forEach(world => {
        const card = document.createElement('div');
        card.className = 'world-card';

        const header = document.createElement('div');
        header.className = 'world-card-header';
        header.innerHTML = `<div class="world-card-title">${world.emoji} World ${world.id}: ${world.name}</div>`;
        card.appendChild(header);

        const list = document.createElement('div');
        list.className = 'level-list';

        LEVELS.filter(l => l.world === world.id).forEach(lvl => {
            const unlocked = lvl.id <= saveData.unlockedLevel;
            const btn = document.createElement('button');
            btn.className = 'level-btn';
            btn.disabled = !unlocked;
            const best = saveData.levelScores[lvl.id] || 0;
            btn.innerHTML = `
                <span class="level-btn-num">${unlocked ? '🔓' : '🔒'} Level ${lvl.id}</span>
                <span class="level-btn-name">${lvl.name}</span>
                <span style="font-size:0.75rem;color:#6c5b7b;">Best: ${best} ⭐</span>
            `;
            btn.onclick = () => startLevel(lvl.id - 1);
            list.appendChild(btn);
        });

        card.appendChild(list);
        container.appendChild(card);
    });
}

// ============================================================================
// Level Runtime Objects
// ============================================================================
let boy, girl, activeLevel;

function createPlayer(x, y, color, name) {
    return {
        x, y, w: 28, h: 38,
        vx: 0, vy: 0,
        speed: 4.0,
        jumpForce: -11.2,
        onGround: false,
        color, name,
        facing: 1
    };
}

function startLevel(idx) {
    sound.init();
    hideAllModals();
    gameState.currentLevelIdx = idx;
    const template = LEVELS[idx];

    // Deep clone mutable level state
    activeLevel = {
        ...template,
        worldData: WORLDS[template.world - 1],
        platforms: template.platforms.map(p => ({ ...p, startX: p.x, startY: p.y, dx: 0, dy: 0 })),
        hearts: template.hearts.map(h => ({ ...h, collected: false })),
        switches: template.switches.map(s => ({ ...s, pressed: false })),
        gates: template.gates.map(g => ({ ...g, startX: g.x, startY: g.y, open: false })),
        keys: template.keys.map(k => ({ ...k, collected: false })),
        doors: template.doors.map(d => ({ ...d, open: false })),
        enemies: template.enemies.map(e => ({ ...e, dir: 1 }))
    };

    boy = createPlayer(template.boySpawn.x, template.boySpawn.y, '#3a86ff', 'Boy');
    girl = createPlayer(template.girlSpawn.x, template.girlSpawn.y, '#ff477e', 'Girl');

    gameState.paused = false;
    gameState.won = false;
    gameState.lost = false;
    gameState.score = 0;
    gameState.heartsCollected = 0;
    gameState.totalHearts = activeLevel.hearts.length;
    gameState.particles = [];
    gameState.time = 0;

    updateHUD();
    showToast(activeLevel.hint);
    showScreen('game');
    sound.startMusic();
}

function showToast(msg) {
    const toast = document.getElementById('level-toast');
    toast.textContent = msg;
    toast.classList.remove('hidden');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.add('hidden'), 4000);
}

function updateHUD() {
    document.getElementById('hud-world').textContent = `${activeLevel.worldData.emoji} World ${activeLevel.world}`;
    document.getElementById('hud-level').textContent = `Level ${activeLevel.id}: ${activeLevel.name}`;
    document.getElementById('hud-hearts').textContent = `${gameState.heartsCollected}/${gameState.totalHearts}`;
    document.getElementById('hud-score').textContent = gameState.score;
    document.getElementById('hud-lives').textContent = gameState.lives;
}

// ============================================================================
// Physics & Game Loop
// ============================================================================
const GRAVITY = 0.52;

function rectsOverlap(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function spawnParticles(x, y, color, count = 10) {
    for (let i = 0; i < count; i++) {
        gameState.particles.push({
            x, y,
            vx: (Math.random() - 0.5) * 5,
            vy: (Math.random() - 0.7) * 5,
            life: 25 + Math.random() * 15,
            color,
            size: 3 + Math.random() * 4
        });
    }
}

function updatePlayer(p, left, right, jump) {
    if (left) { p.vx = -p.speed; p.facing = -1; }
    else if (right) { p.vx = p.speed; p.facing = 1; }
    else { p.vx *= 0.75; if (Math.abs(p.vx) < 0.1) p.vx = 0; }

    if (jump && p.onGround) {
        p.vy = p.jumpForce;
        p.onGround = false;
        sound.jump();
        spawnParticles(p.x + p.w / 2, p.y + p.h, '#ffffff', 5);
    }

    p.vy += GRAVITY;
    if (p.vy > 12) p.vy = 12;

    // Horizontal move & collide
    p.x += p.vx;
    if (p.x < 0) p.x = 0;
    if (p.x + p.w > canvas.width) p.x = canvas.width - p.w;

    const solids = getSolidPlatforms();
    for (const s of solids) {
        if (rectsOverlap(p, s)) {
            if (p.vx > 0) p.x = s.x - p.w;
            else if (p.vx < 0) p.x = s.x + s.w;
        }
    }

    // Vertical move & collide
    p.y += p.vy;
    p.onGround = false;
    for (const s of solids) {
        if (rectsOverlap(p, s)) {
            if (p.vy > 0) {
                p.y = s.y - p.h;
                p.vy = 0;
                p.onGround = true;
                if (s.dx) p.x += s.dx;
            } else if (p.vy < 0) {
                p.y = s.y + s.h;
                p.vy = 0;
            }
        }
    }

    // Fall off bottom
    if (p.y > canvas.height + 40) {
        triggerLose(`${p.name} fell into the abyss!`);
    }
}

function getSolidPlatforms() {
    const list = [...activeLevel.platforms];
    activeLevel.gates.forEach(g => {
        if (g.isBridge) {
            if (g.open) list.push(g);
        } else {
            if (!g.open) list.push(g);
        }
    });
    activeLevel.doors.forEach(d => {
        if (!d.open) list.push(d);
    });
    return list;
}

function update() {
    if (gameState.screen !== 'game' || gameState.paused || gameState.won || gameState.lost) return;
    gameState.time += 0.03;

    // Moving platforms
    activeLevel.platforms.forEach(p => {
        const oldX = p.x, oldY = p.y;
        if (p.moveX) p.x = p.startX + Math.sin(gameState.time * p.speed) * p.moveX;
        if (p.moveY) p.y = p.startY + Math.sin(gameState.time * p.speed) * p.moveY;
        p.dx = p.x - oldX;
        p.dy = p.y - oldY;
    });

    // Controls
    const k = gameState.keysDown;
    const t = gameState.touchDown;

    if (mpState.enabled) {
        // In online multiplayer, each player controls ONLY their assigned character
        const moveLeft = k['KeyA'] || k['ArrowLeft'] || t.left;
        const moveRight = k['KeyD'] || k['ArrowRight'] || t.right;
        const moveJump = k['KeyW'] || k['ArrowUp'] || t.jump;

        if (mpState.role === 'boy') {
            updatePlayer(boy, moveLeft, moveRight, moveJump);
        } else {
            updatePlayer(girl, moveLeft, moveRight, moveJump);
        }
        syncMultiplayerState();
    } else {
        const boyLeft = k['KeyA'] || (gameState.activeTouchChar === 'boy' && t.left);
        const boyRight = k['KeyD'] || (gameState.activeTouchChar === 'boy' && t.right);
        const boyJump = k['KeyW'] || (gameState.activeTouchChar === 'boy' && t.jump);

        const girlLeft = k['ArrowLeft'] || (gameState.activeTouchChar === 'girl' && t.left);
        const girlRight = k['ArrowRight'] || (gameState.activeTouchChar === 'girl' && t.right);
        const girlJump = k['ArrowUp'] || (gameState.activeTouchChar === 'girl' && t.jump);

        updatePlayer(boy, boyLeft, boyRight, boyJump);
        updatePlayer(girl, girlLeft, girlRight, girlJump);
    }

    // Hearts
    activeLevel.hearts.forEach(h => {
        if (h.collected) return;
        const box = { x: h.x - 14, y: h.y - 14, w: 28, h: 28 };
        if (rectsOverlap(boy, box) || rectsOverlap(girl, box)) {
            h.collected = true;
            gameState.heartsCollected++;
            gameState.score += 100;
            sound.heart();
            spawnParticles(h.x, h.y, '#ff477e', 14);
            updateHUD();
            if (mpState.enabled && mpState.roomRef) {
                mpState.roomRef.child('state/hearts/' + activeLevel.hearts.indexOf(h)).set(true);
            }
        }
    });

    // Switches
    activeLevel.switches.forEach(sw => {
        const wasPressed = sw.pressed;
        sw.pressed = rectsOverlap(boy, sw) || rectsOverlap(girl, sw);
        if (sw.pressed && !wasPressed) sound.switchPress();
        const gate = activeLevel.gates.find(g => g.id === sw.targetId);
        if (gate) gate.open = sw.pressed;
    });

    // Keys
    activeLevel.keys.forEach(key => {
        if (key.collected) return;
        const box = { x: key.x - 14, y: key.y - 14, w: 28, h: 28 };
        if (rectsOverlap(boy, box) || rectsOverlap(girl, box)) {
            key.collected = true;
            sound.keyPickup();
            spawnParticles(key.x, key.y, '#ffb703', 14);
            const door = activeLevel.doors.find(d => d.id === key.targetId);
            if (door) door.open = true;
            if (mpState.enabled && mpState.roomRef) {
                mpState.roomRef.child('state/keys/' + activeLevel.keys.indexOf(key)).set(true);
            }
        }
    });

    // Hazards
    for (const hz of activeLevel.hazards) {
        if (rectsOverlap(boy, hz) || rectsOverlap(girl, hz)) {
            triggerLose('Watch out for dangerous hazards!');
            return;
        }
    }

    // Enemies
    for (const en of activeLevel.enemies) {
        en.x += en.speed * en.dir;
        if (en.x <= en.minX || en.x + en.w >= en.maxX) en.dir *= -1;
        if (rectsOverlap(boy, en) || rectsOverlap(girl, en)) {
            triggerLose('Caught by a patrolling enemy!');
            return;
        }
    }

    // Particles
    gameState.particles = gameState.particles.filter(pt => {
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.life--;
        return pt.life > 0;
    });

    // Win check: BOTH Boy and Girl at Love Portal
    if (rectsOverlap(boy, activeLevel.goal) && rectsOverlap(girl, activeLevel.goal)) {
        triggerWin();
    }
}

function triggerWin() {
    gameState.won = true;
    sound.win();
    const levelBonus = 200;
    const finalScore = gameState.score + levelBonus;
    gameState.score = finalScore;

    if (activeLevel.id >= saveData.unlockedLevel && activeLevel.id < LEVELS.length) {
        saveData.unlockedLevel = activeLevel.id + 1;
    }
    const prevBest = saveData.levelScores[activeLevel.id] || 0;
    if (finalScore > prevBest) {
        saveData.totalScore += (finalScore - prevBest);
        saveData.levelScores[activeLevel.id] = finalScore;
    }
    writeSave();

    document.getElementById('win-title').textContent = activeLevel.id === 20 ? '👑 You Beat the Game!' : 'Level Complete!';
    document.getElementById('win-subtitle').textContent = activeLevel.id === 20
        ? 'Boy & Girl are Forever Together!'
        : 'Boy & Girl reached the Love Portal together!';
    document.getElementById('win-hearts').textContent = `${gameState.heartsCollected}/${gameState.totalHearts}`;
    document.getElementById('win-score').textContent = finalScore;
    document.getElementById('btn-next-level').style.display = activeLevel.id < LEVELS.length ? 'inline-flex' : 'none';
    modals.win.classList.remove('hidden');
}

function triggerLose(reason) {
    gameState.lost = true;
    sound.lose();
    gameState.lives = Math.max(0, gameState.lives - 1);
    updateHUD();
    document.getElementById('lose-reason').textContent = reason;
    modals.lose.classList.remove('hidden');
}

// ============================================================================
// Rendering
// ============================================================================
function draw() {
    if (gameState.screen !== 'game' || !activeLevel) return;
    const w = activeLevel.worldData;

    // Sky gradient
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, w.bgTop);
    grad.addColorStop(1, w.bgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // World-specific atmospheric background details
    ctx.save();
    if (w.id === 1) {
        // Love Island: Sun & gentle clouds
        ctx.fillStyle = 'rgba(255, 230, 109, 0.75)';
        ctx.beginPath();
        ctx.arc(820, 90, 42, 0, Math.PI * 2);
        ctx.fill();
    } else if (w.id === 2) {
        // Crazy Kitchen: Subtle tile grid
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.lineWidth = 2;
        for (let x = 0; x < canvas.width; x += 80) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
        }
        for (let y = 0; y < canvas.height; y += 80) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
        }
    } else if (w.id === 3) {
        // Mystery Forest: Glowing fireflies
        ctx.fillStyle = 'rgba(181, 255, 168, 0.65)';
        for (let i = 0; i < 12; i++) {
            const fx = (i * 85 + Math.sin(gameState.time + i) * 20) % canvas.width;
            const fy = 80 + ((i * 53) % 340) + Math.cos(gameState.time * 1.5 + i) * 12;
            ctx.beginPath(); ctx.arc(fx, fy, 3, 0, Math.PI * 2); ctx.fill();
        }
    } else if (w.id === 4) {
        // Sky Adventure: Rainbow arc
        const colors = ['rgba(255,0,0,0.12)', 'rgba(255,165,0,0.12)', 'rgba(255,255,0,0.12)', 'rgba(0,128,0,0.12)', 'rgba(0,0,255,0.12)'];
        colors.forEach((c, idx) => {
            ctx.strokeStyle = c;
            ctx.lineWidth = 10;
            ctx.beginPath();
            ctx.arc(480, 520, 380 - idx * 10, Math.PI, 0);
            ctx.stroke();
        });
    } else if (w.id === 5) {
        // Final Castle: Twinkling stars
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        for (let i = 0; i < 20; i++) {
            const alpha = 0.3 + 0.5 * Math.abs(Math.sin(gameState.time * 2 + i));
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.arc((i * 97) % canvas.width, (i * 47) % 300, 2.2, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    ctx.restore();

    // Platforms
    activeLevel.platforms.forEach(p => {
        ctx.fillStyle = w.platformColor;
        ctx.beginPath();
        ctx.roundRect(p.x, p.y, p.w, p.h, 8);
        ctx.fill();

        ctx.fillStyle = w.platformTop;
        ctx.beginPath();
        ctx.roundRect(p.x, p.y, p.w, Math.min(10, p.h), [8, 8, 0, 0]);
        ctx.fill();
    });

    // Gates & Bridges
    activeLevel.gates.forEach(g => {
        if (g.isBridge) {
            ctx.fillStyle = g.open ? '#ff85a1' : 'rgba(255, 133, 161, 0.2)';
            ctx.fillRect(g.x, g.y, g.w, g.h);
        } else if (!g.open) {
            ctx.fillStyle = '#6c757d';
            ctx.fillRect(g.x, g.y, g.w, g.h);
        }
    });

    // Doors
    activeLevel.doors.forEach(d => {
        if (!d.open) {
            ctx.fillStyle = '#ffb703';
            ctx.fillRect(d.x, d.y, d.w, d.h);
            ctx.fillStyle = '#2d1e2f';
            ctx.font = '16px sans-serif';
            ctx.fillText('🔒', d.x + 4, d.y + d.h / 2);
        }
    });

    // Hazards
    ctx.fillStyle = w.hazardColor;
    activeLevel.hazards.forEach(hz => {
        ctx.fillRect(hz.x, hz.y, hz.w, hz.h);
    });

    // Switches
    activeLevel.switches.forEach(sw => {
        ctx.fillStyle = sw.pressed ? '#38b000' : '#ff477e';
        ctx.fillRect(sw.x, sw.pressed ? sw.y + 6 : sw.y, sw.w, sw.pressed ? 6 : sw.h);
    });

    // Keys
    activeLevel.keys.forEach(k => {
        if (k.collected) return;
        ctx.font = '24px sans-serif';
        ctx.fillText('🔑', k.x - 12, k.y + 8 + Math.sin(gameState.time * 3) * 4);
    });

    // Hearts
    activeLevel.hearts.forEach(h => {
        if (h.collected) return;
        const bob = Math.sin(gameState.time * 4 + h.x) * 4;
        ctx.save();
        ctx.shadowColor = '#ff477e';
        ctx.shadowBlur = 12;
        ctx.font = '24px sans-serif';
        ctx.fillText('❤️', h.x - 12, h.y + 8 + bob);
        ctx.restore();
    });

    // Love Portal Goal
    const g = activeLevel.goal;
    ctx.save();
    ctx.shadowColor = '#ff85a1';
    ctx.shadowBlur = 20;
    ctx.fillStyle = 'rgba(255, 71, 126, 0.25)';
    ctx.beginPath();
    ctx.roundRect(g.x, g.y, g.w, g.h, 25);
    ctx.fill();
    ctx.strokeStyle = '#ff477e';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.font = '28px sans-serif';
    ctx.fillText('💖', g.x + 11, g.y + 40);
    ctx.restore();

    // Enemies
    activeLevel.enemies.forEach(en => {
        ctx.fillStyle = '#e63946';
        ctx.beginPath();
        ctx.roundRect(en.x, en.y, en.w, en.h, 10);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.fillRect(en.x + 6, en.y + 8, 6, 6);
        ctx.fillRect(en.x + en.w - 12, en.y + 8, 6, 6);
    });

    // Players
    drawCharacter(boy);
    drawCharacter(girl);

    // Particles
    gameState.particles.forEach(pt => {
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = pt.life / 40;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
    });
    ctx.globalAlpha = 1;
}

function drawCharacter(p) {
    ctx.save();
    const walkBob = p.onGround && Math.abs(p.vx) > 0.3 ? Math.abs(Math.sin(gameState.time * 10)) * 3 : 0;
    const py = p.y - walkBob;

    // Body
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.roundRect(p.x, py + 10, p.w, p.h - 10, 10);
    ctx.fill();

    // Head
    ctx.fillStyle = '#ffd6ba';
    ctx.beginPath();
    ctx.arc(p.x + p.w / 2, py + 10, 12, 0, Math.PI * 2);
    ctx.fill();

    // Accessory: Boy cap / Girl bow
    if (p.name === 'Boy') {
        ctx.fillStyle = '#1d4ed8';
        ctx.beginPath();
        ctx.arc(p.x + p.w / 2, py + 4, 11, Math.PI, 0);
        ctx.fill();
    } else {
        ctx.fillStyle = '#ff0a54';
        ctx.beginPath();
        ctx.arc(p.x + p.w / 2 - 5, py - 2, 4, 0, Math.PI * 2);
        ctx.arc(p.x + p.w / 2 + 5, py - 2, 4, 0, Math.PI * 2);
        ctx.fill();
    }

    // Eyes
    ctx.fillStyle = '#2d1e2f';
    const eyeOffset = p.facing * 3;
    ctx.beginPath();
    ctx.arc(p.x + p.w / 2 - 4 + eyeOffset, py + 9, 2.2, 0, Math.PI * 2);
    ctx.arc(p.x + p.w / 2 + 4 + eyeOffset, py + 9, 2.2, 0, Math.PI * 2);
    ctx.fill();

    // Label
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 11px Nunito, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(p.name, p.x + p.w / 2, py - 8);
    ctx.restore();
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

// ============================================================================
// Input & Event Listeners
// ============================================================================
window.addEventListener('keydown', e => {
    gameState.keysDown[e.code] = true;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault();
    }
    if (e.code === 'Escape' && gameState.screen === 'game' && !gameState.won && !gameState.lost) {
        togglePause();
    }
});

window.addEventListener('keyup', e => {
    gameState.keysDown[e.code] = false;
});

function togglePause() {
    gameState.paused = !gameState.paused;
    document.getElementById('pause-level-info').textContent = `World ${activeLevel.world} - Level ${activeLevel.id}: ${activeLevel.name}`;
    modals.pause.classList.toggle('hidden', !gameState.paused);
}

// Touch controls
document.querySelectorAll('.touch-btn[data-key]').forEach(btn => {
    const key = btn.dataset.key;
    const set = val => { gameState.touchDown[key] = val; };
    btn.addEventListener('touchstart', e => { e.preventDefault(); set(true); });
    btn.addEventListener('touchend', e => { e.preventDefault(); set(false); });
    btn.addEventListener('mousedown', () => set(true));
    btn.addEventListener('mouseup', () => set(false));
    btn.addEventListener('mouseleave', () => set(false));
});

document.getElementById('btn-switch-char').onclick = () => {
    gameState.activeTouchChar = gameState.activeTouchChar === 'boy' ? 'girl' : 'boy';
    document.getElementById('active-char-label').textContent = gameState.activeTouchChar === 'boy' ? 'Boy' : 'Girl';
};

// Menu & Modal Buttons
document.getElementById('btn-play').onclick = () => { mpState.enabled = false; toggleMultiplayerUI(false); startLevel(saveData.unlockedLevel - 1); };
document.getElementById('btn-multiplayer').onclick = () => { initFirebase(); showScreen('multiplayer'); };
document.getElementById('btn-worlds').onclick = () => { mpState.enabled = false; toggleMultiplayerUI(false); showScreen('worlds'); };
document.getElementById('btn-back-menu').onclick = () => showScreen('menu');
document.getElementById('btn-mp-back').onclick = () => { leaveRoom(); showScreen('menu'); };
document.getElementById('btn-howto').onclick = () => modals.howto.classList.remove('hidden');
document.getElementById('btn-close-howto').onclick = () => modals.howto.classList.add('hidden');
document.getElementById('btn-settings-menu').onclick = () => modals.settings.classList.remove('hidden');
document.getElementById('btn-settings-game').onclick = () => { gameState.paused = true; modals.settings.classList.remove('hidden'); };
document.getElementById('btn-close-settings').onclick = () => {
    modals.settings.classList.add('hidden');
    if (gameState.screen === 'game') gameState.paused = false;
};

document.getElementById('btn-pause').onclick = togglePause;
document.getElementById('btn-resume').onclick = togglePause;
document.getElementById('btn-restart').onclick = () => startLevel(gameState.currentLevelIdx);
document.getElementById('btn-pause-restart').onclick = () => startLevel(gameState.currentLevelIdx);
document.getElementById('btn-pause-worlds').onclick = () => { hideAllModals(); showScreen('worlds'); };
document.getElementById('btn-pause-menu').onclick = () => { hideAllModals(); showScreen('menu'); };

document.getElementById('btn-next-level').onclick = () => startLevel(gameState.currentLevelIdx + 1);
document.getElementById('btn-win-replay').onclick = () => startLevel(gameState.currentLevelIdx);
document.getElementById('btn-win-worlds').onclick = () => { hideAllModals(); showScreen('worlds'); };

document.getElementById('btn-try-again').onclick = () => startLevel(gameState.currentLevelIdx);
document.getElementById('btn-lose-worlds').onclick = () => { hideAllModals(); showScreen('worlds'); };
document.getElementById('btn-lose-menu').onclick = () => { hideAllModals(); showScreen('menu'); };

document.getElementById('btn-sound-toggle').onclick = () => {
    sound.musicEnabled = !sound.musicEnabled;
    sound.sfxEnabled = sound.musicEnabled;
    document.getElementById('btn-sound-toggle').textContent = sound.musicEnabled ? '🔊' : '🔇';
    document.getElementById('opt-music').checked = sound.musicEnabled;
    document.getElementById('opt-sfx').checked = sound.sfxEnabled;
    if (!sound.musicEnabled) sound.stopMusic(); else sound.startMusic();
};

document.getElementById('opt-music').onchange = e => {
    sound.musicEnabled = e.target.checked;
    saveData.settings.music = sound.musicEnabled;
    writeSave();
    if (!sound.musicEnabled) sound.stopMusic(); else sound.startMusic();
};

document.getElementById('opt-sfx').onchange = e => {
    sound.sfxEnabled = e.target.checked;
    saveData.settings.sfx = sound.sfxEnabled;
    writeSave();
};

document.getElementById('opt-touch').onchange = e => {
    saveData.settings.touch = e.target.checked;
    writeSave();
    document.getElementById('touch-controls').classList.toggle('hidden', !e.target.checked);
};

document.getElementById('btn-reset-save').onclick = () => {
    if (confirm('Reset all unlocked levels and scores?')) {
        localStorage.removeItem(SAVE_KEY);
        saveData = { unlockedLevel: 1, totalScore: 0, levelScores: {}, settings: { music: true, sfx: true, touch: false } };
        updateMenuStats();
        modals.settings.classList.add('hidden');
    }
};

// Boot
loadSave();
sound.musicEnabled = saveData.settings.music;
sound.sfxEnabled = saveData.settings.sfx;
document.getElementById('opt-music').checked = saveData.settings.music;
document.getElementById('opt-sfx').checked = saveData.settings.sfx;
document.getElementById('opt-touch').checked = saveData.settings.touch;
document.getElementById('touch-controls').classList.toggle('hidden', !saveData.settings.touch);

initMenuHearts();
updateMenuStats();
requestAnimationFrame(gameLoop);

// ============================================================================
// ONLINE MULTIPLAYER SYSTEM (Firebase Realtime Database)
// ============================================================================

// Replace these placeholder fields with your Firebase project's public config.
// Never commit private admin/service-account credentials to client-side code.
const FIREBASE_CONFIG = {
    apiKey: "YOUR_FIREBASE_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

let db = null;
let lastSyncTime = 0;

const mpState = {
    enabled: false,
    roomCode: null,
    role: null, // 'boy' (host) or 'girl' (guest)
    playerName: 'Player',
    roomRef: null,
    connected: false
};

function showMpError(msg) {
    const banner = document.getElementById('mp-error-banner');
    banner.textContent = msg;
    banner.classList.remove('hidden');
}

function clearMpError() {
    document.getElementById('mp-error-banner').classList.add('hidden');
}

function toggleMultiplayerUI(active) {
    document.getElementById('mp-game-status').classList.toggle('hidden', !active);
    document.getElementById('mp-chat-panel').classList.toggle('hidden', !active);
    document.getElementById('btn-switch-char').classList.toggle('hidden', active);
}

function initFirebase() {
    clearMpError();
    populateMpLevelPicker();

    if (typeof firebase === 'undefined') {
        showMpError('Firebase SDK failed to load. Check your internet connection.');
        return false;
    }

    if (FIREBASE_CONFIG.apiKey === 'YOUR_FIREBASE_API_KEY') {
        showMpError('Firebase is not configured yet. Add your Firebase config in game.js (FIREBASE_CONFIG).');
        return false;
    }

    try {
        if (!firebase.apps.length) {
            firebase.initializeApp(FIREBASE_CONFIG);
        }
        db = firebase.database();

        db.ref('.info/connected').on('value', snap => {
            mpState.connected = !!snap.val();
            const badge = document.getElementById('mp-conn-badge');
            const gameStatus = document.getElementById('mp-game-status');
            if (mpState.connected) {
                badge.textContent = '🟢 Connected';
                gameStatus.textContent = `🟢 Online (${mpState.role === 'boy' ? 'Boy' : 'Girl'})`;
            } else {
                badge.textContent = '🔴 Disconnected';
                gameStatus.textContent = '🔴 Disconnected';
            }
        });
        return true;
    } catch (err) {
        showMpError('Firebase initialization error: ' + err.message);
        return false;
    }
}

function populateMpLevelPicker() {
    const picker = document.getElementById('mp-level-picker');
    if (picker.options.length > 0) return;
    LEVELS.forEach((lvl, idx) => {
        const opt = document.createElement('option');
        opt.value = idx;
        opt.textContent = `World ${lvl.world} - Lv ${lvl.id}: ${lvl.name}`;
        picker.appendChild(opt);
    });
}

function generateRoomCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
    return code;
}

function createRoom() {
    if (!db && !initFirebase()) return;
    clearMpError();

    const name = document.getElementById('mp-player-name').value.trim() || 'Player 1';
    const code = generateRoomCode();
    mpState.roomCode = code;
    mpState.role = 'boy';
    mpState.playerName = name;
    mpState.roomRef = db.ref('rooms/' + code);

    const initialRoom = {
        status: 'waiting',
        levelIdx: 0,
        host: { name, connected: true },
        guest: null,
        players: {
            boy: { x: 80, y: 420, facing: 1 },
            girl: { x: 840, y: 420, facing: -1 }
        },
        state: { hearts: {}, keys: {} }
    };

    mpState.roomRef.set(initialRoom).then(() => {
        mpState.roomRef.child('host/connected').onDisconnect().set(false);
        enterLobbyView(code, true);
        attachRoomListeners();
    }).catch(err => showMpError('Could not create room: ' + err.message));
}

function joinRoom() {
    if (!db && !initFirebase()) return;
    clearMpError();

    const code = document.getElementById('mp-room-input').value.trim().toUpperCase();
    if (code.length < 4) {
        showMpError('Please enter a valid 6-character Room Code.');
        return;
    }

    const name = document.getElementById('mp-player-name').value.trim() || 'Player 2';
    const ref = db.ref('rooms/' + code);

    ref.once('value').then(snap => {
        if (!snap.exists()) {
            showMpError('Room not found. Check the code and try again.');
            return;
        }
        const data = snap.val();
        if (data.guest && data.guest.connected) {
            showMpError('Room is already full (2 players connected).');
            return;
        }

        mpState.roomCode = code;
        mpState.role = 'girl';
        mpState.playerName = name;
        mpState.roomRef = ref;

        return ref.child('guest').set({ name, connected: true }).then(() => {
            ref.child('guest/connected').onDisconnect().set(false);
            enterLobbyView(code, false);
            attachRoomListeners();
        });
    }).catch(err => showMpError('Failed to join room: ' + err.message));
}

function enterLobbyView(code, isHost) {
    document.getElementById('mp-setup-view').classList.add('hidden');
    document.getElementById('mp-lobby-view').classList.remove('hidden');
    document.getElementById('mp-room-code-display').textContent = code;
    document.getElementById('mp-host-controls').style.display = isHost ? 'flex' : 'none';
    document.getElementById('btn-mp-start').style.display = isHost ? 'inline-flex' : 'none';
}

function attachRoomListeners() {
    if (!mpState.roomRef) return;

    mpState.roomRef.on('value', snap => {
        const room = snap.val();
        if (!room) return;

        // Update Lobby UI
        const p1Name = room.host ? room.host.name : 'Waiting...';
        const p1Conn = room.host && room.host.connected;
        document.getElementById('lobby-p1-name').textContent = p1Name;
        const p1Status = document.getElementById('lobby-p1-status');
        p1Status.textContent = p1Conn ? 'Connected' : 'Disconnected';
        p1Status.className = 'status-pill ' + (p1Conn ? 'connected' : 'waiting');

        const p2Name = room.guest ? room.guest.name : 'Waiting for Player 2...';
        const p2Conn = room.guest && room.guest.connected;
        document.getElementById('lobby-p2-name').textContent = p2Name;
        const p2Status = document.getElementById('lobby-p2-status');
        p2Status.innerHTML = p2Conn ? 'Connected' : '<span class="spinner"></span> Waiting';
        p2Status.className = 'status-pill ' + (p2Conn ? 'connected' : 'waiting');

        if (mpState.role === 'boy') {
            document.getElementById('btn-mp-start').disabled = !p2Conn;
        }

        // Start game when host sets status to 'playing'
        if (room.status === 'playing' && gameState.screen !== 'game') {
            mpState.enabled = true;
            toggleMultiplayerUI(true);
            startLevel(room.levelIdx || 0);
        }
    });

    // Sync partner position
    const partnerRole = mpState.role === 'boy' ? 'girl' : 'boy';
    mpState.roomRef.child('players/' + partnerRole).on('value', snap => {
        const pos = snap.val();
        if (!pos || !activeLevel) return;
        const target = partnerRole === 'boy' ? boy : girl;
        if (target) {
            target.x = pos.x;
            target.y = pos.y;
            target.facing = pos.facing || 1;
        }
    });

    // Sync collected hearts
    mpState.roomRef.child('state/hearts').on('value', snap => {
        const heartsMap = snap.val() || {};
        if (!activeLevel) return;
        Object.keys(heartsMap).forEach(idx => {
            const h = activeLevel.hearts[Number(idx)];
            if (h && !h.collected && heartsMap[idx]) {
                h.collected = true;
                gameState.heartsCollected++;
                gameState.score += 100;
                updateHUD();
            }
        });
    });

    // Sync collected keys
    mpState.roomRef.child('state/keys').on('value', snap => {
        const keysMap = snap.val() || {};
        if (!activeLevel) return;
        Object.keys(keysMap).forEach(idx => {
            const k = activeLevel.keys[Number(idx)];
            if (k && !k.collected && keysMap[idx]) {
                k.collected = true;
                const door = activeLevel.doors.find(d => d.id === k.targetId);
                if (door) door.open = true;
            }
        });
    });

    // Sync chat messages
    mpState.roomRef.child('chat').limitToLast(20).on('child_added', snap => {
        const msg = snap.val();
        if (!msg) return;
        const box = document.getElementById('mp-chat-messages');
        const item = document.createElement('div');
        item.className = 'mp-chat-msg';
        const icon = msg.role === 'boy' ? '👦' : '👧';
        item.textContent = `${icon} ${msg.sender}: ${msg.text}`;
        box.appendChild(item);
        box.scrollTop = box.scrollHeight;
    });
}

function syncMultiplayerState() {
    if (!mpState.enabled || !mpState.roomRef) return;
    const now = performance.now();
    if (now - lastSyncTime < 50) return; // ~20 updates/sec
    lastSyncTime = now;

    const me = mpState.role === 'boy' ? boy : girl;
    if (!me) return;
    mpState.roomRef.child('players/' + mpState.role).set({
        x: Math.round(me.x),
        y: Math.round(me.y),
        facing: me.facing
    });
}

function leaveRoom() {
    if (mpState.roomRef) {
        mpState.roomRef.off();
        if (mpState.role === 'boy') {
            mpState.roomRef.child('host/connected').set(false);
        } else if (mpState.role === 'girl') {
            mpState.roomRef.child('guest/connected').set(false);
        }
    }
    mpState.enabled = false;
    mpState.roomCode = null;
    mpState.role = null;
    mpState.roomRef = null;
    toggleMultiplayerUI(false);
    document.getElementById('mp-lobby-view').classList.add('hidden');
    document.getElementById('mp-setup-view').classList.remove('hidden');
}

function sendChatMessage(text) {
    if (!mpState.enabled || !mpState.roomRef || !text.trim()) return;
    mpState.roomRef.child('chat').push({
        sender: mpState.playerName,
        role: mpState.role,
        text: text.trim(),
        ts: Date.now()
    });
}

// Multiplayer UI Event Listeners
document.getElementById('btn-create-room').onclick = createRoom;
document.getElementById('btn-join-room').onclick = joinRoom;
document.getElementById('btn-leave-room').onclick = leaveRoom;

document.getElementById('btn-copy-code').onclick = () => {
    if (!mpState.roomCode) return;
    navigator.clipboard?.writeText(mpState.roomCode);
    const btn = document.getElementById('btn-copy-code');
    btn.textContent = '✅ Copied!';
    setTimeout(() => { btn.textContent = '📋 Copy'; }, 1500);
};

document.getElementById('btn-mp-start').onclick = () => {
    if (!mpState.roomRef || mpState.role !== 'boy') return;
    const levelIdx = Number(document.getElementById('mp-level-picker').value) || 0;
    mpState.roomRef.update({ status: 'playing', levelIdx });
};

document.querySelectorAll('.quick-msg-btn').forEach(btn => {
    btn.onclick = () => sendChatMessage(btn.dataset.msg);
});

document.getElementById('btn-mp-send').onclick = () => {
    const input = document.getElementById('mp-chat-input');
    sendChatMessage(input.value);
    input.value = '';
};

document.getElementById('mp-chat-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') {
        sendChatMessage(e.target.value);
        e.target.value = '';
    }
});
