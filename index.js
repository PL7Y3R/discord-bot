const { Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder, Events } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

// ------ Déclaration de la slash command ------
const commands = [
  new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Répond Pong!')
].map(command => command.toJSON());

// ------ Déploiement des commandes ------
client.once(Events.ClientReady, async () => {
  console.log(`✅ Connecté en tant que ${client.user.tag}`);

  const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

  try {
    console.log('📡 Déploiement de la commande /ping...');
    await rest.put(
      Routes.applicationCommands(client.user.id),
      { body: commands }
    );
    console.log('✅ Commandes slash déployées !');
  } catch (error) {
    console.error(error);
  }
});

// ------ Réponse à /ping ------
client.on(Events.InteractionCreate, async interaction => {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName === 'ping') {
    await interaction.reply('Pong!');
  }
});

// ------ Connexion ------
client.login(process.env.TOKEN);
