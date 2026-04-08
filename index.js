require('dotenv').config();
const { Client, GatewayIntentBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ChannelType, ModalBuilder, TextInputBuilder, TextInputStyle } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

// IDs dari .env
const MS13_CHANNEL_ID = process.env.MS13_CHANNEL_ID;
const SHARE_MENU_CHANNEL_ID = process.env.SHARE_MENU_CHANNEL_ID;
const SHARE_CONTENT_CHANNEL_ID = process.env.SHARE_CONTENT_CHANNEL_ID;
const SHARE_LIVE_CHANNEL_ID = process.env.SHARE_LIVE_CHANNEL_ID;

client.once('ready', async () => {
    console.log(`✅ Bot ${client.user.tag} sudah online!`);

    // Kirim embed fungsi 1 ke channel MS13
    await sendMS13Menu();
    
    // Kirim embed fungsi 2 ke channel Share Menu
    await sendShareMenu();
});

async function sendMS13Menu() {
    const channel = client.channels.cache.get(MS13_CHANNEL_ID);
    if (!channel) {
        console.error('❌ Channel MS13 tidak ditemukan!');
        return;
    }

    const embed = new EmbedBuilder()
        .setTitle('🔥 MS13 LINKS')
        .setDescription('Pilih link yang kamu butuhkan! {͜͡͡ 𝒃𝒚𝑭𝒊𝒊͜ ͡}')
        .setImage('https://i.ibb.co.com/sJgL5vwR/static.png')
        .setColor('#FF0000')
        .setFooter({ text: 'MS13 Official {͜͡͡ 𝒃𝒚𝑭𝒊𝒊͜ ͡}' })
        .setTimestamp();

    const row1 = new ActionRowBuilder()
        .addComponents(
            new ButtonBuilder()
                .setLabel('👑 Jaket Queen')
                .setURL('https://www.roblox.com/catalog/96984464741235/Jaket-Quen-MS13')
                .setStyle(ButtonStyle.Link)
                .setEmoji('👑')
        );

    const row2 = new ActionRowBuilder()
        .addComponents(
            new ButtonBuilder()
                .setLabel('💪 Jaket Man')
                .setURL('https://www.roblox.com/id/catalog/135810349511861/JACKET-MS13')
                .setStyle(ButtonStyle.Link)
                .setEmoji('💪')
        );

    const row3 = new ActionRowBuilder()
        .addComponents(
            new ButtonBuilder()
                .setLabel('💎 Discord MS13')
                .setURL('https://discord.gg/VGgWyZw5q')
                .setStyle(ButtonStyle.Link)
                .setEmoji('💎')
        );

    try {
        await channel.send({ embeds: [embed], components: [row1, row2, row3] });
        console.log('✅ Menu MS13 berhasil dikirim!');
    } catch (error) {
        console.error('❌ Error mengirim MS13 menu:', error);
    }
}

async function sendShareMenu() {
    const channel = client.channels.cache.get(SHARE_MENU_CHANNEL_ID);
    if (!channel) {
        console.error('❌ Channel Share Menu tidak ditemukan!');
        return;
    }

    const embed = new EmbedBuilder()
        .setTitle('📢 SHARE CONTENT MS13')
        .setDescription('**Share konten kamu di sini!**\n\nKlik tombol di bawah untuk share ke channel yang tepat:  {͜͡͡ 𝒃𝒚𝑭𝒊𝒊͜ ͡}')
        .setImage('https://i.ibb.co.com/sJgL5vwR/static.png')
        .setColor('#00FF00')
        .setFooter({ text: 'MS13 Share System' })
        .setTimestamp();

    const row1 = new ActionRowBuilder()
        .addComponents(
            new ButtonBuilder()
                .setCustomId('share_content')
                .setLabel('📱 Share Content')
                .setStyle(ButtonStyle.Primary)
                .setEmoji('📱')
        );

    const row2 = new ActionRowBuilder()
        .addComponents(
            new ButtonBuilder()
                .setCustomId('share_live')
                .setLabel('🔴 Share Live')
                .setStyle(ButtonStyle.Success)
                .setEmoji('🔴')
        );

    try {
        await channel.send({ embeds: [embed], components: [row1, row2] });
        console.log('✅ Menu Share berhasil dikirim!');
    } catch (error) {
        console.error('❌ Error mengirim Share menu:', error);
    }
}

// Handle button interactions untuk fungsi Share
client.on('interactionCreate', async (interaction) => {
    if (!interaction.isButton()) return;

    if (interaction.customId === 'share_content') {
        const modal = new ModalBuilder()
            .setCustomId('share_content_modal')
            .setTitle('📱 Share Content');

        const titleInput = new TextInputBuilder()
            .setCustomId('content_title')
            .setLabel('Judul Konten')
            .setStyle(TextInputStyle.Short)
            .setRequired(true)
            .setMaxLength(100);

        const linkInput = new TextInputBuilder()
            .setCustomId('content_link')
            .setLabel('Link Konten')
            .setStyle(TextInputStyle.Short)
            .setRequired(true)
            .setPlaceholder('https://...');

        const firstActionRow = new ActionRowBuilder().addComponents(titleInput);
        const secondActionRow = new ActionRowBuilder().addComponents(linkInput);

        modal.addComponents(firstActionRow, secondActionRow);
        await interaction.showModal(modal);
    }

    if (interaction.customId === 'share_live') {
        const modal = new ModalBuilder()
            .setCustomId('share_live_modal')
            .setTitle('🔴 Share Live');

        const titleInput = new TextInputBuilder()
            .setCustomId('live_title')
            .setLabel('Judul Live')
            .setStyle(TextInputStyle.Short)
            .setRequired(true)
            .setMaxLength(100);

        const linkInput = new TextInputBuilder()
            .setCustomId('live_link')
            .setLabel('Link Live')
            .setStyle(TextInputStyle.Short)
            .setRequired(true)
            .setPlaceholder('https://...');

        const firstActionRow = new ActionRowBuilder().addComponents(titleInput);
        const secondActionRow = new ActionRowBuilder().addComponents(linkInput);

        modal.addComponents(firstActionRow, secondActionRow);
        await interaction.showModal(modal);
    }
});

// Handle modal submissions
client.on('interactionCreate', async (interaction) => {
    if (!interaction.isModalSubmit()) return;

    try {
        if (interaction.customId === 'share_content_modal') {
            const title = interaction.fields.getTextInputValue('content_title');
            const link = interaction.fields.getTextInputValue('content_link');

            // Kirim ke channel Share Content
            const contentChannel = client.channels.cache.get(SHARE_CONTENT_CHANNEL_ID);
            if (contentChannel) {
                const embed = new EmbedBuilder()
                    .setTitle('📱 New Content!')
                    .setDescription(`**${title}**\n\n[📎 Buka Konten](${link})`)
                    .setColor('#FF6B6B')
                    .setThumbnail('https://i.ibb.co.com/sJgL5vwR/static.png')
                    .setTimestamp()
                    .setFooter({ 
                        text: `Shared by ${interaction.user.tag}`, 
                        iconURL: interaction.user.displayAvatarURL() 
                    });

                await contentChannel.send({ embeds: [embed] });
            }

            await interaction.reply({ 
                content: `✅ Content "**${title}**" berhasil di share ke <#${SHARE_CONTENT_CHANNEL_ID}>!`, 
                ephemeral: true 
            });
        }

        if (interaction.customId === 'share_live_modal') {
            const title = interaction.fields.getTextInputValue('live_title');
            const link = interaction.fields.getTextInputValue('live_link');

            // Kirim ke channel Share Live
            const liveChannel = client.channels.cache.get(SHARE_LIVE_CHANNEL_ID);
            if (liveChannel) {
                const embed = new EmbedBuilder()
                    .setTitle('🔴 Live Streaming!')
                    .setDescription(`**${title}**\n\n[▶️ Join Live](${link})`)
                    .setColor('#FF0000')
                    .setThumbnail('https://i.ibb.co.com/sJgL5vwR/static.png')
                    .setTimestamp()
                    .setFooter({ 
                        text: `Live by ${interaction.user.tag}`, 
                        iconURL: interaction.user.displayAvatarURL() 
                    });

                await liveChannel.send({ embeds: [embed] });
            }

            await interaction.reply({ 
                content: `✅ Live "**${title}**" berhasil di share ke <#${SHARE_LIVE_CHANNEL_ID}>!`, 
                ephemeral: true 
            });
        }
    } catch (error) {
        console.error('❌ Error modal submit:', error);
        await interaction.reply({ content: '❌ Terjadi error, coba lagi!', ephemeral: true });
    }
});

client.login(process.env.DISCORD_TOKEN);