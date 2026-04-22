const { Telegraf, Markup } = require('telegraf');
const fs = require('fs');

// ================= CONFIG =================
const TOKEN = "8658242003:AAGlzZnOUxAOuRH469M6T8l-FGm7hmfihCQ";

// 👑 ADMIN IDs (add all admin Telegram IDs here)
const ADMIN_IDS = [
  8627566473,      // Owner / Primary Admin
  8209769221       // Second Admin
];

const OWNER_USERNAME = "@jupiter_gray";
const CHANNEL_LINK = "https://t.me/SATANUS66";
const START_IMAGE = "https://i.ibb.co/pvyNWLvN/x.jpg";

// ================= STORAGE =================
let premiumUsers = new Set();

function loadPremiumUsers() {
    try {
        if (fs.existsSync('premium_users.json')) {
            const data = JSON.parse(fs.readFileSync('premium_users.json', 'utf8'));
            premiumUsers = new Set(data.premium_users || []);
        }
    } catch (error) {}
}

function savePremiumUsers() {
    fs.writeFileSync('premium_users.json', JSON.stringify({ premium_users: [...premiumUsers] }, null, 2));
}

function isPremium(userId) {
    return premiumUsers.has(userId) || ADMIN_IDS.includes(userId);
}

function isAdmin(userId) {
    return ADMIN_IDS.includes(userId);
}

loadPremiumUsers();

// ================= BOT INIT =================
const bot = new Telegraf(TOKEN);

// ================= PROGRESS FUNCTION (20 minutes) =================
async function runHackProgress(ctx, messageId, command, target) {
    const steps = [
        "🔓 INITIALIZING EXPLOIT", "🌐 ROUTING THROUGH DARK WEB", "🔑 DECRYPTING SSL", 
        "📡 ACCESSING CORE", "💀 BYPASSING IDS", "⚡ INJECTING PAYLOAD", 
        "📊 EXTRACTING DATA", "🔥 CIRCUMVENTING LIMITS", "💀 GAINING ACCESS", 
        "🔐 DECODING CHANNELS", "🌍 MASKING FOOTPRINT", "✅ FINALIZING"
    ];
    const totalSteps = 100;
    const stepDuration = (20 * 60 * 1000) / totalSteps; // 20 minutes = 12 seconds per percent

    for (let percent = 1; percent <= 100; percent++) {
        await new Promise(r => setTimeout(r, stepDuration));
        const stepIndex = Math.min(Math.floor((percent - 1) / (100 / steps.length)), steps.length - 1);
        const stepMsg = steps[stepIndex];
        try {
            await bot.telegram.editMessageText(ctx.chat.id, messageId, null,
                `╔══════════════════════════════════╗
║         💀 HACK IN PROGRESS 💀         ║
╠══════════════════════════════════╣
║  🔧 COMMAND: ${command}
║  🎯 TARGET: ${target}
║  📊 PROGRESS: ${percent}%
║  🔓 STATUS: ${stepMsg}
╠══════════════════════════════════╣
║  🌐 DARK WEB PROXY: ACTIVE
║  💀 STEALTH MODE: ENGAGED
╚══════════════════════════════════╝

[⏳] HACKING IN PROGRESS...`);
        } catch(e) {}
    }
}

// ================= COMMAND REPLIES (different per command) =================
function getSuccessReply(command, target) {
    const time = new Date().toLocaleString();
    const replies = {
        '/ban_wa': `╔══════════════════════════════════╗
║     ✅ WHATSAPP BAN SUCCESS ✅      ║
╚══════════════════════════════════╝

┌──────────────────────────────────┐
│  🎯 TARGET: ${target}
│  💀 STATUS: BANNED PERMANENTLY
│  📱 PLATFORM: WhatsApp
│  ⏰ TIME: ${time}
└──────────────────────────────────┘

[⚠️] TARGET HAS BEEN FLAGGED
[💀] ACCOUNT SUSPENDED`,

        '/ban_tg': `╔══════════════════════════════════╗
║     ✅ TELEGRAM BAN SUCCESS ✅      ║
╚══════════════════════════════════╝

┌──────────────────────────────────┐
│  🎯 TARGET: ${target}
│  💀 STATUS: RESTRICTED
│  📱 PLATFORM: Telegram
│  ⏰ TIME: ${time}
└──────────────────────────────────┘

[⚠️] TARGET FLAGGED
[💀] ACCOUNT LIMITED`,

        '/unban_wa': `╔══════════════════════════════════╗
║   ✅ WHATSAPP UNBAN SUCCESS ✅     ║
╚══════════════════════════════════╝

┌──────────────────────────────────┐
│  🎯 TARGET: ${target}
│  💀 STATUS: FULLY RESTORED
│  📱 PLATFORM: WhatsApp
│  ⏰ TIME: ${time}
└──────────────────────────────────┘

[✅] ACCOUNT ACTIVE AGAIN
[💀] UNBAN LOG CLEARED`,

        '/unban_tg': `╔══════════════════════════════════╗
║   ✅ TELEGRAM UNBAN SUCCESS ✅     ║
╚══════════════════════════════════╝

┌──────────────────────────────────┐
│  🎯 TARGET: ${target}
│  💀 STATUS: RESTRICTIONS REMOVED
│  📱 PLATFORM: Telegram
│  ⏰ TIME: ${time}
└──────────────────────────────────┘

[✅] ACCOUNT FULLY RESTORED
[💀] USER CAN SEND MESSAGES`
    };
    return replies[command] || `✅ ${command} completed on ${target}`;
}

// ================= COMMAND HANDLER (premium only, no approval) =================
async function handleCommand(ctx, command, toolName) {
    const userId = ctx.from.id;
    const username = ctx.from.username || 'User';

    if (!isPremium(userId)) {
        const premiumKeyboard = Markup.inlineKeyboard([
            [Markup.button.url('👑 CONTACT OWNER', `https://t.me/${OWNER_USERNAME.replace('@', '')}`)]
        ]);
        return ctx.reply(`╔════════════════════╗
║  🔒 PREMIUM ONLY   ║
║  👑 ${OWNER_USERNAME}  ║
╚════════════════════╝`, premiumKeyboard);
    }

    const args = ctx.message.text.split(' ').slice(1);
    const target = args.join(' ');
    if (!target) {
        return ctx.reply(`⚠️ USAGE: ${command} <target>\n📌 Example: ${command} +1234567890`);
    }

    const progressMsg = await ctx.reply(`╔══════════════════════════════════╗
║         💀 HACK INITIATED 💀        ║
╠══════════════════════════════════╣
║  🔧 ${toolName}
║  🎯 ${target}
║  📊 PROGRESS: 0%
╚══════════════════════════════════╝

[⏳] PROCESSING... ESTIMATED 20 MINUTES`);

    await runHackProgress(ctx, progressMsg.message_id, toolName, target);
    const successReply = getSuccessReply(command, target);
    await ctx.reply(successReply);
}

// ================= COMMANDS =================
bot.command('ban_wa', (ctx) => handleCommand(ctx, '/ban_wa', 'WHATSAPP BAN'));
bot.command('ban_tg', (ctx) => handleCommand(ctx, '/ban_tg', 'TELEGRAM BAN'));
bot.command('unban_wa', (ctx) => handleCommand(ctx, '/unban_wa', 'WHATSAPP UNBAN'));
bot.command('unban_tg', (ctx) => handleCommand(ctx, '/unban_tg', 'TELEGRAM UNBAN'));

// ================= START MENU =================
bot.command('start', async (ctx) => {
    const userId = ctx.from.id;
    const username = ctx.from.username || 'User';

    const keyboard = Markup.inlineKeyboard([
        [Markup.button.url('📢 JOIN CHANNEL', CHANNEL_LINK)],
        [Markup.button.url('👑 CONTACT OWNER', `https://t.me/${OWNER_USERNAME.replace('@', '')}`)]
    ]);

    const menuText = `╔══════════════════════════════════╗
║   😈 D༙E༙V༙_J༙U༙P༙I༙T༙E༙R༙_B༙A༙N༙_X༙_U༙N༙B༙A༙N༙ T༙O༙O༙L༙S༙ 😈   ║
╚══════════════════════════════════╝

┌──────────────────────────────────┐
│  💀 AVAILABLE COMMANDS            │
├──────────────────────────────────┤
│  /ban_wa   - WhatsApp Ban        │
│  /ban_tg   - Telegram Ban        │
│  /unban_wa - WhatsApp Unban      │
│  /unban_tg - Telegram Unban      │
└──────────────────────────────────┘

┌──────────────────────────────────┐
│  👑 ADMIN COMMANDS                │
├──────────────────────────────────┤
│  /addprem   - Add Premium        │
│  /delprem   - Remove Premium     │
│  /listusers - List Premium       │
│  /broadcast - Send to Premium    │
└──────────────────────────────────┘

👤 USER: @${username}
💎 STATUS: ${isPremium(userId) ? '⭐ PREMIUM' : '🔴 FREE'}
🔒 PREMIUM REQUIRED FOR ALL TOOLS
⏳ EACH HACK TAKES 20 MINUTES

[✅] SYSTEM ACTIVE
[💀] HACKER MODE ENGAGED`;

    try {
        await ctx.replyWithPhoto(START_IMAGE, { caption: menuText, ...keyboard });
    } catch (error) {
        await ctx.reply(menuText, keyboard);
    }
});

bot.command('menu', async (ctx) => {
    await bot.telegram.sendMessage(ctx.chat.id, 'Use /start to see menu');
});

// ================= ADMIN COMMANDS (accessible by all admins) =================
bot.command('addprem', async (ctx) => {
    if (!isAdmin(ctx.from.id)) return ctx.reply('🔒 ADMIN ONLY');
    const uid = parseInt(ctx.message.text.split(' ')[1]);
    if (!uid) return ctx.reply('Usage: /addprem <user_id>');
    premiumUsers.add(uid);
    savePremiumUsers();
    ctx.reply(`✅ PREMIUM ADDED | ${uid}`);
});

bot.command('delprem', async (ctx) => {
    if (!isAdmin(ctx.from.id)) return ctx.reply('🔒 ADMIN ONLY');
    const uid = parseInt(ctx.message.text.split(' ')[1]);
    if (!uid) return ctx.reply('Usage: /delprem <user_id>');
    premiumUsers.delete(uid);
    savePremiumUsers();
    ctx.reply(`❌ PREMIUM REMOVED | ${uid}`);
});

bot.command('listusers', async (ctx) => {
    if (!isAdmin(ctx.from.id)) return ctx.reply('🔒 ADMIN ONLY');
    if (premiumUsers.size === 0) return ctx.reply('No premium users');
    const list = [...premiumUsers].map((u,i) => `${i+1}. ${u}`).join('\n');
    ctx.reply(`👑 PREMIUM USERS:\n${list}`);
});

bot.command('broadcast', async (ctx) => {
    if (!isAdmin(ctx.from.id)) return ctx.reply('🔒 ADMIN ONLY');
    const msg = ctx.message.text.split(' ').slice(1).join(' ');
    if (!msg) return ctx.reply('Usage: /broadcast <message>');
    let sent = 0;
    for (const uid of premiumUsers) {
        try {
            await bot.telegram.sendMessage(uid, `📢 BROADCAST FROM ADMIN\n\n${msg}`);
            sent++;
        } catch(e) {}
        await new Promise(r => setTimeout(r, 100));
    }
    ctx.reply(`✅ Broadcast sent to ${sent} premium users`);
});

// ================= START BOT =================
bot.launch().then(() => {
    console.log('╔══════════════════════════════════╗');
    console.log('║  😈 D༙E༙V༙_J༙U༙P༙I༙T༙E༙R༙_B༙A༙N༙_X༙_U༙N༙B༙A༙N༙ T༙O༙O༙L༙S༙ 😈 ║');
    console.log('║         BOT IS RUNNING           ║');
    console.log('╚══════════════════════════════════╝');
    console.log(`✅ Admins: ${ADMIN_IDS.join(', ')}`);
    console.log(`✅ Premium users: ${premiumUsers.size}`);
});

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));